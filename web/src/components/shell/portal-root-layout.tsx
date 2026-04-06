import type { ReactNode } from "react";

import { getNavigation, getSiteSettingsGroup } from "../../lib/api";
import { buildOrganizationSchema, buildWebsiteSchema } from "../../lib/metadata";
import { groupToRecord } from "../../lib/settings";
import { SiteShell } from "../site-shell";

type PortalRootLayoutProps = {
  children: ReactNode;
  lang: "zh-CN" | "en";
};

export async function PortalRootLayout({ children, lang }: PortalRootLayoutProps) {
  const [navigation, contactGroup, socialGroup] = await Promise.all([
    getNavigation(),
    getSiteSettingsGroup("contact"),
    getSiteSettingsGroup("social"),
  ]);

  const contact = groupToRecord(contactGroup);
  const social = groupToRecord(socialGroup);
  const schemas = [buildOrganizationSchema(contact, social), buildWebsiteSchema()];

  return (
    <html lang={lang}>
      <body>
        {schemas.map((schema) => (
          <script
            key={schema["@type"]}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        <SiteShell contact={contact} navigation={navigation} social={social}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
