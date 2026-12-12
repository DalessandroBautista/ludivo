import { Github } from "lucide-react";
import { INSTALLER_INFO, type Copy, type Lang } from "../i18n";

export const RELEASES_URL = INSTALLER_INFO.githubReleasesUrl.replace(/\/tag\/[^/]*$/, "/releases");

interface HeaderProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  t: Copy;
}

export function Header({ lang, onLangChange, t }: HeaderProps) {
  return (
    <header className="mx-auto flex w-full max-w-[720px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-6">
      <span className="flex items-center gap-2">
        <img src="/ludivo-logo.svg" alt="" width={24} height={24} className="h-6 w-6 shrink-0" />
        <span className="text-[15px] font-semibold tracking-[.02em]">Ludivo</span>
      </span>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-muted">
        <a
          href={RELEASES_URL}
          className="inline-flex min-h-[36px] items-center transition-colors hover:text-ink"
        >
          {t.links.news}
        </a>
        <a
          href={INSTALLER_INFO.githubRepoUrl}
          className="inline-flex min-h-[36px] items-center gap-1.5 transition-colors hover:text-ink"
        >
          <Github size={14} aria-hidden="true" />
          {t.links.github}
        </a>
        <div role="group" aria-label="Language" className="flex items-center gap-1 text-[12.5px]">
          <button
            type="button"
            onClick={() => onLangChange("es")}
            aria-pressed={lang === "es"}
            className={`min-h-[36px] rounded-chip px-1 transition-colors ${
              lang === "es" ? "text-ink" : "text-muted hover:text-ink"
            }`}
          >
            ES
          </button>
          <span aria-hidden="true" className="text-line-strong">
            |
          </span>
          <button
            type="button"
            onClick={() => onLangChange("en")}
            aria-pressed={lang === "en"}
            className={`min-h-[36px] rounded-chip px-1 transition-colors ${
              lang === "en" ? "text-ink" : "text-muted hover:text-ink"
            }`}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}
