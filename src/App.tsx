import { useCallback, useEffect, useMemo, useState } from "react";
import {
  detectInitialLang,
  extractSlugFromPath,
  getLocaleByCode,
  getLocaleBySlug,
  INSTALLER_INFO,
  LOCALES,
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
import { FinalCta } from "./components/FinalCta";
import { Footer } from "./components/Footer";

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectInitialLang());
  const [stats, setStats] = useState<StatsData | null>(null);
  const [recommendedOS] = useState(() => detectAvailableInstaller());

  const locale = getLocaleByCode(lang) ?? LOCALES[1];
  const t = useMemo(() => resolveCopy(lang), [lang]);
  const version = stats?.version ?? INSTALLER_INFO.version;

  // Replace root `/` (or non-slug path) with `/<slug>/` on initial load without reload
  useEffect(() => {
    const slugInUrl = extractSlugFromPath(window.location.pathname);
    if (!slugInUrl) {
      const nextPath = `/${locale.slug}/${window.location.search}${window.location.hash}`;
      window.history.replaceState(null, "", nextPath);
    }
  }, [locale.slug]);

  // Keep <html lang>, title, meta tags, og:locale and hreflang links in sync
  useEffect(() => {
    syncDocumentLocale(lang, t);
  }, [lang, t]);

  // Support browser back/forward navigation across language slugs
  useEffect(() => {
    function onPopState() {
      const slug = extractSlugFromPath(window.location.pathname);
      const fromSlug = getLocaleBySlug(slug);
      if (fromSlug) {
        setLang(fromSlug.code);
      }
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const handleLangChange = useCallback((nextLang: Lang) => {
    const nextLocale = getLocaleByCode(nextLang) ?? LOCALES[1];
    saveStoredLang(nextLocale.code);
    const nextUrl = `/${nextLocale.slug}/${window.location.search}${window.location.hash}`;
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
        const payload = data as { downloads?: unknown; version?: unknown };
        setStats({
          downloads: typeof payload.downloads === "number" ? payload.downloads : null,
          version: typeof payload.version === "string" ? payload.version : null
        });
      })
      .catch(() => {
        if (alive) setStats({ downloads: null, version: null });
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
        <LaunchVideo t={t} />
        <BentoGrid t={t} />
        <DownloadSection t={t} os={recommendedOS} version={version} />
        <Faq t={t} />
        <FinalCta t={t} os={recommendedOS} />
      </main>

      <Footer lang={lang} onLangChange={handleLangChange} t={t} />
    </div>
  );
}
