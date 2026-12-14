import { useEffect, useState } from "react";
import type { Copy } from "../i18n";

interface ExploreAppProps {
  t: Copy;
}

const VIEWS = [
  { key: "evidence", image: "/screenshots/01-home-1600.webp", smallImage: "/screenshots/01-home-960.webp" },
  { key: "filters", image: "/screenshots/02-library-filters-1600.webp", smallImage: "/screenshots/02-library-filters-960.webp" },
  { key: "subscriptions", image: "/screenshots/05-subscriptions-1600.webp", smallImage: "/screenshots/05-subscriptions-960.webp" },
  { key: "duplicates", image: "/screenshots/04-duplicates-1600.webp", smallImage: "/screenshots/04-duplicates-960.webp" }
] as const;

export function ExploreApp({ t }: ExploreAppProps) {
  const [active, setActive] = useState(() => window.location.hash === "#suscripciones" ? 2 : 0);
  const view = VIEWS[active];
  const copy = t.featureSections[view.key];

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === "#suscripciones") setActive(2);
    };
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  return (
    <section id="app" className="scroll-mt-20 border-y border-line bg-surface/45 px-5 py-16 sm:px-8 sm:py-24">
      <div id="funciones" className="mx-auto w-full max-w-[1240px] scroll-mt-24">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">{t.explore.eyebrow}</p>
            <h2 className="mt-3 max-w-[700px] text-[clamp(36px,5.4vw,64px)] font-bold leading-[0.98] tracking-[-0.07em] text-ink">{t.explore.title}</h2>
          </div>
          <p className="max-w-[330px] text-[14px] leading-relaxed text-muted sm:text-right">{t.explore.subtitle}</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-7">
          <div role="tablist" aria-label={t.nav.features} className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
            {VIEWS.map((item, index) => {
              const itemCopy = t.featureSections[item.key];
              const selected = active === index;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="explore-panel"
                  id={item.key === "subscriptions" ? "suscripciones" : `explore-tab-${item.key}`}
                  onClick={() => setActive(index)}
                  className={`explore-tab min-h-[74px] min-w-[185px] flex-1 rounded-lg border px-4 py-3 text-left transition-colors lg:min-w-0 ${selected ? "border-accent/50 bg-surface-2" : "border-transparent hover:border-line hover:bg-surface"}`}
                >
                  <span className={`mb-1 block font-mono text-[10px] ${selected ? "text-accent" : "text-muted"}`}>0{index + 1}</span>
                  <span className="block text-[14px] font-semibold leading-tight text-ink">{itemCopy.title}</span>
                </button>
              );
            })}
          </div>

          <div id="explore-panel" role="tabpanel" aria-labelledby={view.key === "subscriptions" ? "suscripciones" : `explore-tab-${view.key}`} className="min-w-0 overflow-hidden rounded-xl border border-line bg-bg">
            <div className="relative">
              <img
                key={view.image}
                src={view.image}
                srcSet={`${view.smallImage} 960w, ${view.image} 1600w`}
                sizes="(min-width: 1024px) 72vw, calc(100vw - 40px)"
                width={1600}
                height={1000}
                alt={copy.alt}
                className="aspect-[16/10] w-full object-cover object-top"
                loading="lazy"
              />
              <div className="explore-caption absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-x-5 gap-y-2 px-4 pb-4 pt-10 sm:px-6 sm:pb-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-accent">{copy.eyebrow}</p>
                  <p className="mt-1 text-[16px] font-semibold text-ink sm:text-[19px]">{copy.title}</p>
                </div>
                <span className="font-mono text-[11px] text-ink/80">0{active + 1} / 03</span>
              </div>
            </div>
            <p className="px-4 py-4 text-[14px] leading-relaxed text-muted sm:px-6">{copy.description}</p>
            <ul className="grid gap-x-5 gap-y-2 border-t border-line px-4 py-4 text-[13px] text-ink/85 sm:grid-cols-3 sm:px-6">
              {copy.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2 leading-relaxed">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
