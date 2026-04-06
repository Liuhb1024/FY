export type PortalFieldKind =
  | "text"
  | "textarea"
  | "number"
  | "boolean"
  | "stringList"
  | "storyBlocks"
  | "keyValueList"
  | "visualStage";

export type PortalFieldBlueprint = {
  key: string;
  label: string;
  kind: PortalFieldKind;
  group?: string;
  description?: string;
  placeholder?: string;
  rows?: number;
};

export type PortalModuleBlueprint = {
  sectionKey: string;
  label: string;
  description: string;
  affects?: string;
  dependsOn?: string[];
  fields: PortalFieldBlueprint[];
};

export type PortalPageBlueprint = {
  pageKey: string;
  label: string;
  eyebrow: string;
  description: string;
  previewPath: string;
  modules: PortalModuleBlueprint[];
  goal?: string;
  visitorOutcome?: string;
  editingTips?: string[];
  commonAssets?: string[];
  relatedWorkspaces?: Array<{
    key: string;
    label: string;
    description: string;
  }>;
  notes?: string[];
  includesContactSettings?: boolean;
};

export const portalPageOrder = [
  "home",
  "about",
  "culture",
  "news",
  "gallery",
  "contact",
  "team",
] as const;

export const portalPageBlueprints: PortalPageBlueprint[] = [
  {
    pageKey: "home",
    label: "首页编辑",
    eyebrow: "Portal / Home",
    description: "首页按首屏叙事、内容信号和转化模块拆开维护，不再用通用 JSON 编辑。",
    previewPath: "/",
    goal: "让第一次进入官网的访客在短时间内完成品牌认知、文化感知和合作信任判断。",
    visitorOutcome: "访客应该先被首屏吸引，再快速理解“你们是谁、为什么值得继续看、如何进一步联系”。",
    editingTips: [
      "首屏标题和视觉文案优先保持克制，不要把所有信息一次塞进第一屏。",
      "首页只放精选内容，不做内容总表。",
      "改完首页后，至少回门户检查首屏、精选动态和联系转化三块节奏是否顺。",
    ],
    commonAssets: ["精选动态", "里程碑", "首页主视觉", "联系合作 CTA"],
    relatedWorkspaces: [
      { key: "articles", label: "动态内容", description: "维护首页引用的精选动态和文章内容。" },
      { key: "milestones", label: "里程碑", description: "维护首页里程碑模块引用的成长节点。" },
      { key: "settings", label: "联系与社媒", description: "维护首页联系转化区会引用的公共联系信息。" },
    ],
    modules: [
      {
        sectionKey: "hero",
        label: "Hero 首屏",
        description: "负责首页第一屏的品牌表达、按钮和视觉文案。",
        affects: "前台首页首屏的大标题、按钮、视觉卡和宣言滚动带，是整个站点的第一印象。",
        fields: [
          { key: "kicker", label: "上方标签", kind: "text", group: "基础文案" },
          { key: "subheadline", label: "副标题", kind: "text", group: "基础文案" },
          { key: "headline", label: "主标题", kind: "text", group: "基础文案" },
          { key: "summary", label: "摘要", kind: "textarea", rows: 3, group: "基础文案" },
          { key: "primary_label", label: "主按钮文案", kind: "text", group: "首屏按钮" },
          { key: "primary_href", label: "主按钮链接", kind: "text", group: "首屏按钮" },
          { key: "secondary_label", label: "次按钮文案", kind: "text", group: "首屏按钮" },
          { key: "secondary_href", label: "次按钮链接", kind: "text", group: "首屏按钮" },
          { key: "frame_label", label: "视觉卡标签", kind: "text", group: "视觉说明卡" },
          { key: "frame_title", label: "视觉卡标题", kind: "textarea", rows: 2, group: "视觉说明卡" },
          { key: "frame_body", label: "视觉卡说明", kind: "textarea", rows: 3, group: "视觉说明卡" },
          { key: "structure_headline", label: "模块说明标题", kind: "text", group: "定位与宣言" },
          { key: "positioning_headline", label: "定位标题", kind: "textarea", rows: 2, group: "定位与宣言" },
          { key: "positioning_body", label: "定位正文", kind: "textarea", rows: 3, group: "定位与宣言" },
          { key: "positioning_points", label: "定位要点", kind: "stringList", group: "定位与宣言" },
          { key: "manifest_lines", label: "宣言滚动带", kind: "stringList", group: "定位与宣言" },
        ],
      },
      {
        sectionKey: "hero-visual-stage",
        label: "Hero 视觉舞台",
        description: "直接维护首页首屏右侧的主视觉切换和信任信号，不再依赖素材中心自动取图。",
        affects: "前台首页第一屏右侧的视觉舞台、视觉文案和信任信号卡片。",
        fields: [
          {
            key: "stage",
            label: "视觉舞台内容",
            kind: "visualStage",
            description: "支持上传首页专属图片或视频、维护中英文文案，并设置右侧信任信号。",
          },
        ],
      },
      {
        sectionKey: "brand-intro",
        label: "品牌简介与核心数据",
        description: "控制首页第二屏的团队介绍和可信信号卡。",
        affects: "首页首屏之后的“我们是谁”与基础信任区，是把氛围感转成可信感的第一层。",
        fields: [
          { key: "kicker", label: "上方标签", kind: "text", group: "品牌简介" },
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2, group: "品牌简介" },
          { key: "body", label: "模块正文", kind: "textarea", rows: 4, group: "品牌简介" },
          { key: "stats", label: "核心数据卡", kind: "keyValueList", group: "核心数据" },
        ],
      },
      {
        sectionKey: "value-pillars",
        label: "核心价值模块",
        description: "控制首页第三屏的差异化价值卡片。",
        affects: "首页中段的品牌价值区，用来讲清“我们有什么不一样”。",
        fields: [
          { key: "kicker", label: "上方标签", kind: "text", group: "模块头部" },
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2, group: "模块头部" },
          { key: "body", label: "模块正文", kind: "textarea", rows: 3, group: "模块头部" },
          { key: "blocks", label: "价值卡片", kind: "storyBlocks", group: "价值卡片" },
        ],
      },
      {
        sectionKey: "performance-spotlight",
        label: "高光演出模块",
        description: "控制首页高光现场、影像和舞台张力说明。",
        affects: "首页最强的影像证明区，会决定访客是否真正相信这支队伍有现场感染力。",
        dependsOn: ["图片素材", "视频素材"],
        fields: [
          { key: "kicker", label: "上方标签", kind: "text", group: "模块头部" },
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2, group: "模块头部" },
          { key: "body", label: "模块正文", kind: "textarea", rows: 4, group: "模块头部" },
          { key: "signals", label: "高光关键词", kind: "stringList", group: "高光信号" },
        ],
      },
      {
        sectionKey: "featured-articles",
        label: "精选资讯模块",
        description: "控制首页资讯区标题和引用文章数量。",
        affects: "首页中段的精选动态卡片区，会直接影响访客对内容活跃度的判断。",
        dependsOn: ["动态内容库", "精选文章"],
        fields: [
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2 },
          { key: "limit", label: "展示数量", kind: "number" },
          { key: "featuredOnly", label: "只显示精选", kind: "boolean" },
        ],
      },
      {
        sectionKey: "milestones",
        label: "里程碑模块",
        description: "控制首页里程碑标题和引用数量。",
        affects: "首页里程碑区，用来快速建立可信度和成长轨迹。",
        dependsOn: ["里程碑"],
        fields: [
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2 },
          { key: "limit", label: "展示数量", kind: "number" },
        ],
      },
      {
        sectionKey: "collaboration-scenarios",
        label: "合作场景与团队气质模块",
        description: "控制首页后段的合作场景与团队气质表达。",
        affects: "首页靠后的商务判断区，用来告诉访客你们适合什么合作场景、团队气质是什么。",
        fields: [
          { key: "kicker", label: "上方标签", kind: "text", group: "模块头部" },
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2, group: "模块头部" },
          { key: "body", label: "模块正文", kind: "textarea", rows: 4, group: "模块头部" },
          { key: "blocks", label: "场景卡片", kind: "storyBlocks", group: "合作场景" },
          { key: "team_title", label: "团队展示标题", kind: "textarea", rows: 2, group: "团队气质" },
          { key: "team_body", label: "团队展示正文", kind: "textarea", rows: 3, group: "团队气质" },
        ],
      },
      {
        sectionKey: "contact-cta",
        label: "联系转化模块",
        description: "控制首页合作转化区的文案与按钮。",
        affects: "首页底部或中后段的联系合作收口区，是从品牌展示走向转化的最后一步。",
        fields: [
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2 },
          { key: "body", label: "模块正文", kind: "textarea", rows: 3 },
          { key: "primary_label", label: "主按钮文案", kind: "text" },
          { key: "primary_href", label: "主按钮链接", kind: "text" },
          { key: "secondary_label", label: "次按钮文案", kind: "text" },
          { key: "secondary_href", label: "次按钮链接", kind: "text" },
          { key: "show_contact_info", label: "显示联系信息", kind: "boolean" },
        ],
      },
    ],
  },
  {
    pageKey: "about",
    label: "关于我们",
    eyebrow: "Portal / About",
    description: "关于页是品牌说明页，要用身份认知、文化出处和可信事实建立信任。",
    previewPath: "/about",
    goal: "用最少但最有力的内容讲清团队身份、文化出处、品牌立场和可信度。",
    visitorOutcome: "访客看完后应该明确知道你们是谁、来自哪里、为什么重要，而不是只记住一些零散事实。",
    editingTips: [
      "优先让访客快速建立身份认知，再展开品牌故事和发展历程。",
      "这页更像品牌故事页，不是成员通讯录。",
      "故事卡和数据卡要短而准，适合合作方和国际访客快速扫读。",
    ],
    commonAssets: ["团队主图", "可信数据卡", "品牌故事卡", "里程碑", "联系合作 CTA"],
    relatedWorkspaces: [
      { key: "milestones", label: "里程碑", description: "维护关于页的发展历程和可信度节点。" },
      { key: "assets:images", label: "图片素材", description: "维护关于页主图、团队合照和故事配图。" },
      { key: "settings", label: "联系与社媒", description: "如果 CTA 需要同步联系方式或社媒入口，可从这里检查公共信息。" },
    ],
    modules: [
      {
        sectionKey: "about-hero",
        label: "页面首屏模块",
        description: "控制关于页首屏的身份认知、主视觉说明和页面摘要。",
        affects: "关于页第一屏的大标题、定位说明和右侧身份卡，是合作方与媒体理解团队的第一入口。",
        fields: [
          { key: "kicker", label: "上方标签", kind: "text", group: "页面首屏" },
          { key: "headline", label: "主标题", kind: "textarea", rows: 2, group: "页面首屏" },
          { key: "subheadline", label: "副标题", kind: "textarea", rows: 2, group: "页面首屏" },
          { key: "summary", label: "页面摘要", kind: "textarea", rows: 3, group: "页面首屏" },
          { key: "frame_label", label: "身份卡标签", kind: "text", group: "身份卡" },
          { key: "frame_title", label: "身份卡标题", kind: "textarea", rows: 2, group: "身份卡" },
          { key: "frame_body", label: "身份卡说明", kind: "textarea", rows: 3, group: "身份卡" },
        ],
      },
      {
        sectionKey: "about-identity",
        label: "我们是谁模块",
        description: "控制关于页的团队身份介绍和阅读引导。",
        affects: "关于页前半段的身份说明区，用来回答“风云英歌队是什么”。",
        fields: [
          { key: "kicker", label: "上方标签", kind: "text", group: "身份说明" },
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2, group: "身份说明" },
          { key: "body", label: "模块正文", kind: "textarea", rows: 4, group: "身份说明" },
          { key: "quote", label: "强调短句", kind: "textarea", rows: 2, group: "阅读引导" },
          { key: "highlights", label: "补充要点", kind: "stringList", group: "阅读引导" },
        ],
      },
      {
        sectionKey: "about-credibility",
        label: "核心数据模块",
        description: "控制关于页的数据卡与可信信号。",
        affects: "关于页中段的可信度建立区，用来把品牌故事转成可判断的事实。",
        fields: [
          { key: "kicker", label: "上方标签", kind: "text", group: "模块头部" },
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2, group: "模块头部" },
          { key: "stats", label: "数据卡列表", kind: "keyValueList", group: "可信数据" },
        ],
      },
      {
        sectionKey: "brand-story",
        label: "品牌故事模块",
        description: "控制品牌故事说明、故事卡片和可信信号带。",
        affects: "关于页的主叙事区，用来解释团队为什么成立、为什么坚持、为什么继续做当代表达。",
        fields: [
          { key: "kicker", label: "上方标签", kind: "text", group: "模块头部" },
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2, group: "模块头部" },
          { key: "body", label: "模块正文", kind: "textarea", rows: 3, group: "模块头部" },
          { key: "blocks", label: "故事卡片", kind: "storyBlocks", group: "品牌故事" },
          { key: "signals", label: "信号带", kind: "keyValueList", group: "可信信号" },
        ],
      },
      {
        sectionKey: "milestones",
        label: "发展历程模块",
        description: "控制里程碑标题和引用数量。",
        affects: "关于页中段或下段的发展历程区，是可信度和时间脉络最直观的部分。",
        dependsOn: ["里程碑"],
        fields: [
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2 },
          { key: "limit", label: "展示数量", kind: "number" },
          { key: "highlightOnly", label: "只展示高亮节点", kind: "boolean" },
        ],
      },
      {
        sectionKey: "team-spirit",
        label: "团队气质模块",
        description: "控制团队气质、训练状态和当代定位表达。",
        affects: "关于页后段的团队形象区，用来让访客感受到这是一支真实、有训练状态的青年团队。",
        fields: [
          { key: "kicker", label: "上方标签", kind: "text", group: "模块头部" },
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2, group: "模块头部" },
          { key: "body", label: "模块正文", kind: "textarea", rows: 4, group: "模块头部" },
          { key: "signals", label: "气质关键词", kind: "stringList", group: "团队气质" },
        ],
      },
      {
        sectionKey: "about-cta",
        label: "联系合作 CTA",
        description: "控制关于页收尾的合作引导文案和按钮。",
        affects: "关于页底部的转化收口区，让品牌认知自然走向联系合作。",
        fields: [
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2 },
          { key: "body", label: "模块正文", kind: "textarea", rows: 3 },
          { key: "primary_label", label: "主按钮文案", kind: "text" },
          { key: "primary_href", label: "主按钮链接", kind: "text" },
          { key: "secondary_label", label: "次按钮文案", kind: "text" },
          { key: "secondary_href", label: "次按钮链接", kind: "text" },
        ],
      },
    ],
  },
  {
    pageKey: "culture",
    label: "英歌文化",
    eyebrow: "Portal / Culture",
    description: "文化页是沉浸式文化故事页，要用叙事、影像和解释把“什么是英歌”讲清楚。",
    previewPath: "/culture",
    goal: "把“什么是英歌、它为何重要、为什么在今天依然有力量”讲清楚，并用影像和节奏感制造沉浸体验。",
    visitorOutcome: "访客看完后应当对英歌产生基本认知，并理解风云英歌队为什么要继续在当代表达它。",
    editingTips: [
      "这一页更像文化叙事页，不要写成百科词条。",
      "如果有新的文化图文或视频，优先补这一页的沉浸媒体区和延伸阅读。",
      "改完后重点检查文案节奏和页面沉浸感，而不只是字段有没有填满。",
    ],
    commonAssets: ["文化文章", "沉浸式图片/视频", "文化关键词", "联系合作 CTA"],
    relatedWorkspaces: [
      { key: "articles", label: "动态内容", description: "维护文化页引用的解读文章和分类内容。" },
      { key: "assets:videos", label: "视频素材", description: "补充沉浸式视频和文化影像。" },
      { key: "assets:images", label: "图片素材", description: "补充文化页图像和章节配图。" },
      { key: "settings", label: "联系与社媒", description: "如需在页尾衔接联系入口，可同步检查公共联系信息。" },
    ],
    modules: [
      {
        sectionKey: "culture-hero",
        label: "文化首屏模块",
        description: "控制文化页首屏、身份卡和页面摘要。",
        affects: "英歌文化页第一屏的大标题、文化定位和右侧说明卡，是整页沉浸叙事的起点。",
        fields: [
          { key: "kicker", label: "上方标签", kind: "text", group: "页面首屏" },
          { key: "headline", label: "主标题", kind: "textarea", rows: 2, group: "页面首屏" },
          { key: "subheadline", label: "副标题", kind: "textarea", rows: 2, group: "页面首屏" },
          { key: "summary", label: "页面摘要", kind: "textarea", rows: 3, group: "页面首屏" },
          { key: "frame_label", label: "说明卡标签", kind: "text", group: "身份卡" },
          { key: "frame_title", label: "说明卡标题", kind: "textarea", rows: 2, group: "身份卡" },
          { key: "frame_body", label: "说明卡正文", kind: "textarea", rows: 3, group: "身份卡" },
          { key: "primary_label", label: "主按钮文案", kind: "text", group: "首屏按钮" },
          { key: "primary_href", label: "主按钮链接", kind: "text", group: "首屏按钮" },
          { key: "secondary_label", label: "次按钮文案", kind: "text", group: "首屏按钮" },
          { key: "secondary_href", label: "次按钮链接", kind: "text", group: "首屏按钮" },
          { key: "enable_video_background", label: "启用视频背景提示", kind: "boolean", group: "首屏按钮" },
        ],
      },
      {
        sectionKey: "culture-identity",
        label: "英歌是什么模块",
        description: "控制文化页对英歌来源和意义的基础解释。",
        affects: "文化页前半段的解释区，用来回答“英歌是什么、为什么重要”。",
        fields: [
          { key: "kicker", label: "上方标签", kind: "text", group: "基础解释" },
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2, group: "基础解释" },
          { key: "body", label: "模块正文", kind: "textarea", rows: 4, group: "基础解释" },
          { key: "quote", label: "强调短句", kind: "textarea", rows: 2, group: "阅读引导" },
          { key: "highlights", label: "解释要点", kind: "stringList", group: "阅读引导" },
        ],
      },
      {
        sectionKey: "culture-pillars",
        label: "文化核心要素",
        description: "控制英歌文化的核心体验卡片。",
        affects: "文化页中段的故事卡区，用来拆解力量感、仪式感和群像感等关键词。",
        fields: [
          { key: "kicker", label: "上方标签", kind: "text", group: "模块头部" },
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2, group: "模块头部" },
          { key: "blocks", label: "核心卡片", kind: "storyBlocks", group: "文化核心要素" },
        ],
      },
      {
        sectionKey: "culture-immersive",
        label: "沉浸式媒体叙事",
        description: "控制章节叙事与沉浸媒体说明。",
        affects: "文化页最有影像感的一段，用来让访客在滚动中感受到节奏、群像和现场气场。",
        dependsOn: ["图片素材", "视频素材"],
        fields: [
          { key: "kicker", label: "上方标签", kind: "text", group: "模块头部" },
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2, group: "模块头部" },
          { key: "body", label: "模块正文", kind: "textarea", rows: 4, group: "模块头部" },
          { key: "chapters", label: "章节卡片", kind: "storyBlocks", group: "章节叙事" },
        ],
      },
      {
        sectionKey: "culture-perspective",
        label: "当代表达模块",
        description: "控制团队如何理解并继续表达英歌。",
        affects: "文化页后段的观点模块，用来连接“文化解释”和“风云的表达”。",
        fields: [
          { key: "kicker", label: "上方标签", kind: "text", group: "模块头部" },
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2, group: "模块头部" },
          { key: "body", label: "模块正文", kind: "textarea", rows: 4, group: "模块头部" },
          { key: "signals", label: "核心观点", kind: "stringList", group: "当代表达" },
          { key: "quote", label: "观点短句", kind: "textarea", rows: 2, group: "当代表达" },
        ],
      },
      {
        sectionKey: "culture-articles",
        label: "延伸阅读模块",
        description: "控制文化页引用的文章分类与数量。",
        affects: "文化页下方的延伸阅读区，用来承接更深入的文化解读。",
        dependsOn: ["动态内容库", "文化分类文章"],
        fields: [
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2 },
          { key: "categorySlug", label: "文章分类 slug", kind: "text" },
          { key: "limit", label: "展示数量", kind: "number" },
          { key: "mediaHeadline", label: "相关影像标题", kind: "textarea", rows: 2 },
        ],
      },
      {
        sectionKey: "culture-cta",
        label: "联系合作 CTA",
        description: "控制文化页页尾的继续了解与联系引导。",
        affects: "文化页底部的收口区，让理解文化之后的用户有继续浏览或联系的下一步。",
        fields: [
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2 },
          { key: "body", label: "模块正文", kind: "textarea", rows: 3 },
          { key: "primary_label", label: "主按钮文案", kind: "text" },
          { key: "primary_href", label: "主按钮链接", kind: "text" },
          { key: "secondary_label", label: "次按钮文案", kind: "text" },
          { key: "secondary_href", label: "次按钮链接", kind: "text" },
        ],
      },
    ],
  },
  {
    pageKey: "news",
    label: "动态中心",
    eyebrow: "Portal / Updates",
    description: "动态中心统一承接演出回顾、新闻动态、媒体报道与内容更新，是官网持续活跃度的主入口。",
    previewPath: "/news",
    goal: "持续承接演出回顾、官方发布、文化文章和媒体动态，形成品牌持续活跃的内容中心。",
    visitorOutcome: "访客看完后应该觉得这支团队是持续在发生内容、持续有现场、持续在被看见的。",
    editingTips: [
      "动态中心做精选，不做传统公告栏。",
      "优先维护 Featured Story 和专题导向文案，它们决定这页像不像品牌内容中心。",
      "公众号导入的文章最好先校对标题、摘要和封面，再正式发布。",
    ],
    commonAssets: ["精选文章", "文章分类", "公众号导入草稿", "封面图"],
    relatedWorkspaces: [
      { key: "articles", label: "动态内容", description: "手工写文章或导入公众号内容，都会影响动态中心。" },
      { key: "assets:images", label: "图片素材", description: "维护文章封面和动态配图。" },
    ],
    modules: [
      {
        sectionKey: "news-hero",
        label: "资讯首屏模块",
        description: "控制资讯页右侧说明卡。",
        affects: "前台动态中心首屏右侧说明卡，用来告诉访客这页主要看什么内容。",
        fields: [
          { key: "aside_label", label: "侧边标签", kind: "text", group: "侧边说明" },
          { key: "aside_value", label: "侧边主值", kind: "text", group: "侧边说明" },
          { key: "aside_description", label: "侧边说明", kind: "textarea", rows: 3, group: "侧边说明" },
        ],
      },
      {
        sectionKey: "news-signals",
        label: "资讯信号带",
        description: "控制资讯页滚动带关键词。",
        affects: "前台动态中心首屏下方的滚动关键词带，是页面气质和内容方向的第一层提示。",
        fields: [{ key: "signals", label: "滚动关键词", kind: "stringList", group: "滚动信号" }],
      },
      {
        sectionKey: "news-rail",
        label: "专题导向模块",
        description: "控制精选文章右侧的编辑导向说明。",
        affects: "前台 Featured Story 右侧的说明区，用来解释“动态中心”这页为什么存在。",
        dependsOn: ["动态内容库", "文章分类", "精选文章"],
        fields: [
          { key: "headline", label: "标题", kind: "textarea", rows: 2, group: "专题导向" },
          { key: "body", label: "正文", kind: "textarea", rows: 3, group: "专题导向" },
        ],
      },
      {
        sectionKey: "news-curation",
        label: "精选策展模块",
        description: "控制 Featured Story 区的文案与内容流说明。",
        affects: "前台动态中心的精选内容标题、内容流标题和空状态说明。",
        dependsOn: ["动态内容库", "精选文章"],
        fields: [
          { key: "featuredLabel", label: "精选标签", kind: "text", group: "精选内容" },
          { key: "listingHeadline", label: "内容流标题", kind: "textarea", rows: 2, group: "内容流" },
          { key: "listingBody", label: "内容流说明", kind: "textarea", rows: 3, group: "内容流" },
          { key: "emptyTitle", label: "空状态标题", kind: "text", group: "空状态" },
          { key: "emptyBody", label: "空状态说明", kind: "textarea", rows: 3, group: "空状态" },
        ],
      },
      {
        sectionKey: "news-cta",
        label: "联系合作 CTA",
        description: "控制动态中心页尾的收口引导。",
        affects: "前台动态中心底部的联系合作区，让内容浏览自然走向合作与继续了解。",
        fields: [
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2 },
          { key: "body", label: "模块正文", kind: "textarea", rows: 3 },
          { key: "primary_label", label: "主按钮文案", kind: "text" },
          { key: "primary_href", label: "主按钮链接", kind: "text" },
          { key: "secondary_label", label: "次按钮文案", kind: "text" },
          { key: "secondary_href", label: "次按钮链接", kind: "text" },
        ],
      },
    ],
  },
  {
    pageKey: "gallery",
    label: "风采展示",
    eyebrow: "Portal / Media",
    description: "风采展示页承接图片、视频和资料下载，是对外传播资源池。",
    previewPath: "/media",
    goal: "把图片、视频和对外资料组织成一页有气质的影像展厅，而不是素材堆放页。",
    visitorOutcome: "访客看完后应该立刻感受到舞台气质，并能快速找到图片、视频和资料下载入口。",
    editingTips: [
      "这页优先展示最强视觉内容，不要把资料下载区放得比影像内容更抢眼。",
      "图片和视频都属于“视觉证明”，资料下载属于“传播支持”，两者要分层。",
      "新增素材后，记得回前台检查首屏、视觉流和下载区的节奏。",
    ],
    commonAssets: ["图片素材", "视频素材", "文档资料", "资料说明文案"],
    relatedWorkspaces: [
      { key: "assets:images", label: "图片素材", description: "管理风采页引用的图片内容。" },
      { key: "assets:videos", label: "视频素材", description: "管理风采页引用的视频内容。" },
      { key: "assets:documents", label: "文档资料", description: "管理对外下载的文档和资料。" },
    ],
    modules: [
      {
        sectionKey: "media-hero",
        label: "风采首屏模块",
        description: "控制风采页右侧资源说明卡。",
        affects: "前台风采页首屏右侧说明卡，用来告诉访客这页主要看影像还是资料。",
        fields: [
          { key: "kicker", label: "上方标签", kind: "text", group: "页面首屏" },
          { key: "subheadline", label: "副标题", kind: "textarea", rows: 2, group: "页面首屏" },
          { key: "summary", label: "页面摘要", kind: "textarea", rows: 3, group: "页面首屏" },
          { key: "aside_label", label: "侧边标签", kind: "text", group: "侧边说明" },
          { key: "aside_value", label: "侧边主值", kind: "text", group: "侧边说明" },
          { key: "aside_description", label: "侧边说明", kind: "textarea", rows: 3, group: "侧边说明" },
        ],
      },
      {
        sectionKey: "media-distribution",
        label: "传播说明模块",
        description: "控制风采页中段的传播定位和信号带。",
        affects: "前台媒体说明区，用来把“素材展示”提升成“传播资源中心”的感觉。",
        fields: [
          { key: "headline", label: "标题", kind: "textarea", rows: 2, group: "传播定位" },
          { key: "body", label: "正文", kind: "textarea", rows: 3, group: "传播定位" },
          { key: "signals", label: "信号带", kind: "keyValueList", group: "传播定位" },
        ],
      },
      {
        sectionKey: "media-visuals",
        label: "视觉素材模块",
        description: "控制图片与视频区标题。",
        affects: "前台图片与视频内容流的总标题。",
        dependsOn: ["图片素材", "视频素材"],
        fields: [
          { key: "headline", label: "模块标题", kind: "text", group: "图片与视频" },
          { key: "body", label: "模块说明", kind: "textarea", rows: 3, group: "图片与视频" },
          { key: "featuredLabel", label: "主视觉标签", kind: "text", group: "图片与视频" },
          { key: "supportLabel", label: "辅助视觉标签", kind: "text", group: "图片与视频" },
        ],
      },
      {
        sectionKey: "media-documents",
        label: "资料下载模块",
        description: "控制文档资料区标题。",
        affects: "前台资料下载区的标题和定位。",
        dependsOn: ["文档资料"],
        fields: [
          { key: "headline", label: "模块标题", kind: "text", group: "文档资料" },
          { key: "body", label: "模块说明", kind: "textarea", rows: 3, group: "文档资料" },
          { key: "buttonLabel", label: "资料说明按钮文案", kind: "text", group: "文档资料" },
        ],
      },
      {
        sectionKey: "media-cta",
        label: "联系合作 CTA",
        description: "控制风采页底部从影像浏览走向合作咨询的收口。",
        affects: "前台风采展示页底部的合作引导区。",
        fields: [
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2 },
          { key: "body", label: "模块正文", kind: "textarea", rows: 3 },
          { key: "primary_label", label: "主按钮文案", kind: "text" },
          { key: "primary_href", label: "主按钮链接", kind: "text" },
          { key: "secondary_label", label: "次按钮文案", kind: "text" },
          { key: "secondary_href", label: "次按钮链接", kind: "text" },
        ],
      },
    ],
  },
  {
    pageKey: "contact",
    label: "联系合作",
    eyebrow: "Portal / Contact",
    description: "联系页需要同时管理品牌转化文案、联系信息和表单说明。",
    previewPath: "/contact",
    goal: "在保留品牌气质的同时，让合作方足够快地完成判断、联系和提交需求。",
    visitorOutcome: "访客看完后应该明确知道能合作什么、怎么联系、提交需求后会发生什么。",
    editingTips: [
      "这页最重要的是转化，不要写太多空洞品牌话术。",
      "联系方式、二维码和表单说明要保持同步，不要让用户看到多个互相矛盾的入口。",
      "每次改完联系页，都要检查页脚和联系与社媒工作区的公共信息是否一致。",
    ],
    commonAssets: ["联系方式", "社媒链接", "二维码矩阵", "合作类型说明", "提交成功页"],
    relatedWorkspaces: [
      { key: "settings", label: "联系与社媒", description: "维护电话、邮箱、社媒入口和二维码矩阵。" },
      { key: "leads", label: "合作线索", description: "查看门户联系页提交过来的合作需求。" },
    ],
    includesContactSettings: true,
    modules: [
      {
        sectionKey: "contact-hero",
        label: "联系首屏模块",
        description: "控制联系页右侧合作入口说明。",
        affects: "前台联系合作页首屏右侧的合作入口说明卡，是用户判断是否提交线索的第一步。",
        fields: [
          { key: "kicker", label: "上方标签", kind: "text", group: "页面首屏" },
          { key: "subheadline", label: "副标题", kind: "textarea", rows: 2, group: "页面首屏" },
          { key: "summary", label: "页面摘要", kind: "textarea", rows: 3, group: "页面首屏" },
          { key: "aside_label", label: "侧边标签", kind: "text", group: "首屏说明" },
          { key: "aside_value", label: "侧边主值", kind: "text", group: "首屏说明" },
          { key: "aside_description", label: "侧边说明", kind: "textarea", rows: 3, group: "首屏说明" },
        ],
      },
      {
        sectionKey: "contact-intro",
        label: "联系说明模块",
        description: "控制左侧联系说明、适合场景和表单区标题。",
        affects: "前台联系合作页左侧说明区和右侧表单标题，是整页转化文案的核心。",
        dependsOn: ["联系方式", "社媒链接", "二维码矩阵"],
        fields: [
          { key: "why_title", label: "说明标题", kind: "textarea", rows: 2, group: "合作说明" },
          { key: "why_body", label: "说明正文", kind: "textarea", rows: 4, group: "合作说明" },
          { key: "directions", label: "合作方向列表", kind: "stringList", group: "合作说明" },
          { key: "blocks", label: "信息卡片", kind: "storyBlocks", group: "合作说明" },
          { key: "back_label", label: "返回按钮文案", kind: "text", group: "表单区域" },
          { key: "form_title", label: "表单标题", kind: "text", group: "表单区域" },
          { key: "form_body", label: "表单说明", kind: "textarea", rows: 3, group: "表单区域" },
        ],
      },
      {
        sectionKey: "contact-form",
        label: "合作表单模块",
        description: "控制表单字段显示和提交后的引导。",
        affects: "前台联系合作页右侧表单区和提交后的预期说明。",
        fields: [
          { key: "show_budget", label: "显示预算字段", kind: "boolean", group: "表单字段" },
          { key: "show_event_date", label: "显示活动时间字段", kind: "boolean", group: "表单字段" },
          { key: "show_event_location", label: "显示活动地点字段", kind: "boolean", group: "表单字段" },
          { key: "success_hint", label: "提交成功提示", kind: "textarea", rows: 3, group: "表单字段" },
        ],
      },
      {
        sectionKey: "contact-success",
        label: "提交成功页模块",
        description: "控制提交成功页标题、正文和按钮。",
        affects: "前台联系合作表单提交成功后的承接页面。",
        fields: [
          { key: "headline", label: "成功标题", kind: "textarea", rows: 2 },
          { key: "body", label: "成功文案", kind: "textarea", rows: 3 },
          { key: "primary_label", label: "主按钮文案", kind: "text" },
          { key: "primary_href", label: "主按钮链接", kind: "text" },
          { key: "secondary_label", label: "次按钮文案", kind: "text" },
          { key: "secondary_href", label: "次按钮链接", kind: "text" },
        ],
      },
    ],
  },
  {
    pageKey: "team",
    label: "团队形象（轻量）",
    eyebrow: "Portal / Team",
    description: "团队页保持轻量，更强调团队气质、核心角色与训练状态，而不是完整成员名录。",
    previewPath: "/team",
    goal: "用轻量方式呈现团队气质和青年状态，不把这页做成通讯录。",
    visitorOutcome: "访客看完后应该感受到团队是真实、有训练状态、有集体精神的，而不是只看到成员名单。",
    editingTips: [
      "团队页更适合讲“集体气质”，不要做通讯录式排版。",
      "优先放团队合照、训练状态和角色说明，而不是个人履历。",
      "如果后续成员信息变多，也建议保持首页和关于页轻量引用，不要让团队页喧宾夺主。",
    ],
    commonAssets: ["团队主图", "训练照片", "角色说明卡"],
    relatedWorkspaces: [
      { key: "assets:images", label: "图片素材", description: "维护团队主图、训练照和形象图。" },
      { key: "settings", label: "联系与社媒", description: "如需在团队页延伸到合作入口，可同步检查公共联系信息。" },
    ],
    modules: [
      {
        sectionKey: "team-hero",
        label: "团队首屏模块",
        description: "控制团队页右侧轻量说明卡。",
        affects: "前台团队页首屏右侧说明卡，用来快速建立团队印象。",
        fields: [
          { key: "aside_label", label: "侧边标签", kind: "text" },
          { key: "aside_value", label: "侧边主值", kind: "text" },
          { key: "aside_description", label: "侧边说明", kind: "textarea", rows: 3 },
        ],
      },
      {
        sectionKey: "team-signals",
        label: "团队信号带",
        description: "控制团队页的轻量信号卡。",
        affects: "前台团队气质概览区，用来强化集体感和训练状态。",
        fields: [{ key: "signals", label: "信号卡", kind: "keyValueList" }],
      },
      {
        sectionKey: "team-positioning",
        label: "团队定位模块",
        description: "控制团队页的定位说明和扩展方向。",
        affects: "前台团队定位和扩展说明区，决定这页是“有气质的形象页”还是“信息堆砌页”。",
        fields: [
          { key: "headline", label: "标题", kind: "textarea", rows: 2 },
          { key: "body", label: "正文", kind: "textarea", rows: 4 },
          { key: "blocks", label: "扩展说明卡", kind: "storyBlocks" },
        ],
      },
      {
        sectionKey: "team-roles",
        label: "核心角色模块",
        description: "控制团队页的轻量角色说明卡。",
        affects: "前台团队页中段的角色概览区。",
        fields: [
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2 },
          { key: "body", label: "模块正文", kind: "textarea", rows: 3 },
          { key: "blocks", label: "角色卡片", kind: "storyBlocks" },
        ],
      },
      {
        sectionKey: "team-routine",
        label: "训练与日常模块",
        description: "控制团队日常训练和集体气质说明。",
        affects: "前台团队页后段的训练与日常区。",
        fields: [
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2 },
          { key: "body", label: "模块正文", kind: "textarea", rows: 3 },
          { key: "blocks", label: "训练卡片", kind: "storyBlocks" },
        ],
      },
      {
        sectionKey: "team-cta",
        label: "联系合作 CTA",
        description: "控制团队页底部从形象浏览走向合作咨询的收口。",
        affects: "前台团队页底部的合作引导区。",
        fields: [
          { key: "headline", label: "模块标题", kind: "textarea", rows: 2 },
          { key: "body", label: "模块正文", kind: "textarea", rows: 3 },
          { key: "primary_label", label: "主按钮文案", kind: "text" },
          { key: "primary_href", label: "主按钮链接", kind: "text" },
          { key: "secondary_label", label: "次按钮文案", kind: "text" },
          { key: "secondary_href", label: "次按钮链接", kind: "text" },
        ],
      },
    ],
  },
];

