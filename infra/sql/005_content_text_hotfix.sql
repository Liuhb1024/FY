SET NAMES utf8mb4;

USE `fengyun`;

UPDATE `navigation_items`
SET `title` = '首页'
WHERE `path` = '/';

UPDATE `navigation_items`
SET `title` = '关于我们'
WHERE `path` = '/about';

UPDATE `navigation_items`
SET `title` = '英歌文化'
WHERE `path` = '/culture';

UPDATE `navigation_items`
SET `title` = '资讯中心'
WHERE `path` = '/news';

UPDATE `navigation_items`
SET `title` = '风采展示'
WHERE `path` = '/media';

UPDATE `navigation_items`
SET `title` = '演出与活动'
WHERE `path` = '/events';

UPDATE `navigation_items`
SET `title` = '联系合作'
WHERE `path` = '/contact';

UPDATE `navigation_items`
SET `title` = '团队成员'
WHERE `path` = '/team';

UPDATE `pages`
SET
  `title` = '首页',
  `subtitle` = '潮汕英歌舞',
  `summary` = '一个以品牌展示为主、以合作转化为目标、兼顾内容沉淀的文化品牌官网。'
WHERE `page_key` = 'home';

UPDATE `pages`
SET
  `title` = '资讯中心',
  `summary` = '品牌动态、文化内容与演出纪实的内容聚合页。'
WHERE `page_key` = 'news';

UPDATE `pages`
SET
  `title` = '风采展示',
  `summary` = '图片、视频与资料内容的统一展示页。'
WHERE `page_key` = 'gallery';

UPDATE `pages`
SET
  `title` = '团队成员',
  `summary` = '一期以轻量团队介绍为主，不做完整成员系统。'
WHERE `page_key` = 'team';

UPDATE `pages`
SET
  `title` = '联系合作',
  `summary` = '联系信息、合作方向与需求提交入口。'
WHERE `page_key` = 'contact';

UPDATE `pages`
SET
  `title` = '关于我们',
  `subtitle` = 'Brand Story',
  `summary` = '这里不是简单的团队简介页，而是品牌故事、文化理解和发展历程的统一入口。'
WHERE `page_key` = 'about';

UPDATE `pages`
SET
  `title` = '英歌文化',
  `subtitle` = 'Heritage & Rhythm',
  `summary` = '英歌文化介绍与非遗背景页面。'
WHERE `page_key` = 'culture';

UPDATE `pages`
SET
  `title` = '演出与活动',
  `subtitle` = 'Performances & Events',
  `summary` = '演出案例与活动纪实页面。'
WHERE `page_key` = 'events';

UPDATE `page_sections`
SET
  `section_name` = '首屏',
  `props_json` = JSON_OBJECT(
    'variant', 'home-hero',
    'kicker', 'FENGYUN YINGGE',
    'subheadline', 'FENGYUN YINGGE',
    'headline', '风云英歌队',
    'summary', '一个以品牌展示为主、以合作转化为目标、兼顾内容沉淀的文化品牌官网。',
    'frame_label', 'Visual Signal',
    'frame_title', '把力量感、仪式感和真实案例一起推到台前。',
    'frame_body', '官网首页不应该只是信息入口，它还要在第一屏就让合作方判断出品牌气质、内容完成度和执行可信度。',
    'structure_headline', '首页模块已经接入真实内容模型',
    'positioning_headline', '不是资讯堆砌站，而是有转化目标的品牌叙事站。',
    'positioning_body', '这一版首页先把品牌气质、页面节奏和后台可配置能力接起来。后续我们会继续把关于、文化、活动与联系合作页串成完整官网体验。',
    'positioning_points', JSON_ARRAY(
      '品牌展示高级感优先，内容运营效率随后补齐。',
      '核心静态页面支持中英双语扩展。',
      '联系合作会是整站最重要的转化入口。'
    ),
    'manifest_lines', JSON_ARRAY(
      '潮汕节奏',
      '当代表达',
      '舞台力量',
      '品牌叙事',
      '合作转化'
    )
  )
WHERE `section_key` = 'hero';

UPDATE `page_sections`
SET
  `section_name` = '精选资讯',
  `props_json` = JSON_OBJECT(
    'limit', 6,
    'featuredOnly', true,
    'headline', '资讯模块已可直接承接后台文章'
  )
WHERE `section_key` = 'featured-articles';

