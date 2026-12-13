import { ArrowDown, ArrowUpRight, Check, Gamepad2, Play, ShieldCheck } from "lucide-react";
import { INSTALLER_INFO, type Copy } from "../i18n/index";

interface HeroProps {
  t: Copy;
  version: string | null;
}

function isLinuxUserAgent() {
  return typeof navigator !== "undefined" && /Linux/i.test(navigator.userAgent) && !/Android/i.test(navigator.userAgent);
}

export function Hero({ t, version }: HeroProps) {
  const isLinux = isLinuxUserAgent();
  const downloadHref = isLinux ? "/download/linux" : "/download/windows";
  const downloadLabel = isLinux ? t.hero.downloadLinux : t.hero.downloadWindows;

  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">
          <span className="eyebrow-mark" aria-hidden="true" />
          {t.hero.eyebrow}
        </p>
        <h1 id="hero-title">
          <span>{t.hero.titleLine1}</span>
          <span className="hero-title-accent">{t.hero.titleLine2}</span>
        </h1>
        <p className="hero-subtitle">{t.hero.subtitle}</p>
        <div className="hero-actions">
          <a className="button button-primary hero-download" href={downloadHref}>
            {downloadLabel}
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href="#video">
            <Play size={16} aria-hidden="true" fill="currentColor" />
            {t.hero.watchVideo}
          </a>
        </div>
        <p className="hero-meta">
          <span>{t.hero.versionLabel} <strong>{version ?? INSTALLER_INFO.version}</strong></span>
          <span aria-hidden="true">·</span>
          <span>{INSTALLER_INFO.exeSize} {t.hero.sizeLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{t.hero.freeLabel}</span>
        </p>
      </div>

      <div className="hero-visual-wrap" role="group" aria-label={t.hero.windowLabel}>
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-window" data-hero-visual>
          <div className="window-chrome" aria-hidden="true">
            <div className="window-controls"><i /><i /><i /></div>
            <span>{t.hero.windowLabel}</span>
            <span className="window-live"><span />Ludivo</span>
          </div>
          <div className="hero-image-stage">
            <img
              src="/screenshots/01-home-1600.webp"
              srcSet="/screenshots/01-home-960.webp 960w, /screenshots/01-home-1600.webp 1600w"
              sizes="(max-width: 760px) calc(100vw - 32px), (max-width: 1200px) 92vw, 1120px"
              alt={t.accessibility.screenshot}
              width="2160"
              height="1350"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>

        <div className="hero-chip hero-chip-verified" data-reveal>
          <span className="chip-icon"><ShieldCheck size={16} aria-hidden="true" /></span>
          <span>{t.hero.chips.verified}</span>
          <Check size={14} aria-hidden="true" className="chip-check" />
        </div>
        <div className="hero-chip hero-chip-coop" data-reveal>
          <span className="chip-icon"><Gamepad2 size={15} aria-hidden="true" /></span>
          <span>{t.hero.chips.coop}</span>
        </div>
        <div className="hero-chip hero-chip-pass" data-reveal>
          <span className="chip-dot" aria-hidden="true" />
          <span>{t.hero.chips.subscription}</span>
        </div>
      </div>

      <a className="scroll-cue" href="#tiendas" aria-label={t.stores.eyebrow}>
        <ArrowDown size={16} aria-hidden="true" />
      </a>
    </section>
  );
}
