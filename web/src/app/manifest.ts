import type { MetadataRoute } from "next";

import { siteDescription, siteName, siteUrl } from "../lib/metadata";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: "风云英歌",
    description: siteDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#0c1118",
    theme_color: "#0c1118",
    lang: "zh-CN",
    icons: [
      {
        src: `${siteUrl}/favicon.ico`,
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
