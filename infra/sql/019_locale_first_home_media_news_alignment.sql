UPDATE `pages`
SET
  `title_en` = 'Fengyun Yingge',
  `summary_en` = 'A brand-led official website designed to explain the team, present the cultural background, and convert serious performance or collaboration inquiries.'
WHERE `page_key` = 'home';

UPDATE `pages`
SET
  `title_en` = 'Media Library',
  `summary_en` = 'A unified gallery for images, video and downloadable media materials.'
WHERE `page_key` = 'gallery';

UPDATE `pages`
SET
  `title_en` = 'Newsroom',
  `summary_en` = 'An editorial stream for official updates, cultural stories and performance recaps.'
WHERE `page_key` = 'news';

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', '风云英歌队',
  'kicker_en', 'FENGYUN YINGGE',
  'headline', '传承英歌之魂',
  'headline_en', 'Inherit the force of Yingge',
  'summary', '我们以鼓点、队列、身体张力与真实现场，把传统文化继续带到今天的舞台与传播语境里。',
  'summary_en', 'We carry rhythm, formation, bodily force and real field energy into today''s stage and communication context.',
  'frame_label', '视觉信号',
  'frame_label_en', 'Visual Signal',
  'frame_title', '把现场感染力、舞台节奏和真实案例一起推到台前。',
  'frame_title_en', 'Bring force, rhythm and real proof to the front of the stage.',
  'frame_body', '首页第一屏不是为了堆信息，而是让第一次访问的人先感受到风云英歌队的品牌气质、舞台张力和合作可信度。',
  'frame_body_en', 'The first screen should help partners feel stage atmosphere, execution quality and credibility before they read too much.',
  'subheadline', '潮汕英歌舞',
  'subheadline_en', 'Brand website / cultural performance / collaboration gateway',
  'primary_href', '/about',
  'primary_label', '了解我们',
  'primary_label_en', 'About the Team',
  'manifest_lines', JSON_ARRAY('英歌新生', '青年之势', '舞台冲击', '文化表达', '合作转化'),
  'manifest_lines_en', JSON_ARRAY('Chaoshan cadence', 'Contemporary staging', 'Collective force', 'Brand storytelling', 'Lead conversion'),
  'secondary_href', '/contact',
  'secondary_label', '联系合作',
  'secondary_label_en', 'Start an Inquiry',
  'positioning_body', '首页不追求信息堆满，而是通过更有节奏的模块顺序，把品牌故事、文化气质、现场实力和合作能力讲清楚。',
  'positioning_body_en', 'The homepage should not feel overloaded. It should use sequence and pacing to explain brand presence, cultural tone, field strength and collaboration readiness.',
  'positioning_points', JSON_ARRAY(
    '先吸引，再建立信任，再推动转化。',
    '首页永远只展示精选内容，不展示全量内容。',
    '每一屏都承担独立任务，而不是平铺后台数据。'
  ),
  'positioning_points_en', JSON_ARRAY(
    'Lead with visual force, then explain the team, then guide visitors naturally toward inquiry and deeper content.',
    'The homepage should curate, not turn into a directory or bulletin board.',
    'Each section should do one clear job so the brand narrative keeps its rhythm.'
  ),
  'structure_headline', '一个以叙事驱动的品牌首页，而不是传统门户。',
  'structure_headline_en', 'A narrative-led homepage rather than a traditional portal.',
  'positioning_headline', '先被视觉吸引，再理解团队定位，最后自然进入合作与内容。',
  'positioning_headline_en', 'Lead with visual force, then explain the team, then guide visitors naturally toward inquiry and deeper content.'
)
WHERE `section_key` = 'hero'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'home');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', '我们是谁',
  'kicker_en', 'Who We Are',
  'headline', '风云英歌队从潮汕现场走向当代品牌表达与舞台叙事。',
  'headline_en', 'Fengyun Yingge moves from the Chaoshan field into contemporary brand presence and stage storytelling.',
  'body', '我们不是把传统放进橱窗，而是把英歌的力量感、仪式感和青年气势，一起带到今天的现场、内容和合作场景里。',
  'body_en', 'We do not place tradition behind glass. We carry the force, ritual and youthfulness of Yingge into today''s field, content and collaboration scenes.',
  'stats', JSON_ARRAY(
    JSON_OBJECT('label', '来自', 'label_en', 'Origin', 'value', '潮汕', 'value_en', 'Chaoshan'),
    JSON_OBJECT('label', '核心', 'label_en', 'Core', 'value', '英歌文化', 'value_en', 'Yingge culture'),
    JSON_OBJECT('label', '场景', 'label_en', 'Scenes', 'value', '演出·传播·合作', 'value_en', 'Performance · Content · Collaboration'),
    JSON_OBJECT('label', '气质', 'label_en', 'Tone', 'value', '青年·现场', 'value_en', 'Youth · Live field')
  )
)
WHERE `section_key` = 'brand-intro'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'home');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', '差异价值',
  'kicker_en', 'What Makes Us Different',
  'headline', '我们把传统的力量感，翻译成今天也能被看见的现场语言。',
  'headline_en', 'We translate the force of tradition into a live language that still feels visible today.',
  'body', '这不是单一的表演团队介绍，而是一个关于文化传承、青年表达、现场张力和多元合作方式的品牌叙事页面。',
  'body_en', 'This is not a simple troupe introduction. It is a brand narrative about cultural continuity, youth expression, stage force and open collaboration.',
  'blocks', JSON_ARRAY(
    JSON_OBJECT('title', '文化传承', 'title_en', 'Cultural Continuity', 'body', '以英歌文化为根，不把它做成空泛符号，而是尊重其来自民间、属于现场的精神。', 'body_en', 'We begin from Yingge culture itself rather than reducing it to a decorative symbol detached from the field.'),
    JSON_OBJECT('title', '青年表达', 'title_en', 'Youth Expression', 'body', '让传统不止停留在“被介绍”，而是继续在青年团队、舞台实践和传播语境中发声。', 'body_en', 'Tradition should not stay trapped inside explanation. It should keep speaking through youth teams, stage practice and contemporary distribution.'),
    JSON_OBJECT('title', '演出张力', 'title_en', 'Stage Force', 'body', '真正的说服力来自现场的节奏、阵列、身体力量与观众感受到的集体气场。', 'body_en', 'Real persuasion comes from rhythm, formation, bodily power and the collective atmosphere audiences actually feel on site.'),
    JSON_OBJECT('title', '多元合作', 'title_en', 'Open Collaboration', 'body', '从校园、文旅到品牌活动，我们希望让英歌进入更多新的对话场景。', 'body_en', 'From campuses and cultural tourism to brand events, we want Yingge to keep entering new public conversations.')
  )
)
WHERE `section_key` = 'value-pillars'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'home');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', '现场高光',
  'kicker_en', 'Live Spotlight',
  'headline', '真正让人相信你们的，不是口号，而是现场。',
  'headline_en', 'What makes people believe you is never the slogan. It is the field itself.',
  'body', '高光演出区应该优先展示最有感染力的图像与视频，让合作方在短时间内感受到舞台张力、执行力和队伍气质。',
  'body_en', 'The spotlight section should show the most persuasive images and video first, so potential partners can feel stage force, execution quality and team temperament quickly.',
  'signals', JSON_ARRAY('舞台冲击', '群体节奏', '真实现场', '影像证明'),
  'signals_en', JSON_ARRAY('Stage force', 'Collective rhythm', 'Real field', 'Visual proof')
)
WHERE `section_key` = 'performance-spotlight'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'home');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'kicker', '合作场景',
  'kicker_en', 'Scenes & Team Spirit',
  'headline', '从校园到品牌活动，合作语境要一眼说清，团队气质也要真实可感。',
  'headline_en', 'From campuses to brand events, the collaboration scene should be obvious at a glance and the team temperament should feel real.',
  'body', '这一屏不是成员名单，而是告诉别人：你们适合哪些合作场景，你们的团队状态和执行气质是什么。',
  'body_en', 'This area should not read like a member list. It should tell people what scenes fit the team, and what kind of execution temperament they can expect.',
  'blocks', JSON_ARRAY(
    JSON_OBJECT('title', '校园活动', 'title_en', 'Campus Events', 'body', '适合校园演出、文化节、青年活动与公共传播场景。', 'body_en', 'Suitable for campus performances, culture festivals, youth events and public-facing programs.'),
    JSON_OBJECT('title', '商业演出', 'title_en', 'Brand Performance', 'body', '适合品牌发布、商业活动与需要强现场氛围的舞台表达。', 'body_en', 'Suitable for launches, branded events and stage moments that need strong field atmosphere.'),
    JSON_OBJECT('title', '文旅活动', 'title_en', 'Cultural Tourism', 'body', '适合城市文化、节庆活动和地方文化展示场景。', 'body_en', 'Suitable for city culture programs, festival appearances and regional cultural showcases.'),
    JSON_OBJECT('title', '团队气质', 'title_en', 'Team Temperament', 'body', '青年、热血、真实、有训练状态，是风云英歌队最容易被感受到的集体印象。', 'body_en', 'Youthful, intense, real and visibly trained are the qualities people feel first from Fengyun Yingge as a collective.')
  )
)
WHERE `section_key` = 'collaboration-scenarios'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'home');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'aside_label', '素材状态',
  'aside_label_en', 'Assets Ready',
  'aside_value', '资料池',
  'aside_value_en', 'Media Pool',
  'aside_description', '后台已经支持真实 COS 上传。现在只需要继续把图片、视频和媒体资料逐步补齐。',
  'aside_description_en', 'The upload pipeline is live. The next step is simply to keep adding stronger official visuals, video and partner-facing files.'
)
WHERE `section_key` = 'media-hero'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'gallery');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '影像中心不只是展示区，它还会逐步成为对外传播和媒体协作的资料源。',
  'headline_en', 'The media page should feel like a visual proof layer, not a raw file dump.',
  'body', '这里会持续承接活动现场图、舞台视频、媒体资料包和合作参考素材，让官网既能展示风采，也能服务传播与合作判断。',
  'body_en', 'It should keep absorbing stage visuals, performance video and press materials so the website can both inspire and support collaboration.',
  'signals', JSON_ARRAY(
    JSON_OBJECT('label', '素材库', 'label_en', 'COS', 'value', '已接入', 'value_en', 'Live'),
    JSON_OBJECT('label', '视觉层', 'label_en', 'Visuals', 'value', '信任资产', 'value_en', 'Trust Asset'),
    JSON_OBJECT('label', '资料包', 'label_en', 'Press Kit', 'value', '可持续补齐', 'value_en', 'Ready Flow')
  )
)
WHERE `section_key` = 'media-distribution'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'gallery');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '图片与视频展示区',
  'headline_en', 'Browse the image and video library',
  'featuredLabel', '主视觉',
  'featuredLabel_en', 'Featured Visual',
  'supportLabel', '辅助视觉',
  'supportLabel_en', 'Support Grid'
)
WHERE `section_key` = 'media-visuals'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'gallery');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'headline', '文档与资料下载区',
  'headline_en', 'Documents and downloadable materials',
  'body', '资料下载区更像媒体支持与合作准备区，不应该抢走前面影像内容的视觉节奏，但必须让需要资料的人足够快地拿到入口。',
  'body_en', 'Downloadable materials belong to the support layer. They should not overpower the visuals, but they do need to be easy to find for media, schools and partner teams.',
  'buttonLabel', '如需更多正式资料可先联系合作',
  'buttonLabel_en', 'Need a more formal package? The contact page is the fastest next step.'
)
WHERE `section_key` = 'media-documents'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'gallery');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'aside_label', '当前内容流',
  'aside_label_en', 'Current Feed',
  'aside_value', '持续更新',
  'aside_value_en', 'Live Stream',
  'aside_description', '动态中心不做传统公告栏，而是承接演出回顾、文化解读、官方发布和媒体动态的内容中心。',
  'aside_description_en', 'The article pipeline is already connected. The English page now follows the same list logic as the Chinese newsroom.'
)
WHERE `section_key` = 'news-hero'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'news');

