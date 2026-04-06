import Link from "next/link";

export default function EnglishNotFoundPage() {
  return (
    <div className="page-shell inner-page-shell">
      <section className="success-panel">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>
          The page you requested is not available. You can return to the homepage, keep exploring the site,
          or head straight to the contact page to start a partnership conversation.
        </p>
        <div className="success-actions">
          <Link className="primary-link" href="/en">
            Back to home
          </Link>
          <Link className="secondary-link" href="/en/contact">
            Contact us
          </Link>
        </div>
      </section>
    </div>
  );
}