export function getPortalPageBlueprint(pageKey: string) {
  return portalPageBlueprints.find((item) => item.pageKey === pageKey) ?? null;
}

export function getPortalModuleBlueprint(pageKey: string, sectionKey: string) {
  const page = getPortalPageBlueprint(pageKey);
  return page?.modules.find((item) => item.sectionKey === sectionKey) ?? null;
}

function validateStringList(key: string, value: unknown) {
  if (value === undefined) {
    return null;
  }

  if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) {
    return `${key} 需要是字符串数组`;
  }

  return null;
}

function validateStoryBlocks(key: string, value: unknown) {
  if (value === undefined) {
    return null;
  }

  if (!Array.isArray(value)) {
    return `${key} 需要是故事卡片数组`;
  }

  const invalidItem = value.some((item) => {
    if (!item || typeof item !== "object") {
      return true;
    }

    const record = item as Record<string, unknown>;
    const localizedKeys = ["title", "body", "title_en", "body_en"];
    return localizedKeys.some((fieldKey) => {
      const fieldValue = record[fieldKey];
      return fieldValue !== undefined && typeof fieldValue !== "string";
    });
  });

  return invalidItem ? `${key} 中的每个卡片都需要是双语字符串字段` : null;
}

function validateKeyValueList(key: string, value: unknown) {
  if (value === undefined) {
    return null;
  }

  if (!Array.isArray(value)) {
    return `${key} 需要是键值对数组`;
  }

  const invalidItem = value.some((item) => {
    if (!item || typeof item !== "object") {
      return true;
    }

    const record = item as Record<string, unknown>;
    const localizedKeys = ["label", "value", "label_en", "value_en"];
    return localizedKeys.some((fieldKey) => {
      const fieldValue = record[fieldKey];
      return fieldValue !== undefined && typeof fieldValue !== "string";
    });
  });

  return invalidItem ? `${key} 中的每一项都需要是双语字符串字段` : null;
}

