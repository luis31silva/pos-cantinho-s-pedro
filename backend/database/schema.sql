-- ============================================
-- POS Cantinho S. Pedro - Estrutura da BD
-- Correr no phpMyAdmin do InfinityFree
-- ============================================

CREATE TABLE IF NOT EXISTS `users` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(255) NOT NULL,
    `pin` VARCHAR(6) NOT NULL,
    `created_at` TIMESTAMP NULL,
    `updated_at` TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `personal_access_tokens` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `tokenable_type` VARCHAR(255) NOT NULL,
    `tokenable_id` BIGINT UNSIGNED NOT NULL,
    `name` VARCHAR(255) NOT NULL,
    `token` VARCHAR(64) NOT NULL,
    `abilities` TEXT NULL,
    `last_used_at` TIMESTAMP NULL,
    `expires_at` TIMESTAMP NULL,
    `created_at` TIMESTAMP NULL,
    `updated_at` TIMESTAMP NULL,
    UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
    KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`, `tokenable_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `tables` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(255) NOT NULL,
    `status` ENUM('free', 'occupied') NOT NULL DEFAULT 'free',
    `is_temporary` TINYINT(1) NOT NULL DEFAULT 0,
    `created_at` TIMESTAMP NULL,
    `updated_at` TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `products` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(255) NOT NULL,
    `price` DECIMAL(8,2) NOT NULL,
    `category` VARCHAR(255) NOT NULL DEFAULT 'Geral',
    `created_at` TIMESTAMP NULL,
    `updated_at` TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `orders` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `table_id` BIGINT UNSIGNED NOT NULL,
    `status` ENUM('open', 'closed') NOT NULL DEFAULT 'open',
    `created_at` TIMESTAMP NULL,
    `updated_at` TIMESTAMP NULL,
    FOREIGN KEY (`table_id`) REFERENCES `tables`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `order_items` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `order_id` BIGINT UNSIGNED NOT NULL,
    `product_id` BIGINT UNSIGNED NOT NULL,
    `quantity` INT NOT NULL DEFAULT 1,
    `unit_price` DECIMAL(8,2) NOT NULL,
    `created_at` TIMESTAMP NULL,
    `updated_at` TIMESTAMP NULL,
    FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`product_id`) REFERENCES `products`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabela de migrations do Laravel (necessária)
CREATE TABLE IF NOT EXISTS `migrations` (
    `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `migration` VARCHAR(255) NOT NULL,
    `batch` INT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `migrations` (`migration`, `batch`) VALUES
('0001_01_01_000000_create_users_table', 1),
('0001_01_01_000003_create_tables_table', 1),
('0001_01_01_000004_create_products_table', 1),
('0001_01_01_000005_create_orders_table', 1),
('0001_01_01_000006_create_order_items_table', 1);

-- ============================================
-- Dados iniciais
-- ============================================

INSERT INTO `users` (`name`, `pin`, `created_at`, `updated_at`) VALUES
('Admin', '1234', NOW(), NOW());

INSERT INTO `tables` (`name`, `status`, `is_temporary`, `created_at`, `updated_at`) VALUES
('Mesa 1', 'free', 0, NOW(), NOW()),
('Mesa 2', 'free', 0, NOW(), NOW()),
('Mesa 3', 'free', 0, NOW(), NOW()),
('Mesa 4', 'free', 0, NOW(), NOW()),
('Mesa 5', 'free', 0, NOW(), NOW()),
('Mesa 6', 'free', 0, NOW(), NOW());

INSERT INTO `products` (`name`, `price`, `category`, `created_at`, `updated_at`) VALUES
('Água 0.5L', 1.00, 'Bebidas', NOW(), NOW()),
('Água 1.5L', 1.50, 'Bebidas', NOW(), NOW()),
('Coca-Cola', 1.80, 'Bebidas', NOW(), NOW()),
('Sumol', 1.80, 'Bebidas', NOW(), NOW()),
('Cerveja Imperial', 1.50, 'Bebidas', NOW(), NOW()),
('Vinho Tinto (copo)', 2.00, 'Bebidas', NOW(), NOW()),
('Vinho Branco (copo)', 2.00, 'Bebidas', NOW(), NOW()),
('Café', 0.80, 'Bebidas', NOW(), NOW()),
('Pão e Manteiga', 1.50, 'Entradas', NOW(), NOW()),
('Azeitonas', 2.50, 'Entradas', NOW(), NOW()),
('Queijo e Presunto', 5.00, 'Entradas', NOW(), NOW()),
('Bacalhau à Brás', 12.00, 'Pratos', NOW(), NOW()),
('Bife à Café', 11.00, 'Pratos', NOW(), NOW()),
('Frango Grelhado', 9.00, 'Pratos', NOW(), NOW()),
('Prego no Prato', 8.50, 'Pratos', NOW(), NOW()),
('Sardinha Assada', 10.00, 'Pratos', NOW(), NOW()),
('Pudim', 3.00, 'Sobremesas', NOW(), NOW()),
('Mousse Chocolate', 3.50, 'Sobremesas', NOW(), NOW()),
('Fruta da Época', 2.50, 'Sobremesas', NOW(), NOW());
