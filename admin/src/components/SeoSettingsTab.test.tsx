import { fireEvent, render, screen } from "@testing-library/react";

import { SeoSettingsTab } from "./SeoSettingsTab";
import type { PageItem } from "../lib/types";

function createPagesFixture(): PageItem[] {
  return [
    {
      id: 1,
      page_key: "home",
      title: "首页",
      title_en: "Home",
      subtitle: null,
      subtitle_en: null,
      summary: "首页摘要",
      summary_en: "",
      seo_title: "风云英歌队官网",
      seo_title_en: "",
      seo_description: "首页 SEO 描述",
      seo_description_en: "",
      seo_keywords: "英歌, 风云",
      seo_keywords_en: "",
      translation_status_en: "pending",
      translation_source_en: null,
      translation_model_en: null,
      translation_updated_at: null,
      status: "published",
      path: "/",
      sections: [],
    },
    {
      id: 2,
      page_key: "about",
      title: "关于风云",
      title_en: "About",
      subtitle: null,
      subtitle_en: null,
      summary: "关于页摘要",
      summary_en: "About summary",
      seo_title: "关于风云",
      seo_title_en: "About Fengyun",
      seo_description: "关于页 SEO 描述",
      seo_description_en: "About description",
      seo_keywords: "团队, 文化",
      seo_keywords_en: "team, culture",
      translation_status_en: "reviewed",
      translation_source_en: null,
      translation_model_en: null,
      translation_updated_at: null,
      status: "published",
      path: "/about",
      sections: [],
    },
  ];
}

describe("SeoSettingsTab", () => {
  test("renders the seo basics workspace with page audit cards", () => {
    render(<SeoSettingsTab openWorkspace={() => {}} pages={createPagesFixture()} />);

    expect(screen.getByText("SEO 基础工作台")).toBeInTheDocument();
    expect(screen.getByText("需要补齐英文 SEO")).toBeInTheDocument();
    expect(screen.getByText("首页")).toBeInTheDocument();
    expect(screen.getByText("关于风云")).toBeInTheDocument();
  });

  test("routes page audit actions back to portal page editors", () => {
    const openWorkspace = vi.fn();

    render(<SeoSettingsTab openWorkspace={openWorkspace} pages={createPagesFixture()} />);

    fireEvent.click(screen.getAllByRole("button", { name: "前往页面编辑" })[0]);

    expect(openWorkspace).toHaveBeenCalledWith("portal:home");
  });
});
