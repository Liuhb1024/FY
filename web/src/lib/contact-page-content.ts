import type { PageData, SiteSettingGroup } from "./api";
import { getEnglishDisplayText } from "./content";
import { getLocalizedPageText } from "./metadata";
import { getPortalCopy } from "./portal-copy";
import {
  getBooleanProp,
  getSectionProps,
  getStoryBlocksPropForLocale,
  getStringArrayPropForLocale,
  getStringPropForLocale,
  type StoryBlock,
} from "./page-sections";
import type { SiteLocale } from "./site-locale";
import { getLocalePrefix, isEnglishLocale, toRouteLocale } from "./site-locale";
import { getQrCodeMatrix, groupToRecord } from "./settings";

const defaultContactBlocks = {
  zh_CN: [
    {
      title: "适合场景",
      body: "商业演出、品牌合作、媒体采访、学校与机构活动、文创联名。",
    },
    {
      title: "提交流程",
      body: "提交后会直接进入后台线索列表，团队可以按状态跟进和回访。",
    },
  ],
  en_US: [
    {
      title: "Suitable Scenarios",
      body: "Commercial performances, brand collaborations, school programs, institutional events and cultural projects.",
    },
    {
      title: "Submission Flow",
      body: "Every inquiry goes straight into the admin lead system so the team can review and follow up in a structured way.",
    },
  ],
} as const;

const defaultCooperationDirections = {
  zh_CN: ["商业演出", "校园活动", "文旅活动", "品牌联动", "文化传播项目"],
  en_US: [
    "Commercial performance",
    "Campus event",
    "Cultural tourism",
    "Brand collaboration",
    "Communication project",
  ],
} as const;

export type ContactPageContentModel = {
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    summary: string;
    asideLabel: string;
    asideValue: string;
    asideBody: string;
  };
  intro: {
    kicker: string;
    headline: string;
    body: string;
    directions: string[];
    blocks: StoryBlock[];
    backHref: string;
    backLabel: string;
  };
  trust: {
    methods: Array<{ label: string; value: string; note: string }>;
    social: { label: string; body: string };
    qrEntries: Array<{ platform: string; label: string; imageUrl: string; note: string }>;
  };
  form: {
    kicker: string;
    headline: string;
    body: string;
    hint: string;
    groups: Array<{ key: "identity" | "event" | "brief"; title: string; body: string }>;
    config: {
      showBudgetField: boolean;
      showEventDateField: boolean;
      showEventLocationField: boolean;
      successPath: string;
    };
  };
};

