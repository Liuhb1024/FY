import type { Metadata } from "next";
import Link from "next/link";

import { getPage } from "../../../../../lib/api";
import { buildStaticMetadata } from "../../../../../lib/metadata";
import { getLocalizedStringProp, getSectionProps } from "../../../../../lib/page-sections";

export const dynamic = "force-dynamic";

export default async function EnglishContactSuccessPage() {
  const page = await getPage("contact");
  const successProps = getSectionProps(page, "contact-success");

  return (
    <main className="page-shell inner-page-shell">
      <section className="success-panel">
        <p className="eyebrow">Inquiry Received</p>
        <h1>{getLocalizedStringProp(successProps, "headline", "Your inquiry has been received.", "en")}</h1>
        <p>
          {getLocalizedStringProp(
            successProps,
            "body",
            "Your message has already entered the admin lead system. We will follow up based on the contact details you provided, so this page works as a real continuation of the inquiry flow rather than a dead end.",
            "en",
          )}
        </p>
        <div className="success-actions">
          <Link className="primary-link" href="/en">
            {getLocalizedStringProp(successProps, "primary_label", "Back to Home", "en")}
          </Link>
          <Link className="secondary-link" href="/en/media">
            {getLocalizedStringProp(successProps, "secondary_label", "Browse Media", "en")}
          </Link>
        </div>
      </section>
    </main>
  );
}

export function generateMetadata(): Metadata {
  return buildStaticMetadata({
    title: "Inquiry Received",
    description: "Your inquiry has been submitted successfully and is now in the Fengyun Yingge follow-up workflow.",
    pathname: "/en/contact/success",
    locale: "en_US",
  });
}
