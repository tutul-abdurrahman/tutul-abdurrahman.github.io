import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import CaseStudy from "./pages/CaseStudy";
import { initTheme } from "./lib/theme";
import "./styles/index.css";

initTheme();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CaseStudy />
  </StrictMode>
);
