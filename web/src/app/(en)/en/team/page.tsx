import { TeamPortalPage, getTeamPageMetadata } from "../../../../features/portal/team-page";

export const dynamic = "force-dynamic";

export default async function EnglishTeamPage() {
  return <TeamPortalPage locale="en_US" />;
}

export async function generateMetadata() {
  return getTeamPageMetadata("en_US");
}
