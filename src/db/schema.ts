import { sql } from 'drizzle-orm';
import { index, integer, sqliteTable, text, uniqueIndex } from 'drizzle-orm/sqlite-core';

const createdAt = () =>
  text('created_at')
    .notNull()
    .default(sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`);

/** One row: app settings. Created by the seed on first start. */
export const settings = sqliteTable('settings', {
  id: integer('id').primaryKey(),
  themePref: text('theme_pref', { enum: ['system', 'light', 'stone', 'dark', 'oled'] })
    .notNull()
    .default('system'),
  createdAt: createdAt(),
});

/**
 * A skill. `status` is where it sits: up next, the one in focus (at most one,
 * kept by setFocus in src/db/skills.ts) or mastered.
 */
export const skill = sqliteTable(
  'skill',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    /** Catalogue slug for built-in skills; null for the user's own. */
    slug: text('slug'),
    name: text('name').notNull(),
    category: text('category', { enum: ['pulling', 'pushing', 'legs', 'core', 'rope', 'inverted'] })
      .notNull()
      .default('core'),
    summary: text('summary').notNull().default(''),
    standard: text('standard').notNull().default(''),
    status: text('status', { enum: ['next', 'focus', 'mastered'] })
      .notNull()
      .default('next'),
    /** Order in the Up next list. */
    position: integer('position').notNull().default(0),
    focusedAt: text('focused_at'),
    masteredAt: text('mastered_at'),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex('skill_slug_idx').on(t.slug), index('skill_status_idx').on(t.status)],
);

/** A progression step towards a skill, easiest first. */
export const skillStep = sqliteTable(
  'skill_step',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    skillId: integer('skill_id')
      .notNull()
      .references(() => skill.id, { onDelete: 'cascade' }),
    position: integer('position').notNull(),
    title: text('title').notNull(),
    detail: text('detail').notNull().default(''),
    target: text('target').notNull().default(''),
    doneAt: text('done_at'),
  },
  (t) => [index('skill_step_skill_idx').on(t.skillId)],
);

/** A coaching guide for a skill (opened in the browser). */
export const skillLink = sqliteTable(
  'skill_link',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    skillId: integer('skill_id')
      .notNull()
      .references(() => skill.id, { onDelete: 'cascade' }),
    position: integer('position').notNull().default(0),
    title: text('title').notNull(),
    url: text('url').notNull(),
    source: text('source').notNull().default(''),
  },
  (t) => [index('skill_link_skill_idx').on(t.skillId)],
);

/**
 * A progress video. Files live in the document folder under videos/; only
 * relative paths are stored, so backups stay portable.
 */
export const progressVideo = sqliteTable(
  'progress_video',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    skillId: integer('skill_id')
      .notNull()
      .references(() => skill.id, { onDelete: 'cascade' }),
    /** The step being worked on when it was recorded, if any. */
    stepId: integer('step_id').references(() => skillStep.id, { onDelete: 'set null' }),
    path: text('path').notNull(),
    thumbPath: text('thumb_path'),
    durationMs: integer('duration_ms'),
    note: text('note').notNull().default(''),
    recordedAt: text('recorded_at').notNull(),
  },
  (t) => [index('progress_video_skill_idx').on(t.skillId, t.recordedAt)],
);

export type Settings = typeof settings.$inferSelect;
export type Skill = typeof skill.$inferSelect;
export type SkillStep = typeof skillStep.$inferSelect;
export type SkillLink = typeof skillLink.$inferSelect;
export type ProgressVideo = typeof progressVideo.$inferSelect;
export type SkillStatus = Skill['status'];
