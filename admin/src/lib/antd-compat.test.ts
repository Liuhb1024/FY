import { createElement } from "react";
import { describe, expect, test, vi } from "vitest";

const unstableSetRender = vi.fn();
const render = vi.fn();
const unmount = vi.fn();
const createRoot = vi.fn(() => ({ render, unmount }));

vi.mock("antd", () => ({
  unstableSetRender,
}));

vi.mock("react-dom/client", () => ({
  createRoot,
}));

describe("setupAntdReact19Compatibility", () => {
  test("registers a React 19 compatible Ant Design renderer", async () => {
    const { setupAntdReact19Compatibility } = await import("./antd-compat");
    const container = document.createElement("div");
    const node = createElement("span", null, "compatibility node");

    setupAntdReact19Compatibility();

    expect(unstableSetRender).toHaveBeenCalledTimes(1);

    const compatibilityRender = unstableSetRender.mock.calls[0]?.[0] as
      | ((content: React.ReactNode, mountNode: Element) => () => void)
      | undefined;

    expect(compatibilityRender).toBeTypeOf("function");

    const teardown = compatibilityRender?.(node, container);

    expect(createRoot).toHaveBeenCalledWith(container);
    expect(render).toHaveBeenCalledWith(node);

    await teardown?.();

    expect(unmount).toHaveBeenCalledTimes(1);
  });
});
