/** Writes for skills and their steps. Reads go through the live hooks in src/hooks/data.ts. */

import { and, eq, gte, isNull, lt, max, ne } from 'drizzle-orm';

import type { SkillCategory } from '@/lib/catalog';

import { db } from './client';
import { progressVideo, settings, skill, skillLink, skillStep, type Settings } from './schema';
import { deleteVideoFiles } from './videos';

const now = () => new Date().toISOString();

/**
 * Makes one skill the focus. Whatever was in focus goes back to the top of
 * Up next, so there is only ever one.
 */
export async function setFocus(skillId: number): Promise<void> {
  await db.transaction(async (tx) => {
    await tx
      .update(skill)
      .set({ status: 'next', position: 0, focusedAt: null })
      .where(and(eq(skill.status, 'focus'), ne(skill.id, skillId)));
    await tx.update(skill).set({ status: 'focus', focusedAt: now(), masteredAt: null }).where(eq(skill.id, skillId));
  });
}

/** Ticks a skill off. It keeps its steps and videos. */
export async function markMastered(skillId: number): Promise<void> {
  await db.update(skill).set({ status: 'mastered', masteredAt: now() }).where(eq(skill.id, skillId));
}

/** Puts a skill back in Up next (from focus or mastered), at the end of the list. */
export async function moveToUpNext(skillId: number): Promise<void> {
  const [{ last }] = await db.select({ last: max(skill.position) }).from(skill);
  await db
    .update(skill)
    .set({ status: 'next', focusedAt: null, masteredAt: null, position: (last ?? 0) + 1 })
    .where(eq(skill.id, skillId));
}

/** Moves a skill to the top of Up next. */
export async function moveToTop(skillId: number): Promise<void> {
  const rows = await db.select({ id: skill.id }).from(skill).where(eq(skill.status, 'next')).orderBy(skill.position);
  const order = [skillId, ...rows.map((r) => r.id).filter((id) => id !== skillId)];
  await db.transaction(async (tx) => {
    for (let i = 0; i < order.length; i++) {
      await tx.update(skill).set({ position: i + 1 }).where(eq(skill.id, order[i]));
    }
  });
}

export async function setStepDone(stepId: number, done: boolean): Promise<void> {
  await db
    .update(skillStep)
    .set({ doneAt: done ? now() : null })
    .where(eq(skillStep.id, stepId));
}

/**
 * The result of the starting test: every step before `position` is ticked
 * off (keeping the date of any already ticked) and the rest are cleared, so
 * the step at `position` becomes "Now".
 */
export async function setStartingStep(skillId: number, position: number): Promise<void> {
  await db.transaction(async (tx) => {
    await tx
      .update(skillStep)
      .set({ doneAt: now() })
      .where(and(eq(skillStep.skillId, skillId), lt(skillStep.position, position), isNull(skillStep.doneAt)));
    await tx
      .update(skillStep)
      .set({ doneAt: null })
      .where(and(eq(skillStep.skillId, skillId), gte(skillStep.position, position)));
  });
}

export interface NewSkill {
  name: string;
  category: SkillCategory;
  summary: string;
  standard: string;
  steps: string[];
}

/** Adds the user's own skill to the end of Up next. Returns its id. */
export async function addSkill(input: NewSkill): Promise<number> {
  const [{ last }] = await db.select({ last: max(skill.position) }).from(skill);
  return db.transaction(async (tx) => {
    const [row] = await tx
      .insert(skill)
      .values({
        name: input.name.trim(),
        category: input.category,
        summary: input.summary.trim(),
        standard: input.standard.trim(),
        position: (last ?? 0) + 1,
      })
      .returning({ id: skill.id });
    if (input.steps.length > 0) {
      await tx
        .insert(skillStep)
        .values(input.steps.map((title, i) => ({ skillId: row.id, position: i, title, detail: '', target: '' })));
    }
    return row.id;
  });
}

/** Adds a step to the end of a skill's list. */
export async function addStep(skillId: number, title: string, target = ''): Promise<void> {
  const [{ last }] = await db
    .select({ last: max(skillStep.position) })
    .from(skillStep)
    .where(eq(skillStep.skillId, skillId));
  await db.insert(skillStep).values({ skillId, position: (last ?? -1) + 1, title: title.trim(), target: target.trim() });
}

export async function deleteStep(stepId: number): Promise<void> {
  await db.delete(skillStep).where(eq(skillStep.id, stepId));
}

export async function addLink(skillId: number, title: string, url: string): Promise<void> {
  const [{ last }] = await db
    .select({ last: max(skillLink.position) })
    .from(skillLink)
    .where(eq(skillLink.skillId, skillId));
  await db.insert(skillLink).values({ skillId, position: (last ?? -1) + 1, title: title.trim(), url: url.trim(), source: 'Added by you' });
}

export async function deleteLink(linkId: number): Promise<void> {
  await db.delete(skillLink).where(eq(skillLink.id, linkId));
}

/** Deletes a skill with its steps, links and videos (files too). */
export async function deleteSkill(skillId: number): Promise<void> {
  const videos = await db.select().from(progressVideo).where(eq(progressVideo.skillId, skillId));
  await db.delete(skill).where(eq(skill.id, skillId));
  deleteVideoFiles(...videos.flatMap((v) => [v.path, v.thumbPath]));
}

export async function setThemePref(themePref: Settings['themePref']): Promise<void> {
  await db.update(settings).set({ themePref }).where(eq(settings.id, 1));
}
