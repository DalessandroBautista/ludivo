import { Download, HardDrive, Layers3, UserRoundX } from "lucide-react";
import { getLocale, INSTALLER_INFO, type Copy, type LocaleCode } from "../i18n/index";

export interface StatsData {
  downloads: number | null;
  version: string | null;
}

interface StatsRowProps {
  t: Copy;
  lang: LocaleCode;
  stats: StatsData | null;
}

export function StatsRow({ t, lang, stats }: StatsRowProps) {
  const downloads =
    stats && typeof stats.downloads === "number"
      ? new Intl.NumberFormat(getLocale(lang).htmlLang).format(stats.downloads)
      : "—";
  const cells = [
    { value: downloads, label: t.stats.downloads, icon: Download },
    { value: t.stats.storesValue, label: t.stats.stores, icon: Layers3 },
    { value: t.stats.accountsValue, label: t.stats.accounts, icon: UserRoundX },
    { value: t.stats.sizeValue, label: t.stats.size, icon: HardDrive }
  ];

  return (
    <section className="stats-section" aria-label={t.stats.eyebrow}>
      <div className="stats-heading">
        <span className="eyebrow">{t.stats.eyebrow}</span>
        <span className="stats-version">{t.hero.versionLabel}: {stats?.version ?? INSTALLER_INFO.version}</span>
      </div>
      <div className="stats-grid">
        {cells.map(({ value, label, icon: Icon }) => (
          <div className="stat-cell" key={label}>
            <Icon size={17} aria-hidden="true" />
            <div className="stat-value">{value}</div>
            <div className="stat-label">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