UPDATE `page_sections`
SET
  `section_name` = '发展历程',
  `props_json` = JSON_OBJECT(
    'limit', 4,
    'headline', '里程碑会持续强化品牌可信度和外部认知。'
  )
WHERE `section_key` = 'milestones'
  AND `page_id` = 1;

UPDATE `page_sections`
SET
  `section_name` = '联系转化',
  `props_json` = JSON_OBJECT(
    'headline', '合作表单与后台跟进已经成链。',
    'body', '现在官网不只是展示页面了。访客提交的合作需求已经能写入数据库，并进入后台线索列表，后台已经支持状态流转和跟进备注。',
    'leadType', 'contact',
    'primary_label', '发起合作',
    'primary_href', '/contact',
    'secondary_label', '浏览风采影像',
    'secondary_href', '/media'
  )
WHERE `section_key` = 'contact-cta';

UPDATE `page_sections`
SET
  `section_name` = '品牌故事',
  `props_json` = JSON_OBJECT(
    'theme', 'brand-story',
    'aside_label', 'Brand Story',
    'aside_value', '70 / 30',
    'aside_description', '页面叙事权重按品牌故事为主、团队介绍为辅来组织，和当前一期的产品基调一致。',
    'blocks', JSON_ARRAY(
      JSON_OBJECT(
        'title', '品牌原点',
        'body', '风云英歌队的官网不只是介绍团队，而是要把潮汕英歌舞的精神、当代舞台表现力和团队的品牌气质一起讲清楚。'
      ),
      JSON_OBJECT(
        'title', '对外印象',
        'body', '合作方来到这里，首先要感受到专业、真实、可信，其次才是看到内容列表和联系方式。这也是整站叙事结构的根。'
      ),
      JSON_OBJECT(
        'title', '长期目标',
        'body', '官网会逐步承接演出合作、媒体沟通、文创联名以及后续的英歌槌与 IP 内容扩展，不会只停留在单次展示层面。'
      )
    )
  )
WHERE `section_key` = 'brand-story';

UPDATE `page_sections`
SET
  `section_name` = '发展历程',
  `props_json` = JSON_OBJECT(
    'limit', 8,
    'headline', '发展历程会是关于页最重要的信任资产之一'
  )
WHERE `section_key` = 'milestones'
  AND `page_id` = 6;

UPDATE `page_sections`
SET
  `section_name` = '文化首屏',
  `props_json` = JSON_OBJECT(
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
    'editorial_body', '后台已经具备文章模型。这一页会优先吸收“文化解读”分类内容，让文化介绍保持持续更新，而不是一次性写死。'
  )
WHERE `section_key` = 'culture-hero';

UPDATE `page_sections`
SET
  `section_name` = '活动首屏',
  `props_json` = JSON_OBJECT(
    'theme', 'performances',
    'signals', JSON_ARRAY(
      '优先展示过往案例，而不是一期就做复杂档期系统。',
      '让合作方快速判断演出气质、场景适配度和执行可信度。',
      '未来如需扩展档期、合作类型或活动表单，可以直接在现有结构上生长。'
    ),
    'aside_label', 'Case-first',
    'aside_value', 'Trust',
    'aside_description', '我们已经确认一期不做重预约系统，所以这里会优先服务判断与转化，而不是排期管理。',
    'strategy_title', '演出与活动页的目标，是让人看完之后愿意联系你们。'
  )
WHERE `section_key` = 'events-hero';

UPDATE `articles`
SET
  `title` = '文化同步测试文章',
  `summary` = '用于联调文化页面数据同步的早期测试内容，现已降为草稿。',
  `status` = 'draft',
  `is_featured` = 0
WHERE `slug` = 'culture-sync-sample';

UPDATE `articles`
SET
  `title` = '删除流程测试文章',
  `summary` = '用于验证删除链路的早期测试内容，现已降为草稿。',
  `status` = 'draft',
  `is_featured` = 0
WHERE `slug` = 'delete-smoke-article';

UPDATE `milestones`
SET
  `title` = '里程碑联调样例',
  `description` = '本条为早期联调用样例，现已降为草稿，不在前台展示。',
  `status` = 'draft',
  `is_highlight` = 0
WHERE `id` = 1;

UPDATE `milestones`
SET
  `title` = '里程碑删除测试',
  `description` = '本条为删除链路验证样例，现已降为草稿，不在前台展示。',
  `status` = 'draft',
  `is_highlight` = 0
WHERE `id` = 2;

UPDATE `admin_users`
SET `display_name` = '超级管理员'
WHERE `username` = 'admin';
