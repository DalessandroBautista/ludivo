import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import { Analytics } from "@vercel/analytics/react";
import App from "./App";
import { revealAllOnStart } from "./components/Reveal";
import { detectInitialLang } from "./i18n";
import { trackDownloadClicks } from "./utils/analytics";

trackDownloadClicks();

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
    <Analytics />
  </StrictMode>
);
// El build deja cada idioma prerenderizado para los buscadores. Si coincide con
// el idioma de quien entra, React toma ese HTML; si no, dibuja de cero.
if (container.dataset.lang && container.dataset.lang === detectInitialLang()) {
  revealAllOnStart();
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
