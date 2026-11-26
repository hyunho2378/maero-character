import React from "react";
import { createRoot } from "react-dom/client";
import "pretendard/dist/web/static/pretendard-dynamic-subset.css";
import "./styles.css";
import App from "./App.jsx";

if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
