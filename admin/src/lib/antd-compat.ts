import type { ReactElement } from "react";
import { unstableSetRender } from "antd";
import { createRoot } from "react-dom/client";

export function setupAntdReact19Compatibility() {
  unstableSetRender((node: ReactElement, container: Element | DocumentFragment) => {
    const root = createRoot(container);

    root.render(node);

    return async () => {
      root.unmount();
    };
  });
}
