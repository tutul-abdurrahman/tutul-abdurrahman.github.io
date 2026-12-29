import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Home from "./pages/Home";
import { initTheme } from "./lib/theme";
import { initAnalytics } from "./lib/analytics";
import "./styles/index.css";

initTheme();
initAnalytics();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Home />
  </StrictMode>
);
