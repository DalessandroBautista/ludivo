import { ArrowUpRight } from "lucide-react";
import { type Copy } from "../i18n/index";

interface FinalCtaProps {
  t: Copy;
}

export function FinalCta({ t }: FinalCtaProps) {
  const isLinux = typeof navigator !== "undefined" && /Linux/i.test(navigator.userAgent) && !/Android/i.test(navigator.userAgent);
  const href = isLinux ? "/download/linux" : "/download/windows";
  const label = isLinux ? t.cta.downloadLinux : t.cta.downloadWindows;

  return (
    <section className="final-cta" data-reveal>
      <div className="final-cta-glow" aria-hidden="true" />
      <div className="final-cta-copy">
        <p className="eyebrow">{t.cta.subtitle}</p>
        <h2>{t.cta.title}</h2>
      </div>
      <a className="button button-primary" href={href}>
        {label}
        <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </section>
  );
}
