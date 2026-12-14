import { ArrowDown, ArrowDownRight, Download } from "lucide-react";
import { INSTALLER_INFO, type Copy } from "../i18n";
import type { TargetOS } from "../utils/os";

interface HeroProps {
  t: Copy;
  recommendedOS: TargetOS | null;
  version: string;
}

export function Hero({ t, recommendedOS, version }: HeroProps) {
  const isLinux = recommendedOS === "linux";
  const downloadHref = recommendedOS ? `/download/${recommendedOS}` : "#descargar";
  const ctaLabel = recommendedOS
    ? isLinux ? t.hero.ctaLinux : t.hero.ctaWindows
    : t.hero.ctaManual;
  const size = recommendedOS ? isLinux ? INSTALLER_INFO.appImageSize : INSTALLER_INFO.exeSize : null;

  return (
    <section className="hero-section relative overflow-hidden px-5 pb-12 pt-9 sm:px-8 sm:pb-16 sm:pt-14">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-9 lg:grid-cols-[0.78fr_1.22fr] lg:gap-7">
        <div className="relative z-10 max-w-[590px]">
          <p className="hero-eyebrow font-mono text-[11px] font-medium uppercase tracking-[0.13em]">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent align-middle" />
            {t.hero.eyebrow} <span className="opacity-60">· {version}</span>
          </p>
          <div className="mt-5 flex flex-wrap gap-2" aria-label={t.hero.storesLabel}>
            {[
              ["Steam", "steam"],
              ["Epic Games", "epic"],
              ["Xbox Game Pass", "xbox"],
              ["EA app", "ea"]
            ].map(([name, style]) => (
              <span key={name} className={`platform-chip platform-chip-${style}`}>{name}</span>
            ))}
          </div>
          <h1 className="hero-title mt-5 text-[clamp(42px,6vw,76px)] font-bold leading-[0.97] tracking-[-0.075em] text-ink">
            <span className="block">{t.hero.titleLine1} <span className="text-accent">{t.hero.titleAccent}</span></span>
            <span className="block text-accent">{t.hero.titleLine2}</span>
          </h1>
          <p className="mt-5 max-w-[465px] text-[16px] leading-[1.65] text-muted sm:text-[17px]">
            {t.hero.subtitle}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={downloadHref} className="hero-download inline-flex min-h-[50px] items-center gap-3 rounded-lg px-5 py-3 text-[14px] font-bold transition-transform hover:-translate-y-0.5">
              {recommendedOS ? <Download size={17} aria-hidden="true" /> : <ArrowDown size={17} aria-hidden="true" />}
              <span>{ctaLabel}</span>
            </a>
            <a href="#app" className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium text-ink/85 transition-colors hover:text-accent">
              {t.hero.ctaExplore} <ArrowDownRight size={16} aria-hidden="true" />
            </a>
          </div>
          <p className="mt-4 font-mono text-[11px] tracking-[0.02em] text-muted">
            {version}{size ? ` · ${size}` : ""} · {t.hero.freeLabel} · {t.hero.noAccountLabel}
          </p>
        </div>

        <a href="#app" className="hero-shot group relative block min-w-0 rounded-xl border border-line bg-surface p-1.5 shadow-[0_34px_100px_rgba(0,0,0,0.55)]" aria-label={t.hero.ctaExplore}>
          <img
            src="/screenshots/01-home-1600.webp"
            srcSet="/screenshots/01-home-960.webp 960w, /screenshots/01-home-1600.webp 1600w"
            sizes="(min-width: 1024px) 66vw, calc(100vw - 40px)"
            width={1600}
            height={1000}
            alt={t.hero.screenshotAlt}
            loading="eager"
            fetchPriority="high"
            className="aspect-[16/10] w-full rounded-lg object-cover object-top transition-transform duration-300 group-hover:scale-[1.005]"
          />
          <span className="hero-shot-note absolute bottom-3 right-3 rounded-md border border-line px-3 py-2 font-mono text-[10px] sm:bottom-5 sm:right-5 sm:px-4 sm:py-3 sm:text-[11px]">
            <i aria-hidden="true" className="mr-2 inline-block h-2 w-2 rounded-full bg-accent" />
            <b className="font-sans text-ink">{t.hero.screenshotNote}</b>
          </span>
        </a>
      </div>
    </section>
  );
}
