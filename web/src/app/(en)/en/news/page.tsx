import { NewsPortalPage, getNewsPageMetadata } from "../../../../features/portal/news-page";

export const dynamic = "force-dynamic";

export default async function EnglishNewsPage({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string }>;
}) {
  const params = (await searchParams) ?? {};
  return <NewsPortalPage locale="en_US" searchParams={params} />;
}

export async function generateMetadata() {
  return getNewsPageMetadata("en_US");
}
