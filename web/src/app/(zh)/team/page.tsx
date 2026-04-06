import { TeamPortalPage, getTeamPageMetadata } from "../../../features/portal/team-page";

export default async function TeamPage() {
  return <TeamPortalPage locale="zh_CN" />;
}

export async function generateMetadata() {
  return getTeamPageMetadata("zh_CN");
}
