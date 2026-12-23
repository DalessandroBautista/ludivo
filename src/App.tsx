import { useCallback, useEffect, useMemo, useState } from "react";
import {
  detectInitialLang,
  extractSlugFromPath,
  getLocaleByCode,
  getLocaleBySlug,
  INSTALLER_INFO,
  LOCALES,
  localePath,
  resolveCopy,
  saveStoredLang,
  syncDocumentLocale,
  type Lang
} from "./i18n";
import { detectAvailableInstaller } from "./utils/os";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { PlayShowcase } from "./components/PlayShowcase";
import { ExploreApp } from "./components/ExploreApp";
import { Stores } from "./components/Stores";
import { StatsRow, type StatsData } from "./components/StatsRow";
import { LaunchVideo } from "./components/LaunchVideo";
import { BentoGrid } from "./components/BentoGrid";
import { DownloadSection } from "./components/DownloadSection";
import { Faq } from "./components/Faq";
import { ReleaseHistory } from "./components/ReleaseHistory";
import { FinalCta } from "./components/FinalCta";
import { Footer } from "./components/Footer";

export default function App({ initialLang }: { initialLang?: Lang } = {}) {
  // `initialLang` lo usa el prerender de cada idioma; en el navegador manda la URL.
  const [lang, setLang] = useState<Lang>(() => initialLang ?? detectInitialLang());
  const [stats, setStats] = useState<StatsData | null>(null);
  // Se detecta al montar: el HTML prerenderizado no sabe qué sistema tiene quien entra.
  const [recommendedOS, setRecommendedOS] = useState<ReturnType<typeof detectAvailableInstaller>>(null);
  useEffect(() => setRecommendedOS(detectAvailableInstaller()), []);

  const locale = getLocaleByCode(lang) ?? LOCALES[1];
  const t = useMemo(() => resolveCopy(lang), [lang]);
  // La versión visible debe coincidir con los hashes, incluso con estadísticas en caché.
  const version = INSTALLER_INFO.version;

  // Replace root `/` (or non-slug path) with `/<slug>/` on initial load without reload
  useEffect(() => {
    // El español es la raíz: no hace falta mover la URL.
    const slugInUrl = extractSlugFromPath(window.location.pathname);
    if (!slugInUrl && locale.slug !== "es") {
      const nextPath = `${localePath(locale)}${window.location.search}${window.location.hash}`;
      window.history.replaceState(null, "", nextPath);
    }
  }, [locale]);

  // Keep <html lang>, title, meta tags, og:locale and hreflang links in sync
  useEffect(() => {
    syncDocumentLocale(lang, t);
  }, [lang, t]);

  // Support browser back/forward navigation across language slugs
  useEffect(() => {
    function onPopState() {
      const slug = extractSlugFromPath(window.location.pathname);
      // Sin carpeta de idioma es la raíz, que es el español.
      setLang(getLocaleBySlug(slug)?.code ?? "es");
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const handleLangChange = useCallback((nextLang: Lang) => {
    const nextLocale = getLocaleByCode(nextLang) ?? LOCALES[1];
    saveStoredLang(nextLocale.code);
    const nextUrl = `${localePath(nextLocale)}${window.location.search}${window.location.hash}`;
    if (window.location.pathname + window.location.search + window.location.hash !== nextUrl) {
      window.history.pushState(null, "", nextUrl);
    }
    setLang(nextLocale.code);
  }, []);

  useEffect(() => {
    let alive = true;
    fetch("/api/stats")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data: unknown) => {
        if (!alive || !data || typeof data !== "object") return;
        const payload = data as { downloads?: unknown };
        setStats({
          downloads: typeof payload.downloads === "number" ? payload.downloads : null
        });
      })
      .catch(() => {
        if (alive) setStats({ downloads: null });
      });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div id="top" className="min-h-screen bg-bg text-ink">
      <Header lang={lang} onLangChange={handleLangChange} t={t} />

      <main id="contenido">
        <Hero t={t} recommendedOS={recommendedOS} version={version} shot={locale.slug} />
        <Stores t={t} />
        <PlayShowcase t={t} shot={locale.slug} />
        <ExploreApp t={t} shot={locale.slug} />
        <StatsRow t={t} htmlLang={locale.htmlLang} stats={stats} />
        <LaunchVideo t={t} htmlLang={locale.htmlLang} />
        <BentoGrid t={t} />
        <DownloadSection t={t} os={recommendedOS} version={version} />
        <ReleaseHistory t={t} htmlLang={locale.htmlLang} />
        <Faq t={t} />
        <FinalCta t={t} os={recommendedOS} />
      </main>

      <Footer lang={lang} onLangChange={handleLangChange} t={t} />
    </div>
  );
}
