import { NewsPortalPage, getNewsPageMetadata } from "../../../features/portal/news-page";

export const dynamic = "force-dynamic";

export default async function NewsPage({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string }>;
}) {
  const params = (await searchParams) ?? {};
  return <NewsPortalPage locale="zh_CN" searchParams={params} />;
}

export async function generateMetadata() {
  return getNewsPageMetadata("zh_CN");
}