function validateVisualStageProps(value: unknown) {
  if (value === undefined) {
    return null;
  }

  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return "Hero 视觉舞台需要是对象";
  }

  const record = value as Record<string, unknown>;

  if (record.autoplay !== undefined && typeof record.autoplay !== "boolean") {
    return "Hero 视觉舞台 autoplay 需要是布尔值";
  }

  if (record.transition_ms !== undefined && typeof record.transition_ms !== "number") {
    return "Hero 视觉舞台 transition_ms 需要是数字";
  }

  if (record.items !== undefined) {
    if (!Array.isArray(record.items)) {
      return "Hero 视觉条目需要是数组";
    }

    const invalidVisualItem = record.items.some((item) => {
      if (!item || typeof item !== "object" || Array.isArray(item)) {
        return true;
      }

      const visualRecord = item as Record<string, unknown>;
      const stringKeys = [
        "id",
        "media_kind",
        "asset_url",
        "asset_url_en",
        "asset_alt",
        "asset_alt_en",
        "eyebrow",
        "eyebrow_en",
        "title",
        "title_en",
        "body",
        "body_en",
        "cta_label",
        "cta_label_en",
        "cta_href",
      ];
      const booleanKeys = ["enabled"];
      const numberKeys = ["sort_order"];

      return (
        stringKeys.some((key) => visualRecord[key] !== undefined && typeof visualRecord[key] !== "string") ||
        booleanKeys.some((key) => visualRecord[key] !== undefined && typeof visualRecord[key] !== "boolean") ||
        numberKeys.some((key) => visualRecord[key] !== undefined && typeof visualRecord[key] !== "number")
      );
    });

    if (invalidVisualItem) {
      return "Hero 视觉条目中的字段格式不正确";
    }
  }

  if (record.trust_signals !== undefined) {
    if (!Array.isArray(record.trust_signals)) {
      return "Hero 信任信号需要是数组";
    }

    const invalidTrustSignal = record.trust_signals.some((item) => {
      if (!item || typeof item !== "object" || Array.isArray(item)) {
        return true;
      }

      const trustRecord = item as Record<string, unknown>;
      return ["label", "label_en", "value", "value_en"].some(
        (key) => trustRecord[key] !== undefined && typeof trustRecord[key] !== "string",
      );
    });

    if (invalidTrustSignal) {
      return "Hero 信任信号中的字段格式不正确";
    }
  }

  return null;
}

