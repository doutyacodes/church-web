import { openDocument } from "@/lib/matrimony/server/documents";

/** Opens an identity document for an admin, or for the person who sent it. */
export async function GET(_request: Request, { params }: RouteContext<"/api/matrimony/documents/[id]/[kind]">) {
  const { id, kind } = await params;
  const file = await openDocument(id, kind);
  if (!file) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(file.data), {
    headers: {
      "Content-Type": file.mime,
      "Content-Disposition": `inline; filename*=UTF-8''${encodeURIComponent(file.name)}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; object-src 'self'; frame-ancestors 'self'",
    },
  });
}
