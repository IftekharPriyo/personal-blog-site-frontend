import "server-only";
import { cookies } from "next/headers";
import { getOriginSecret, ORIGIN_SECRET_HEADER } from "@/lib/origin-secret";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "ADMIN";
}

function getBackendUrl() {
  return (process.env.BACKEND_API_URL ?? "http://localhost:5000").replace(
    /\/$/,
    "",
  );
}

/** Calls the API at path, such as /api/posts, with the origin secret attached. */
export function backendFetch(path: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  const secret = getOriginSecret();
  if (secret) headers.set(ORIGIN_SECRET_HEADER, secret);

  return fetch(`${getBackendUrl()}${path}`, { ...init, headers });
}

function isAdminUser(value: unknown): value is AdminUser {
  if (!value || typeof value !== "object") return false;

  const user = value as Record<string, unknown>;
  return (
    typeof user.id === "string" &&
    typeof user.name === "string" &&
    typeof user.email === "string" &&
    user.role === "ADMIN"
  );
}

export async function getAdminSession(): Promise<AdminUser | null> {
  const token = (await cookies()).get("jwt")?.value;
  if (!token) return null;

  try {
    const response = await backendFetch("/api/auth/protected", {
      headers: { cookie: `jwt=${token}` },
      cache: "no-store",
    });

    if (!response.ok) return null;

    const data: unknown = await response.json();
    if (!data || typeof data !== "object" || !("user" in data)) return null;

    return isAdminUser(data.user) ? data.user : null;
  } catch {
    return null;
  }
}
