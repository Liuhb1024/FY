SET NAMES utf8mb4;

USE `fengyun`;

INSERT INTO `admin_users` (
  `username`,
  `password_hash`,
  `display_name`,
  `email`,
  `status`
)
VALUES (
  'admin',
  '$2b$12$UlNCjkinu6/IXW96UYGLTuvKTgXjwA/BT2Ran2wF1EcCqh/2WuEz.',
  '超级管理员',
  'admin@fengyun.local',
  'active'
)
ON DUPLICATE KEY UPDATE
  `display_name` = VALUES(`display_name`),
  `status` = VALUES(`status`);

INSERT IGNORE INTO `admin_user_roles` (`user_id`, `role_id`)
SELECT u.`id`, r.`id`
FROM `admin_users` u
JOIN `admin_roles` r ON r.`code` = 'super_admin'
WHERE u.`username` = 'admin';

INSERT INTO `site_settings` (`setting_group`, `setting_key`, `value_json`, `description`) VALUES
('contact', 'service_phone', JSON_QUOTE('138-0000-0000'), '官网默认联系电话'),
('contact', 'service_email', JSON_QUOTE('hello@fengyun.local'), '官网默认联系邮箱'),
('contact', 'wechat_id', JSON_QUOTE('fengyun-yingge'), '官网默认微信号'),
('contact', 'service_address', JSON_QUOTE('广东省潮汕地区'), '官网默认联系地址'),
('contact', 'business_hours', JSON_QUOTE('周一至周日 10:00 - 20:00'), '官网默认服务时间'),
('social', 'douyin_url', JSON_QUOTE('https://example.com/douyin'), '抖音主页'),
('social', 'xiaohongshu_url', JSON_QUOTE('https://example.com/xiaohongshu'), '小红书主页'),
('social', 'wechat_channel_url', JSON_QUOTE('https://example.com/channel'), '视频号主页')
ON DUPLICATE KEY UPDATE
  `value_json` = VALUES(`value_json`),
  `description` = VALUES(`description`);

INSERT INTO `articles` (
  `category_id`,
  `title`,
  `slug`,
  `summary`,
  `content`,
  `content_format`,
  `source_type`,
  `author_name`,
  `seo_title`,
  `seo_description`,
  `seo_keywords`,
  `status`,
  `is_featured`,
  `published_at`,
  `created_by`,
  `updated_by`
)
SELECT
  c.`id`,
  '风云英歌队新官网进入重构阶段',
  'fengyun-website-rebuild',
  '新官网一期已经打通品牌展示、内容发布、线索收集与后台跟进主链路。',
  '<p>风云英歌队新官网当前已完成一期核心骨架重构，重点围绕品牌官网、合作转化和内容沉淀三条主线推进。</p><p>当前系统已经具备首页、关于、英歌文化、资讯中心、媒体中心、演出与活动、联系合作等前台页面，同时后台已支持文章、媒体、线索、页面和里程碑维护。</p>',
  'html',
  'original',
  '风云英歌队',
  '风云英歌队新官网进入重构阶段',
  '新官网一期已经进入可持续运营阶段。',
  '风云英歌队, 官网, 新闻动态',
  'published',
  1,
  NOW(),
  u.`id`,
  u.`id`
FROM `article_categories` c
JOIN `admin_users` u ON u.`username` = 'admin'
WHERE c.`slug` = 'news'
  AND NOT EXISTS (
    SELECT 1 FROM `articles` a WHERE a.`slug` = 'fengyun-website-rebuild'
  );

INSERT INTO `articles` (
  `category_id`,
  `title`,
  `slug`,
  `summary`,
  `content`,
  `content_format`,
  `source_type`,
  `author_name`,
  `seo_title`,
  `seo_description`,
  `seo_keywords`,
  `status`,
  `is_featured`,
  `published_at`,
  `created_by`,
  `updated_by`
)
SELECT
  c.`id`,
  '英歌文化不是表演素材，而是一种集体节奏',
  'yingge-cultural-rhythm',
  '一期文化页将英歌文化定义为精神气质、群体秩序与节奏表达的统一体。',
  '<p>英歌文化并不仅仅是一种表演形式，它更像是一种关于力量、节奏与群体精神的身体表达。</p><p>在官网的一期叙事中，英歌文化页承担的是文化理解和品牌气质解释的双重任务，因此内容表达会更强调仪式感、传承和现代传播之间的关系。</p>',
  'html',
  'original',
  '风云英歌队',
  '英歌文化不是表演素材，而是一种集体节奏',
  '英歌文化页用于建立文化理解与品牌认知。',
  '英歌文化, 非遗, 潮汕',
  'published',
  1,
  NOW(),
  u.`id`,
  u.`id`
FROM `article_categories` c
JOIN `admin_users` u ON u.`username` = 'admin'
WHERE c.`slug` = 'culture'
  AND NOT EXISTS (
    SELECT 1 FROM `articles` a WHERE a.`slug` = 'yingge-cultural-rhythm'
  );

