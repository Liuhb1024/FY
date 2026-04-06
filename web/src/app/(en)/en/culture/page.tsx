import { CulturePortalPage, getCulturePageMetadata } from "../../../../features/portal/culture-page";

export const dynamic = "force-dynamic";

export default async function EnglishCulturePage() {
  return <CulturePortalPage locale="en_US" />;
}

export async function generateMetadata() {
  return getCulturePageMetadata("en_US");
}
