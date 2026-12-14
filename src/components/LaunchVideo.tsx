import { useEffect, useMemo, useRef, useState } from "react";
import type { Copy } from "../i18n";
import { Reveal } from "./Reveal";
import "./LaunchVideo.css";

interface LaunchVideoProps {
  t: Copy;
}

type VideoLanguage = "es" | "en" | "pt";
type Film = "trailer" | "demo";
type UiLanguage = "es" | "en" | "pt" | "fr" | "de";

const strings = {
  es: {
    trailer: "Tráiler", demo: "Demo", language: "Idioma del video", play: "Reproducir video",
    languages: { es: "Español", en: "English", pt: "Português (Brasil)" },
    trailerTitle: "Tráiler de Ludivo", demoTitle: "Demostración de Ludivo"
  },
  en: {
    trailer: "Trailer", demo: "Demo", language: "Video language", play: "Play video",
    languages: { es: "Español", en: "English", pt: "Português (Brasil)" },
    trailerTitle: "Ludivo trailer", demoTitle: "Ludivo demo"
  },
  pt: {
    trailer: "Trailer", demo: "Demonstração", language: "Idioma do vídeo", play: "Reproduzir vídeo",
    languages: { es: "Español", en: "English", pt: "Português (Brasil)" },
    trailerTitle: "Trailer do Ludivo", demoTitle: "Demonstração do Ludivo"
  },
  fr: {
    trailer: "Bande-annonce", demo: "Démo", language: "Langue de la vidéo", play: "Lire la vidéo",
    languages: { es: "Español", en: "English", pt: "Português (Brasil)" },
    trailerTitle: "Bande-annonce de Ludivo", demoTitle: "Démo de Ludivo"
  },
  de: {
    trailer: "Trailer", demo: "Demo", language: "Videosprache", play: "Video abspielen",
    languages: { es: "Español", en: "English", pt: "Português (Brasil)" },
    trailerTitle: "Ludivo-Trailer", demoTitle: "Ludivo-Demo"
  }
} as const;

function languageForPage(lang: string): VideoLanguage {
  if (lang.toLowerCase().startsWith("pt")) return "pt";
  if (lang.toLowerCase().startsWith("es")) return "es";
  return "en";
}

function uiLanguageForPage(lang: string): UiLanguage {
  const normalized = lang.toLowerCase();
  if (normalized.startsWith("pt")) return "pt";
  if (normalized.startsWith("es")) return "es";
  if (normalized.startsWith("fr")) return "fr";
  if (normalized.startsWith("de")) return "de";
  return "en";
}

function mediaFor(film: Film, lang: VideoLanguage) {
  if (film === "demo") {
    return {
      src: `/media/ludivo-demo-${lang}.mp4`,
      poster: "/media/ludivo-demo-poster.webp"
    };
  }
  return {
    src: `/media/ludivo-lanzamiento-${lang}.mp4`,
    poster: `/media/ludivo-launch-${lang}-poster.webp`
  };
}

export function LaunchVideo({ t }: LaunchVideoProps) {
  const [pageLanguage, setPageLanguage] = useState(() =>
    typeof document === "undefined" ? "en" : document.documentElement.lang || "en"
  );
  const [film, setFilm] = useState<Film>("trailer");
  const [selectedLanguage, setSelectedLanguage] = useState<VideoLanguage | null>(null);
  const [loadedSource, setLoadedSource] = useState<string | null>(null);
  const playerRef = useRef<HTMLVideoElement>(null);
  const pageVideoLanguage = languageForPage(pageLanguage);
  const defaultVideoLanguage = film === "trailer" && pageVideoLanguage !== "es" ? "en" : pageVideoLanguage;
  const videoLanguage = selectedLanguage === "pt" && film === "trailer"
    ? defaultVideoLanguage
    : selectedLanguage ?? defaultVideoLanguage;
  const copy = strings[uiLanguageForPage(pageLanguage)];
  const media = useMemo(() => mediaFor(film, videoLanguage), [film, videoLanguage]);
  const isLoaded = loadedSource === media.src;

  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => setPageLanguage(root.lang || "en"));
    observer.observe(root, { attributes: true, attributeFilter: ["lang"] });
    return () => observer.disconnect();
  }, []);

  function loadAndPlay() {
    const player = playerRef.current;
    if (!player) return;
    player.src = media.src;
    player.load();
    setLoadedSource(media.src);
    void player.play().catch(() => {
      // Native controls remain available if automatic playback is blocked.
    });
  }

  return (
    <section id="video" className="launch-video scroll-mt-20 border-t border-line/60 py-20 sm:py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <div className="max-w-[700px]">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-accent">{t.video.eyebrow}</p>
            <h2 className="mt-4 font-display text-[clamp(34px,5vw,64px)] font-semibold leading-[1.03] tracking-[-0.025em] text-ink">{t.video.title}</h2>
            <p className="mt-4 text-[16.5px] leading-[1.6] text-muted sm:text-[18px]">{t.video.subtitle}</p>
          </div>
        </Reveal>

        <Reveal delay={90} className="mt-10 sm:mt-12">
          <div className="launch-video__frame">
            <div className="launch-video__toolbar">
              <div className="launch-video__tabs" role="group" aria-label={copy.trailer + " / " + copy.demo}>
                <button type="button" className={film === "trailer" ? "launch-video__tab is-active" : "launch-video__tab"} aria-pressed={film === "trailer"} onClick={() => setFilm("trailer")}>{copy.trailer}</button>
                <button type="button" className={film === "demo" ? "launch-video__tab is-active" : "launch-video__tab"} aria-pressed={film === "demo"} onClick={() => setFilm("demo")}>{copy.demo}</button>
              </div>
              <label className="launch-video__language">
                <span>{copy.language}</span>
                <select value={videoLanguage} onChange={(event) => setSelectedLanguage(event.target.value as VideoLanguage)}>
                  <option value="es">{copy.languages.es}</option>
                  <option value="en">{copy.languages.en}</option>
                  {film === "demo" && <option value="pt">{copy.languages.pt}</option>}
                </select>
              </label>
            </div>
            <div className="launch-video__stage">
              <video
                ref={playerRef}
                key={`${film}-${videoLanguage}`}
                controls={isLoaded}
                playsInline
                preload="none"
                poster={media.poster}
                aria-label={film === "trailer" ? copy.trailerTitle : copy.demoTitle}
                className="launch-video__player"
              />
              {!isLoaded && (
                <button className="launch-video__play" type="button" onClick={loadAndPlay}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.9c0-.8.9-1.3 1.6-.9l10 6.1a1 1 0 0 1 0 1.7l-10 6.1a1 1 0 0 1-1.6-.9V5.9Z" /></svg>
                  <span>{copy.play}</span>
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
