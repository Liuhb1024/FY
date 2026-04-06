import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { PageData, SiteSettingGroup } from "../../../lib/api";
import { getPage, getSiteSettingsGroup } from "../../../lib/api";
import { ContactPortalPage } from "../contact-page";

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("../../../app/contact/contact-form", () => ({
  ConfiguredContactForm: () => <div data-testid="configured-contact-form" />,
}));

vi.mock("../../../lib/api", () => ({
  getPage: vi.fn(),
  getSiteSettingsGroup: vi.fn(),
}));

const contactPageFixture: PageData = {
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

const emptyGroup: SiteSettingGroup = {
  key: "contact",
  name: "Contact",
  items: [],
};

beforeEach(() => {
  vi.mocked(getPage).mockResolvedValue(contactPageFixture);
  vi.mocked(getSiteSettingsGroup).mockResolvedValue(emptyGroup);
});

describe("ContactPortalPage", () => {
  it("renders the contact page as trust-first collaboration layout with grouped form", async () => {
    const html = renderToStaticMarkup(await ContactPortalPage({ locale: "zh_CN" }));

    expect(html).toContain("contact-editorial-page");
    expect(html).toContain("contact-intro-layout");
    expect(html).toContain("contact-trust-grid");
    expect(html).toContain("contact-form-groups");
  });
});
