SET NAMES utf8mb4;

USE `fengyun`;

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'brand-intro', '品牌简介与核心数据', 'rich_text', 2, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'home'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'brand-intro'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'value-pillars', '核心价值模块', 'custom', 3, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'home'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'value-pillars'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'performance-spotlight', '高光演出模块', 'gallery', 4, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'home'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'performance-spotlight'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'collaboration-scenarios', '合作场景与团队气质', 'custom', 7, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'home'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'collaboration-scenarios'
  );

UPDATE `page_sections`
SET `sort_order` = CASE `section_key`
  WHEN 'hero' THEN 1
  WHEN 'brand-intro' THEN 2
  WHEN 'value-pillars' THEN 3
  WHEN 'performance-spotlight' THEN 4
  WHEN 'featured-articles' THEN 5
  WHEN 'milestones' THEN 6
  WHEN 'collaboration-scenarios' THEN 7
  WHEN 'contact-cta' THEN 8
  ELSE `sort_order`
END
WHERE `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'home');

UPDATE `page_sections`
SET `is_enabled` = 0
WHERE `section_key` = 'featured-members'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'home');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', 'FENGYUN YINGGE',
  'subheadline', '潮汕英歌舞',
  'headline', '传承英歌之魂，演绎青年之势',
  'summary', '我们以鼓点、队列、身体张力与真实现场，把传统文化继续带到今天的舞台与传播语境里。',
  'primary_label', '了解我们',
  'primary_href', '/about',
  'secondary_label', '联系合作',
  'secondary_href', '/contact',
  'frame_label', 'Visual Signal',
  'frame_title', '把现场感染力、舞台节奏和真实案例一起推到台前。',
  'frame_body', '首页第一屏不是为了堆信息，而是让第一次访问的人先感受到风云英歌队的品牌气质、舞台张力和合作可信度。',
  'structure_headline', '一个以叙事驱动的品牌首页，而不是传统门户。',
  'positioning_headline', '先被视觉吸引，再理解团队定位，最后自然进入合作与内容。',
  'positioning_body', '首页不追求信息堆满，而是通过更有节奏的模块顺序，把品牌故事、文化气质、现场实力和合作能力讲清楚。',
  'positioning_points', JSON_ARRAY(
    '先吸引，再建立信任，再推动转化。',
    '首页永远只展示精选内容，不展示全量内容。',
    '每一屏都承担独立任务，而不是平铺后台数据。'
  ),
  'manifest_lines', JSON_ARRAY(
    '英歌新生',
    '青年之势',
    '舞台冲击',
    '文化表达',
    '合作转化'
  )
)
WHERE `section_key` = 'hero'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'home');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', 'Who We Are',
  'headline', '风云英歌队从潮汕现场走向当代品牌表达与舞台叙事。',
  'body', '我们不是把传统放进橱窗，而是把英歌的力量感、仪式感和青年气势，一起带到今天的现场、内容和合作场景里。',
  'stats', JSON_ARRAY(
    JSON_OBJECT('label', '来自', 'value', '潮汕'),
    JSON_OBJECT('label', '核心', 'value', '英歌文化'),
    JSON_OBJECT('label', '场景', 'value', '演出·传播·合作'),
    JSON_OBJECT('label', '气质', 'value', '青年·现场')
  )
)
WHERE `section_key` = 'brand-intro'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'home');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', 'What Makes Us Different',
  'headline', '我们把传统的力量感，翻译成今天也能被看见的现场语言。',
  'body', '这不是单一的表演团队介绍，而是一个关于文化传承、青年表达、现场张力和多元合作方式的品牌叙事页面。',
  'blocks', JSON_ARRAY(
    JSON_OBJECT('title', '文化传承', 'body', '以英歌文化为根，不把它做成空泛符号，而是尊重其来自民间、属于现场的精神。'),
    JSON_OBJECT('title', '青年表达', 'body', '让传统不止停留在“被介绍”，而是继续在青年团队、舞台实践和传播语境中发声。'),
    JSON_OBJECT('title', '演出张力', 'body', '真正的说服力来自现场的节奏、阵列、身体力量与观众感受到的集体气场。'),
    JSON_OBJECT('title', '多元合作', 'body', '从校园、文旅到品牌活动，我们希望让英歌进入更多新的对话场景。')
  )
)
WHERE `section_key` = 'value-pillars'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'home');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', 'Live Spotlight',
  'headline', '真正让人相信你们的，不是口号，而是现场。',
  'body', '高光演出区应该优先展示最有感染力的图像与视频，让合作方在短时间内感受到舞台张力、执行力和队伍气质。',
  'signals', JSON_ARRAY(
    '舞台冲击',
    '群体节奏',
    '真实现场',
    '影像证明'
  )
)
WHERE `section_key` = 'performance-spotlight'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'home');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '只展示最值得放上首页的动态与故事。',
  'limit', 3,
  'featuredOnly', true
)
WHERE `section_key` = 'featured-articles'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'home');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '成长轨迹会把品牌可信度慢慢垒高。',
  'limit', 4
)
WHERE `section_key` = 'milestones'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'home');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', 'Scenes & Team Spirit',
  'headline', '从校园到品牌活动，合作语境要一眼说清，团队气质也要真实可感。',
  'body', '这一屏不是成员名单，而是告诉别人：你们适合哪些合作场景，你们的团队状态和执行气质是什么。',
  'blocks', JSON_ARRAY(
    JSON_OBJECT('title', '校园活动', 'body', '适合校园演出、文化节、青年活动与公共传播场景。'),
    JSON_OBJECT('title', '商业演出', 'body', '适合品牌发布、商业活动与需要强现场氛围的舞台表达。'),
    JSON_OBJECT('title', '文旅活动', 'body', '适合城市文化、节庆活动和地方文化展示场景。'),
    JSON_OBJECT('title', '团队气质', 'body', '青年、热血、真实、有训练状态，是风云英歌队最容易被感受到的集体印象。')
  )
)
WHERE `section_key` = 'collaboration-scenarios'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'home');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '让英歌走向更广阔的现场与合作语境。',
  'body', '无论是演出合作、文化传播、媒体沟通还是品牌联动，我们都愿意进一步交流。官网的任务不是停在展示，而是把合作意向真正接住。',
  'primary_label', '联系合作',
  'primary_href', '/contact',
  'secondary_label', '浏览风采展示',
  'secondary_href', '/media'
)
WHERE `section_key` = 'contact-cta'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'home');
