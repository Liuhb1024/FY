import type { ContactPageContentModel } from "../../../lib/contact-page-content";
import { ConfiguredContactForm } from "../../../app/contact/contact-form";

export function ContactFormShell({
  form,
  locale,
  trust,
}: {
  form: ContactPageContentModel["form"];
  locale: "zh" | "en";
  trust: ContactPageContentModel["trust"];
}) {
  return (
    <>
      <section className="glass-panel contact-form-shell">
        <div className="contact-form-shell__intro">
          <p className="eyebrow">{form.kicker}</p>
          <h2>{form.headline}</h2>
          <p>{form.body}</p>
          <p className="contact-form-panel__hint">{form.hint}</p>
        </div>

        <div className="contact-form-groups">
          {form.groups.map((group) => (
            <article className="contact-form-group" key={group.key}>
              <span>{group.title}</span>
              <p>{group.body}</p>
            </article>
          ))}
        </div>

        <ConfiguredContactForm config={form.config} locale={locale} />
      </section>

      {trust.qrEntries.length > 0 ? (
        <section className="contact-qr-section">
          <div className="contact-qr-grid">
            {trust.qrEntries.map((item, index) => (
              <article className="contact-qr-card" key={`${item.platform || item.label}-${index}`}>
                <div className="contact-qr-card__visual">
                  {item.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img alt={item.label || item.platform} src={item.imageUrl} />
                  ) : null}
                </div>
                <div className="contact-qr-card__copy">
                  <span>{item.platform || "social"}</span>
                  <h3>{item.label}</h3>
                  <p>{item.note}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
