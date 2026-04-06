import { ContactPortalPage, getContactPageMetadata } from "../../../features/portal/contact-page";

export default async function ContactPage() {
  return <ContactPortalPage locale="zh_CN" />;
}

export async function generateMetadata() {
  return getContactPageMetadata("zh_CN");
}
