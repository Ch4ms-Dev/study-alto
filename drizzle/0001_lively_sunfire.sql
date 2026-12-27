CREATE TABLE `accounts` (
	`id` text PRIMARY KEY NOT NULL,
	`username` text NOT NULL,
	`salt` text NOT NULL,
	`verifier` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `accounts_username_unique` ON `accounts` (`username`);--> statement-breakpoint
CREATE TABLE `limits` (
	`key` text PRIMARY KEY NOT NULL,
	`count` integer NOT NULL,
	`expires` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `reset_time` ON `limits` (`expires`);--> statement-breakpoint
CREATE TABLE `members` (
	`account` text PRIMARY KEY NOT NULL,
	`room` text NOT NULL,
	`alias` text NOT NULL,
	`host` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `room_alias` ON `members` (`room`,`alias`);--> statement-breakpoint
CREATE TABLE `sessions` (
	`digest` text PRIMARY KEY NOT NULL,
	`account` text NOT NULL,
	`binding` text NOT NULL,
	`expires` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `expires` ON `sessions` (`expires`);--> statement-breakpoint
CREATE INDEX `by_account` ON `sessions` (`account`);