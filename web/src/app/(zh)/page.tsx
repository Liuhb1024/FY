import { HomePortalPage, getHomePageMetadata } from "../../features/portal/home-page";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  return <HomePortalPage locale="zh_CN" />;
}

export async function generateMetadata() {
  return getHomePageMetadata("zh_CN");
}
