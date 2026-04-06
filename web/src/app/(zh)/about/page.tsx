import { AboutPortalPage, getAboutPageMetadata } from "../../../features/portal/about-page";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  return <AboutPortalPage locale="zh_CN" />;
}

export async function generateMetadata() {
  return getAboutPageMetadata("zh_CN");
}
