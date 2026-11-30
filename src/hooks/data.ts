/**
 * Live reads. Every hook re-renders when the tables it reads change
 * (useLiveQuery with enableChangeListener in src/db/client.ts).
 */

import { asc, desc, eq } from 'drizzle-orm';
import { useLiveQuery } from 'drizzle-orm/expo-sqlite';
import { useMemo } from 'react';

import { db } from '@/db/client';
import { progressVideo, settings, skill, skillLink, skillStep, type Skill, type SkillStep } from '@/db/schema';
import { stepProgress, type StepProgress } from '@/lib/skills';

export function useSettings() {
  const { data, updatedAt } = useLiveQuery(db.select().from(settings).where(eq(settings.id, 1)));
  return { settings: data?.[0] ?? null, loaded: updatedAt !== undefined };
}

export interface SkillWithProgress extends Skill {
  progress: StepProgress<SkillStep>;
  videoCount: number;
}

/** Every skill with its step progress and video count. */
export function useSkills() {
  const skills = useLiveQuery(db.select().from(skill).orderBy(asc(skill.position), asc(skill.id)));
  const steps = useLiveQuery(db.select().from(skillStep));
  const videos = useLiveQuery(db.select({ skillId: progressVideo.skillId }).from(progressVideo));
  const list = useMemo<SkillWithProgress[]>(() => {
    const bySkill = new Map<number, SkillStep[]>();
    for (const s of steps.data ?? []) bySkill.set(s.skillId, [...(bySkill.get(s.skillId) ?? []), s]);
    const counts = new Map<number, number>();
    for (const v of videos.data ?? []) counts.set(v.skillId, (counts.get(v.skillId) ?? 0) + 1);
    return (skills.data ?? []).map((s) => ({
      ...s,
      progress: stepProgress(bySkill.get(s.id) ?? []),
      videoCount: counts.get(s.id) ?? 0,
    }));
  }, [skills.data, steps.data, videos.data]);
  return { skills: list, loaded: skills.updatedAt !== undefined };
}

/** Skills split into the three lists, mastered newest first. */
export function useSkillGroups() {
  const { skills, loaded } = useSkills();
  return useMemo(
    () => ({
      loaded,
      focus: skills.find((s) => s.status === 'focus') ?? null,
      next: skills.filter((s) => s.status === 'next'),
      mastered: skills
        .filter((s) => s.status === 'mastered')
        .sort((a, b) => (b.masteredAt ?? '').localeCompare(a.masteredAt ?? '')),
    }),
    [skills, loaded],
  );
}

export function useSkill(id: number) {
  const { data, updatedAt } = useLiveQuery(db.select().from(skill).where(eq(skill.id, id)), [id]);
  return { skill: data?.[0] ?? null, loaded: updatedAt !== undefined };
}

export function useSteps(skillId: number) {
  const { data } = useLiveQuery(
    db.select().from(skillStep).where(eq(skillStep.skillId, skillId)).orderBy(asc(skillStep.position)),
    [skillId],
  );
  return data ?? [];
}

export function useLinks(skillId: number) {
  const { data } = useLiveQuery(
    db.select().from(skillLink).where(eq(skillLink.skillId, skillId)).orderBy(asc(skillLink.position)),
    [skillId],
  );
  return data ?? [];
}

/** A skill's videos, newest first. */
export function useVideos(skillId: number) {
  const { data } = useLiveQuery(
    db
      .select()
      .from(progressVideo)
      .where(eq(progressVideo.skillId, skillId))
      .orderBy(desc(progressVideo.recordedAt), desc(progressVideo.id)),
    [skillId],
  );
  return data ?? [];
}

/** Every video with its skill's name, newest first (the Videos tab). */
export function useAllVideos() {
  const { data } = useLiveQuery(
    db
      .select({ video: progressVideo, skillName: skill.name, skillStatus: skill.status })
      .from(progressVideo)
      .innerJoin(skill, eq(skill.id, progressVideo.skillId))
      .orderBy(desc(progressVideo.recordedAt), desc(progressVideo.id)),
  );
  return data ?? [];
}

export function useVideo(id: number) {
  const { data, updatedAt } = useLiveQuery(db.select().from(progressVideo).where(eq(progressVideo.id, id)), [id]);
  return { video: data?.[0] ?? null, loaded: updatedAt !== undefined };
}
