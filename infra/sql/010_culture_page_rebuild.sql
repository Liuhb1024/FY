SET NAMES utf8mb4;

USE `fengyun`;

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'culture-identity', '英歌是什么', 'rich_text', 2, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'culture'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'culture-identity'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'culture-pillars', '文化核心要素', 'custom', 3, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'culture'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'culture-pillars'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'culture-immersive', '沉浸式媒体叙事', 'gallery', 4, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'culture'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'culture-immersive'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'culture-perspective', '当代表达', 'custom', 5, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'culture'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'culture-perspective'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'culture-cta', '联系合作 CTA', 'cta', 7, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'culture'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'culture-cta'
  );

UPDATE `page_sections`
SET `sort_order` = CASE `section_key`
  WHEN 'culture-hero' THEN 1
  WHEN 'culture-identity' THEN 2
  WHEN 'culture-pillars' THEN 3
  WHEN 'culture-immersive' THEN 4
  WHEN 'culture-perspective' THEN 5
  WHEN 'culture-articles' THEN 6
  WHEN 'culture-cta' THEN 7
  ELSE `sort_order`
END
WHERE `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'culture');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', 'Heritage & Rhythm',
  'headline', '英歌不是单纯的舞台节目，而是一种仍然活着的文化现场。',
  'subheadline', '它由鼓点、步伐、群体节奏与地方精神共同构成。',
  'summary', '这一页会负责把“什么是英歌、为什么重要、为什么今天依然有力量”讲清楚，并用图像和节奏感建立沉浸体验。',
  'frame_label', 'Culture Layer',
  'frame_title', '先建立文化语境，再进入品牌表达。',
  'frame_body', '英歌文化页的任务不是做百科词条，而是让第一次接触的人也能快速理解其力量感、仪式感和群体气场。'
)
WHERE `section_key` = 'culture-hero'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'culture');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', 'What Is Yingge',
  'headline', '它来自地方文化现场，也在今天继续被看见。',
  'body', '英歌并不是被固定在“传统表演”里的符号，它来自真实的地方文化土壤，带着集体性的身体表达、节奏秩序和现场张力。对第一次接触的人来说，这种力量感和仪式感往往先于知识说明被感受到。',
  'quote', '先让人感受到节奏，再让人理解文化。',
  'highlights', JSON_ARRAY(
    '它有明确的地方文化出处，而不是抽象的“传统元素”。',
    '它的说服力来自现场身体性、节奏和群体气场。',
    '它在今天依然重要，因为它仍然能与青年表达和公共传播产生连接。'
  )
)
WHERE `section_key` = 'culture-identity'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'culture');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', 'Core Elements',
  'headline', '理解英歌，可以先从几个最直接的体验开始。',
  'blocks', JSON_ARRAY(
    JSON_OBJECT('title', '力量感', 'body', '身体张力、步伐推进和鼓点配合，会让观者先感受到它的力度。'),
    JSON_OBJECT('title', '仪式感', 'body', '英歌不是散乱表演，而是一种带有秩序与进入感的集体现场。'),
    JSON_OBJECT('title', '群像感', 'body', '它最打动人的地方之一，是群体一致性和集体行动所产生的气场。'),
    JSON_OBJECT('title', '文化根性', 'body', '它不是被摆拍出来的民俗图像，而是从地方文化现场不断生长出来的。')
  )
)
WHERE `section_key` = 'culture-pillars'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'culture');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', 'Immersive Narrative',
  'headline', '如果用一页内容去靠近英歌，最合适的方式应该是章节式叙事。',
  'body', '这一段不急着解释很多概念，而是先让用户通过一组章节感受到鼓点、阵列、动作张力和进入现场的过程。',
  'chapters', JSON_ARRAY(
    JSON_OBJECT('title', '鼓点响起', 'body', '一切从节奏开始。真正进入英歌现场时，观者最先感受到的不是文字，而是声音与秩序。'),
    JSON_OBJECT('title', '队列形成', 'body', '当动作和阵型组织起来之后，英歌的集体气场才会真正出现。'),
    JSON_OBJECT('title', '动作张力', 'body', '身体力量、步伐推进与动作幅度，共同构成了它最直接的视觉冲击。'),
    JSON_OBJECT('title', '进入现场', 'body', '文化介绍最终要回到现场本身，因为现场才是它最真实的存在方式。')
  )
)
WHERE `section_key` = 'culture-immersive'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'culture');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', 'Contemporary Voice',
  'headline', '风云英歌队希望做的，不是把英歌当作被介绍的对象，而是让它继续在当代发生。',
  'body', '当这页讲完“什么是英歌”，也必须回答“为什么今天还要继续表达它”。风云英歌队的工作，不只是演出，而是让传统继续进入青年团队、舞台现场和新的传播语境。',
  'signals', JSON_ARRAY(
    '青年团队',
    '当代表达',
    '现场优先',
    '持续传播'
  )
)
WHERE `section_key` = 'culture-perspective'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'culture');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '继续往下读，你会更接近这门文化真正的现场感。',
  'categorySlug', 'culture',
  'limit', 4
)
WHERE `section_key` = 'culture-articles'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'culture');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '如果你想进一步了解风云英歌队，或希望把英歌带进新的现场，这里就是下一步。',
  'body', '文化解释的终点不应该是浏览结束，而应该让用户继续了解团队、浏览更多影像，或直接建立联系。',
  'primary_label', '联系合作',
  'primary_href', '/contact',
  'secondary_label', '浏览风采展示',
  'secondary_href', '/media'
)
WHERE `section_key` = 'culture-cta'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'culture');
