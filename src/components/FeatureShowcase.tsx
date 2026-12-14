import { Check } from "lucide-react";
import type { Copy } from "../i18n";
import { Reveal } from "./Reveal";

interface FeatureShowcaseProps {
  t: Copy;
}

interface FeatureBlockConfig {
  key: "evidence" | "filters" | "subscriptions" | "duplicates";
  id?: string;
  bgColor: string;
  basePath: string;
  imageSide: "right" | "left";
}

const BLOCKS: FeatureBlockConfig[] = [
  {
    key: "evidence",
    bgColor: "#191b23",
    basePath: "/screenshots/03-game-detail",
    imageSide: "right"
  },
  {
    key: "filters",
    bgColor: "#20232a",
    basePath: "/screenshots/02-library-filters",
    imageSide: "left"
  },
  {
    key: "subscriptions",
    id: "suscripciones",
    bgColor: "#191b23",
    basePath: "/screenshots/05-subscriptions",
    imageSide: "right"
  },
  {
    key: "duplicates",
    bgColor: "#20232a",
    basePath: "/screenshots/04-duplicates",
    imageSide: "left"
  }
];

export function FeatureShowcase({ t }: FeatureShowcaseProps) {
  return (
    <div id="funciones" className="scroll-mt-20 divide-y divide-line/60">
      {BLOCKS.map((block) => {
        const data = t.featureSections[block.key];
        const imageFirstOnDesktop = block.imageSide === "left";

        return (
          <section
            key={block.key}
            id={block.id}
            className="scroll-mt-20 py-20 sm:py-24 lg:py-32"
          >
            <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                {/* Text column */}
                <Reveal
                  className={`lg:col-span-5 ${
                    imageFirstOnDesktop ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <p className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-accent">
                    {data.eyebrow}
                  </p>
                  <h2 className="mt-4 font-display text-[clamp(34px,4.2vw,56px)] font-semibold leading-[1.04] tracking-[-0.025em] text-ink">
                    {data.title}
                  </h2>
                  <p className="mt-5 text-[16px] leading-[1.65] text-muted sm:text-[17px]">
                    {data.description}
                  </p>

                  <ul className="mt-7 space-y-3">
                    {data.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-[15px] text-ink/90">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-2 text-accent ring-1 ring-line"
                        >
                          <Check size={12} strokeWidth={2.5} />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                {/* Colored block containing screenshot */}
                <Reveal
                  delay={90}
                  className={`lg:col-span-7 ${
                    imageFirstOnDesktop ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div
                    style={{ backgroundColor: block.bgColor }}
                    className="rounded-xl border border-accent/10 p-3 shadow-[0_24px_70px_rgba(0,0,0,0.45)] sm:p-5 lg:p-7"
                  >
                    <div className="overflow-hidden rounded-xl border border-white/15 bg-bg shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
                      <div className="aspect-[16/10] w-full">
                        <img
                          src={`${block.basePath}-1600.webp`}
                          srcSet={`${block.basePath}-960.webp 960w, ${block.basePath}-1600.webp 1600w`}
                          sizes="(min-width: 1024px) 54vw, calc(100vw - 72px)"
                          width={1600}
                          height={1000}
                          loading="lazy"
                          alt={data.alt}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
