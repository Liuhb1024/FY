import { permanentRedirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function EnglishEventsPage() {
  permanentRedirect("/en/news?category=performance");
}
