import { useEffect, useState } from "react";
import { COPY, type Lang } from "./i18n";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { DownloadBox } from "./components/DownloadBox";
import { StatsRow, type StatsData } from "./components/StatsRow";
import { Showcase } from "./components/Showcase";
import { LaunchVideo } from "./components/LaunchVideo";
import { Features } from "./components/Features";
import { Stores } from "./components/Stores";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("en")) {
      return "en";
    }
    return "es";
  });
  const [stats, setStats] = useState<StatsData | null>(null);

  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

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
    <div className="min-h-screen bg-bg text-ink">
      <Header lang={lang} onLangChange={setLang} t={t} />

      <main className="mx-auto w-full max-w-[720px] px-5">
        <Hero t={t} />
        <DownloadBox t={t} />
        <StatsRow t={t} lang={lang} stats={stats} />
        <Showcase t={t} />
        <LaunchVideo t={t} />
        <Features t={t} />
        <Stores t={t} />
        <Faq t={t} />
      </main>

      <Footer t={t} />
    </div>
  );
}
