import type { Copy } from "../i18n";
import { Reveal } from "./Reveal";

export interface StatsData {
  downloads: number | null;
  version: string | null;
}

interface StatsRowProps {
  t: Copy;
  htmlLang: string;
  stats: StatsData | null;
}

export function StatsRow({ t, htmlLang, stats }: StatsRowProps) {
  const formatter = new Intl.NumberFormat(htmlLang);

  const downloads =
    stats && typeof stats.downloads === "number" ? formatter.format(stats.downloads) : "—";

  const cells = [
    { value: downloads, label: t.stats.downloads },
    { value: formatter.format(t.stats.storesValue), label: t.stats.stores },
    { value: formatter.format(t.stats.accountsValue), label: t.stats.accounts },
    { value: t.stats.installerValue, label: t.stats.installer }
  ];

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-surface lg:grid-cols-4">
            {cells.map((cell, i) => {
              const borderClass = [
                "",
                "border-l border-line",
                "border-t border-line lg:border-l lg:border-t-0",
                "border-l border-t border-line lg:border-t-0"
              ][i];
              return (
                <div
                  key={cell.label}
                  className={`px-6 py-8 sm:px-8 sm:py-10 ${borderClass}`}
                >
                  <div className="font-display text-[clamp(32px,4vw,48px)] font-semibold leading-none tracking-[-0.03em] text-ink">
                    {cell.value}
                  </div>
                  <div className="mt-2.5 text-[14px] text-muted">{cell.label}</div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
