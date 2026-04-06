import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/test/setup.ts",
  },
  server: {
    host: "127.0.0.1",
    port: 3001,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) {
            return;
          }
          if (id.includes("/react/") || id.includes("/react-dom/") || id.includes("/scheduler/")) {
            return "vendor-react";
          }
          if (id.includes("/echarts/") || id.includes("/zrender/") || id.includes("/echarts-for-react/")) {
            return "vendor-echarts";
          }
          if (id.includes("/@ant-design/pro-")) {
            return "vendor-pro";
          }
          if (
            id.includes("/antd/") ||
            id.includes("/@ant-design/") ||
            id.includes("/@rc-component/") ||
            id.includes("/rc-")
          ) {
            return "vendor-antd";
          }
          return "vendor-utils";
        },
      },
    },
  },
});
