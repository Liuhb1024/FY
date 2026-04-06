import { MediaPortalPage, getMediaPageMetadata } from "../../../features/portal/media-page";

export default async function MediaPage({
  searchParams,
}: {
  searchParams?: Promise<{ type?: string }>;
}) {
  const params = (await searchParams) ?? {};
  return <MediaPortalPage locale="zh_CN" searchParams={params} />;
}

export async function generateMetadata() {
  return getMediaPageMetadata("zh_CN");
}
