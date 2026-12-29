import path from "node:path";

import { CfnOutput, Duration, RemovalPolicy, Stack, type StackProps } from "aws-cdk-lib";
import * as acm from "aws-cdk-lib/aws-certificatemanager";
import * as cloudfront from "aws-cdk-lib/aws-cloudfront";
import * as origins from "aws-cdk-lib/aws-cloudfront-origins";
import { Platform } from "aws-cdk-lib/aws-ecr-assets";
import * as events from "aws-cdk-lib/aws-events";
import * as targets from "aws-cdk-lib/aws-events-targets";
import * as iam from "aws-cdk-lib/aws-iam";
import * as lambda from "aws-cdk-lib/aws-lambda";
import * as logs from "aws-cdk-lib/aws-logs";
import * as s3 from "aws-cdk-lib/aws-s3";
import * as s3deploy from "aws-cdk-lib/aws-s3-deployment";
import * as ssm from "aws-cdk-lib/aws-ssm";
import type { Construct } from "constructs";

export interface FrontendStackProps extends StackProps {
  /** The API's address, used by the site's server. */
  backendUrl: string;
  /**
   * Sent by CloudFront to the site, and by the site to the API, so neither
   * answers requests that skip CloudFront. See src/lib/origin-secret.ts.
   */
  originSecret: string;
  /** Where the CloudFront distribution ID is stored for clearing its cache. */
  distributionIdParameter: string;
  /** The site's own address, such as dev.iftekharpriyo.me. */
  domainName: string;
  /** ACM certificate for domainName. CloudFront only accepts ones from us-east-1. */
  certificateArn: string;
}

/** How long CloudFront keeps a page. Admin saves and deploys clear it sooner. */
const PAGE_CACHE = Duration.days(1);

const imageFolder = path.join(import.meta.dirname, "../.image");

/**
 * The Next.js site as one Lambda function behind CloudFront. Built files
 * under /_next/static come from S3; pages, admin and API routes come from
 * the function.
 */
