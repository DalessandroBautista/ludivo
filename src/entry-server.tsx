// Sólo para el prerender del build: arma el HTML de cada idioma para buscadores.
import { renderToString } from "react-dom/server";
import App from "./App";
import { INSTALLER_INFO, LOCALES, localePath, resolveCopy, SITE_URL, type Lang } from "./i18n";

export function render(lang: Lang): string {
  return renderToString(<App initialLang={lang} />);
}

export { INSTALLER_INFO, LOCALES, localePath, resolveCopy, SITE_URL };
