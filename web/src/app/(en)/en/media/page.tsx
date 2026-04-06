import { MediaPortalPage, getMediaPageMetadata } from "../../../../features/portal/media-page";

export const dynamic = "force-dynamic";

export default async function EnglishMediaPage({
  searchParams,
}: {
  searchParams?: Promise<{ type?: string }>;
}) {
  const params = (await searchParams) ?? {};
  return <MediaPortalPage locale="en_US" searchParams={params} />;
}

export async function generateMetadata() {
  return getMediaPageMetadata("en_US");
}
