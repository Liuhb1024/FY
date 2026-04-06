import { fireEvent, render, screen } from "@testing-library/react";

import { PortalPageEditor } from "./PortalPageEditor";
import { getPortalPageBlueprint } from "../lib/portal-blueprints";
import type { PageItem, SectionDraft } from "../lib/types";

function createPageFixture(sectionDraft?: SectionDraft): {
  page: PageItem;
  sectionDrafts: Record<number, SectionDraft>;
} {
  const sectionId = 108;
  const page: PageItem = {
    id: 1,
    page_key: "home",
    title: "首页",
    title_en: "Home",
    subtitle: "",
    subtitle_en: "",
    summary: "",
    summary_en: "",
    seo_title: "",
    seo_title_en: "",
    seo_description: "",
    seo_description_en: "",
    seo_keywords: "",
    seo_keywords_en: "",
    translation_status_en: "translated",
    translation_source_en: null,
    translation_model_en: null,
    translation_updated_at: null,
    status: "published",
    path: "/",
    sections: [
      {
        id: sectionId,
        section_key: "hero-visual-stage",
        section_name: "Hero 视觉舞台",
        section_type: "hero_visual_stage",
        sort_order: 2,
        is_enabled: true,
        props_json: {
          autoplay: false,
          transition_ms: 4800,
          items: [],
          trust_signals: [],
        },
      },
    ],
  };

  return {
    page,
    sectionDrafts: sectionDraft ? { [sectionId]: sectionDraft } : {},
  };
}

describe("PortalPageEditor hero visual stage", () => {
  test("renders the dedicated visual-stage controls on the homepage editor", () => {
    const { page, sectionDrafts } = createPageFixture();

    render(
      <PortalPageEditor
        blueprint={getPortalPageBlueprint("home")!}
        page={page}
        pageDrafts={{}}
        sectionDrafts={sectionDrafts}
        savingPageKey={null}
        savingSectionId={null}
        updatePageDraft={() => {}}
        updateSectionDraft={() => {}}
        savePage={() => {}}
        saveSection={() => {}}
      />,
    );

    expect(screen.getAllByText("Hero 视觉舞台").length).toBeGreaterThan(0);
    expect(screen.getByText("页面目标")).toBeInTheDocument();
    expect(screen.getByText("模块概览")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "新增视觉条目" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "新增信任信号" })).toBeInTheDocument();
  });

  test("updates bilingual visual copy through section draft patches", () => {
    const updateSectionDraft = vi.fn();
    const { page } = createPageFixture();

    const sectionDraft: SectionDraft = {
      section_name: "Hero 视觉舞台",
      sort_order: 2,
      is_enabled: true,
      props_json_text: JSON.stringify(
        {
          autoplay: false,
          transition_ms: 4800,
          items: [
            {
              id: "hero-1",
              enabled: true,
              media_kind: "image",
              asset_url: "https://example.com/hero.jpg",
              asset_alt: "主视觉",
              eyebrow: "视觉信号",
              title: "把现场推到台前",
              title_en: "Bring the live energy forward",
              body: "让第一屏先建立感染力。",
              body_en: "Let the first screen establish stage presence.",
              cta_label: "了解我们",
              cta_label_en: "Learn More",
              cta_href: "/about",
              sort_order: 1,
            },
          ],
          trust_signals: [],
        },
        null,
        2,
      ),
    };

    render(
      <PortalPageEditor
        blueprint={getPortalPageBlueprint("home")!}
        page={page}
        pageDrafts={{}}
        sectionDrafts={{ 108: sectionDraft }}
        savingPageKey={null}
        savingSectionId={null}
        updatePageDraft={() => {}}
        updateSectionDraft={updateSectionDraft}
        savePage={() => {}}
        saveSection={() => {}}
      />,
    );

    fireEvent.change(screen.getByDisplayValue("把现场推到台前"), {
      target: { value: "把真实现场推到台前" },
    });

    expect(updateSectionDraft).toHaveBeenCalledWith(
      108,
      expect.objectContaining({
        props_json_text: expect.stringContaining("把真实现场推到台前"),
      }),
    );
  });
});
