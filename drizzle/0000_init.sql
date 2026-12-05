CREATE TABLE `progress_video` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`skill_id` integer NOT NULL,
	`step_id` integer,
	`path` text NOT NULL,
	`thumb_path` text,
	`duration_ms` integer,
	`note` text DEFAULT '' NOT NULL,
	`recorded_at` text NOT NULL,
	FOREIGN KEY (`skill_id`) REFERENCES `skill`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`step_id`) REFERENCES `skill_step`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `progress_video_skill_idx` ON `progress_video` (`skill_id`,`recorded_at`);--> statement-breakpoint
CREATE TABLE `settings` (
	`id` integer PRIMARY KEY NOT NULL,
	`theme_pref` text DEFAULT 'system' NOT NULL,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `skill` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`slug` text,
	`name` text NOT NULL,
	`category` text DEFAULT 'core' NOT NULL,
	`summary` text DEFAULT '' NOT NULL,
	`standard` text DEFAULT '' NOT NULL,
	`status` text DEFAULT 'next' NOT NULL,
	`position` integer DEFAULT 0 NOT NULL,
	`focused_at` text,
	`mastered_at` text,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `skill_slug_idx` ON `skill` (`slug`);--> statement-breakpoint
CREATE INDEX `skill_status_idx` ON `skill` (`status`);--> statement-breakpoint
CREATE TABLE `skill_link` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`skill_id` integer NOT NULL,
	`position` integer DEFAULT 0 NOT NULL,
	`title` text NOT NULL,
	`url` text NOT NULL,
	`source` text DEFAULT '' NOT NULL,
	FOREIGN KEY (`skill_id`) REFERENCES `skill`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `skill_link_skill_idx` ON `skill_link` (`skill_id`);--> statement-breakpoint
CREATE TABLE `skill_step` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`skill_id` integer NOT NULL,
	`position` integer NOT NULL,
	`title` text NOT NULL,
	`detail` text DEFAULT '' NOT NULL,
	`target` text DEFAULT '' NOT NULL,
	`done_at` text,
	FOREIGN KEY (`skill_id`) REFERENCES `skill`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `skill_step_skill_idx` ON `skill_step` (`skill_id`);