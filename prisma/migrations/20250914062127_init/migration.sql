-- CreateTable
CREATE TABLE `abook` (
    `ab_id` INTEGER NOT NULL AUTO_INCREMENT,
    `ab_name` VARCHAR(255) NULL,
    `ab_email` VARCHAR(255) NULL,
    `ab_mobile` VARCHAR(255) NULL,
    `ab_birthday` DATE NULL,
    `ab_address` VARCHAR(255) NULL,
    `ab_created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `ab_email`(`ab_email`),
    PRIMARY KEY (`ab_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `menuitem` (
    `menu_id` INTEGER NOT NULL AUTO_INCREMENT,
    `menu_name` VARCHAR(255) NULL,
    `menu_price` DECIMAL(10, 2) NULL,
    `order_id` INTEGER NULL,

    PRIMARY KEY (`menu_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `orders` (
    `od_id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NULL,
    `quantity` INTEGER NULL,
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    PRIMARY KEY (`od_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `users` (
    `us_id` INTEGER NOT NULL AUTO_INCREMENT,
    `us_name` VARCHAR(255) NULL,
    `us_email` VARCHAR(255) NULL,
    `us_password` VARCHAR(255) NULL,
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `us_email`(`us_email`),
    PRIMARY KEY (`us_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `menuitem` ADD CONSTRAINT `menuitem_order_id_fkey` FOREIGN KEY (`order_id`) REFERENCES `orders`(`od_id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `orders` ADD CONSTRAINT `orders_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`us_id`) ON DELETE SET NULL ON UPDATE CASCADE;
