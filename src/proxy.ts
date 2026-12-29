import { createHash, timingSafeEqual } from "node:crypto";
import { type NextRequest, NextResponse } from "next/server";
import { getOriginSecret, ORIGIN_SECRET_HEADER } from "@/lib/origin-secret";

function sha256(value: string) {
  return createHash("sha256").update(value).digest();
}

/**
 * Turns away requests that did not come through CloudFront, which adds the
 * origin secret (see src/lib/origin-secret.ts). Without ORIGIN_SECRET, as
 * when running locally, every request is let through.
 */
export function proxy(request: NextRequest) {
  const secret = getOriginSecret();
  if (!secret) return NextResponse.next();

  // The Lambda Web Adapter calls this directly to see whether the server has
  // started (AWS_LWA_READINESS_CHECK_PATH in infra/image/Dockerfile).
  if (request.nextUrl.pathname === "/robots.txt") return NextResponse.next();

  const sent = request.headers.get(ORIGIN_SECRET_HEADER) ?? "";
  // Comparing hashes keeps the check the same length whatever was sent.
  if (timingSafeEqual(sha256(sent), sha256(secret))) return NextResponse.next();

  return new NextResponse("Forbidden", {
    status: 403,
    headers: { "Cache-Control": "no-store" },
  });
}
