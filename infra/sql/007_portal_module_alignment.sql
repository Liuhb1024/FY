SET NAMES utf8mb4;

USE `fengyun`;

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'news-hero', '资讯首屏', 'hero', 1, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'news'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'news-hero'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'news-signals', '资讯信号带', 'custom', 2, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'news'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'news-signals'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'news-rail', '资讯导向', 'rich_text', 3, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'news'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'news-rail'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'media-hero', '风采首屏', 'hero', 1, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'gallery'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'media-hero'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'media-distribution', '传播说明', 'rich_text', 2, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'gallery'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'media-distribution'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'media-visuals', '视觉素材区', 'gallery', 3, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'gallery'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'media-visuals'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'media-documents', '文档资料区', 'cta', 4, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'gallery'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'media-documents'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'contact-hero', '联系首屏', 'hero', 1, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'contact'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'contact-hero'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'contact-intro', '联系说明', 'rich_text', 2, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'contact'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'contact-intro'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'team-hero', '团队首屏', 'hero', 1, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'team'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'team-hero'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'team-signals', '团队信号带', 'stats', 2, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'team'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'team-signals'
  );

INSERT INTO `page_sections` (`page_id`, `section_key`, `section_name`, `section_type`, `sort_order`, `is_enabled`, `props_json`)
SELECT p.`id`, 'team-positioning', '团队定位', 'rich_text', 3, 1, JSON_OBJECT()
FROM `pages` p
WHERE p.`page_key` = 'team'
  AND NOT EXISTS (
    SELECT 1 FROM `page_sections` ps WHERE ps.`page_id` = p.`id` AND ps.`section_key` = 'team-positioning'
  );

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'theme', 'brand-story',
  'aside_label', 'Brand Story',
  'aside_value', '70 / 30',
  'aside_description', '页面叙事权重按品牌故事为主、团队介绍为辅来组织，和当前一期的产品基调一致。',
  'blocks', JSON_ARRAY(
    JSON_OBJECT('title', '品牌原点', 'body', '风云英歌队的官网不只是介绍团队，而是要把潮汕英歌舞的精神、当代舞台表现力和团队的品牌气质一起讲清楚。'),
    JSON_OBJECT('title', '对外印象', 'body', '合作方来到这里，首先要感受到专业、真实、可信，其次才是看到内容列表和联系方式。这也是整站叙事结构的根。'),
    JSON_OBJECT('title', '长期目标', 'body', '官网会逐步承接演出合作、媒体沟通、文创联名以及后续的英歌槌与 IP 内容扩展，不会只停留在单次展示层面。')
  ),
  'signals', JSON_ARRAY(
    JSON_OBJECT('label', 'Brand-first', 'value', '70 / 30'),
    JSON_OBJECT('label', 'Narrative', 'value', 'Story-led'),
    JSON_OBJECT('label', 'Trust Layer', 'value', 'Milestones')
  )
)
WHERE `section_key` = 'brand-story';

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'theme', 'heritage',
  'highlights', JSON_ARRAY(
    '以非遗文化为核心，而不是把英歌舞做成单纯的舞台节目介绍。',
    '让第一次接触英歌的人也能快速理解其力量感、仪式感和群体气场。',
    '让海外或非潮汕背景的访客也能通过官网获得基础认知。'
  ),
  'aside_label', 'Culture Layer',
  'aside_value', 'Context',
  'aside_description', '官网需要同时讲清楚品牌气质和文化根基，这一页就是两者之间的桥梁。',
  'interpretation_title', '这不是百科页，而是面向合作方与公众的文化入口。',
  'editorial_title', '后续文化内容会以文章与长文解读逐步沉淀',
  'editorial_body', '后台已经具备文章模型。这一页会优先吸收“文化解读”分类内容，让文化介绍保持持续更新，而不是一次性写死。',
  'pillars', JSON_ARRAY('力量感', '仪式感', '群像感', '文化根性')
)
WHERE `section_key` = 'culture-hero';

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'theme', 'performances',
  'signals', JSON_ARRAY(
    '优先展示过往案例，而不是一期就做复杂档期系统。',
    '让合作方快速判断演出气质、场景适配度和执行可信度。',
    '未来如需扩展档期、合作类型或活动表单，可以直接在现有结构上生长。'
  ),
  'aside_label', 'Case-first',
  'aside_value', 'Trust',
  'aside_description', '我们已经确认一期不做重预约系统，所以这里会优先服务判断与转化，而不是排期管理。',
  'strategy_title', '演出与活动页的目标，是让人看完之后愿意联系你们。',
  'metrics', JSON_ARRAY(
    JSON_OBJECT('label', 'Case-first', 'value', '一期策略'),
    JSON_OBJECT('label', 'Trust', 'value', '合作判断'),
    JSON_OBJECT('label', 'Scenes', 'value', '多场景适配')
  )
)
WHERE `section_key` = 'events-hero';

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'aside_label', 'Current Feed',
  'aside_value', 'Live',
  'aside_description', '当前文章接口已联通，资讯中心将继续承担持续更新与品牌活跃度信号。'
)
WHERE `section_key` = 'news-hero';

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'signals', JSON_ARRAY('官方发布', '活动回顾', '文化解读', '媒体线索', '长期更新')
)
WHERE `section_key` = 'news-signals';

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '资讯中心承担的是“持续活着”的品牌信号。',
  'body', '这一区不是为了堆文章，而是为了持续输出品牌动态、活动记录和文化内容，让访客感知这支团队一直在发生真实事情。'
)
WHERE `section_key` = 'news-rail';

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'aside_label', 'Assets Ready',
  'aside_value', 'Media Pool',
  'aside_description', '后台已经支持真实 COS 上传。现在只需要继续把图片、视频和媒体资料逐步补齐。'
)
WHERE `section_key` = 'media-hero';

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '影像中心不只是展示区，它还会逐步成为对外传播和媒体协作的资料源。',
  'body', '这里会持续承接活动现场图、舞台视频、媒体资料包和合作参考素材，让官网既能展示风采，也能服务传播与合作判断。',
  'signals', JSON_ARRAY(
    JSON_OBJECT('label', 'COS', 'value', 'Live'),
    JSON_OBJECT('label', 'Visuals', 'value', 'Trust Asset'),
    JSON_OBJECT('label', 'Press Kit', 'value', 'Ready Flow')
  )
)
WHERE `section_key` = 'media-distribution';

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT('headline', '图片与视频展示区')
WHERE `section_key` = 'media-visuals';

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT('headline', '文档与资料下载区')
WHERE `section_key` = 'media-documents';

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'aside_label', '合作入口',
  'aside_value', 'Lead Form',
  'aside_description', '提交后会直接进入后台线索列表，便于团队跟进和回访。'
)
WHERE `section_key` = 'contact-hero';

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'why_title', '这个页面的目标不是“留个电话”，而是把合作意向接住。',
  'why_body', '我们会继续把它做成适合商务判断的页面：既保留品牌气质，也让合作方足够快地知道你们能做什么、怎么联系、提交后会发生什么。',
  'blocks', JSON_ARRAY(
    JSON_OBJECT('title', '适合场景', 'body', '商业演出、品牌合作、媒体采访、学校与机构活动、文创联名。'),
    JSON_OBJECT('title', '提交流程', 'body', '提交后会直接进入后台线索列表，团队可以按状态跟进和回访。')
  ),
  'back_label', '返回首页继续浏览',
  'form_title', '提交合作需求',
  'form_body', '提交后会同步进入后台线索列表，方便团队统一跟进。'
)
WHERE `section_key` = 'contact-intro';

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'aside_label', 'Phase One',
  'aside_value', 'Light',
  'aside_description', '成员体系一期先轻量处理，优先保证品牌展示、内容发布和合作转化能力。'
)
WHERE `section_key` = 'team-hero';

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'signals', JSON_ARRAY(
    JSON_OBJECT('label', 'Phase', 'value', 'Lightweight'),
    JSON_OBJECT('label', 'Role', 'value', 'Trust Layer'),
    JSON_OBJECT('label', 'Future', 'value', 'Expandable')
  )
)
WHERE `section_key` = 'team-signals';

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '这里会作为轻量团队介绍页保留，而不是做成社团管理系统。',
  'body', '你前面已经把方向定得很清楚了：成员不是一期主轴。更合理的做法，是把团队信息作为品牌故事的一部分去呈现，而不是维护一整套复杂的人物详情体系。',
  'blocks', JSON_ARRAY(
    JSON_OBJECT('title', '当前策略', 'body', '保留团队入口，后续可以补核心成员卡片、品牌职责和舞台角色说明。'),
    JSON_OBJECT('title', '后续可扩展', 'body', '如果后面确实需要，再从轻量成员表逐步长成完整人物与 IP 内容体系。')
  )
)
WHERE `section_key` = 'team-positioning';
