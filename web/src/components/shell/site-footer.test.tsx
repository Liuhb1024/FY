"use client";

import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SiteFooter } from "./site-footer";

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("SiteFooter", () => {
  it("keeps the shell class hooks used by the extracted footer stylesheet", () => {
    const { container } = render(
      <SiteFooter
        contact={{ service_email: "hello@example.com", service_phone: "123456" }}
        emailFallback="fallback@example.com"
        footerCopy="让每一次合作都更靠近现场。"
        footerPrimaryCta="联系合作"
        footerSecondaryCta="查看动态"
        footerTitle="青年、现场、文化表达"
        isEnglish={false}
        links={[{ href: "/", label: "首页", openInNewTab: false }]}
        phoneFallback="000000"
        social={{ douyin_url: "https://example.com/douyin" }}
      />,
    );

    expect(screen.getByRole("contentinfo")).toHaveClass("site-footer");
    expect(container.querySelector(".site-footer__inner")).not.toBeNull();
    expect(container.querySelector(".site-footer__meta")).not.toBeNull();
    expect(container.querySelector(".site-footer__links")).not.toBeNull();
    expect(container.querySelector(".site-footer__cta")).not.toBeNull();
    expect(screen.getByText("FENGYUN YINGGE")).toHaveClass("eyebrow");
  });
});
