import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { del, put } from "@vercel/blob";
import { MEDIA_PREFIX, UPLOAD_DIR, UPLOAD_NAME_PATTERN } from "@/lib/photos";

const CONTENT_TYPES = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" } as const;
export type ImageExt = keyof typeof CONTENT_TYPES;

// On Vercel the filesystem is read-only and not shared between instances, so
// uploads go to Vercel Blob whenever its token is configured. Without it
// (local development), they are written to UPLOAD_DIR and served by
// /media/[name].
const blobConfigured = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

const isBlobUrl = (url: string) => /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//i.test(url);

/** Stores an uploaded photo and returns the URL to save in the Photo table. */
export async function storePhoto(bytes: Uint8Array, ext: ImageExt): Promise<string> {
  const name = `${randomUUID()}.${ext}`;
  if (blobConfigured()) {
    const blob = await put(`photos/${name}`, Buffer.from(bytes), {
      access: "public",
      contentType: CONTENT_TYPES[ext],
      cacheControlMaxAge: 31536000,
    });
    return blob.url;
  }
  await mkdir(UPLOAD_DIR, { recursive: true });
  await writeFile(path.join(UPLOAD_DIR, name), bytes);
  return `${MEDIA_PREFIX}${name}`;
}

/**
 * Removes an uploaded photo's file. Bundled /photos/* files are left alone,
 * since other albums (or a future re-seed) may still use them.
 */
export async function deletePhotoFile(url: string) {
  if (isBlobUrl(url)) {
    await del(url).catch(() => {});
    return;
  }
  const name = url.startsWith(MEDIA_PREFIX) ? url.slice(MEDIA_PREFIX.length) : null;
  if (name && UPLOAD_NAME_PATTERN.test(name)) {
    await unlink(path.join(UPLOAD_DIR, name)).catch(() => {});
  }
}
