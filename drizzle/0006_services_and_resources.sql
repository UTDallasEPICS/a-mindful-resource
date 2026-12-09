CREATE TABLE `location` (
	`id` text PRIMARY KEY NOT NULL,
	`location` text NOT NULL,
	`serviceId` text NOT NULL,
	FOREIGN KEY (`serviceId`) REFERENCES `services`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `location_serviceId_idx` ON `location` (`serviceId`);--> statement-breakpoint
CREATE TABLE `services` (
	`id` text PRIMARY KEY NOT NULL,
	`phoneNumber` text(10),
	`name` text NOT NULL,
	`URL` text,
	`email` text,
	`description` text NOT NULL,
	`operatingHours` text DEFAULT 'Call for hours' NOT NULL,
	`license_credentials` text DEFAULT 'Organization' NOT NULL,
	`availability` text DEFAULT 'yes' NOT NULL,
	`insuranceAccepted` integer DEFAULT false,
	`lowCost` integer DEFAULT false,
	`virtual` integer DEFAULT false,
	CONSTRAINT "services_phone_digits_check" CHECK("services"."phoneNumber" IS NULL OR (length("services"."phoneNumber") = 10 AND "services"."phoneNumber" GLOB '[0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9]'))
);
--> statement-breakpoint
CREATE TABLE `specialty` (
	`id` text PRIMARY KEY NOT NULL,
	`serviceId` text NOT NULL,
	`race` integer DEFAULT false,
	`gender` integer DEFAULT false,
	`lgbtq` integer DEFAULT false,
	`youth` integer DEFAULT false,
	`adult` integer DEFAULT false,
	`anxiety` integer DEFAULT false,
	`trauma` integer DEFAULT false,
	`couplesCounseling` integer DEFAULT false,
	FOREIGN KEY (`serviceId`) REFERENCES `services`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `specialty_serviceId_idx` ON `specialty` (`serviceId`);