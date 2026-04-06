SET NAMES utf8mb4;

USE `fengyun`;

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'about-hero', '页面首屏', 'hero', 1, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'about'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'about-hero'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'about-identity', '我们是谁', 'rich_text', 2, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'about'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'about-identity'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'about-credibility', '核心数据 / 可信度', 'custom', 3, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'about'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'about-credibility'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'team-spirit', '团队气质 / 当代定位', 'custom', 6, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'about'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'team-spirit'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'about-cta', '联系合作 CTA', 'cta', 7, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'about'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'about-cta'
  );

UPDATE `page_sections`
SET `sort_order` = CASE `section_key`
  WHEN 'about-hero' THEN 1
  WHEN 'about-identity' THEN 2
  WHEN 'about-credibility' THEN 3
  WHEN 'brand-story' THEN 4
  WHEN 'milestones' THEN 5
  WHEN 'team-spirit' THEN 6
  WHEN 'about-cta' THEN 7
  ELSE `sort_order`
END
WHERE `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'about');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', 'About Fengyun',
  'headline', '风云英歌队是一支从潮汕现场走出的青年英歌队伍。',
  'subheadline', '我们把地方文化、舞台张力与当代传播意识一起带到今天。',
  'summary', '这一页不是成员名录，而是一页品牌说明：我们是谁、来自哪里、为什么重要、为什么值得继续关注与合作。',
  'frame_label', 'Identity Layer',
  'frame_title', '先讲清团队身份与文化出处，再讲情怀。',
  'frame_body', '关于我们页的任务，是让第一次认识风云英歌队的人迅速建立认知与信任。'
)
WHERE `section_key` = 'about-hero'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'about');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', 'Who We Are',
  'headline', '我们来自潮汕英歌的真实现场，也面向今天的舞台与传播语境。',
  'body', '风云英歌队不是把传统放进橱窗，而是把它继续带回到现场、团队训练、青年表达和内容传播中。我们希望让更多第一次接触英歌的人，也能快速感受到它的力量感、仪式感和集体气场。',
  'quote', '先建立身份认知，再展开品牌故事。',
  'highlights', JSON_ARRAY(
    '来自潮汕文化语境，而不是抽象的“传统元素”。',
    '是一支青年团队，但并不以“年轻”替代专业和训练。',
    '强调真实现场、集体节奏与当代表达。'
  )
)
WHERE `section_key` = 'about-identity'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'about');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', 'Credibility Layer',
  'headline', '在品牌气质之外，也要用事实建立判断。',
  'stats', JSON_ARRAY(
    JSON_OBJECT('label', '文化出处', 'value', '潮汕'),
    JSON_OBJECT('label', '团队形态', 'value', '青年英歌队'),
    JSON_OBJECT('label', '核心场景', 'value', '演出 / 传播 / 合作'),
    JSON_OBJECT('label', '表达方向', 'value', '文化与当代并行')
  )
)
WHERE `section_key` = 'about-credibility'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'about');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', 'Brand Story',
  'headline', '比起“介绍团队”，这页更要讲清楚为什么坚持把英歌继续带到今天。',
  'body', '品牌故事不需要写成流水账，而是用几个最关键的问题来回答：为什么成立、为什么坚持、为什么是青年表达、为什么值得继续看下去。',
  'blocks', JSON_ARRAY(
    JSON_OBJECT('title', '品牌原点', 'body', '风云英歌队希望把潮汕英歌舞的精神、当代舞台表现力与团队品牌气质一起讲清楚。'),
    JSON_OBJECT('title', '为什么坚持', 'body', '比起一次性的表演展示，我们更关心如何让英歌继续在今天被理解、被观看、被传播。'),
    JSON_OBJECT('title', '青年表达', 'body', '年轻不是标签，而是一种持续训练、持续现场和持续创作的团队状态。')
  ),
  'signals', JSON_ARRAY(
    JSON_OBJECT('label', '文化出处', 'value', '潮汕'),
    JSON_OBJECT('label', '团队气质', 'value', '青年 / 真实'),
    JSON_OBJECT('label', '页面定位', 'value', '品牌说明页')
  )
)
WHERE `section_key` = 'brand-story'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'about');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '发展历程是这页最直观的可信度资产。',
  'limit', 6,
  'highlightOnly', true
)
WHERE `section_key` = 'milestones'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'about');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', 'Team Spirit',
  'headline', '我们更想被看见的是集体气质，而不是一串成员名单。',
  'body', '关于我们页最后一段应该留下的是团队的精神面貌：训练感、执行力、青年状态，以及把传统继续带向今天的主动性。',
  'signals', JSON_ARRAY(
    '训练状态',
    '集体节奏',
    '青年表达',
    '真实现场'
  )
)
WHERE `section_key` = 'team-spirit'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'about');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '如果你想进一步了解团队或探讨合作，这里应该自然接住兴趣。',
  'body', '品牌信任页的收尾不应该突然结束，而应该给合作方、媒体与普通访客一个明确的下一步入口。',
  'primary_label', '联系合作',
  'primary_href', '/contact',
  'secondary_label', '继续了解英歌文化',
  'secondary_href', '/culture'
)
WHERE `section_key` = 'about-cta'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'about');