UPDATE `page_sections`
SET `props_json` = JSON_OBJECT(
  'featuredLabel', '焦点内容',
  'featuredLabel_en', 'Featured Story',
  'listingHeadline', '动态中心要像内容流，而不是通知栏。',
  'listingHeadline_en', 'The newsroom should feel like an editorial stream, not an archive.',
  'listingBody', '这里只承接最值得放上门户的动态、回顾和文化内容。分类筛选是为了帮助访客理解内容方向，而不是让页面看起来像数据库。',
  'listingBody_en', 'This page carries performance recaps, official updates and culture stories in one unified line so the brand feels active, visible and trustworthy.',
  'emptyTitle', '动态中心已经准备好，等待正式内容持续进入。',
  'emptyTitle_en', 'The newsroom is connected and waiting for more content.',
  'emptyBody', '你可以从后台手工创作文章，也可以输入公众号文章链接导入为待校对草稿。',
  'emptyBody_en', 'Once more stories are published in the admin system, this page becomes the English-facing editorial entry.'
)
WHERE `section_key` = 'news-curation'
  AND `page_id` = (SELECT `id` FROM `pages` WHERE `page_key` = 'news');

UPDATE `article_tags`
SET `name_en` = CASE `slug`
  WHEN 'heritage' THEN 'Intangible Heritage'
  WHEN 'yingge' THEN 'Yingge Dance'
  WHEN 'performance' THEN 'Performance'
  WHEN 'event' THEN 'Event'
  ELSE `name_en`
END
WHERE `name_en` IS NULL OR `name_en` = '';
