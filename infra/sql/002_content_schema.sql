SET NAMES utf8mb4;

USE `fengyun`;

CREATE TABLE `pages` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `page_key` VARCHAR(100) NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `page_type` ENUM('system','custom','landing','listing','detail') NOT NULL DEFAULT 'custom',
  `path` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) DEFAULT NULL,
  `title` VARCHAR(255) NOT NULL,
  `subtitle` VARCHAR(255) DEFAULT NULL,
  `summary` VARCHAR(500) DEFAULT NULL,
  `seo_title` VARCHAR(255) DEFAULT NULL,
  `seo_description` VARCHAR(500) DEFAULT NULL,
  `seo_keywords` VARCHAR(255) DEFAULT NULL,
  `hero_image_asset_id` BIGINT UNSIGNED DEFAULT NULL,
  `status` ENUM('draft','published','archived') NOT NULL DEFAULT 'draft',
  `published_at` DATETIME DEFAULT NULL,
  `created_by` BIGINT UNSIGNED DEFAULT NULL,
  `updated_by` BIGINT UNSIGNED DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted_at` DATETIME DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_pages_page_key` (`page_key`),
  UNIQUE KEY `uk_pages_path` (`path`),
  UNIQUE KEY `uk_pages_slug` (`slug`),
  KEY `idx_pages_status_published_at` (`status`, `published_at`),
  KEY `idx_pages_created_by` (`created_by`),
  KEY `idx_pages_updated_by` (`updated_by`),
  CONSTRAINT `fk_pages_hero_image_asset_id` FOREIGN KEY (`hero_image_asset_id`) REFERENCES `media_assets` (`id`),
  CONSTRAINT `fk_pages_created_by` FOREIGN KEY (`created_by`) REFERENCES `admin_users` (`id`),
  CONSTRAINT `fk_pages_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `admin_users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `page_sections` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `page_id` BIGINT UNSIGNED NOT NULL,
  `section_key` VARCHAR(100) NOT NULL,
  `section_name` VARCHAR(150) NOT NULL,
  `section_type` ENUM(
    'hero',
    'rich_text',
    'stats',
    'milestones',
    'article_list',
    'gallery',
    'video_list',
    'member_list',
    'lead_form',
    'cta',
    'custom'
  ) NOT NULL DEFAULT 'custom',
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `props_json` JSON DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_page_sections_page_section_key` (`page_id`, `section_key`),
  KEY `idx_page_sections_page_sort` (`page_id`, `sort_order`),
  CONSTRAINT `fk_page_sections_page_id` FOREIGN KEY (`page_id`) REFERENCES `pages` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `navigation_items` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `parent_id` BIGINT UNSIGNED DEFAULT NULL,
  `page_id` BIGINT UNSIGNED DEFAULT NULL,
  `title` VARCHAR(100) NOT NULL,
  `nav_type` ENUM('page','external','anchor') NOT NULL DEFAULT 'page',
  `path` VARCHAR(255) DEFAULT NULL,
  `external_url` VARCHAR(500) DEFAULT NULL,
  `anchor_target` VARCHAR(255) DEFAULT NULL,
  `icon_name` VARCHAR(100) DEFAULT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_visible` TINYINT(1) NOT NULL DEFAULT 1,
  `open_in_new_tab` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_navigation_items_parent_sort` (`parent_id`, `sort_order`),
  KEY `idx_navigation_items_page_id` (`page_id`),
  CONSTRAINT `fk_navigation_items_parent_id` FOREIGN KEY (`parent_id`) REFERENCES `navigation_items` (`id`),
  CONSTRAINT `fk_navigation_items_page_id` FOREIGN KEY (`page_id`) REFERENCES `pages` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `article_categories` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `parent_id` BIGINT UNSIGNED DEFAULT NULL,
  `name` VARCHAR(100) NOT NULL,
  `slug` VARCHAR(120) NOT NULL,
  `description` VARCHAR(255) DEFAULT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_visible` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_article_categories_slug` (`slug`),
  KEY `idx_article_categories_parent_id` (`parent_id`),
  CONSTRAINT `fk_article_categories_parent_id` FOREIGN KEY (`parent_id`) REFERENCES `article_categories` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `article_tags` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `slug` VARCHAR(120) NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_article_tags_name` (`name`),
  UNIQUE KEY `uk_article_tags_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `articles` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `category_id` BIGINT UNSIGNED DEFAULT NULL,
  `cover_asset_id` BIGINT UNSIGNED DEFAULT NULL,
  `title` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL,
  `summary` VARCHAR(500) DEFAULT NULL,
  `content` LONGTEXT NOT NULL,
  `content_format` ENUM('html','markdown') NOT NULL DEFAULT 'html',
  `source_type` ENUM('original','wechat_import','external') NOT NULL DEFAULT 'original',
  `source_url` VARCHAR(500) DEFAULT NULL,
  `author_name` VARCHAR(100) DEFAULT NULL,
  `seo_title` VARCHAR(255) DEFAULT NULL,
  `seo_description` VARCHAR(500) DEFAULT NULL,
  `seo_keywords` VARCHAR(255) DEFAULT NULL,
  `status` ENUM('draft','published','archived') NOT NULL DEFAULT 'draft',
  `is_featured` TINYINT(1) NOT NULL DEFAULT 0,
  `published_at` DATETIME DEFAULT NULL,
  `view_count` BIGINT UNSIGNED NOT NULL DEFAULT 0,
  `created_by` BIGINT UNSIGNED DEFAULT NULL,
  `updated_by` BIGINT UNSIGNED DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted_at` DATETIME DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_articles_slug` (`slug`),
  KEY `idx_articles_category_status_published` (`category_id`, `status`, `published_at`),
  KEY `idx_articles_featured_published` (`is_featured`, `published_at`),
  CONSTRAINT `fk_articles_category_id` FOREIGN KEY (`category_id`) REFERENCES `article_categories` (`id`),
  CONSTRAINT `fk_articles_cover_asset_id` FOREIGN KEY (`cover_asset_id`) REFERENCES `media_assets` (`id`),
  CONSTRAINT `fk_articles_created_by` FOREIGN KEY (`created_by`) REFERENCES `admin_users` (`id`),
  CONSTRAINT `fk_articles_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `admin_users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `article_tag_relations` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `article_id` BIGINT UNSIGNED NOT NULL,
  `tag_id` BIGINT UNSIGNED NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_article_tag_relations` (`article_id`, `tag_id`),
  KEY `idx_article_tag_relations_tag_id` (`tag_id`),
  CONSTRAINT `fk_article_tag_relations_article_id` FOREIGN KEY (`article_id`) REFERENCES `articles` (`id`),
  CONSTRAINT `fk_article_tag_relations_tag_id` FOREIGN KEY (`tag_id`) REFERENCES `article_tags` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `members` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `avatar_asset_id` BIGINT UNSIGNED DEFAULT NULL,
  `name` VARCHAR(100) NOT NULL,
  `role_name` VARCHAR(100) DEFAULT NULL,
  `bio` TEXT,
  `join_date` DATE DEFAULT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_featured` TINYINT(1) NOT NULL DEFAULT 0,
  `status` ENUM('draft','published','archived') NOT NULL DEFAULT 'draft',
  `created_by` BIGINT UNSIGNED DEFAULT NULL,
  `updated_by` BIGINT UNSIGNED DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted_at` DATETIME DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_members_featured_status_sort` (`is_featured`, `status`, `sort_order`),
  CONSTRAINT `fk_members_avatar_asset_id` FOREIGN KEY (`avatar_asset_id`) REFERENCES `media_assets` (`id`),
  CONSTRAINT `fk_members_created_by` FOREIGN KEY (`created_by`) REFERENCES `admin_users` (`id`),
  CONSTRAINT `fk_members_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `admin_users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `milestones` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `cover_asset_id` BIGINT UNSIGNED DEFAULT NULL,
  `title` VARCHAR(255) NOT NULL,
  `description` TEXT,
  `event_date` DATE NOT NULL,
  `location` VARCHAR(150) DEFAULT NULL,
  `category` VARCHAR(100) DEFAULT NULL,
  `is_highlight` TINYINT(1) NOT NULL DEFAULT 0,
  `sort_order` INT NOT NULL DEFAULT 0,
  `status` ENUM('draft','published','archived') NOT NULL DEFAULT 'draft',
  `created_by` BIGINT UNSIGNED DEFAULT NULL,
  `updated_by` BIGINT UNSIGNED DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted_at` DATETIME DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_milestones_status_event_date` (`status`, `event_date`),
  KEY `idx_milestones_highlight_sort` (`is_highlight`, `sort_order`),
  CONSTRAINT `fk_milestones_cover_asset_id` FOREIGN KEY (`cover_asset_id`) REFERENCES `media_assets` (`id`),
  CONSTRAINT `fk_milestones_created_by` FOREIGN KEY (`created_by`) REFERENCES `admin_users` (`id`),
  CONSTRAINT `fk_milestones_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `admin_users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `pages` (
  `page_key`,
  `name`,
  `page_type`,
  `path`,
  `slug`,
  `title`,
  `subtitle`,
  `summary`,
  `status`
) VALUES
('home', '首页', 'system', '/', 'home', '首页', '潮汕英歌舞', '网站首页聚合页', 'published'),
('about', '关于我们', 'system', '/about', 'about', '关于我们', 'Brand Story', '团队背景、品牌故事与发展历程页面', 'published'),
('culture', '英歌文化', 'system', '/culture', 'culture', '英歌文化', 'Heritage & Rhythm', '英歌文化介绍与非遗背景页面', 'published'),
('news', '资讯中心', 'listing', '/news', 'news', '资讯中心', NULL, '文章资讯列表页', 'published'),
('gallery', '影像中心', 'listing', '/media', 'media', '影像中心', NULL, '图片和视频内容中心', 'published'),
('events', '演出与活动', 'listing', '/events', 'events', '演出与活动', NULL, '演出案例与活动纪实页面', 'published'),
('team', '团队成员', 'listing', '/team', 'team', '团队成员', NULL, '成员展示页', 'published'),
('contact', '联系合作', 'system', '/contact', 'contact', '联系合作', NULL, '联系与合作表单页', 'published');

INSERT INTO `navigation_items` (`parent_id`, `page_id`, `title`, `nav_type`, `path`, `sort_order`, `is_visible`, `open_in_new_tab`)
SELECT NULL, `id`, '首页', 'page', `path`, 1, 1, 0
FROM `pages`
WHERE `page_key` = 'home'
UNION ALL
SELECT NULL, `id`, '关于我们', 'page', `path`, 2, 1, 0
FROM `pages`
WHERE `page_key` = 'about'
UNION ALL
SELECT NULL, `id`, '英歌文化', 'page', `path`, 3, 1, 0
FROM `pages`
WHERE `page_key` = 'culture'
UNION ALL
SELECT NULL, `id`, '资讯中心', 'page', `path`, 4, 1, 0
FROM `pages`
WHERE `page_key` = 'news'
UNION ALL
SELECT NULL, `id`, '风采展示', 'page', `path`, 5, 1, 0
FROM `pages`
WHERE `page_key` = 'gallery'
UNION ALL
SELECT NULL, `id`, '演出与活动', 'page', `path`, 6, 1, 0
FROM `pages`
WHERE `page_key` = 'events'
UNION ALL
SELECT NULL, `id`, '联系合作', 'page', `path`, 7, 1, 0
FROM `pages`
WHERE `page_key` = 'contact'
UNION ALL
SELECT NULL, `id`, '团队成员', 'page', `path`, 8, 0, 0
FROM `pages`
WHERE `page_key` = 'team';

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT `id`, 'hero', '首屏', 'hero', 1, 1, JSON_OBJECT('variant', 'home-hero')
FROM `pages`
WHERE `page_key` = 'home'
UNION ALL
SELECT `id`, 'brand-story', '品牌故事', 'rich_text', 1, 1, JSON_OBJECT('theme', 'brand-story')
FROM `pages`
WHERE `page_key` = 'about'
UNION ALL
SELECT `id`, 'milestones', '发展历程', 'milestones', 2, 1, JSON_OBJECT('limit', 8)
FROM `pages`
WHERE `page_key` = 'about'
UNION ALL
SELECT `id`, 'culture-hero', '文化首屏', 'hero', 1, 1, JSON_OBJECT('theme', 'heritage')
FROM `pages`
WHERE `page_key` = 'culture'
UNION ALL
SELECT `id`, 'culture-articles', '文化文章', 'article_list', 2, 1, JSON_OBJECT('categorySlug', 'culture', 'limit', 6)
FROM `pages`
WHERE `page_key` = 'culture'
UNION ALL
SELECT `id`, 'featured-articles', '精选资讯', 'article_list', 2, 1, JSON_OBJECT('limit', 6, 'featuredOnly', true)
FROM `pages`
WHERE `page_key` = 'home'
UNION ALL
SELECT `id`, 'milestones', '发展历程', 'milestones', 3, 1, JSON_OBJECT('limit', 8)
FROM `pages`
WHERE `page_key` = 'home'
UNION ALL
SELECT `id`, 'featured-members', '核心成员', 'member_list', 4, 1, JSON_OBJECT('limit', 6, 'featuredOnly', true)
FROM `pages`
WHERE `page_key` = 'home'
UNION ALL
SELECT `id`, 'contact-cta', '联系转化', 'lead_form', 5, 1, JSON_OBJECT('leadType', 'contact')
FROM `pages`
WHERE `page_key` = 'home'
UNION ALL
SELECT `id`, 'events-hero', '活动首屏', 'hero', 1, 1, JSON_OBJECT('theme', 'performances')
FROM `pages`
WHERE `page_key` = 'events'
UNION ALL
SELECT `id`, 'event-cases', '案例列表', 'article_list', 2, 1, JSON_OBJECT('categorySlug', 'performance', 'limit', 9)
FROM `pages`
WHERE `page_key` = 'events';

INSERT INTO `article_categories` (`parent_id`, `name`, `slug`, `description`, `sort_order`, `is_visible`) VALUES
(NULL, '新闻动态', 'news', '最新动态与项目消息', 1, 1),
(NULL, '文化解读', 'culture', '非遗文化内容与背景介绍', 2, 1),
(NULL, '演出纪实', 'performance', '演出案例与现场记录', 3, 1);

INSERT INTO `article_tags` (`name`, `slug`) VALUES
('非遗', 'heritage'),
('英歌舞', 'yingge'),
('演出', 'performance'),
('活动', 'event');
