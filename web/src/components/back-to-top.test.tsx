"use client";

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { BackToTop } from "./back-to-top";

describe("BackToTop", () => {
  it("does not render a focusable control before the page is scrolled far enough", () => {
    Object.defineProperty(window, "scrollY", { configurable: true, value: 0, writable: true });

    const { container } = render(<BackToTop />);

    expect(screen.queryByRole("button", { name: "Back to top" })).not.toBeInTheDocument();
    expect(container.querySelector(".back-to-top")).toBeNull();
  });

  it("appears after the page is scrolled and scrolls the window back to top", () => {
    Object.defineProperty(window, "scrollY", { configurable: true, value: 0, writable: true });
    const scrollTo = vi.fn();
    window.scrollTo = scrollTo;

    render(<BackToTop />);

    Object.defineProperty(window, "scrollY", { configurable: true, value: 640, writable: true });
    fireEvent.scroll(window);

    const button = screen.getByRole("button", { name: "Back to top" });
    fireEvent.click(button);

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
  });
});
