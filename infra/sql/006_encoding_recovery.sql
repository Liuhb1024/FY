SET NAMES utf8mb4;
USE `fengyun`;

UPDATE `navigation_items`
SET `title` = CONVERT(BINARY CONVERT(`title` USING latin1) USING utf8mb4)
WHERE `path` IN ('/', '/about', '/culture', '/news', '/media', '/events', '/contact', '/team')
  AND HEX(`title`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)';

UPDATE `pages`
SET
  `name` = CASE
    WHEN HEX(`name`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)' THEN CONVERT(BINARY CONVERT(`name` USING latin1) USING utf8mb4)
    ELSE `name`
  END,
  `title` = CASE
    WHEN HEX(`title`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)' THEN CONVERT(BINARY CONVERT(`title` USING latin1) USING utf8mb4)
    ELSE `title`
  END,
  `subtitle` = CASE
    WHEN `subtitle` IS NOT NULL AND HEX(`subtitle`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)' THEN CONVERT(BINARY CONVERT(`subtitle` USING latin1) USING utf8mb4)
    ELSE `subtitle`
  END,
  `summary` = CASE
    WHEN `summary` IS NOT NULL AND HEX(`summary`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)' THEN CONVERT(BINARY CONVERT(`summary` USING latin1) USING utf8mb4)
    ELSE `summary`
  END,
  `seo_title` = CASE
    WHEN `seo_title` IS NOT NULL AND HEX(`seo_title`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)' THEN CONVERT(BINARY CONVERT(`seo_title` USING latin1) USING utf8mb4)
    ELSE `seo_title`
  END,
  `seo_description` = CASE
    WHEN `seo_description` IS NOT NULL AND HEX(`seo_description`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)' THEN CONVERT(BINARY CONVERT(`seo_description` USING latin1) USING utf8mb4)
    ELSE `seo_description`
  END,
  `seo_keywords` = CASE
    WHEN `seo_keywords` IS NOT NULL AND HEX(`seo_keywords`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)' THEN CONVERT(BINARY CONVERT(`seo_keywords` USING latin1) USING utf8mb4)
    ELSE `seo_keywords`
  END
WHERE `page_key` IN ('home', 'news', 'gallery', 'team', 'contact', 'about', 'culture', 'events');

UPDATE `page_sections`
SET
  `section_name` = CASE
    WHEN HEX(`section_name`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)' THEN CONVERT(BINARY CONVERT(`section_name` USING latin1) USING utf8mb4)
    ELSE `section_name`
  END,
  `props_json` = CASE
    WHEN `props_json` IS NOT NULL
      AND HEX(CAST(`props_json` AS CHAR(12000) CHARACTER SET utf8mb4)) REGEXP '(C2|C3|C5|C6|C7|C8|C9)'
    THEN CAST(
      CONVERT(
        BINARY CONVERT(CAST(`props_json` AS CHAR(12000) CHARACTER SET utf8mb4) USING latin1)
        USING utf8mb4
      ) AS JSON
    )
    ELSE `props_json`
  END
WHERE `section_key` IN (
  'hero',
  'featured-articles',
  'milestones',
  'featured-members',
  'contact-cta',
  'brand-story',
  'culture-hero',
  'culture-articles',
  'events-hero',
  'event-cases'
);

UPDATE `article_categories`
SET
  `name` = CASE
    WHEN HEX(`name`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)' THEN CONVERT(BINARY CONVERT(`name` USING latin1) USING utf8mb4)
    ELSE `name`
  END,
  `description` = CASE
    WHEN `description` IS NOT NULL AND HEX(`description`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)' THEN CONVERT(BINARY CONVERT(`description` USING latin1) USING utf8mb4)
    ELSE `description`
  END
WHERE `slug` IN ('news', 'culture', 'performance');

UPDATE `article_tags`
SET `name` = CONVERT(BINARY CONVERT(`name` USING latin1) USING utf8mb4)
WHERE `slug` IN ('heritage', 'yingge', 'performance', 'event')
  AND HEX(`name`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)';

