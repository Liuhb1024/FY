import Link from "next/link";

import type { HomePageContentModel } from "../../../lib/home-page-content";

export function ClosingCtaSection({
  closingCta,
}: {
  closingCta: HomePageContentModel["closingCta"];
}) {
  return (
    <section className="conversion-band">
      <div className="conversion-band__copy">
        <div>
          <p className="eyebrow">{closingCta.eyebrow}</p>
          <h2>{closingCta.headline}</h2>
        </div>
        <p>{closingCta.body}</p>
      </div>

      <div className="conversion-band__actions">
        <Link className="primary-link" href={closingCta.ctas.primary.href}>
          {closingCta.ctas.primary.label}
        </Link>
        <Link className="secondary-link" href={closingCta.ctas.secondary.href}>
          {closingCta.ctas.secondary.label}
        </Link>
      </div>

      {closingCta.contactStrip.enabled ? (
        <div className="home-cta-contact-strip">
          {closingCta.contactStrip.phone.href ? (
            <a href={closingCta.contactStrip.phone.href}>{closingCta.contactStrip.phone.label}</a>
          ) : (
            <span>{closingCta.contactStrip.phone.label}</span>
          )}
          {closingCta.contactStrip.email.href ? (
            <a href={closingCta.contactStrip.email.href}>{closingCta.contactStrip.email.label}</a>
          ) : (
            <span>{closingCta.contactStrip.email.label}</span>
          )}
          <Link href={closingCta.contactStrip.wechat.href}>{closingCta.contactStrip.wechat.label}</Link>
        </div>
      ) : null}
    </section>
  );
}
