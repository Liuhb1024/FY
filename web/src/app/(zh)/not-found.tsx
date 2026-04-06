import Link from "next/link";

export default function ChineseNotFoundPage() {
  return (
    <div className="page-shell inner-page-shell">
      <section className="success-panel">
        <p className="eyebrow">404</p>
        <h1>页面不存在</h1>
        <p>
          当前链接没有对应内容。你可以回到首页继续浏览品牌页面、资讯内容，或者直接进入联系合作页发起咨询。
        </p>
        <div className="success-actions">
          <Link className="primary-link" href="/">
            返回首页
          </Link>
          <Link className="secondary-link" href="/contact">
            联系合作
          </Link>
        </div>
      </section>
    </div>
  );
}
