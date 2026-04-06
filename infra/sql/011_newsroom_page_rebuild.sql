SET NAMES utf8mb4;

USE `fengyun`;

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'news-curation', '精选策展', 'custom', 4, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'news'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'news-curation'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'news-cta', '联系合作 CTA', 'cta', 5, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'news'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'news-cta'
  );

UPDATE `page_sections`
SET `sort_order` = CASE `section_key`
  WHEN 'news-hero' THEN 1
  WHEN 'news-signals' THEN 2
  WHEN 'news-rail' THEN 3
  WHEN 'news-curation' THEN 4
  WHEN 'news-cta' THEN 5
  ELSE `sort_order`
END
WHERE `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'news');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'aside_label', 'Newsroom Feed',
  'aside_value', 'Live Stream',
  'aside_description', '动态中心不做传统公告栏，而是承接演出回顾、文化解读、官方发布和媒体动态的内容中心。'
)
WHERE `section_key` = 'news-hero'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'news');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'signals', JSON_ARRAY(
    '官方发布',
    '活动回顾',
    '文化解读',
    '媒体线索',
    '持续更新'
  )
)
WHERE `section_key` = 'news-signals'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'news');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '动态中心承担的是“持续活着”的品牌信号。',
  'body', '这一区不是为了堆文章，而是为了持续输出团队动态、活动记录和文化内容，让访客感知这支队伍一直在发生真实事情。'
)
WHERE `section_key` = 'news-rail'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'news');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'featuredLabel', 'Featured Story',
  'listingHeadline', '动态中心要像内容流，而不是通知栏。',
  'listingBody', '这里只承接最值得放上门户的动态、回顾和文化内容。分类筛选是为了帮助访客理解内容方向，而不是让页面看起来像数据库。',
  'emptyTitle', '动态中心已经准备好，等待正式内容持续进入。',
  'emptyBody', '你可以从后台手工创作文章，也可以输入公众号文章链接导入为待校对草稿。'
)
WHERE `section_key` = 'news-curation'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'news');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '如果你在这些动态里看到了真正的现场与执行力，下一步就应该是建立联系。',
  'body', '内容中心的价值不止是更新频率，而是让访客从一篇篇内容里逐渐建立信任，并愿意进一步了解或合作。',
  'primary_label', '联系合作',
  'primary_href', '/contact',
  'secondary_label', '浏览风采展示',
  'secondary_href', '/media'
)
WHERE `section_key` = 'news-cta'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'news');
