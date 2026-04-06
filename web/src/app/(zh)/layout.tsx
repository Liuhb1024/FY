import "../../styles/base.css";
import "../../styles/shell.css";
import "../../styles/portal-content.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { PortalRootLayout } from "../../components/shell/portal-root-layout";
import { siteUrl } from "../../lib/metadata";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "风云英歌队",
  description: "风云英歌队品牌官网与合作转化平台",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default async function ChineseRootLayout({ children }: { children: ReactNode }) {
  return PortalRootLayout({ children, lang: "zh-CN" });
}
