/**
 * Pure helpers for skills, steps and progress videos. No native imports, so
 * everything here is unit tested in __tests__/skills.test.ts.
 */

import type { CatalogSkill } from './catalog';
import { daysBetween } from './dates';

export interface StepLike {
  id: number;
  position: number;
  doneAt: string | null;
}

export interface StepProgress<S extends StepLike> {
  done: number;
  total: number;
  /** 0 to 1. A skill with no steps counts as 0. */
  ratio: number;
  /** The first step not yet ticked off, in order, or null when all are done. */
  next: S | null;
}

export function stepProgress<S extends StepLike>(steps: S[]): StepProgress<S> {
  const ordered = [...steps].sort((a, b) => a.position - b.position);
  const done = ordered.filter((s) => s.doneAt).length;
  const total = ordered.length;
  return {
    done,
    total,
    ratio: total === 0 ? 0 : done / total,
    next: ordered.find((s) => !s.doneAt) ?? null,
  };
}

/** Catalogue skills that aren't on the phone yet, with the Up next position each one gets. */
export function skillsToSeed(
  catalog: CatalogSkill[],
  existingSlugs: (string | null)[],
  lastPosition: number,
): { skill: CatalogSkill; position: number }[] {
  const have = new Set(existingSlugs.filter((s): s is string => !!s));
  let position = lastPosition;
  return catalog.filter((s) => !have.has(s.slug)).map((skill) => ({ skill, position: ++position }));
}

/** "0:07", "1:42", "12:05". */
export function formatDuration(ms: number | null | undefined): string {
  if (ms == null || !Number.isFinite(ms) || ms < 0) return '';
  const total = Math.round(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/** "Day 1" on the day you start, "Day 12" eleven days later. */
export function focusDay(focusedAt: string | null | undefined, now: Date = new Date()): number | null {
  if (!focusedAt) return null;
  const start = new Date(focusedAt);
  if (Number.isNaN(start.getTime())) return null;
  return Math.max(1, daysBetween(start, now) + 1);
}

/** How long ago a video was taken, in plain words: "Today", "Yesterday", "5 days ago", "3 weeks ago", "4 months ago". */
export function ago(iso: string, now: Date = new Date()): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const days = daysBetween(d, now);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 14) return `${days} days ago`;
  if (days < 60) return `${Math.round(days / 7)} weeks ago`;
  if (days < 730) return `${Math.round(days / 30.44)} months ago`;
  return `${Math.round(days / 365.25)} years ago`;
}

/** "Over 3 weeks" between two videos, for the compare screen. */
export function spanBetween(fromIso: string, toIso: string): string {
  const days = Math.abs(daysBetween(new Date(fromIso), new Date(toIso)));
  if (days === 0) return 'Same day';
  if (days === 1) return '1 day apart';
  if (days < 14) return `${days} days apart`;
  if (days < 60) return `${Math.round(days / 7)} weeks apart`;
  return `${Math.round(days / 30.44)} months apart`;
}

export interface VideoLike {
  id: number;
  recordedAt: string;
}

/** Newest first. */
export function sortVideos<V extends VideoLike>(videos: V[]): V[] {
  return [...videos].sort((a, b) => b.recordedAt.localeCompare(a.recordedAt) || b.id - a.id);
}

/** The pair the compare screen opens with: the first video ("before") and the latest ("now"). */
export function defaultComparePair<V extends VideoLike>(videos: V[]): { before: V; after: V } | null {
  if (videos.length < 2) return null;
  const sorted = sortVideos(videos);
  return { before: sorted[sorted.length - 1], after: sorted[0] };
}

/** Groups videos (newest first) under month headings such as "November 2026". */
export function groupByMonth<V extends VideoLike>(videos: V[]): { title: string; videos: V[] }[] {
  const groups: { title: string; videos: V[] }[] = [];
  for (const v of sortVideos(videos)) {
    const d = new Date(v.recordedAt);
    const title = d.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
    const last = groups[groups.length - 1];
    if (last && last.title === title) last.videos.push(v);
    else groups.push({ title, videos: [v] });
  }
  return groups;
}

/** Only http(s) links are opened, so a typo or a crafted link can't start another app. */
export function isWebUrl(url: string): boolean {
  try {
    const u = new URL(url.trim());
    return (u.protocol === 'https:' || u.protocol === 'http:') && !!u.hostname && u.hostname.includes('.');
  } catch {
    return false;
  }
}

/** File name for a new video: progress_<skill>_<timestamp>.mp4, safe for backups. */
export function videoBaseName(skillId: number, at: Date = new Date()): string {
  return `progress_${skillId}_${at.toISOString().replace(/[:.]/g, '-')}`;
}

/** Splits a typed list of steps (one per line) into titles, dropping blanks and list markers. */
export function parseStepLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((l) => l.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').trim())
    .filter(Boolean);
}
