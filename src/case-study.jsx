import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import CaseStudy from "./pages/CaseStudy";
import { initTheme } from "./lib/theme";
import { initAnalytics } from "./lib/analytics";
import "./styles/index.css";

initTheme();
initAnalytics();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CaseStudy />
  </StrictMode>
);
