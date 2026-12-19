import { ArrowDownRight, Download, Play } from "lucide-react";
import { INSTALLER_INFO, type Copy } from "../i18n";
import type { TargetOS } from "../utils/os";

interface HeroProps {
  t: Copy;
  recommendedOS: TargetOS | null;
  version: string;
  shot: string;
}

const DEVICES = ["Windows", "Linux", "ROG Ally", "Steam Deck"];

export function Hero({ t, recommendedOS, version, shot }: HeroProps) {
  const isLinux = recommendedOS === "linux";
  const downloadHref = recommendedOS ? `/download/${recommendedOS}` : "#descargar";
  const ctaLabel = recommendedOS
    ? isLinux ? t.hero.ctaLinux : t.hero.ctaWindows
    : t.hero.ctaManual;
  const size = recommendedOS ? isLinux ? INSTALLER_INFO.appImageSize : INSTALLER_INFO.exeSize : null;
  const image = (px: number) => `/screenshots/play-home-${shot}-${px}.webp`;

  return (
    <section className="hero-section relative overflow-hidden px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
      <img src={image(960)} alt="" aria-hidden="true" className="hero-glow" />
      <div className="relative mx-auto grid w-full max-w-[1240px] items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
        <div className="relative z-10 max-w-[600px]">
          <a href="#play" className="play-pill-label hover:bg-white/15">
            <Play size={12} fill="currentColor" aria-hidden="true" />
            {t.hero.eyebrow} <span className="opacity-60">· {version}</span>
          </a>
          <h1 className="hero-title mt-6 text-[clamp(38px,4.8vw,64px)] font-bold leading-[1] tracking-[-0.05em] text-ink">
            <span className="block">{t.hero.titleLine1} {t.hero.titleAccent}</span>
            <span className="block text-accent">{t.hero.titleLine2}</span>
          </h1>
          <p className="mt-5 max-w-[520px] text-[16px] leading-[1.65] text-ink/70 sm:text-[17.5px]">
            {t.hero.subtitle}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
            <a href={downloadHref} className="hero-download inline-flex min-h-[52px] items-center gap-3 rounded-full px-6 py-3 text-[15px] font-bold transition-transform hover:-translate-y-0.5">
              <Download size={17} aria-hidden="true" />
              <span>{ctaLabel}</span>
            </a>
            <a href="#play" className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white/10 px-5 text-[15px] font-semibold text-ink transition-colors hover:bg-white/15">
              {t.hero.ctaExplore} <ArrowDownRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-2" aria-label={`${t.hero.storesLabel}: ${DEVICES.join(", ")}`}>
            <span className="mr-1 text-[13px] text-ink/55">{t.hero.storesLabel}</span>
            {DEVICES.map((name) => <span key={name} className="platform-chip">{name}</span>)}
          </div>
          <p className="mt-4 font-mono text-[11px] tracking-[0.02em] text-ink/50">
            {version}{size ? ` · ${size}` : ""} · {t.hero.freeLabel} · {t.hero.noAccountLabel}
          </p>
        </div>

        <a href="#play" className="hero-shot group relative block min-w-0" aria-label={t.hero.ctaExplore}>
          <img
            src={image(1600)}
            srcSet={`${image(960)} 960w, ${image(1600)} 1600w`}
            sizes="(min-width: 1024px) 60vw, calc(100vw - 40px)"
            width={1600}
            height={900}
            alt={t.hero.screenshotAlt}
            loading="eager"
            fetchPriority="high"
            className="aspect-video w-full rounded-[18px] object-cover"
          />
        </a>
      </div>
    </section>
  );
}
