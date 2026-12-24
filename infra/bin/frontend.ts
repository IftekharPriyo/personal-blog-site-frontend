import { App } from "aws-cdk-lib";

import { FrontendStack } from "../lib/frontend-stack.js";

const backendUrl = process.env.BACKEND_API_URL;
if (!backendUrl) {
  throw new Error("Set BACKEND_API_URL to the API's address before running CDK.");
}

const app = new App();

new FrontendStack(app, "DevlogFrontendLambda", {
  env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: "ap-southeast-1" },
  description: "DevLog site on Lambda behind CloudFront (lambda-deploy branch)",
  backendUrl,
  distributionIdParameter: "/devlog/lambda-frontend/CLOUDFRONT_DISTRIBUTION_ID",
  domainName: "dev.iftekharpriyo.me",
  certificateArn:
    "arn:aws:acm:us-east-1:331721825532:certificate/0fc9d0cf-36c7-4e56-bf87-abf073665460",
});
