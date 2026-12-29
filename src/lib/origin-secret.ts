/**
 * The Lambda functions have public addresses, so anyone who learned one could
 * skip CloudFront. CloudFront sends this header to the site, and the site
 * sends it to the API, with a secret value from Parameter Store
 * (/devlog/lambda/ORIGIN_SECRET). Requests without it are turned away.
 * Locally ORIGIN_SECRET is not set and nothing is checked.
 */
export const ORIGIN_SECRET_HEADER = "x-origin-secret";

export function getOriginSecret() {
  return process.env.ORIGIN_SECRET || undefined;
}
