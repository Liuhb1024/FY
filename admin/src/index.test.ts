import html from "../index.html?raw";

describe("admin index.html", () => {
  test("declares a favicon asset for the app shell", () => {
    expect(html).toContain('rel="icon"');
    expect(html).toContain("/favicon.svg");
  });
});
