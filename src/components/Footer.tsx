import { INSTALLER_INFO, type Copy, type Lang } from "../i18n";
import { RELEASES_URL } from "./Header";
import { LanguageMenu } from "./LanguageMenu";

interface FooterProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  t: Copy;
}

export function Footer({ lang, onLangChange, t }: FooterProps) {
  return (
    <footer className="border-t border-line bg-bg py-12 sm:py-14">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-8 px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <img
              src="/imagenes/union.svg"
              alt=""
              width={24}
              height={24}
              className="h-6 w-6 shrink-0"
            />
            <span className="font-display text-[17px] font-semibold text-ink">Ludivo</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-muted">
            <a
              href={RELEASES_URL}
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-ink"
            >
              {t.footer.news}
            </a>
            <a
              href={INSTALLER_INFO.githubRepoUrl}
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-ink"
            >
              {t.footer.github}
            </a>
            <a
              href="#descargar"
              className="inline-flex min-h-[36px] items-center transition-colors hover:text-ink"
            >
              {t.footer.download}
            </a>
            <LanguageMenu
              lang={lang}
              onLangChange={onLangChange}
              label={t.footer.languageLabel}
              direction="up"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-line/70 pt-6 text-[13px] text-muted sm:flex-row sm:items-center">
          <div>
            <p>{t.footer.tagline}</p>
            <p className="mt-1 text-muted/85">{t.footer.privacy}</p>
          </div>
          <p className="shrink-0 font-mono text-[12.5px] text-muted/85">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
