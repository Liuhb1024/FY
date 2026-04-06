"use client";

import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SiteHeader } from "./site-header";

vi.mock("next/link", () => ({
  default: ({ children, href, onClick, ...props }: any) => (
    <a
      href={href}
      onClick={(event) => {
        onClick?.(event);
        event.preventDefault();
      }}
      {...props}
    >
      {children}
    </a>
  ),
}));

describe("SiteHeader", () => {
  it("keeps shell class hooks for header navigation surfaces", () => {
    const { container } = render(
      <SiteHeader
        alternateLanguagePath="/en"
        brandMark="风云英歌"
        currentPath="/"
        isEnglish={false}
        links={[{ href: "/", label: "首页", openInNewTab: false }]}
        mobileMenuEyebrow="导航"
        mobileNavigationLabel="移动导航"
        mobilePrimaryCta="联系合作"
        primaryNavigationLabel="主导航"
        switchLanguageLabel="EN"
        toggleNavigationLabel="打开导航"
      />,
    );

    expect(screen.getByRole("banner")).toHaveClass("site-header", "site-header--transparent");
    expect(screen.getByRole("navigation", { name: "主导航" })).toHaveClass("site-nav");
    expect(container.querySelector(".site-header__inner")).not.toBeNull();
    expect(container.querySelector(".site-lang-switch")).not.toBeNull();
    expect(container.querySelector(".site-mobile-menu")).not.toBeNull();
  });

  it("switches from transparent to solid after scroll", () => {
    render(
      <SiteHeader
        alternateLanguagePath="/en"
        brandMark="风云英歌"
        currentPath="/"
        isEnglish={false}
        links={[{ href: "/", label: "首页", openInNewTab: false }]}
        mobileMenuEyebrow="导航"
        mobileNavigationLabel="移动导航"
        mobilePrimaryCta="联系合作"
        primaryNavigationLabel="主导航"
        switchLanguageLabel="EN"
        toggleNavigationLabel="打开导航"
      />,
    );

    const header = screen.getByRole("banner");
    expect(header.className).toContain("site-header--transparent");

    Object.defineProperty(window, "scrollY", { value: 160, writable: true });
    fireEvent.scroll(window);

    expect(header.className).toContain("site-header--solid");
  });

  it("closes the mobile menu when a route link is tapped", () => {
    render(
      <SiteHeader
        alternateLanguagePath="/en"
        brandMark="风云英歌"
        currentPath="/"
        isEnglish={false}
        links={[
          { href: "/", label: "首页", openInNewTab: false },
          { href: "/contact", label: "联系", openInNewTab: false },
        ]}
        mobileMenuEyebrow="导航"
        mobileNavigationLabel="移动导航"
        mobilePrimaryCta="联系合作"
        primaryNavigationLabel="主导航"
        switchLanguageLabel="EN"
        toggleNavigationLabel="打开导航"
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "打开导航" }));

    const mobileMenu = screen.getByRole("banner").querySelector(".site-mobile-menu");
    expect(mobileMenu?.className).toContain("site-mobile-menu--open");

    const mobileNav = screen.getByRole("navigation", { name: "移动导航" });
    fireEvent.click(within(mobileNav).getByRole("link", { name: "联系" }));

    expect(mobileMenu?.className).not.toContain("site-mobile-menu--open");
  });

  it("closes the mobile menu when a hash link is tapped", () => {
    render(
      <SiteHeader
        alternateLanguagePath="/en"
        brandMark="风云英歌"
        currentPath="/"
        isEnglish={false}
        links={[
          { href: "/", label: "首页", openInNewTab: false },
          { href: "#story", label: "故事", openInNewTab: false },
        ]}
        mobileMenuEyebrow="导航"
        mobileNavigationLabel="移动导航"
        mobilePrimaryCta="联系合作"
        primaryNavigationLabel="主导航"
        switchLanguageLabel="EN"
        toggleNavigationLabel="打开导航"
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "打开导航" }));

    const mobileMenu = screen.getByRole("banner").querySelector(".site-mobile-menu");
    expect(mobileMenu?.className).toContain("site-mobile-menu--open");

    const mobileNav = screen.getByRole("navigation", { name: "移动导航" });
    fireEvent.click(within(mobileNav).getByRole("link", { name: "故事" }));

    expect(mobileMenu?.className).not.toContain("site-mobile-menu--open");
  });
});
