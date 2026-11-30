/**
 * First start, and every start after an update: makes the settings row and
 * adds any catalogue skill the phone doesn't have yet (by slug). Skills the
 * user already has are left exactly as they are.
 */

import { max } from 'drizzle-orm';

import { CATALOG } from '@/lib/catalog';
import { skillsToSeed } from '@/lib/skills';

import { db } from './client';
import { settings, skill, skillLink, skillStep } from './schema';

export async function seedCatalog(): Promise<void> {
  await db.insert(settings).values({ id: 1 }).onConflictDoNothing();

  const existing = await db.select({ slug: skill.slug }).from(skill);
  const [{ last }] = await db.select({ last: max(skill.position) }).from(skill);
  const toAdd = skillsToSeed(
    CATALOG,
    existing.map((r) => r.slug),
    last ?? 0,
  );
  if (toAdd.length === 0) return;

  await db.transaction(async (tx) => {
    for (const { skill: s, position } of toAdd) {
      const [row] = await tx
        .insert(skill)
        .values({
          slug: s.slug,
          name: s.name,
          category: s.category,
          summary: s.summary,
          standard: s.standard,
          position,
        })
        .returning({ id: skill.id });
      await tx.insert(skillStep).values(
        s.steps.map((st, i) => ({ skillId: row.id, position: i, title: st.title, detail: st.detail, target: st.target })),
      );
      await tx
        .insert(skillLink)
        .values(s.links.map((l, i) => ({ skillId: row.id, position: i, title: l.title, url: l.url, source: l.source })));
    }
  });
}
