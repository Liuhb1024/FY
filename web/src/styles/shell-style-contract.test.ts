import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

const stylesDir = path.resolve(__dirname);
const shellCss = readFileSync(path.join(stylesDir, "shell.css"), "utf8");
const portalContentCss = readFileSync(path.join(stylesDir, "portal-content.css"), "utf8");

describe("shell style contract", () => {
  it("keeps footer hooks in shell.css and shared portal primitives in portal-content.css", () => {
    expect(shellCss).toContain(".site-footer__meta");
    expect(shellCss).toContain(".site-footer__links");
    expect(shellCss).not.toContain(".eyebrow");
    expect(shellCss).not.toContain(".primary-link");
    expect(shellCss).not.toContain(".secondary-link");

    expect(portalContentCss).toMatch(/(^|\n)\.eyebrow\s*\{/);
    expect(portalContentCss).toContain(".primary-link");
    expect(portalContentCss).toContain(".secondary-link");
  });
});
