import { cookies } from "next/headers";
import { getBackendUrl } from "@/lib/auth";

/** Asks the backend for a one-time form to upload an image straight to S3. */
export async function POST(request: Request) {
  const token = (await cookies()).get("jwt")?.value;
  if (!token) {
    return Response.json({ message: "Authentication required" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Invalid request data" }, { status: 400 });
  }

  try {
    const upstream = await fetch(`${getBackendUrl()}/api/uploads/form`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        cookie: `jwt=${token}`,
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    return new Response(await upstream.text(), {
      status: upstream.status,
      headers: {
        "Cache-Control": "no-store",
        "Content-Type": upstream.headers.get("content-type") ?? "application/json",
      },
    });
  } catch {
    return Response.json(
      { message: "The upload service is unavailable. Please try again shortly." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
