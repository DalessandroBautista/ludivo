import type { CSSProperties } from "react";
import { Download, Layers, Play, ShieldCheck, Users } from "lucide-react";
import { INSTALLER_INFO, type Copy } from "../i18n";
import type { TargetOS } from "../utils/os";

interface HeroProps {
  t: Copy;
  os: TargetOS;
  version: string;
}

export function Hero({ t, os, version }: HeroProps) {
  const isLinux = os === "linux";
  const downloadHref = isLinux ? "/download/linux" : "/download/windows";
  const ctaLabel = isLinux ? t.hero.ctaLinux : t.hero.ctaWindows;
  const size = isLinux ? INSTALLER_INFO.appImageSize : INSTALLER_INFO.exeSize;

  return (
    <section className="relative overflow-x-clip pb-16 pt-8 sm:pb-24 sm:pt-12 lg:pb-28 lg:pt-10">
      {/* Subtle warm editorial backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[520px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(168,188,255,0.12)_0%,rgba(90,46,58,0.10)_42%,transparent_72%)] blur-2xl"
      />

      <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <h1 className="font-display text-[clamp(44px,8vw,104px)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink">
          <span className="block">{t.hero.titleLine1}</span>
          <span className="block text-ink/90">{t.hero.titleLine2}</span>
        </h1>

        <div className="mt-7 grid grid-cols-1 items-start gap-10 lg:mt-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 lg:pt-2">
            <p className="max-w-[460px] text-[16.5px] leading-[1.6] text-muted sm:text-[18px]">
              {t.hero.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={downloadHref}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-ink px-5 py-3 text-[14.5px] font-semibold text-bg shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-colors hover:bg-white"
              >
                <Download size={17} aria-hidden="true" />
                <span>{ctaLabel}</span>
              </a>

              <a
                href="#video"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-[14.5px] font-medium text-ink transition-colors hover:border-muted/60 hover:bg-surface-2"
              >
                <Play size={15} aria-hidden="true" className="text-accent" />
                <span>{t.hero.ctaVideo}</span>
              </a>
            </div>

            <p className="mt-4 font-mono text-[12.5px] tracking-[0.01em] text-muted">
              {version} · {size} · {t.hero.freeLabel}
            </p>
          </div>

          <div className="relative lg:col-span-7">
            <div className="hero-window-bleed relative lg:-mt-6">
              {/* App window frame */}
              <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_32px_90px_rgba(0,0,0,0.68),0_0_0_1px_rgba(246,241,232,0.05)]">
                <div className="flex h-8 items-center justify-between border-b border-line bg-surface-2/90 px-3.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#3f3932]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#3f3932]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#3f3932]" />
                  </div>
                  <span className="font-mono text-[11px] text-muted/80">Ludivo</span>
                  <span className="w-8" aria-hidden="true" />
                </div>

                <div className="aspect-[16/10] w-full bg-surface">
                  <img
                    src="/screenshots/01-home-1600.webp"
                    srcSet="/screenshots/01-home-960.webp 960w, /screenshots/01-home-1600.webp 1600w"
                    sizes="(min-width: 1024px) 62vw, calc(100vw - 40px)"
                    width={1600}
                    height={1000}
                    alt={t.hero.screenshotAlt}
                    loading="eager"
                    fetchPriority="high"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              {/* Floating rotated editorial stickers */}
              <div
                aria-hidden="true"
                style={{ "--sticker-rot": "-2.5deg", "--sticker-delay": "90ms" } as CSSProperties}
                className="sticker-card pointer-events-none absolute -left-2 top-11 hidden items-center gap-2 rounded-xl border border-[#456d5c] bg-[#1e2f28]/95 px-3.5 py-2 text-[12.5px] font-medium text-ink shadow-[0_14px_34px_rgba(0,0,0,0.5)] backdrop-blur-sm sm:inline-flex lg:-left-5"
              >
                <ShieldCheck size={15} className="shrink-0 text-[#7be0ad]" />
                <span>{t.hero.stickers.evidence}</span>
              </div>

              <div
                aria-hidden="true"
                style={{ "--sticker-rot": "2.2deg", "--sticker-delay": "180ms" } as CSSProperties}
                className="sticker-card pointer-events-none absolute -bottom-4 left-4 hidden items-center gap-2 rounded-xl border border-[#564f8a] bg-[#282442]/95 px-3.5 py-2 text-[12.5px] font-medium text-ink shadow-[0_14px_34px_rgba(0,0,0,0.5)] backdrop-blur-sm sm:inline-flex lg:left-8"
              >
                <Users size={15} className="shrink-0 text-accent" />
                <span>{t.hero.stickers.coop}</span>
              </div>

              <div
                aria-hidden="true"
                style={{ "--sticker-rot": "-1.8deg", "--sticker-delay": "270ms" } as CSSProperties}
                className="sticker-card pointer-events-none absolute bottom-10 right-4 hidden items-center gap-2 rounded-xl border border-[#7e4453] bg-[#3e2029]/95 px-3.5 py-2 text-[12.5px] font-medium text-ink shadow-[0_14px_34px_rgba(0,0,0,0.5)] backdrop-blur-sm sm:inline-flex lg:right-[18%]"
              >
                <Layers size={15} className="shrink-0 text-[#f3b6c4]" />
                <span>{t.hero.stickers.gamepass}</span>
              </div>
            </div>

            {/* Mobile compact sticker pills (flow inside container, zero overflow) */}
            <div aria-hidden="true" className="mt-4 flex flex-wrap gap-2 sm:hidden">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#456d5c] bg-[#1e2f28] px-2.5 py-1 text-[11.5px] text-ink">
                <ShieldCheck size={13} className="text-[#7be0ad]" />
                {t.hero.stickers.evidence}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#564f8a] bg-[#282442] px-2.5 py-1 text-[11.5px] text-ink">
                <Users size={13} className="text-accent" />
                {t.hero.stickers.coop}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#7e4453] bg-[#3e2029] px-2.5 py-1 text-[11.5px] text-ink">
                <Layers size={13} className="text-[#f3b6c4]" />
                {t.hero.stickers.gamepass}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
