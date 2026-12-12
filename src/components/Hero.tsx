import type { Copy } from "../i18n";

interface HeroProps {
  t: Copy;
}

export function Hero({ t }: HeroProps) {
  return (
    <section className="pb-12 pt-6 text-center">
      <img
        src="/ludivo-logo.svg"
        alt=""
        width={72}
        height={72}
        className="mx-auto h-[72px] w-[72px]"
      />
      <h1 className="relative left-1/2 mt-7 w-[min(calc(100vw-40px),960px)] -translate-x-1/2 font-display text-[clamp(40px,6.4vw,64px)] font-bold leading-[1.02] tracking-[-0.03em] text-balance">
        <span className="block">{t.hero.titleLine1}</span>
        <span className="block">{t.hero.titleLine2}</span>
      </h1>
      <p className="mx-auto mt-6 max-w-[560px] text-[17px] leading-[1.6] text-muted">
        {t.hero.subtitle}
      </p>
    </section>
  );
}