export class FrontendStack extends Stack {
  constructor(scope: Construct, id: string, props: FrontendStackProps) {
    super(scope, id, props);

    const logGroup = new logs.LogGroup(this, "SiteLogs", {
      logGroupName: "/aws/lambda/devlog-frontend",
      retention: logs.RetentionDays.TWO_WEEKS,
      removalPolicy: RemovalPolicy.DESTROY,
    });

    const site = new lambda.DockerImageFunction(this, "Site", {
      functionName: "devlog-frontend",
      code: lambda.DockerImageCode.fromImageAsset(imageFolder, {
        platform: Platform.LINUX_AMD64,
      }),
      architecture: lambda.Architecture.X86_64,
      // More memory also means more CPU, which speeds up rendering articles.
      memorySize: 1024,
      timeout: Duration.seconds(30),
      logGroup,
      environment: {
        BACKEND_API_URL: props.backendUrl,
        CDN_DISTRIBUTION_ID_PARAMETER: props.distributionIdParameter,
        ORIGIN_SECRET: props.originSecret,
      },
    });

    // CloudFront calls this address. It is public, so CloudFront adds the
    // origin secret so the site can turn away requests without it. CloudFront
    // replaces any header of the same name a visitor sends.
    const siteUrl = site.addFunctionUrl({
      authType: lambda.FunctionUrlAuthType.NONE,
    });
    const siteOrigin = new origins.FunctionUrlOrigin(siteUrl, {
      customHeaders: { "x-origin-secret": props.originSecret },
    });

    const staticFiles = new s3.Bucket(this, "StaticFiles", {
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      enforceSSL: true,
      removalPolicy: RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
    });

    // CloudFront is the only cache for pages: the site renders them fresh,
    // and each Lambda copy would otherwise keep its own cache. Every page is
    // kept for PAGE_CACHE, even when Next.js marks it as not cacheable (a
    // minimum TTL overrides that), and admin saves and deploys clear it.
    // Next.js returns different content for the same address depending on
    // these headers and the _rsc query parameter (full page or navigation
    // data), so they are part of the cache key. Cookies are not: public pages
    // are the same for everyone.
    const pageCache = new cloudfront.CachePolicy(this, "PageCache", {
      comment: "DevLog pages: 1 day, cleared on admin saves and deploys",
      minTtl: PAGE_CACHE,
      defaultTtl: PAGE_CACHE,
      maxTtl: PAGE_CACHE,
      queryStringBehavior: cloudfront.CacheQueryStringBehavior.all(),
      headerBehavior: cloudfront.CacheHeaderBehavior.allowList(
        "rsc",
        "next-router-prefetch",
        "next-router-state-tree",
        "next-router-segment-prefetch",
        "next-url",
      ),
      cookieBehavior: cloudfront.CacheCookieBehavior.none(),
      enableAcceptEncodingGzip: true,
      enableAcceptEncodingBrotli: true,
    });

    // Admin pages and API routes are never cached and get every cookie,
    // including the login cookie.
    const uncached: cloudfront.BehaviorOptions = {
      origin: siteOrigin,
      viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
      allowedMethods: cloudfront.AllowedMethods.ALLOW_ALL,
      cachePolicy: cloudfront.CachePolicy.CACHING_DISABLED,
      originRequestPolicy: cloudfront.OriginRequestPolicy.ALL_VIEWER_EXCEPT_HOST_HEADER,
    };

    const distribution = new cloudfront.Distribution(this, "Cdn", {
      comment: "DevLog site",
      httpVersion: cloudfront.HttpVersion.HTTP2_AND_3,
      domainNames: [props.domainName],
      certificate: acm.Certificate.fromCertificateArn(this, "Certificate", props.certificateArn),
      minimumProtocolVersion: cloudfront.SecurityPolicyProtocol.TLS_V1_2_2021,
      defaultBehavior: {
        origin: siteOrigin,
        viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        allowedMethods: cloudfront.AllowedMethods.ALLOW_GET_HEAD,
        cachePolicy: pageCache,
        compress: true,
      },
      additionalBehaviors: {
        "/_next/static/*": {
          origin: origins.S3BucketOrigin.withOriginAccessControl(staticFiles),
          viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
          allowedMethods: cloudfront.AllowedMethods.ALLOW_GET_HEAD,
          cachePolicy: cloudfront.CachePolicy.CACHING_OPTIMIZED,
          compress: true,
        },
        "/api/*": uncached,
        "/admin*": uncached,
      },
    });

    // Older files are kept (prune: false), so a reader who loaded a page
    // before a deploy can still fetch the scripts that page asks for.
    // Runs on every deploy, since each build has new file names. Once the
    // files are in place it clears CloudFront, so pages from the old build
    // are not served for the rest of the day. It waits for the new function
    // so CloudFront refills from the new build.
    const staticUpload = new s3deploy.BucketDeployment(this, "UploadStaticFiles", {
      sources: [s3deploy.Source.asset(path.join(imageFolder, "app/.next/static"))],
      destinationBucket: staticFiles,
      destinationKeyPrefix: "_next/static",
      prune: false,
      cacheControl: [
        s3deploy.CacheControl.fromString("public, max-age=31536000, immutable"),
      ],
      distribution,
      distributionPaths: ["/*"],
    });
    staticUpload.node.addDependency(site);

    new ssm.StringParameter(this, "DistributionId", {
      parameterName: props.distributionIdParameter,
      stringValue: distribution.distributionId,
      description: "CloudFront distribution the site clears after admin saves",
    });

    // Built from names rather than references to the resources, because the
    // distribution already depends on the function.
    site.addToRolePolicy(
      new iam.PolicyStatement({
        actions: ["ssm:GetParameter"],
        resources: [
          `arn:aws:ssm:${this.region}:${this.account}:parameter${props.distributionIdParameter}`,
        ],
      }),
    );
    site.addToRolePolicy(
      new iam.PolicyStatement({
        actions: ["cloudfront:CreateInvalidation"],
        resources: [`arn:aws:cloudfront::${this.account}:distribution/*`],
      }),
    );

    // Calls the function every 5 minutes so one copy stays running and
    // visitors rarely wait for a cold start. Cheaper than provisioned
    // concurrency, but Lambda may still replace the copy now and then.
    new events.Rule(this, "KeepWarm", {
      description: "Keeps one copy of the function running",
      schedule: events.Schedule.rate(Duration.minutes(5)),
      targets: [
        new targets.LambdaFunction(site, {
          event: events.RuleTargetInput.fromObject({ keepWarm: true }),
          retryAttempts: 0,
          maxEventAge: Duration.minutes(1),
        }),
      ],
    });

    new CfnOutput(this, "SiteAddress", {
      value: `https://${distribution.distributionDomainName}`,
    });
    new CfnOutput(this, "DnsTarget", {
      description: `Point ${props.domainName} here with a CNAME record`,
      value: distribution.distributionDomainName,
    });
    new CfnOutput(this, "DistributionIdOutput", { value: distribution.distributionId });
  }
}
