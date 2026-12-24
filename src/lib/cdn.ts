import "server-only";

import { CloudFrontClient, CreateInvalidationCommand } from "@aws-sdk/client-cloudfront";
import { GetParameterCommand, SSMClient } from "@aws-sdk/client-ssm";

let distributionId: Promise<string | null> | undefined;

/**
 * The CloudFront distribution's ID is kept in Parameter Store, because the
 * distribution is created after this function and cannot be passed to it as
 * an environment variable. Outside AWS the parameter name is not set, and
 * there is no CDN to clear.
 */
function getDistributionId() {
  const parameterName = process.env.CDN_DISTRIBUTION_ID_PARAMETER;
  if (!parameterName) return Promise.resolve(null);

  distributionId ??= new SSMClient({})
    .send(new GetParameterCommand({ Name: parameterName }))
    .then((result) => result.Parameter?.Value ?? null);

  return distributionId;
}

/**
 * Drops every page CloudFront has cached, so readers get the new version
 * within a minute instead of when the cached copy expires. A failure is only
 * logged: cached pages still expire on their own after a few minutes.
 */
export async function clearCdnCache() {
  try {
    const id = await getDistributionId();
    if (!id) return;

    await new CloudFrontClient({}).send(
      new CreateInvalidationCommand({
        DistributionId: id,
        InvalidationBatch: {
          CallerReference: `${Date.now()}-${crypto.randomUUID()}`,
          Paths: { Quantity: 1, Items: ["/*"] },
        },
      }),
    );
  } catch (error) {
    distributionId = undefined;
    console.error("Could not clear the CloudFront cache", error);
  }
}
