SET NAMES utf8mb4;

USE `fengyun`;

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'media-cta', '联系合作 CTA', 'cta', 5, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'gallery'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'media-cta'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'contact-form', '合作表单', 'lead_form', 3, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'contact'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'contact-form'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'contact-success', '提交成功页', 'cta', 4, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'contact'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'contact-success'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'team-roles', '核心角色', 'custom', 4, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'team'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'team-roles'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'team-routine', '训练与日常', 'custom', 5, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'team'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'team-routine'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'team-cta', '联系合作 CTA', 'cta', 6, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'team'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'team-cta'
  );

UPDATE `page_sections`
SET `sort_order` = CASE `section_key`
  WHEN 'media-hero' THEN 1
  WHEN 'media-distribution' THEN 2
  WHEN 'media-visuals' THEN 3
  WHEN 'media-documents' THEN 4
  WHEN 'media-cta' THEN 5
  ELSE `sort_order`
END
WHERE `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'gallery');

UPDATE `page_sections`
SET `sort_order` = CASE `section_key`
  WHEN 'contact-hero' THEN 1
  WHEN 'contact-intro' THEN 2
  WHEN 'contact-form' THEN 3
  WHEN 'contact-success' THEN 4
  ELSE `sort_order`
END
WHERE `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'contact');

UPDATE `page_sections`
SET `sort_order` = CASE `section_key`
  WHEN 'team-hero' THEN 1
  WHEN 'team-signals' THEN 2
  WHEN 'team-positioning' THEN 3
  WHEN 'team-roles' THEN 4
  WHEN 'team-routine' THEN 5
  WHEN 'team-cta' THEN 6
  ELSE `sort_order`
END
WHERE `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'team');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'show_budget', true,
  'show_event_date', true,
  'show_event_location', true,
  'success_hint', '提交后会写入后台线索系统，我们会根据联系方式尽快跟进。'
)
WHERE `section_key` = 'contact-form'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'contact');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '合作需求已收到',
  'body', '你的信息已经写入后台线索系统。接下来我们会根据你留下的联系方式继续跟进，让这次提交真正进入后续沟通，而不是停在一句“提交成功”。',
  'primary_label', '回到首页',
  'primary_href', '/',
  'secondary_label', '继续浏览风采展示',
  'secondary_href', '/media'
)
WHERE `section_key` = 'contact-success'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'contact');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '影像会建立第一印象，合作往往发生在第二步。',
  'body', '如果这些图片、视频和资料已经让你感受到团队的舞台气质和传播准备度，下一步就应该是直接建立联系。',
  'primary_label', '联系合作',
  'primary_href', '/contact',
  'secondary_label', '查看动态中心',
  'secondary_href', '/news'
)
WHERE `section_key` = 'media-cta'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'gallery');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '核心角色不需要铺满整页，但应该让人看见这支队伍的组织感。',
  'body', '用少量角色卡去说明分工、定位和集体形象，比做一页完整通讯录更符合一期目标。',
  'blocks', JSON_ARRAY(
    JSON_OBJECT('title', '核心角色', 'body', '这页更适合轻量展示少量代表角色，让访客知道这是一支有组织、有分工、有训练状态的团队。'),
    JSON_OBJECT('title', '集体形象', 'body', '重点不是罗列所有成员信息，而是让团队作为一个整体被感知到：节奏、协作和精神面貌。')
  )
)
WHERE `section_key` = 'team-roles'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'team');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '训练与日常状态，才是团队气质最真实的来源。',
  'body', '这部分不需要做成大量照片墙，也不需要写成长篇人物介绍。更适合通过几张状态卡，说明训练、协作、排练和集体精神。',
  'blocks', JSON_ARRAY(
    JSON_OBJECT('title', '训练状态', 'body', '训练、排练和现场准备，会比静态履历更能说明这支团队的真实状态。'),
    JSON_OBJECT('title', '日常气质', 'body', '青年、真实、集体感强，是团队形象页需要留下的最终印象。')
  )
)
WHERE `section_key` = 'team-routine'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'team');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '团队气质应该自然回到品牌与合作，而不是停在一页介绍里。',
  'body', '如果你已经从这里感受到团队的训练状态、集体感和现场气质，下一步就应该继续了解案例或直接建立联系。',
  'primary_label', '联系合作',
  'primary_href', '/contact',
  'secondary_label', '查看动态中心',
  'secondary_href', '/news'
)
WHERE `section_key` = 'team-cta'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'team');
