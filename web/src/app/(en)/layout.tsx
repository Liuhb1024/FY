import "../../styles/base.css";
import "../../styles/shell.css";
import "../../styles/portal-content.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { PortalRootLayout } from "../../components/shell/portal-root-layout";
import { siteUrl } from "../../lib/metadata";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Fengyun Yingge",
  description: "Fengyun Yingge official website and partnership platform",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default async function EnglishRootLayout({ children }: { children: ReactNode }) {
  return PortalRootLayout({ children, lang: "en" });
}