export function validatePortalSectionProps(
  pageKey: string,
  sectionKey: string,
  props: Record<string, unknown>,
) {
  const module = getPortalModuleBlueprint(pageKey, sectionKey);
  if (!module) {
    return [];
  }

  return module.fields
    .map((field) => {
      const value = props[field.key];
      const englishValue = props[`${field.key}_en`];

      if (field.kind === "text" || field.kind === "textarea") {
        if (value !== undefined && typeof value !== "string") {
          return `${field.label} 需要是字符串`;
        }
        if (englishValue !== undefined && typeof englishValue !== "string") {
          return `${field.label} 的英文值需要是字符串`;
        }
        return null;
      }

      if (field.kind === "number") {
        return value !== undefined && typeof value !== "number" ? `${field.label} 需要是数字` : null;
      }

      if (field.kind === "boolean") {
        return value !== undefined && typeof value !== "boolean" ? `${field.label} 需要是布尔值` : null;
      }

      if (field.kind === "stringList") {
        return (
          validateStringList(field.label, value) ||
          validateStringList(`${field.label}（英文）`, englishValue)
        );
      }

      if (field.kind === "storyBlocks") {
        return validateStoryBlocks(field.label, value);
      }

      if (field.kind === "keyValueList") {
        return validateKeyValueList(field.label, value);
      }

      if (field.kind === "visualStage") {
        return validateVisualStageProps(props);
      }

      return null;
    })
    .filter((item): item is string => Boolean(item));
}
