import { readLocalPhoto } from "@/lib/matrimony/server/photos";
import { getAccount } from "@/lib/matrimony/server/session";

/** Serves photos kept on this computer during development. A live site shows them from photo storage. */
export async function GET(_request: Request, { params }: RouteContext<"/api/matrimony/photos/[file]">) {
  const { file } = await params;
  const photo = (await getAccount()) && (await readLocalPhoto(file));
  if (!photo) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(photo), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "private, max-age=86400", "X-Content-Type-Options": "nosniff" } });
}
