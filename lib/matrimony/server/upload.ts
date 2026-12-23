import "server-only";
import { UserError, run } from "./errors";

/** Hosts such as Vercel refuse requests over 4.5 MB, so stay a little below that. */
const MAX_BYTES = 4 * 1024 * 1024;

/** Reads one file from an upload, refusing requests that come from another website. */
export async function readUpload(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") throw new UserError("This upload was not sent from our website.");
  const tooLarge = new UserError("This file is too large. Please choose one under 4 MB.");
  if (Number(request.headers.get("content-length")) > MAX_BYTES + 50_000) throw tooLarge;
  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!form || !(file instanceof File) || !file.size) throw new UserError("Please choose a file first.");
  if (file.size > MAX_BYTES) throw tooLarge;
  return { form, name: file.name, data: Buffer.from(await file.arrayBuffer()) };
}

export async function respond<T extends object>(work: () => Promise<T | void>) {
  const result = await run(work);
  return Response.json(result, { status: result.ok ? 200 : 400, headers: { "Cache-Control": "no-store" } });
}