UPDATE `articles`
SET
  `title` = CASE
    WHEN HEX(`title`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)' THEN CONVERT(BINARY CONVERT(`title` USING latin1) USING utf8mb4)
    ELSE `title`
  END,
  `summary` = CASE
    WHEN `summary` IS NOT NULL AND HEX(`summary`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)' THEN CONVERT(BINARY CONVERT(`summary` USING latin1) USING utf8mb4)
    ELSE `summary`
  END,
  `content` = CASE
    WHEN HEX(LEFT(`content`, 64)) REGEXP '^(3C703EC2|3C703EC3|3C703EC5|3C703EC6|3C703EC7|3C703EC8|3C703EC9)' THEN CONVERT(BINARY CONVERT(`content` USING latin1) USING utf8mb4)
    ELSE `content`
  END,
  `author_name` = CASE
    WHEN `author_name` IS NOT NULL AND HEX(`author_name`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)' THEN CONVERT(BINARY CONVERT(`author_name` USING latin1) USING utf8mb4)
    ELSE `author_name`
  END,
  `seo_title` = CASE
    WHEN `seo_title` IS NOT NULL AND HEX(`seo_title`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)' THEN CONVERT(BINARY CONVERT(`seo_title` USING latin1) USING utf8mb4)
    ELSE `seo_title`
  END,
  `seo_description` = CASE
    WHEN `seo_description` IS NOT NULL AND HEX(`seo_description`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)' THEN CONVERT(BINARY CONVERT(`seo_description` USING latin1) USING utf8mb4)
    ELSE `seo_description`
  END,
  `seo_keywords` = CASE
    WHEN `seo_keywords` IS NOT NULL AND HEX(`seo_keywords`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)' THEN CONVERT(BINARY CONVERT(`seo_keywords` USING latin1) USING utf8mb4)
    ELSE `seo_keywords`
  END
WHERE `slug` IN (
  'culture-sync-sample',
  'delete-smoke-article',
  'fengyun-website-rebuild',
  'yingge-cultural-rhythm',
  'brand-performance-case'
);

UPDATE `milestones`
SET
  `title` = '里程碑联调样例',
  `description` = '本条为早期联调用样例，现已降为草稿，不在前台展示。',
  `location` = '广州',
  `category` = 'system'
WHERE `id` = 1;

UPDATE `milestones`
SET
  `title` = '里程碑删除测试',
  `description` = '本条为删除链路验证样例，现已降为草稿，不在前台展示。',
  `location` = '广州',
  `category` = 'system'
WHERE `id` = 2;

UPDATE `milestones`
SET
  `title` = '风云英歌队官网重构启动',
  `description` = '以品牌官网、合作转化和内容沉淀为核心目标，正式启动新一轮系统重构。',
  `location` = '潮汕',
  `category` = '官网节点'
WHERE `id` = 3;

UPDATE `milestones`
SET
  `title` = '核心页面与后台主链路打通',
  `description` = '首页、关于、文化、资讯、媒体、活动、联系合作以及后台内容运营链路全部接通。',
  `location` = '潮汕',
  `category` = '开发节点'
WHERE `id` = 4;

UPDATE `milestones`
SET
  `title` = 'COS 媒体链路完成联调',
  `description` = '腾讯云 COS 上传、媒体登记和前台展示链路已经完成联调，可支撑真实内容上线。',
  `location` = '广州',
  `category` = '媒体节点'
WHERE `id` = 5;

UPDATE `admin_users`
SET `display_name` = CONVERT(BINARY CONVERT(`display_name` USING latin1) USING utf8mb4)
WHERE `username` = 'admin'
  AND HEX(`display_name`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)';

UPDATE `site_settings`
SET
  `value_json` = CASE
    WHEN `value_json` IS NOT NULL
      AND HEX(CAST(`value_json` AS CHAR(4000) CHARACTER SET utf8mb4)) REGEXP '(C2|C3|C5|C6|C7|C8|C9)'
    THEN CAST(
      CONVERT(
        BINARY CONVERT(CAST(`value_json` AS CHAR(4000) CHARACTER SET utf8mb4) USING latin1)
        USING utf8mb4
      ) AS JSON
    )
    ELSE `value_json`
  END,
  `description` = CASE
    WHEN `description` IS NOT NULL AND HEX(`description`) REGEXP '^(C2|C3|C5|C6|C7|C8|C9)' THEN CONVERT(BINARY CONVERT(`description` USING latin1) USING utf8mb4)
    ELSE `description`
  END
WHERE `setting_group` IN ('contact', 'social');
