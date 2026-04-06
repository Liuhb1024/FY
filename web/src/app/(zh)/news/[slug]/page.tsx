import { NewsDetailPortalPage, getNewsDetailPageMetadata } from "../../../../features/portal/news-detail-page";

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <NewsDetailPortalPage locale="zh_CN" slug={slug} />;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return getNewsDetailPageMetadata(slug, "zh_CN");
}
