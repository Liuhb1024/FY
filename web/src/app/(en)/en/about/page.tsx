import { AboutPortalPage, getAboutPageMetadata } from "../../../../features/portal/about-page";

export const dynamic = "force-dynamic";

export default async function EnglishAboutPage() {
  return <AboutPortalPage locale="en_US" />;
}

export async function generateMetadata() {
  return getAboutPageMetadata("en_US");
}
