import { CulturePortalPage, getCulturePageMetadata } from "../../../features/portal/culture-page";

export const dynamic = "force-dynamic";

export default async function CulturePage() {
  return <CulturePortalPage locale="zh_CN" />;
}

export async function generateMetadata() {
  return getCulturePageMetadata("zh_CN");
}
