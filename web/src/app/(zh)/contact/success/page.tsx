import type { Metadata } from "next";
import Link from "next/link";

import { getPage } from "../../../../lib/api";
import { buildStaticMetadata } from "../../../../lib/metadata";
import { getSectionProps, getStringProp } from "../../../../lib/page-sections";

export const dynamic = "force-dynamic";

export default async function ContactSuccessPage() {
  const page = await getPage("contact");
  const successProps = getSectionProps(page, "contact-success");

  return (
    <main className="page-shell inner-page-shell">
      <section className="success-panel">
        <p className="eyebrow">Inquiry Received</p>
        <h1>{getStringProp(successProps, "headline", "合作需求已收到")}</h1>
        <p>
          {getStringProp(
            successProps,
            "body",
            "你的信息已经写入后台线索系统。接下来我们会根据你留下的联系方式继续跟进，让这次提交真正进入后续沟通，而不是停在一句“提交成功”。",
          )}
        </p>
        <div className="success-actions">
          <Link className="primary-link" href={getStringProp(successProps, "primary_href", "/")}>
            {getStringProp(successProps, "primary_label", "回到首页")}
          </Link>
          <Link className="secondary-link" href={getStringProp(successProps, "secondary_href", "/media")}>
            {getStringProp(successProps, "secondary_label", "继续浏览风采展示")}
          </Link>
        </div>
      </section>
    </main>
  );
}

export function generateMetadata(): Metadata {
  return buildStaticMetadata({
    title: "合作需求已收到",
    description: "你的合作需求已经提交成功，并已进入后台线索跟进流程。",
    pathname: "/contact/success",
    locale: "zh_CN",
  });
}
