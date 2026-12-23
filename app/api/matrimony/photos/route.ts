import { addPhoto } from "@/lib/matrimony/server/photos";
import { requireMember } from "@/lib/matrimony/server/session";
import { readUpload, respond } from "@/lib/matrimony/server/upload";

export async function POST(request: Request) {
  return respond(async () => {
    // Checked before the file is read, so strangers cannot make the server work.
    await requireMember("individual");
    const { data } = await readUpload(request);
    return { photo: await addPhoto(data) };
  });
}
