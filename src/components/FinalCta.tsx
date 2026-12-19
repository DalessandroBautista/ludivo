import { Download } from "lucide-react";
import type { Copy } from "../i18n";
import type { TargetOS } from "../utils/os";
import { Reveal } from "./Reveal";

interface FinalCtaProps {
  t: Copy;
  os: TargetOS | null;
}

export function FinalCta({ t, os }: FinalCtaProps) {
  const isLinux = os === "linux";
  const downloadHref = os ? `/download/${os}` : "#descargar";
  const ctaLabel = os ? isLinux ? t.finalCta.ctaLinux : t.finalCta.ctaWindows : t.nav.download;

  return (
    <section className="border-t border-line/60 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-12 sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(212,255,105,0.12)_0%,transparent_70%)] blur-xl"
            />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-[660px]">
                <h2 className="font-display text-[clamp(30px,4.5vw,52px)] font-semibold leading-[1.05] tracking-[-0.025em] text-ink">
                  {t.finalCta.title}
                </h2>
                <p className="mt-3 text-[16.5px] leading-[1.6] text-muted sm:text-[18px]">
                  {t.finalCta.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={downloadHref}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-accent px-6 py-3 text-[15px] font-bold text-[#151712] transition-colors hover:bg-[#e1ff9a]"
                >
                  <Download size={17} aria-hidden="true" />
                  <span>{ctaLabel}</span>
                </a>
                <a
                  href="#descargar"
                  className="inline-flex min-h-[48px] items-center rounded-full border border-line bg-surface-2 px-5 py-3 text-[14.5px] font-medium text-ink transition-colors hover:border-muted/60"
                >
                  {t.finalCta.secondaryLink}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
