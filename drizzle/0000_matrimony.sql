CREATE TABLE `matrimony_answers` (
	`profile_id` int unsigned NOT NULL,
	`test` enum('personality','compatibility') NOT NULL,
	`question_id` tinyint unsigned NOT NULL,
	`option_id` tinyint unsigned NOT NULL,
	CONSTRAINT `matrimony_answers_pk` PRIMARY KEY(`profile_id`,`test`,`question_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
--> statement-breakpoint
CREATE TABLE `matrimony_dealbreakers` (
	`profile_id` int unsigned NOT NULL,
	`question_id` tinyint unsigned NOT NULL,
	`option_id` tinyint unsigned NOT NULL,
	CONSTRAINT `matrimony_dealbreakers_pk` PRIMARY KEY(`profile_id`,`question_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
--> statement-breakpoint
CREATE TABLE `matrimony_documents` (
	`id` int unsigned AUTO_INCREMENT NOT NULL,
	`profile_id` int unsigned NOT NULL,
	`kind` enum('id','church') NOT NULL,
	`name` varchar(160) NOT NULL,
	`mime` varchar(60) NOT NULL,
	`data` mediumblob NOT NULL,
	`created_at` datetime NOT NULL,
	CONSTRAINT `matrimony_documents_id` PRIMARY KEY(`id`),
	CONSTRAINT `matrimony_documents_kind` UNIQUE(`profile_id`,`kind`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
--> statement-breakpoint
CREATE TABLE `matrimony_memberships` (
	`id` int unsigned AUTO_INCREMENT NOT NULL,
	`profile_id` int unsigned NOT NULL,
	`plan` enum('3m','6m','12m') NOT NULL,
	`amount` int unsigned NOT NULL,
	`currency` char(3) NOT NULL DEFAULT 'INR',
	`method` varchar(30) NOT NULL DEFAULT '',
	`provider` varchar(30) NOT NULL DEFAULT 'preview',
	`payment_id` varchar(100),
	`paid_by_user_id` int unsigned,
	`paid_by_name` varchar(130) NOT NULL,
	`paid_at` datetime NOT NULL,
	`starts_at` datetime NOT NULL,
	`ends_at` datetime NOT NULL,
	CONSTRAINT `matrimony_memberships_id` PRIMARY KEY(`id`),
	CONSTRAINT `matrimony_memberships_payment` UNIQUE(`payment_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
--> statement-breakpoint
CREATE TABLE `matrimony_messages` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`request_id` int unsigned NOT NULL,
	`sender_id` int unsigned NOT NULL,
	`body` varchar(2000) NOT NULL,
	`created_at` datetime NOT NULL,
	`read_at` datetime,
	CONSTRAINT `matrimony_messages_id` PRIMARY KEY(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
--> statement-breakpoint
CREATE TABLE `matrimony_parents` (
	`id` int unsigned AUTO_INCREMENT NOT NULL,
	`profile_id` int unsigned NOT NULL,
	`user_id` int unsigned,
	`name` varchar(130) NOT NULL,
	`relation` enum('Mother','Father','Guardian') NOT NULL,
	`email` varchar(190) NOT NULL,
	`invite_code` varchar(40),
	`created_at` datetime NOT NULL,
	CONSTRAINT `matrimony_parents_id` PRIMARY KEY(`id`),
	CONSTRAINT `matrimony_parents_user` UNIQUE(`user_id`),
	CONSTRAINT `matrimony_parents_invite` UNIQUE(`invite_code`),
	CONSTRAINT `matrimony_parents_email` UNIQUE(`profile_id`,`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
--> statement-breakpoint
CREATE TABLE `matrimony_photos` (
	`id` int unsigned AUTO_INCREMENT NOT NULL,
	`profile_id` int unsigned NOT NULL,
	`file` varchar(200) NOT NULL,
	`thumb` varchar(200) NOT NULL,
	`is_main` boolean NOT NULL DEFAULT false,
	`created_at` datetime NOT NULL,
	CONSTRAINT `matrimony_photos_id` PRIMARY KEY(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
--> statement-breakpoint
CREATE TABLE `matrimony_profiles` (
	`id` int unsigned AUTO_INCREMENT NOT NULL,
	`public_id` char(12) NOT NULL,
	`user_id` int unsigned,
	`started_by` enum('parent','individual') NOT NULL,
	`first_name` varchar(60) NOT NULL DEFAULT '',
	`last_name` varchar(60) NOT NULL DEFAULT '',
	`gender` enum('woman','man'),
	`dob` date,
	`height_cm` smallint unsigned,
	`denomination` varchar(60) NOT NULL DEFAULT '',
	`church` varchar(120) NOT NULL DEFAULT '',
	`city` varchar(80) NOT NULL DEFAULT '',
	`state` varchar(60) NOT NULL DEFAULT '',
	`mother_tongue` varchar(40) NOT NULL DEFAULT '',
	`education` varchar(60) NOT NULL DEFAULT '',
	`profession` varchar(100) NOT NULL DEFAULT '',
	`employer` varchar(120) NOT NULL DEFAULT '',
	`about` varchar(600) NOT NULL DEFAULT '',
	`family` varchar(400) NOT NULL DEFAULT '',
	`interests` varchar(200) NOT NULL DEFAULT '',
	`details_at` datetime,
	`invite_code` varchar(40),
	`personality_type` char(4),
	`compatibility_points` char(25),
	`verification` enum('unverified','pending','changes','verified') NOT NULL DEFAULT 'unverified',
	`verification_note` varchar(400) NOT NULL DEFAULT '',
	`submitted_at` datetime,
	`reviewed_at` datetime,
	`reviewed_by` int unsigned,
	`created_at` datetime NOT NULL,
	CONSTRAINT `matrimony_profiles_id` PRIMARY KEY(`id`),
	CONSTRAINT `matrimony_profiles_public_id` UNIQUE(`public_id`),
	CONSTRAINT `matrimony_profiles_user` UNIQUE(`user_id`),
	CONSTRAINT `matrimony_profiles_invite` UNIQUE(`invite_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
--> statement-breakpoint
CREATE TABLE `matrimony_requests` (
	`id` int unsigned AUTO_INCREMENT NOT NULL,
	`sender_id` int unsigned NOT NULL,
	`receiver_id` int unsigned NOT NULL,
	`low_id` int unsigned NOT NULL,
	`high_id` int unsigned NOT NULL,
	`open` tinyint unsigned DEFAULT 1,
	`status` enum('pending','accepted','declined','withdrawn','ended') NOT NULL DEFAULT 'pending',
	`note` varchar(300) NOT NULL DEFAULT '',
	`created_at` datetime NOT NULL,
	`answered_at` datetime,
	`closed_at` datetime,
	CONSTRAINT `matrimony_requests_id` PRIMARY KEY(`id`),
	CONSTRAINT `matrimony_requests_pair` UNIQUE(`low_id`,`high_id`,`open`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
--> statement-breakpoint
CREATE TABLE `matrimony_sessions` (
	`id` char(64) NOT NULL,
	`user_id` int unsigned NOT NULL,
	`expires_at` datetime NOT NULL,
	`created_at` datetime NOT NULL,
	CONSTRAINT `matrimony_sessions_id` PRIMARY KEY(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
--> statement-breakpoint
CREATE TABLE `matrimony_shortlists` (
	`profile_id` int unsigned NOT NULL,
	`target_id` int unsigned NOT NULL,
	`side` enum('individual','parent') NOT NULL,
	`created_at` datetime NOT NULL,
	CONSTRAINT `matrimony_shortlists_pk` PRIMARY KEY(`profile_id`,`target_id`,`side`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
--> statement-breakpoint
CREATE TABLE `matrimony_users` (
	`id` int unsigned AUTO_INCREMENT NOT NULL,
	`role` enum('individual','parent','admin') NOT NULL,
	`name` varchar(130) NOT NULL,
	`email` varchar(190) NOT NULL,
	`phone` varchar(30) NOT NULL DEFAULT '',
	`password_hash` varchar(255) NOT NULL,
	`failed_logins` tinyint unsigned NOT NULL DEFAULT 0,
	`locked_until` datetime,
	`created_at` datetime NOT NULL,
	CONSTRAINT `matrimony_users_id` PRIMARY KEY(`id`),
	CONSTRAINT `matrimony_users_email` UNIQUE(`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
--> statement-breakpoint
ALTER TABLE `matrimony_answers` ADD CONSTRAINT `matrimony_answers_profile_id_matrimony_profiles_id_fk` FOREIGN KEY (`profile_id`) REFERENCES `matrimony_profiles`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `matrimony_dealbreakers` ADD CONSTRAINT `matrimony_dealbreakers_profile_id_matrimony_profiles_id_fk` FOREIGN KEY (`profile_id`) REFERENCES `matrimony_profiles`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `matrimony_documents` ADD CONSTRAINT `matrimony_documents_profile_id_matrimony_profiles_id_fk` FOREIGN KEY (`profile_id`) REFERENCES `matrimony_profiles`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `matrimony_memberships` ADD CONSTRAINT `matrimony_memberships_profile_id_matrimony_profiles_id_fk` FOREIGN KEY (`profile_id`) REFERENCES `matrimony_profiles`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `matrimony_memberships` ADD CONSTRAINT `matrimony_memberships_paid_by_user_id_matrimony_users_id_fk` FOREIGN KEY (`paid_by_user_id`) REFERENCES `matrimony_users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `matrimony_messages` ADD CONSTRAINT `matrimony_messages_request_id_matrimony_requests_id_fk` FOREIGN KEY (`request_id`) REFERENCES `matrimony_requests`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `matrimony_messages` ADD CONSTRAINT `matrimony_messages_sender_id_matrimony_profiles_id_fk` FOREIGN KEY (`sender_id`) REFERENCES `matrimony_profiles`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `matrimony_parents` ADD CONSTRAINT `matrimony_parents_profile_id_matrimony_profiles_id_fk` FOREIGN KEY (`profile_id`) REFERENCES `matrimony_profiles`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `matrimony_parents` ADD CONSTRAINT `matrimony_parents_user_id_matrimony_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `matrimony_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `matrimony_photos` ADD CONSTRAINT `matrimony_photos_profile_id_matrimony_profiles_id_fk` FOREIGN KEY (`profile_id`) REFERENCES `matrimony_profiles`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `matrimony_profiles` ADD CONSTRAINT `matrimony_profiles_user_id_matrimony_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `matrimony_users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `matrimony_profiles` ADD CONSTRAINT `matrimony_profiles_reviewed_by_matrimony_users_id_fk` FOREIGN KEY (`reviewed_by`) REFERENCES `matrimony_users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `matrimony_requests` ADD CONSTRAINT `matrimony_requests_sender_id_matrimony_profiles_id_fk` FOREIGN KEY (`sender_id`) REFERENCES `matrimony_profiles`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `matrimony_requests` ADD CONSTRAINT `matrimony_requests_receiver_id_matrimony_profiles_id_fk` FOREIGN KEY (`receiver_id`) REFERENCES `matrimony_profiles`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `matrimony_sessions` ADD CONSTRAINT `matrimony_sessions_user_id_matrimony_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `matrimony_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `matrimony_shortlists` ADD CONSTRAINT `matrimony_shortlists_profile_id_matrimony_profiles_id_fk` FOREIGN KEY (`profile_id`) REFERENCES `matrimony_profiles`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `matrimony_shortlists` ADD CONSTRAINT `matrimony_shortlists_target_id_matrimony_profiles_id_fk` FOREIGN KEY (`target_id`) REFERENCES `matrimony_profiles`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `matrimony_memberships_profile` ON `matrimony_memberships` (`profile_id`,`ends_at`);--> statement-breakpoint
CREATE INDEX `matrimony_messages_thread` ON `matrimony_messages` (`request_id`,`id`);--> statement-breakpoint
CREATE INDEX `matrimony_photos_profile` ON `matrimony_photos` (`profile_id`);--> statement-breakpoint
CREATE INDEX `matrimony_profiles_gender` ON `matrimony_profiles` (`gender`);--> statement-breakpoint
CREATE INDEX `matrimony_profiles_verification` ON `matrimony_profiles` (`verification`);--> statement-breakpoint
CREATE INDEX `matrimony_requests_sender` ON `matrimony_requests` (`sender_id`,`open`);--> statement-breakpoint
CREATE INDEX `matrimony_requests_receiver` ON `matrimony_requests` (`receiver_id`,`open`);--> statement-breakpoint
CREATE INDEX `matrimony_sessions_expires` ON `matrimony_sessions` (`expires_at`);