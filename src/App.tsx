import { useEffect, useState } from "react";
import {
  getCopy,
  getLocale,
  INSTALLER_INFO,
  LOCALES,
  resolveLocale,
  type LocaleCode
} from "./i18n/index";
import { DownloadBox } from "./components/DownloadBox";
import { Faq } from "./components/Faq";
import { FeatureStories } from "./components/FeatureStories";
import { Features } from "./components/Features";
import { FinalCta } from "./components/FinalCta";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { LaunchVideo } from "./components/LaunchVideo";
import { StatsRow, type StatsData } from "./components/StatsRow";
import { Stores } from "./components/Stores";

let statsRequest: Promise<StatsData> | null = null;

function fetchStatsOnce(): Promise<StatsData> {
  if (!statsRequest) {
    statsRequest = fetch("/api/stats")
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then((data: unknown) => {
        if (!data || typeof data !== "object") return { downloads: null, version: null };
        const payload = data as { downloads?: unknown; version?: unknown };
        return {
          downloads: typeof payload.downloads === "number" ? payload.downloads : null,
          version: typeof payload.version === "string" ? payload.version : null
        };
      })
      .catch(() => ({ downloads: null, version: null }));
  }
  return statsRequest;
}

function getInitialLocale(): LocaleCode {
  let savedLanguage: string | null = null;
  try {
    savedLanguage = window.localStorage.getItem("ludivo.lang");
  } catch {
    savedLanguage = null;
  }
  return resolveLocale({
    pathname: window.location.pathname,
    savedLanguage,
    languages: navigator.languages?.length ? navigator.languages : [navigator.language]
  });
}

function setMeta(selector: string, attribute: "content", value: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    const [key, name] = selector.match(/name="([^"]+)"|property="([^"]+)"/)?.slice(1) ?? [];
    if (selector.includes("property=")) element.setAttribute("property", name ?? key ?? "");
    else element.setAttribute("name", key ?? name ?? "");
    document.head.append(element);
  }
  element.setAttribute(attribute, value);
}

function syncAlternateLinks() {
  document.head.querySelectorAll('link[data-ludivo-alternate="true"]').forEach((link) => link.remove());
  for (const locale of LOCALES) {
    const link = document.createElement("link");
    link.rel = "alternate";
    link.hreflang = locale.htmlLang;
    link.href = `${window.location.origin}/${locale.slug}/`;
    link.dataset.ludivoAlternate = "true";
    document.head.append(link);
  }
  const defaultLink = document.createElement("link");
  defaultLink.rel = "alternate";
  defaultLink.hreflang = "x-default";
  defaultLink.href = `${window.location.origin}/`;
  defaultLink.dataset.ludivoAlternate = "true";
  document.head.append(defaultLink);
}

export default function App() {
  const [lang, setLang] = useState<LocaleCode>(getInitialLocale);
  const [stats, setStats] = useState<StatsData | null>(null);
  const t = getCopy(lang);

  useEffect(() => {
    const locale = getLocale(lang);
    if (window.location.pathname === "/") {
      window.history.replaceState(
        window.history.state,
        "",
        `/${locale.slug}/${window.location.search}${window.location.hash}`
      );
    }

    document.documentElement.lang = locale.htmlLang;
    document.title = t.metadata.title;
    setMeta('meta[name="description"]', "content", t.metadata.description);
    setMeta('meta[property="og:title"]', "content", t.metadata.ogTitle);
    setMeta('meta[property="og:description"]', "content", t.metadata.ogDescription);
    setMeta('meta[property="og:locale"]', "content", locale.ogLocale);
    setMeta('meta[name="twitter:title"]', "content", t.metadata.ogTitle);
    setMeta('meta[name="twitter:description"]', "content", t.metadata.ogDescription);
    syncAlternateLinks();
  }, [lang, t]);

  useEffect(() => {
    function onPopState() {
      let savedLanguage: string | null = null;
      try {
        savedLanguage = window.localStorage.getItem("ludivo.lang");
      } catch {
        savedLanguage = null;
      }
      const selected = resolveLocale({
        pathname: window.location.pathname,
        savedLanguage,
        languages: navigator.languages?.length ? navigator.languages : [navigator.language]
      });
      setLang(selected);
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    let active = true;
    fetchStatsOnce().then((result) => {
      if (active) setStats(result);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches || !("IntersectionObserver" in window)) return;

    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const heroVisual = document.querySelector<HTMLElement>("[data-hero-visual]");
    const parallaxImages = [...document.querySelectorAll<HTMLElement>(".parallax-shot")];
    let frame = 0;

    function updateTransforms() {
      cancelAnimationFrame(frame);
      if (reduceMotion.matches) {
        if (heroVisual) heroVisual.style.transform = "";
        parallaxImages.forEach((image) => image.style.setProperty("--parallax-y", "0px"));
        return;
      }

      frame = requestAnimationFrame(() => {
        if (heroVisual) {
          const tilt = Math.max(0, 8 - window.scrollY / 22);
          heroVisual.style.transform = `perspective(1500px) rotateX(${tilt}deg)`;
        }
        for (const image of parallaxImages) {
          const bounds = image.getBoundingClientRect();
          const distance = (bounds.top + bounds.height / 2 - window.innerHeight / 2) / window.innerHeight;
          const offset = Math.max(-9, Math.min(9, distance * -8));
          image.style.setProperty("--parallax-y", `${offset.toFixed(2)}px`);
        }
      });
    }

    updateTransforms();
    window.addEventListener("scroll", updateTransforms, { passive: true });
    reduceMotion.addEventListener("change", updateTransforms);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateTransforms);
      reduceMotion.removeEventListener("change", updateTransforms);
    };
  }, []);

  function changeLanguage(locale: LocaleCode) {
    const next = getLocale(locale);
    try {
      window.localStorage.setItem("ludivo.lang", locale);
    } catch {
      // The URL remains the source of truth when storage is unavailable.
    }
    window.history.pushState(
      window.history.state,
      "",
      `/${next.slug}/${window.location.hash}`
    );
    setLang(locale);
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">{t.accessibility.skipToContent}</a>
      <div className="background-grain" aria-hidden="true" />
      <Header lang={lang} onLangChange={changeLanguage} t={t} />

      <main id="main">
        <Hero t={t} version={stats?.version ?? INSTALLER_INFO.version} />
        <Stores t={t} />
        <StatsRow t={t} lang={lang} stats={stats} />
        <FeatureStories t={t} />
        <LaunchVideo t={t} />
        <Features t={t} />
        <DownloadBox t={t} />
        <Faq t={t} />
        <FinalCta t={t} />
      </main>

      <Footer t={t} lang={lang} onLangChange={changeLanguage} />
    </div>
  );
}
