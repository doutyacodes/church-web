import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth";
import { recordMediaAsset } from "@/lib/coupled-store";

const CPANEL_UPLOAD_URL =
  process.env.CPANEL_UPLOAD_URL || "https://wowfy.in/testusr/upload.php";
const CPANEL_IMAGE_BASE_URL =
  process.env.CPANEL_IMAGE_BASE_URL || "https://wowfy.in/testusr/uploads/";

export async function POST(request: Request) {
  try {
    const user = await getServerUser();
    if (!user) {
      return NextResponse.json(
        { error: "Please log in to upload images." },
        { status: 401 }
      );
    }

    const incoming = await request.formData();
    const file = incoming.get("file");
    if (!file || !(file instanceof Blob)) {
      return NextResponse.json(
        { error: "No image file provided." },
        { status: 400 }
      );
    }

    const fileName =
      file instanceof File && file.name ? file.name : `qoupled-${Date.now()}.jpg`;

    const cpanelForm = new FormData();
    cpanelForm.append("coverImage", file, fileName);

    const upstream = await fetch(CPANEL_UPLOAD_URL, {
      method: "POST",
      body: cpanelForm,
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { error: `Image server responded with status ${upstream.status}.` },
        { status: 502 }
      );
    }

    const result = await upstream.json();
    if (!result?.success || !result?.filePath) {
      return NextResponse.json(
        { error: result?.message || "Image upload failed on storage server." },
        { status: 502 }
      );
    }

    const rawPath = String(result.filePath);
    const fullUrl = rawPath.startsWith("http")
      ? rawPath
      : `${CPANEL_IMAGE_BASE_URL.replace(/\/$/, "")}/${rawPath.replace(/^\//, "")}`;

    await recordMediaAsset(rawPath, fullUrl, user.id, "matrimony");

    return NextResponse.json({
      success: true,
      filePath: rawPath,
      url: fullUrl,
    });
  } catch (error) {
    console.error("Image upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload cropped image." },
      { status: 500 }
    );
  }
}
