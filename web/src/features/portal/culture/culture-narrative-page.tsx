import type { CulturePageContentModel } from "../../../lib/culture-page-content";
import type { SiteLocale } from "../../../lib/site-locale";
import { CultureClosingSection } from "./culture-closing-section";
import { CultureDefinitionSection } from "./culture-definition-section";
import { CultureFengyunBridgeSection } from "./culture-fengyun-bridge-section";
import { CultureForceSection } from "./culture-force-section";
import { CultureHeroSection } from "./culture-hero-section";
import { CultureMeaningSection } from "./culture-meaning-section";

export function CultureNarrativePage({
  locale,
  model,
}: {
  locale: SiteLocale;
  model: CulturePageContentModel;
}) {
  return (
    <div className="page-shell inner-page-shell culture-editorial-page">
      <CultureHeroSection hero={model.hero} />
      <CultureForceSection force={model.force} />
      <CultureDefinitionSection definition={model.definition} locale={locale} />
      <CultureMeaningSection meaning={model.meaning} locale={locale} />
      <CultureFengyunBridgeSection fengyunBridge={model.fengyunBridge} />
      <CultureClosingSection closing={model.closing} />
    </div>
  );
}
