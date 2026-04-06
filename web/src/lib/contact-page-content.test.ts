import { describe, expect, it } from "vitest";

import type { PageData, SiteSettingGroup } from "./api";
import { buildContactPageContentModel } from "./contact-page-content";

const pageFixture: PageData = {
  id: 6,
  page_key: "contact",
  name: "Contact",
  page_type: "portal",
  path: "/contact",
  slug: null,
  title: "联系合作",
  title_en: "Contact & Cooperation",
  subtitle: "合作转化页",
  subtitle_en: "Conversion-first contact page",
  summary: "先建立信任，再进入表单。",
  summary_en: "Trust first, then the form.",
  seo_title: null,
  seo_title_en: null,
  seo_description: null,
  seo_description_en: null,
  seo_keywords: null,
  seo_keywords_en: null,
  status: "published",
  published_at: null,
  sections: [],
};

const contactGroup: SiteSettingGroup = {
  key: "contact",
  name: "Contact",
  items: [],
};

const socialGroup: SiteSettingGroup = {
  key: "social",
  name: "Social",
  items: [],
};

describe("buildContactPageContentModel", () => {
  it("maps contact content into intro, trust cards and grouped form settings", () => {
    const model = buildContactPageContentModel({
      locale: "zh_CN",
      page: pageFixture,
      contactGroup,
      socialGroup,
    });

    expect(model.intro.directions.length).toBeGreaterThan(0);
    expect(model.trust.methods.length).toBeGreaterThan(0);
    expect(model.form.groups.length).toBeGreaterThan(0);
  });
});
