import "server-only";
import { randomBytes } from "node:crypto";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { and, asc, eq } from "drizzle-orm";
import sharp from "sharp";
import type { Photo } from "../types";
import { db } from "./db";
import { UserError, logError } from "./errors";
import { photos, profiles } from "./schema";
import { requireMember } from "./session";

/*
 * Photo upload, based on how Qoupled does it: a small PHP script on the hosting
 * keeps the files and the database keeps their names. The difference is that a
 * photo comes through this server first, so only a logged-in member can add one,
 * only a real picture is accepted, and hidden data such as the place it was
 * taken is removed.
 */

/** Same as Qoupled: up to three photos, and one of them is the main photo. */
export const MAX_PHOTOS = 3;

const LOCAL_FOLDER = path.join(process.cwd(), ".data", "photos");
const FILE_NAME = /^[A-Za-z0-9._-]{1,190}$/;

function storage() {
  const { MATRIMONY_UPLOAD_URL: upload, MATRIMONY_PHOTO_URL: base, MATRIMONY_UPLOAD_KEY: key } = process.env;
  if (upload && base) return { upload, base: base.replace(/\/$/, ""), key };
  // Hosts such as Vercel forget files between visits, so a live site needs the settings above.
  if (process.env.VERCEL) throw new Error("Photo storage is not set up. Add MATRIMONY_UPLOAD_URL and MATRIMONY_PHOTO_URL.");
  return null;
}

export function photoUrl(file: string) {
  const { MATRIMONY_UPLOAD_URL: upload, MATRIMONY_PHOTO_URL: base } = process.env;
  return upload && base ? `${base.replace(/\/$/, "")}/${encodeURIComponent(file)}` : `/api/matrimony/photos/${encodeURIComponent(file)}`;
}

async function store(data: Buffer): Promise<string> {
  const remote = storage();
  const name = `${randomBytes(16).toString("hex")}.jpg`;
  if (!remote) {
    await mkdir(LOCAL_FOLDER, { recursive: true });
    await writeFile(path.join(LOCAL_FOLDER, name), data);
    return name;
  }
  // The same fields Qoupled's script expects, plus the key ours asks for.
  const form = new FormData();
  form.append("coverImage", new Blob([new Uint8Array(data)], { type: "image/jpeg" }), name);
  form.append("type", "photo");
  const response = await fetch(remote.upload, { method: "POST", body: form, headers: remote.key ? { "X-Upload-Key": remote.key } : {}, signal: AbortSignal.timeout(20_000) });
  const reply = (await response.json().catch(() => null)) as { success?: boolean; filePath?: string; error?: string } | null;
  const file = reply?.success && reply.filePath ? path.posix.basename(reply.filePath) : "";
  if (!FILE_NAME.test(file)) throw new Error(`Photo storage answered ${response.status}: ${reply?.error ?? "no file name"}`);
  return file;
}

/** Best effort: the photo is already gone from the site when this runs. */
async function discard(files: string[]) {
  const remote = storage();
  await Promise.all(files.map(async (file) => {
    try {
      if (!remote) await unlink(path.join(LOCAL_FOLDER, path.basename(file)));
      else if (remote.key) {
        const form = new FormData();
        form.append("remove", file);
        await fetch(remote.upload, { method: "POST", body: form, headers: { "X-Upload-Key": remote.key }, signal: AbortSignal.timeout(20_000) });
      }
    } catch (error) {
      logError(error);
    }
  }));
}

/** Files kept on this computer during development. Null when there is no such file. */
export async function readLocalPhoto(file: string) {
  if (!FILE_NAME.test(file) || storage()) return null;
  return readFile(path.join(LOCAL_FOLDER, path.basename(file))).catch(() => null);
}

const toPhoto = (row: typeof photos.$inferSelect): Photo => ({ id: row.id, url: photoUrl(row.file), thumb: photoUrl(row.thumb), main: row.isMain });

export async function listPhotos(profileId: number): Promise<Photo[]> {
  const rows = await db().select().from(photos).where(eq(photos.profileId, profileId)).orderBy(asc(photos.id));
  return rows.sort((a, b) => Number(b.isMain) - Number(a.isMain)).map(toPhoto);
}

export async function addPhoto(data: Buffer): Promise<Photo> {
  const me = await requireMember("individual");
  const profileId = me.profile.id;
  const existing = await listPhotos(profileId);
  if (existing.length >= MAX_PHOTOS) throw new UserError(`You can have up to ${MAX_PHOTOS} photos. Remove one first.`);

  let large: Buffer;
  let small: Buffer;
  try {
    const picture = sharp(data, { limitInputPixels: 60_000_000 });
    const { format, width, height } = await picture.metadata();
    if (!["jpeg", "png", "webp"].includes(format ?? "") || !width || !height) throw new Error("not a photo");
    if (Math.min(width, height) < 200) throw new UserError("This photo is too small. Please choose one that is at least 200 pixels on each side.");
    // Drawing it again turns it the right way up and leaves hidden data behind.
    const upright = picture.rotate().flatten({ background: "#ffffff" });
    [large, small] = await Promise.all([
      upright.clone().resize(1200, 1200, { fit: "inside", withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toBuffer(),
      upright.clone().resize(320, 320, { fit: "cover", position: "attention" }).jpeg({ quality: 78, mozjpeg: true }).toBuffer(),
    ]);
  } catch (error) {
    if (error instanceof UserError) throw error;
    throw new UserError("We could not read that file. Please choose a JPG, PNG or WebP photo.");
  }

  const files = await Promise.all([store(large), store(small)]);
  try {
    const id = await db().transaction(async (tx) => {
      // Holds the profile so two uploads at once cannot pass the limit together.
      await tx.select({ id: profiles.id }).from(profiles).where(eq(profiles.id, profileId)).for("update");
      const current = await tx.select({ id: photos.id }).from(photos).where(eq(photos.profileId, profileId));
      if (current.length >= MAX_PHOTOS) throw new UserError(`You can have up to ${MAX_PHOTOS} photos. Remove one first.`);
      const [added] = await tx.insert(photos).values({ profileId, file: files[0], thumb: files[1], isMain: current.length === 0 }).$returningId();
      return added.id;
    });
    return { id, url: photoUrl(files[0]), thumb: photoUrl(files[1]), main: existing.length === 0 };
  } catch (error) {
    await discard(files);
    throw error;
  }
}

export async function setMainPhoto(id: number) {
  const me = await requireMember("individual");
  await db().transaction(async (tx) => {
    const [photo] = await tx.select().from(photos).where(and(eq(photos.id, Number(id) || 0), eq(photos.profileId, me.profile.id)));
    if (!photo) throw new UserError("That photo is no longer there.");
    await tx.update(photos).set({ isMain: false }).where(eq(photos.profileId, me.profile.id));
    await tx.update(photos).set({ isMain: true }).where(eq(photos.id, photo.id));
  });
}

export async function removePhoto(id: number) {
  const me = await requireMember("individual");
  const removed = await db().transaction(async (tx) => {
    const all = await tx.select().from(photos).where(eq(photos.profileId, me.profile.id)).orderBy(asc(photos.id));
    const photo = all.find((p) => p.id === Number(id));
    if (!photo) return null;
    await tx.delete(photos).where(eq(photos.id, photo.id));
    const next = all.find((p) => p.id !== photo.id);
    if (photo.isMain && next) await tx.update(photos).set({ isMain: true }).where(eq(photos.id, next.id));
    return photo;
  });
  if (removed) await discard([removed.file, removed.thumb]);
}
