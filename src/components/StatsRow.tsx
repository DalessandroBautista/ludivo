import { INSTALLER_INFO, type Copy, type Lang } from "../i18n";

export interface StatsData {
  downloads: number | null;
  version: string | null;
}

interface StatsRowProps {
  t: Copy;
  lang: Lang;
  stats: StatsData | null;
}

const CELL_BORDERS = [
  "",
  "border-l border-line",
  "border-t border-line sm:border-l sm:border-t-0",
  "border-l border-t border-line sm:border-t-0"
];

export function StatsRow({ t, lang, stats }: StatsRowProps) {
  const downloads =
    stats && typeof stats.downloads === "number"
      ? new Intl.NumberFormat(lang).format(stats.downloads)
      : "—";

  const cells = [
    { value: downloads, label: t.stats.downloads },
    { value: stats?.version ?? INSTALLER_INFO.version, label: t.stats.version },
    { value: "10", label: t.stats.stores },
    { value: "0", label: t.stats.accounts }
  ];

  return (
    <section className="mt-5">
      <div className="grid grid-cols-2 rounded-card border border-line bg-panel sm:grid-cols-4">
        {cells.map((cell, i) => (
          <div key={cell.label} className={`px-4 py-4 text-center ${CELL_BORDERS[i]}`}>
            <div className="text-[15px] font-semibold text-ink">{cell.value}</div>
            <div className="mt-0.5 text-[12.5px] leading-snug text-muted">{cell.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
