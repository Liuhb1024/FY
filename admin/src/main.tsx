import React from "react";
import ReactDOM from "react-dom/client";
import { App as AntApp } from "antd";
import App from "./App";
import { setupAntdReact19Compatibility } from "./lib/antd-compat";
import "./styles.css";

setupAntdReact19Compatibility();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AntApp>
      <App />
    </AntApp>
  </React.StrictMode>,
);
