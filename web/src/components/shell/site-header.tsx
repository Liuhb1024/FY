"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";

export type SiteShellNavigationLink = {
  href: string;
  label: string;
  openInNewTab: boolean;
};

type SiteHeaderProps = {
  alternateLanguagePath: string;
  brandMark: string;
  closeMenuLabel?: string;
  currentPath: string;
  isEnglish: boolean;
  links: SiteShellNavigationLink[];
  mobileMenuEyebrow: string;
  mobileNavigationLabel: string;
  mobilePrimaryCta: string;
  primaryNavigationLabel: string;
  switchLanguageLabel: string;
  toggleNavigationLabel: string;
};

const SOLID_HEADER_SCROLL_Y = 24;

function isActiveLink(currentPath: string, href: string) {
  if (/^(https?:)?\/\//.test(href) || href.startsWith("#")) {
    return false;
  }

  if (href === "/" || href === "/en") {
    return currentPath === href;
  }

  return currentPath === href || currentPath.startsWith(`${href}/`);
}

function getLinkProps(openInNewTab: boolean) {
  return {
    rel: openInNewTab ? "noreferrer" : undefined,
    target: openInNewTab ? "_blank" : undefined,
  };
}

function shouldCloseMenuOnNavigation(href: string, openInNewTab: boolean) {
  if (openInNewTab) {
    return false;
  }

  return href.startsWith("/") || href.startsWith("#");
}

export function SiteHeader({
  alternateLanguagePath,
  brandMark,
  closeMenuLabel = "Close menu",
  currentPath,
  isEnglish,
  links,
  mobileMenuEyebrow,
  mobileNavigationLabel,
  mobilePrimaryCta,
  primaryNavigationLabel,
  switchLanguageLabel,
  toggleNavigationLabel,
}: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSolid, setIsSolid] = useState(false);

  function handleMobileNavigationClick(href: string, openInNewTab: boolean) {
    return (_event: MouseEvent<HTMLAnchorElement>) => {
      if (shouldCloseMenuOnNavigation(href, openInNewTab)) {
        setMobileMenuOpen(false);
      }
    };
  }

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPath]);

  useEffect(() => {
    const handleScroll = () => {
      setIsSolid(window.scrollY >= SOLID_HEADER_SCROLL_Y);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`site-header ${isSolid ? "site-header--solid" : "site-header--transparent"}`}>
      <div className="site-header__inner">
        <Link className="brand-mark" href={isEnglish ? "/en" : "/"}>
          <span className="brand-mark__en">FENGYUN</span>
          <span className="brand-mark__cn">{brandMark}</span>
        </Link>
        <button
          aria-expanded={mobileMenuOpen}
          aria-label={toggleNavigationLabel}
          className="site-menu-toggle"
          onClick={() => setMobileMenuOpen((current) => !current)}
          type="button"
        >
          <span />
          <span />
        </button>
        <nav aria-label={primaryNavigationLabel} className="site-nav">
          {links.map((item) => (
            <Link
              className={`site-nav__link${isActiveLink(currentPath, item.href) ? " site-nav__link--active" : ""}`}
              href={item.href}
              key={item.href}
              {...getLinkProps(item.openInNewTab)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={`site-mobile-menu${mobileMenuOpen ? " site-mobile-menu--open" : ""}`}>
          <div className="site-mobile-menu__panel">
            <div className="site-mobile-menu__header">
              <p className="eyebrow">{mobileMenuEyebrow}</p>
              <button
                aria-label={closeMenuLabel}
                className="site-mobile-menu__close"
                onClick={() => setMobileMenuOpen(false)}
                type="button"
              >
                ×
              </button>
            </div>
            <nav aria-label={mobileNavigationLabel} className="site-mobile-nav">
              {links.map((item) => (
                <Link
                  className={`site-mobile-nav__link${isActiveLink(currentPath, item.href) ? " site-mobile-nav__link--active" : ""}`}
                  href={item.href}
                  key={item.href}
                  onClick={handleMobileNavigationClick(item.href, item.openInNewTab)}
                  {...getLinkProps(item.openInNewTab)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="site-mobile-menu__footer">
              <Link
                className="primary-link"
                href={isEnglish ? "/en/contact" : "/contact"}
                onClick={handleMobileNavigationClick(isEnglish ? "/en/contact" : "/contact", false)}
              >
                {mobilePrimaryCta}
              </Link>
              <Link
                className="secondary-link"
                href={alternateLanguagePath}
                onClick={handleMobileNavigationClick(alternateLanguagePath, false)}
              >
                {switchLanguageLabel}
              </Link>
            </div>
          </div>
        </div>
        <div className="site-lang-switch">
          {isEnglish ? (
            <>
              <Link className="site-lang-switch__link" href={alternateLanguagePath}>
                中文
              </Link>
              <span className="site-lang-switch__current">EN</span>
            </>
          ) : (
            <>
              <span className="site-lang-switch__current">中文</span>
              <Link className="site-lang-switch__link" href={alternateLanguagePath}>
                EN
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
