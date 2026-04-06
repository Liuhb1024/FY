import { HomePortalPage, getHomePageMetadata } from "../../../features/portal/home-page";

export const dynamic = "force-dynamic";

export default async function EnglishHomePage() {
  return <HomePortalPage locale="en_US" />;
}

export async function generateMetadata() {
  return getHomePageMetadata("en_US");
}
