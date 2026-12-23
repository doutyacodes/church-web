import { saveDocument } from "@/lib/matrimony/server/documents";
import { requireMember } from "@/lib/matrimony/server/session";
import { readUpload, respond } from "@/lib/matrimony/server/upload";

export async function POST(request: Request) {
  return respond(async () => {
    await requireMember("individual");
    const { form, name, data } = await readUpload(request);
    await saveDocument(String(form.get("kind")), String(form.get("name") || name), data);
  });
}
