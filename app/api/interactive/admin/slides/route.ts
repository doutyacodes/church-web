import { NextResponse } from "next/server";
import { asc, eq } from "drizzle-orm";
import { interactiveDb } from "@/lib/interactive/server/db";
import { interactiveHeroSlides } from "@/lib/interactive/server/schema";
import { getSessionUser } from "@/lib/interactive/server/session";

export async function GET() {
  const admin = await getSessionUser("admin");
  if (!admin) return NextResponse.json({ error: "Admin login required." }, { status: 401 });
  const rows = await interactiveDb()
    .select()
    .from(interactiveHeroSlides)
    .orderBy(asc(interactiveHeroSlides.displayOrder), asc(interactiveHeroSlides.id));
  return NextResponse.json({ slides: rows });
}

export async function POST(request: Request) {
  const admin = await getSessionUser("admin");
  if (!admin) return NextResponse.json({ error: "Admin login required." }, { status: 401 });

  const body = (await request.json()) as {
    title?: string;
    subtitle?: string;
    imageUrl?: string;
    ctaLabel?: string;
    ctaHref?: string;
    displayOrder?: number;
    isActive?: boolean;
  };
  if (!body.title?.trim() || !body.imageUrl?.trim()) {
    return NextResponse.json(
      { error: "Title and image URL are required." },
      { status: 400 }
    );
  }
  const [res] = await interactiveDb().insert(interactiveHeroSlides).values({
    title: body.title.trim(),
    subtitle: body.subtitle?.trim() || null,
    imageUrl: body.imageUrl.trim(),
    ctaLabel: body.ctaLabel?.trim() || null,
    ctaHref: body.ctaHref?.trim() || null,
    displayOrder: Number(body.displayOrder) || 0,
    isActive: body.isActive !== false,
  });
  return NextResponse.json({ id: Number(res.insertId) }, { status: 201 });
}

export async function DELETE(request: Request) {
  const admin = await getSessionUser("admin");
  if (!admin) return NextResponse.json({ error: "Admin login required." }, { status: 401 });
  const url = new URL(request.url);
  const id = Number.parseInt(url.searchParams.get("id") || "", 10);
  if (!id) return NextResponse.json({ error: "Missing slide id." }, { status: 400 });
  await interactiveDb()
    .delete(interactiveHeroSlides)
    .where(eq(interactiveHeroSlides.id, id));
  return NextResponse.json({ success: true });
}
