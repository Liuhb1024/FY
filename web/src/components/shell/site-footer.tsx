"use client";

import Link from "next/link";

import type { SiteShellNavigationLink } from "./site-header";

export type SiteShellContact = {
  service_phone?: string;
  service_email?: string;
};

export type SiteShellSocial = {
  douyin_url?: string;
  xiaohongshu_url?: string;
};

type SiteFooterProps = {
  contact: SiteShellContact;
  emailFallback: string;
  footerCopy: string;
  footerPrimaryCta: string;
  footerSecondaryCta: string;
  footerTitle: string;
  isEnglish: boolean;
  links: SiteShellNavigationLink[];
  phoneFallback: string;
  social: SiteShellSocial;
};

function getLinkProps(openInNewTab: boolean) {
  return {
    rel: openInNewTab ? "noreferrer" : undefined,
    target: openInNewTab ? "_blank" : undefined,
  };
}

export function SiteFooter({
  contact,
  emailFallback,
  footerCopy,
  footerPrimaryCta,
  footerSecondaryCta,
  footerTitle,
  isEnglish,
  links,
  phoneFallback,
  social,
}: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <p className="eyebrow">FENGYUN YINGGE</p>
          <p className="site-footer__title">{footerTitle}</p>
          <div className="site-footer__nav">
            {links.map((item) => (
              <Link
                className="site-footer__nav-link"
                href={item.href}
                key={`footer-${item.href}`}
                {...getLinkProps(item.openInNewTab)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="site-footer__meta">
          <p className="site-footer__copy">{footerCopy}</p>
          <div className="site-footer__cta">
            <Link className="primary-link" href={isEnglish ? "/en/contact" : "/contact"}>
              {footerPrimaryCta}
            </Link>
            <Link className="secondary-link" href={isEnglish ? "/en/news" : "/news"}>
              {footerSecondaryCta}
            </Link>
          </div>
          <div className="site-footer__links">
            <span>{contact.service_phone ?? phoneFallback}</span>
            <span>{contact.service_email ?? emailFallback}</span>
            {social.douyin_url ? (
              <a href={social.douyin_url} rel="noreferrer" target="_blank">
                Douyin
              </a>
            ) : null}
            {social.xiaohongshu_url ? (
              <a href={social.xiaohongshu_url} rel="noreferrer" target="_blank">
                Xiaohongshu
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
