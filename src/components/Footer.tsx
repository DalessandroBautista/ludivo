import { Github } from "lucide-react";
import { INSTALLER_INFO, type Copy, type LocaleCode } from "../i18n/index";
import { RELEASES_URL } from "./Header";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface FooterProps {
  t: Copy;
  lang: LocaleCode;
  onLangChange: (locale: LocaleCode) => void;
}

export function Footer({ t, lang, onLangChange }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="brand-link" href="#top" aria-label={t.navigation.home}>
            <img src="/ludivo-logo.svg" alt="" width="28" height="28" loading="lazy" />
            <span>Ludivo</span>
          </a>
          <p>{t.footer.tagline}</p>
          <p className="footer-privacy">{t.footer.privacy}</p>
        </div>
        <nav className="footer-links" aria-label={t.footer.navigationLabel}>
          <a href={RELEASES_URL} target="_blank" rel="noreferrer">{t.links.news}</a>
          <a href={INSTALLER_INFO.githubRepoUrl} target="_blank" rel="noreferrer">
            <Github size={16} aria-hidden="true" />
            {t.links.github}
          </a>
          <a href="#descargar">{t.links.download}</a>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>{t.footer.copyright}</span>
        <LanguageSwitcher label={t.navigation.chooseLanguage} lang={lang} onChange={onLangChange} />
      </div>
    </footer>
  );
}
