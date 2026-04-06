import { ContactPortalPage, getContactPageMetadata } from "../../../../features/portal/contact-page";

export const dynamic = "force-dynamic";

export default async function EnglishContactPage() {
  return <ContactPortalPage locale="en_US" />;
}

export async function generateMetadata() {
  return getContactPageMetadata("en_US");
}
