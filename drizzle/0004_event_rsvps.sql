CREATE TABLE `__new_events` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`category` text DEFAULT 'Community' NOT NULL,
	`description` text,
	`date` integer NOT NULL,
	`location` text NOT NULL,
	`status` text DEFAULT 'Draft' NOT NULL,
	`registrationType` text DEFAULT 'native' NOT NULL,
	`capacity` integer,
	`registrationUrl` text,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	CONSTRAINT "events_capacity_positive" CHECK("__new_events"."capacity" IS NULL OR "__new_events"."capacity" > 0)
);
--> statement-breakpoint
INSERT INTO `__new_events`("id", "title", "category", "description", "date", "location", "status", "registrationType", "capacity", "registrationUrl", "createdAt", "updatedAt")
SELECT "id", "title", "category", "description", "date", "location", "status",
	CASE WHEN "registrationUrl" IS NOT NULL AND trim("registrationUrl") <> '' THEN 'external' ELSE 'none' END,
	NULL, "registrationUrl", "createdAt", "updatedAt"
FROM `events`;
--> statement-breakpoint
DROP TABLE `events`;
--> statement-breakpoint
ALTER TABLE `__new_events` RENAME TO `events`;
--> statement-breakpoint
CREATE TABLE `event_rsvp_rate_limit` (
	`keyHash` text PRIMARY KEY NOT NULL,
	`windowStartedAt` integer NOT NULL,
	`attempts` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `event_rsvps` (
	`id` text PRIMARY KEY NOT NULL,
	`eventId` text NOT NULL,
	`userId` text,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`status` text DEFAULT 'confirmed' NOT NULL,
	`cancellationTokenHash` text,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	FOREIGN KEY (`eventId`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `event_rsvps_eventId_idx` ON `event_rsvps` (`eventId`);
--> statement-breakpoint
CREATE INDEX `event_rsvps_userId_idx` ON `event_rsvps` (`userId`);
--> statement-breakpoint
CREATE UNIQUE INDEX `event_rsvps_active_email_unique` ON `event_rsvps` (`eventId`, `email`) WHERE `status` = 'confirmed';
--> statement-breakpoint
CREATE TABLE `guest_rsvp_verification` (
	`id` text PRIMARY KEY NOT NULL,
	`eventId` text NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`tokenHash` text NOT NULL,
	`expiresAt` integer NOT NULL,
	`createdAt` integer NOT NULL,
	FOREIGN KEY (`eventId`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `guest_rsvp_verification_tokenHash_unique` ON `guest_rsvp_verification` (`tokenHash`);
--> statement-breakpoint
CREATE UNIQUE INDEX `guest_rsvp_verification_event_email_unique` ON `guest_rsvp_verification` (`eventId`, `email`);
--> statement-breakpoint
CREATE INDEX `guest_rsvp_verification_expiresAt_idx` ON `guest_rsvp_verification` (`expiresAt`);