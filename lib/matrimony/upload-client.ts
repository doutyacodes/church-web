import type { Result } from "./types";

/**
 * Makes a photo smaller before it is sent. Phone photos are often over 10 MB,
 * and hosts limit how much one request can carry.
 */
export async function shrinkImage(file: File, longest: number): Promise<Blob> {
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, longest / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const context = canvas.getContext("2d");
    if (!context) return file;
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const smaller = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.88));
    return smaller && smaller.size < file.size ? smaller : file;
  } catch {
    // Not a picture this browser can open. The server decides what to say about it.
    return file;
  }
}

export async function sendFile<T>(url: string, file: Blob, fields: Record<string, string> = {}): Promise<Result<T>> {
  const form = new FormData();
  form.append("file", file, "upload");
  for (const [name, value] of Object.entries(fields)) form.append(name, value);
  const response = await fetch(url, { method: "POST", body: form });
  if (response.status === 413) return { ok: false, error: "This file is too large. Please choose one under 4 MB." };
  return response.json();
}
