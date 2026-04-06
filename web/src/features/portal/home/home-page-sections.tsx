import { Fragment, type ReactElement } from "react";

import type { SiteLocale } from "../../../lib/site-locale";
import type { HomePageContentModel } from "../../../lib/home-page-content";
import { ClosingCtaSection } from "./closing-cta-section";
import { CultureIntroSection } from "./culture-intro-section";
import { CuratedContentSection } from "./curated-content-section";
import { HeroSection } from "./hero-section";
import { LiveProofSection } from "./live-proof-section";
import { TeamStorySection } from "./team-story-section";

export function HomePageSections({
  locale,
  model,
}: {
  locale: SiteLocale;
  model: HomePageContentModel;
}) {
  const sections = {
    hero: <HeroSection hero={model.hero} />,
    "live-proof": <LiveProofSection liveProof={model.liveProof} locale={locale} />,
    "team-story": <TeamStorySection teamStory={model.teamStory} locale={locale} />,
    "culture-intro": <CultureIntroSection cultureIntro={model.cultureIntro} locale={locale} />,
    "curated-content": <CuratedContentSection curatedContent={model.curatedContent} locale={locale} />,
    "closing-cta": <ClosingCtaSection closingCta={model.closingCta} />,
  } satisfies Record<HomePageContentModel["sectionOrder"][number], ReactElement>;

  return (
    <div className="page-shell page-shell--home">
      {model.sectionOrder.map((sectionKey) => (
        <Fragment key={sectionKey}>{sections[sectionKey]}</Fragment>
      ))}
    </div>
  );
}
