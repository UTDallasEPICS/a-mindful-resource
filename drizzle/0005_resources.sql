CREATE TABLE `resources` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`category` text NOT NULL,
	`description` text NOT NULL,
	`audience` text NOT NULL,
	`cost` text NOT NULL,
	`good_fit` text NOT NULL,
	`phone_number` text,
	`website` text,
	`city` text,
	`zip_code` text
);