export function buildContactPageContentModel(args: {
  locale: SiteLocale;
  page: PageData | null;
  contactGroup: SiteSettingGroup | null;
  socialGroup: SiteSettingGroup | null;
}): ContactPageContentModel {
  const { contactGroup, locale, page, socialGroup } = args;
  const sectionLocale = toRouteLocale(locale);
  const isEnglish = isEnglishLocale(locale);
  const localePrefix = getLocalePrefix(locale);
  const copy = getPortalCopy(locale).contact;

  const contact = groupToRecord(contactGroup);
  const social = groupToRecord(socialGroup);
  const qrCodeMatrix = getQrCodeMatrix(socialGroup);

  const heroProps = getSectionProps(page, "contact-hero");
  const introProps = getSectionProps(page, "contact-intro");
  const formProps = getSectionProps(page, "contact-form");

  const contactBlocks = getStoryBlocksPropForLocale(
    introProps,
    "blocks",
    [...defaultContactBlocks[locale]],
    sectionLocale,
  );
  const cooperationDirections = getStringArrayPropForLocale(
    introProps,
    "directions",
    [...defaultCooperationDirections[locale]],
    sectionLocale,
  );

  const translatedAddress = isEnglish
    ? getEnglishDisplayText(contact.service_address, "Chaoshan, Guangdong")
    : contact.service_address ?? "待配置";
  const translatedHours = isEnglish
    ? getEnglishDisplayText(contact.business_hours, "Daily 10:00 - 20:00")
    : contact.business_hours ?? "";

  const methods = isEnglish
    ? [
        {
          label: "Phone",
          value: contact.service_phone ?? "Use inquiry form",
          note: "Best for fast discussion around timing, cooperation scope or on-site execution needs.",
        },
        {
          label: "Email",
          value: contact.service_email ?? "Use inquiry form",
          note: "Best for sending briefs, decks, schedules and more formal partner communication.",
        },
        {
          label: "WeChat",
          value: contact.wechat_id ?? "Use inquiry form",
          note: "Best for high-frequency coordination, supplemental information and quick follow-up.",
        },
        {
          label: "Address / Hours",
          value:
            contact.service_address || contact.business_hours
              ? `${translatedAddress}${contact.business_hours ? ` / ${translatedHours}` : ""}`
              : "Shared after project confirmation",
          note: "Useful for understanding location coverage, availability and reply rhythm.",
        },
      ]
    : [
        {
          label: "电话",
          value: contact.service_phone ?? "待配置",
          note: "适合需要快速沟通合作需求、活动时间或现场执行问题。",
        },
        {
          label: "邮箱",
          value: contact.service_email ?? "待配置",
          note: "适合发送活动资料、合作 brief、媒体需求或正式往来信息。",
        },
        {
          label: "微信",
          value: contact.wechat_id ?? "待配置",
          note: "适合高频协作沟通、补充信息和快速确认下一步。",
        },
        {
          label: "地址 / 服务时间",
          value:
            `${translatedAddress}${contact.business_hours ? ` / ${translatedHours}` : ""}` ||
            "待配置",
          note: "用于说明团队常驻地域、合作辐射范围和回复节奏。",
        },
      ];

  return {
    hero: {
      kicker: getStringPropForLocale(heroProps, "kicker", copy.heroKicker, sectionLocale),
      headline: isEnglish
        ? getLocalizedPageText(page, "title", locale, "Contact & Cooperation")
        : page?.title ?? "联系合作",
      subtitle: getStringPropForLocale(
        heroProps,
        "subheadline",
        isEnglish ? copy.heroSubtitle : page?.subtitle ?? copy.heroSubtitle,
        sectionLocale,
      ),
      summary: getStringPropForLocale(
        heroProps,
        "summary",
        isEnglish ? getLocalizedPageText(page, "summary", locale, copy.heroSummary) : page?.summary ?? copy.heroSummary,
        sectionLocale,
      ),
      asideLabel: getStringPropForLocale(heroProps, "aside_label", copy.heroAsideLabel, sectionLocale),
      asideValue: getStringPropForLocale(heroProps, "aside_value", copy.heroAsideValue, sectionLocale),
      asideBody: getStringPropForLocale(heroProps, "aside_description", copy.heroAsideBody, sectionLocale),
    },
    intro: {
      kicker: copy.scopeKicker,
      headline: getStringPropForLocale(introProps, "why_title", copy.scopeHeadline, sectionLocale),
      body: getStringPropForLocale(introProps, "why_body", copy.scopeBody, sectionLocale),
      directions: cooperationDirections,
      blocks: contactBlocks,
      backHref: localePrefix || "/",
      backLabel: getStringPropForLocale(introProps, "back_label", copy.backToHome, sectionLocale),
    },
    trust: {
      methods,
      social: {
        label: copy.socialChannels,
        body: `${copy.channelLabel}：${social.wechat_channel_url || copy.notConfigured}\nDouyin：${social.douyin_url || copy.notConfigured}\nXiaohongshu：${social.xiaohongshu_url || copy.notConfigured}`,
      },
      qrEntries: qrCodeMatrix,
    },
    form: {
      kicker: copy.sendInquiryKicker,
      headline: getStringPropForLocale(introProps, "form_title", copy.sendInquiryHeadline, sectionLocale),
      body: getStringPropForLocale(introProps, "form_body", copy.sendInquiryBody, sectionLocale),
      hint: getStringPropForLocale(formProps, "success_hint", copy.successHint, sectionLocale),
      groups: [
        {
          key: "identity",
          title: isEnglish ? "Identity" : "基础信息",
          body: isEnglish ? "Name, phone, email and organization." : "联系人、联系方式、单位信息。",
        },
        {
          key: "event",
          title: isEnglish ? "Event context" : "活动信息",
          body: isEnglish ? "Date, location, budget and cooperation type." : "合作类型、时间、地点与预算。",
        },
        {
          key: "brief",
          title: isEnglish ? "Project brief" : "需求说明",
          body: isEnglish ? "Describe the background, scene and expectations." : "说明活动背景、合作方向与关键诉求。",
        },
      ],
      config: {
        showBudgetField: getBooleanProp(formProps, "show_budget", true),
        showEventDateField: getBooleanProp(formProps, "show_event_date", true),
        showEventLocationField: getBooleanProp(formProps, "show_event_location", true),
        successPath: `${localePrefix}/contact/success` || "/contact/success",
      },
    },
  };
}
