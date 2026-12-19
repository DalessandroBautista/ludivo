import { useRef, useState, type KeyboardEvent } from "react";
import { Gamepad2, LayoutGrid, MonitorSmartphone, Zap } from "lucide-react";
import type { Copy } from "../i18n";
import { Keycap, PadKey, type PadAction } from "./PadKey";
import { Reveal } from "./Reveal";

interface PlayShowcaseProps {
  t: Copy;
  shot: string;
}

const TABS = ["home", "library", "subscriptions", "search"] as const;
const ICONS = [Gamepad2, Zap, LayoutGrid, MonitorSmartphone];
const LEGEND: PadAction[] = ["a", "x", "y", "b"];

export function PlayShowcase({ t, shot }: PlayShowcaseProps) {
  const [active, setActive] = useState(0);
  const [ps, setPs] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const key = TABS[active];
  const copy = t.play.tabs[key];
  const image = (size: number) => `/screenshots/play-${key}-${shot}-${size}.webp`;

  function move(step: number) {
    const next = (active + step + TABS.length) % TABS.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
  }

  return (
    <section id="play" className="play-band scroll-mt-16 py-20 sm:py-24 lg:py-28">
      <img key={image(960)} src={image(960)} alt="" aria-hidden="true" className="play-band__glow" />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <div className="max-w-[760px]">
            <p className="play-pill-label">{t.play.eyebrow}</p>
            <h2 className="mt-5 text-[clamp(34px,5vw,62px)] font-bold leading-[1.02] tracking-[-0.045em] text-ink">{t.play.title}</h2>
            <p className="mt-4 max-w-[620px] text-[16.5px] leading-[1.6] text-ink/70 sm:text-[18px]">{t.play.subtitle}</p>
          </div>
        </Reveal>

        <Reveal delay={80} className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="play-tabs" role="tablist" aria-label={t.play.tabsLabel} onKeyDown={onKeyDown}>
              <span aria-hidden="true" className="hidden sm:inline-flex"><Keycap>{ps ? "L1" : "LB"}</Keycap></span>
              {TABS.map((tab, index) => (
                <button
                  key={tab}
                  ref={(node) => { tabRefs.current[index] = node; }}
                  type="button"
                  role="tab"
                  id={`play-tab-${tab}`}
                  aria-selected={active === index}
                  aria-controls="play-panel"
                  tabIndex={active === index ? 0 : -1}
                  onClick={() => setActive(index)}
                  className="play-tab"
                >
                  {t.play.tabs[tab].label}
                </button>
              ))}
              <span aria-hidden="true" className="hidden sm:inline-flex"><Keycap>{ps ? "R1" : "RB"}</Keycap></span>
            </div>
            <div className="play-segment" role="group" aria-label={t.play.padLabel}>
              <button type="button" aria-pressed={!ps} onClick={() => setPs(false)}>Xbox</button>
              <button type="button" aria-pressed={ps} onClick={() => setPs(true)}>PlayStation</button>
            </div>
          </div>

          <div id="play-panel" role="tabpanel" aria-labelledby={`play-tab-${key}`} className="play-screen-frame mt-5">
            <img
              key={image(1600)}
              src={image(1600)}
              srcSet={`${image(960)} 960w, ${image(1600)} 1600w`}
              sizes="(min-width: 1240px) 1176px, calc(100vw - 40px)"
              width={1600}
              height={900}
              alt={copy.alt}
              loading="lazy"
              className="aspect-video w-full object-cover"
            />
          </div>

          <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-[560px] text-[15.5px] leading-[1.6] text-ink/80">{copy.caption}</p>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label={t.play.legendLabel}>
              {LEGEND.map((action) => (
                <li key={action} className="flex items-center gap-2 text-[15px] font-medium text-ink/90">
                  <PadKey action={action} ps={ps} />
                  {t.play.legend[action]}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.play.features.map((feature, index) => {
            const Icon = ICONS[index];
            return (
              <Reveal key={feature.title} delay={(index % 4) * 60} className="flex">
                <article className="play-card">
                  <span className="play-card__icon"><Icon size={19} aria-hidden="true" /></span>
                  <h3 className="mt-4 text-[18px] font-semibold leading-[1.25] tracking-[-0.02em] text-ink">{feature.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-ink/65">{feature.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
