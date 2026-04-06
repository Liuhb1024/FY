import { NewsDetailPortalPage, getNewsDetailPageMetadata } from "../../../../../features/portal/news-detail-page";

export const dynamic = "force-dynamic";

export default async function EnglishArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <NewsDetailPortalPage locale="en_US" slug={slug} />;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return getNewsDetailPageMetadata(slug, "en_US");
}
