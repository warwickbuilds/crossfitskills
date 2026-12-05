/**
 * Progress videos live in the app's document folder under videos/, with a
 * small JPEG thumbnail beside each one. The database stores paths relative
 * to the document folder, so backups and restores stay portable.
 *
 * Videos never leave the phone except in a backup the user makes.
 */

import { eq } from 'drizzle-orm';
import { Directory, File, Paths } from 'expo-file-system';
import * as VideoThumbnails from 'expo-video-thumbnails';

import { videoBaseName } from '@/lib/skills';

import { db } from './client';
import { progressVideo } from './schema';

export const VIDEO_DIR = 'videos';

function videoDir(): Directory {
  const dir = new Directory(Paths.document, VIDEO_DIR);
  if (!dir.exists) dir.create({ intermediates: true });
  return dir;
}

/** A file:// URI for a stored relative path. */
export function mediaUri(relativePath: string): string {
  return new File(Paths.document, relativePath).uri;
}

export function deleteVideoFiles(...relativePaths: (string | null | undefined)[]) {
  for (const p of relativePaths) {
    if (!p) continue;
    try {
      const f = new File(Paths.document, p);
      if (f.exists) f.delete();
    } catch {
      // A missing file is fine; the database row is what matters.
    }
  }
}

function extensionOf(uri: string): 'mp4' | 'mov' {
  return /\.mov$/i.test(uri) ? 'mov' : 'mp4';
}

/**
 * Copies a recorded or picked video into app storage, makes its thumbnail
 * and saves the row. The picker's own copy is in the cache and can vanish.
 */
export async function saveVideo(input: {
  skillId: number;
  stepId: number | null;
  sourceUri: string;
  durationMs: number | null;
  note?: string;
  recordedAt?: Date;
}): Promise<number> {
  const recordedAt = input.recordedAt ?? new Date();
  const dir = videoDir();
  const base = videoBaseName(input.skillId, recordedAt);
  const dest = new File(dir, `${base}.${extensionOf(input.sourceUri)}`);
  await new File(input.sourceUri).copy(dest);
  const path = `${VIDEO_DIR}/${dest.name}`;

  let thumbPath: string | null = null;
  try {
    const thumb = await VideoThumbnails.getThumbnailAsync(dest.uri, { time: 500, quality: 0.6 });
    const thumbFile = new File(dir, `${base}_thumb.jpg`);
    await new File(thumb.uri).move(thumbFile);
    thumbPath = `${VIDEO_DIR}/${thumbFile.name}`;
  } catch {
    // No thumbnail is fine: the list shows a plain tile instead.
  }

  try {
    const [row] = await db
      .insert(progressVideo)
      .values({
        skillId: input.skillId,
        stepId: input.stepId,
        path,
        thumbPath,
        durationMs: input.durationMs != null ? Math.round(input.durationMs) : null,
        note: input.note?.trim() ?? '',
        recordedAt: recordedAt.toISOString(),
      })
      .returning({ id: progressVideo.id });
    return row.id;
  } catch (e) {
    deleteVideoFiles(path, thumbPath);
    throw e;
  }
}

export async function updateVideoNote(videoId: number, note: string): Promise<void> {
  await db.update(progressVideo).set({ note: note.trim() }).where(eq(progressVideo.id, videoId));
}

/** Deletes the row first, then the files, so a failure never leaves a row pointing at nothing. */
export async function deleteVideo(videoId: number): Promise<void> {
  const [row] = await db.select().from(progressVideo).where(eq(progressVideo.id, videoId));
  if (!row) return;
  await db.delete(progressVideo).where(eq(progressVideo.id, videoId));
  deleteVideoFiles(row.path, row.thumbPath);
}
