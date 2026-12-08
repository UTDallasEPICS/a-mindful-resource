ALTER TABLE `events` ADD `category` text DEFAULT 'Community' NOT NULL;
--> statement-breakpoint
ALTER TABLE `events` RENAME COLUMN `eventbriteUrl` TO `registrationUrl`;