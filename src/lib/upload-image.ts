export type ImagePurpose = "cover" | "article";

export type ImageUploadResult =
  | { ok: true; url: string }
  | { ok: false; message: string };

interface UploadForm {
  upload: { url: string; fields: Record<string, string> };
  url: string;
}

/**
 * Uploads an image straight from the browser to S3 with a short-lived form from
 * the backend, so the file never passes through this app or the API. The
 * returned URL points to the optimized copy, which may still be processing.
 */
export async function uploadImage(
  file: File,
  purpose: ImagePurpose,
): Promise<ImageUploadResult> {
  let form: UploadForm;

  try {
    const response = await fetch("/api/admin/uploads/form", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ purpose, contentType: file.type, size: file.size }),
    });
    const data = (await response.json()) as Partial<UploadForm> & {
      message?: string;
    };

    if (!response.ok || !data.upload || !data.url) {
      return { ok: false, message: data.message || "Unable to start the upload." };
    }

    form = data as UploadForm;
  } catch {
    return {
      ok: false,
      message: "The upload service is unavailable. Please try again.",
    };
  }

  const body = new FormData();
  for (const [name, value] of Object.entries(form.upload.fields)) {
    body.append(name, value);
  }
  // S3 reads the policy fields first and requires the file to come last.
  body.append("file", file);

  try {
    const response = await fetch(form.upload.url, { method: "POST", body });
    if (!response.ok) {
      return {
        ok: false,
        message:
          response.status === 403
            ? "The upload link was refused or has expired. Please try again."
            : "S3 could not store the image. Please try again.",
      };
    }
  } catch {
    // A network error here is most often a missing CORS rule on the bucket.
    return {
      ok: false,
      message: "Could not reach S3 to store the image. Please try again.",
    };
  }

  return { ok: true, url: form.url };
}
