import type { AboutPageContentModel } from "../../../lib/about-page-content";
import type { SiteLocale } from "../../../lib/site-locale";
import { AboutClosingSection } from "./about-closing-section";
import { AboutExpressionSection } from "./about-expression-section";
import { AboutHeroSection } from "./about-hero-section";
import { AboutOriginSection } from "./about-origin-section";
import { AboutProofSection } from "./about-proof-section";

export function AboutNarrativePage({
  locale,
  model,
}: {
  locale: SiteLocale;
  model: AboutPageContentModel;
}) {
  return (
    <div className="page-shell inner-page-shell about-editorial-page">
      <AboutHeroSection hero={model.hero} />
      <AboutOriginSection locale={locale} origin={model.origin} />
      <AboutExpressionSection expression={model.expression} />
      <AboutProofSection locale={locale} proof={model.proof} />
      <AboutClosingSection closing={model.closing} />
    </div>
  );
}