INSERT INTO `articles` (
  `category_id`,
  `title`,
  `slug`,
  `summary`,
  `content`,
  `content_format`,
  `source_type`,
  `author_name`,
  `seo_title`,
  `seo_description`,
  `seo_keywords`,
  `status`,
  `is_featured`,
  `published_at`,
  `created_by`,
  `updated_by`
)
SELECT
  c.`id`,
  '品牌活动与城市舞台上的演出案例',
  'brand-performance-case',
  '演出与活动页会优先展示可信的历史案例，而不是抽象介绍。',
  '<p>对于演出合作方来说，最重要的并不是我们说了什么，而是我们做过什么。</p><p>因此演出与活动页会优先承载城市活动、品牌项目和现场案例，让合作方可以快速判断风格、执行能力和舞台适配度。</p>',
  'html',
  'original',
  '风云英歌队',
  '品牌活动与城市舞台上的演出案例',
  '演出案例页用于提升商务可信度和合作判断效率。',
  '演出, 活动, 商务合作',
  'published',
  1,
  NOW(),
  u.`id`,
  u.`id`
FROM `article_categories` c
JOIN `admin_users` u ON u.`username` = 'admin'
WHERE c.`slug` = 'performance'
  AND NOT EXISTS (
    SELECT 1 FROM `articles` a WHERE a.`slug` = 'brand-performance-case'
  );

INSERT INTO `article_tag_relations` (`article_id`, `tag_id`, `created_at`)
SELECT a.`id`, t.`id`, NOW()
FROM `articles` a
JOIN `article_tags` t ON t.`slug` IN ('yingge', 'event')
WHERE a.`slug` = 'fengyun-website-rebuild'
  AND NOT EXISTS (
    SELECT 1 FROM `article_tag_relations` r
    WHERE r.`article_id` = a.`id` AND r.`tag_id` = t.`id`
  );

INSERT INTO `article_tag_relations` (`article_id`, `tag_id`, `created_at`)
SELECT a.`id`, t.`id`, NOW()
FROM `articles` a
JOIN `article_tags` t ON t.`slug` IN ('heritage', 'yingge')
WHERE a.`slug` = 'yingge-cultural-rhythm'
  AND NOT EXISTS (
    SELECT 1 FROM `article_tag_relations` r
    WHERE r.`article_id` = a.`id` AND r.`tag_id` = t.`id`
  );

INSERT INTO `article_tag_relations` (`article_id`, `tag_id`, `created_at`)
SELECT a.`id`, t.`id`, NOW()
FROM `articles` a
JOIN `article_tags` t ON t.`slug` IN ('performance', 'event')
WHERE a.`slug` = 'brand-performance-case'
  AND NOT EXISTS (
    SELECT 1 FROM `article_tag_relations` r
    WHERE r.`article_id` = a.`id` AND r.`tag_id` = t.`id`
  );

INSERT INTO `milestones` (
  `title`,
  `description`,
  `event_date`,
  `location`,
  `category`,
  `is_highlight`,
  `sort_order`,
  `status`,
  `created_by`,
  `updated_by`
)
SELECT
  '风云英歌队官网重构启动',
  '以品牌官网、合作转化和内容沉淀为核心目标，正式启动新一轮系统重构。',
  '2026-03-01',
  '潮汕',
  '官网节点',
  1,
  1,
  'published',
  u.`id`,
  u.`id`
FROM `admin_users` u
WHERE u.`username` = 'admin'
  AND NOT EXISTS (
    SELECT 1 FROM `milestones` m
    WHERE m.`title` = '风云英歌队官网重构启动' AND m.`event_date` = '2026-03-01'
  );

INSERT INTO `milestones` (
  `title`,
  `description`,
  `event_date`,
  `location`,
  `category`,
  `is_highlight`,
  `sort_order`,
  `status`,
  `created_by`,
  `updated_by`
)
SELECT
  '核心页面与后台主链路打通',
  '首页、关于、文化、资讯、媒体、活动、联系合作以及后台内容运营链路全部接通。',
  '2026-03-12',
  '潮汕',
  '开发节点',
  1,
  2,
  'published',
  u.`id`,
  u.`id`
FROM `admin_users` u
WHERE u.`username` = 'admin'
  AND NOT EXISTS (
    SELECT 1 FROM `milestones` m
    WHERE m.`title` = '核心页面与后台主链路打通' AND m.`event_date` = '2026-03-12'
  );

INSERT INTO `milestones` (
  `title`,
  `description`,
  `event_date`,
  `location`,
  `category`,
  `is_highlight`,
  `sort_order`,
  `status`,
  `created_by`,
  `updated_by`
)
SELECT
  'COS 媒体链路完成联调',
  '腾讯云 COS 上传、媒体登记和前台展示链路已经完成联调，可支撑真实内容上线。',
  '2026-03-21',
  '广州',
  '媒体节点',
  1,
  3,
  'published',
  u.`id`,
  u.`id`
FROM `admin_users` u
WHERE u.`username` = 'admin'
  AND NOT EXISTS (
    SELECT 1 FROM `milestones` m
    WHERE m.`title` = 'COS 媒体链路完成联调' AND m.`event_date` = '2026-03-21'
  );
