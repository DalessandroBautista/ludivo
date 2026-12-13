import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, Menu, X } from "lucide-react";
import { INSTALLER_INFO, type Copy, type LocaleCode } from "../i18n/index";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface HeaderProps {
  lang: LocaleCode;
  onLangChange: (lang: LocaleCode) => void;
  t: Copy;
}

export const RELEASES_URL = INSTALLER_INFO.githubReleasesUrl.replace(/\/tag\/[^/]*$/, "/releases");

export function Header({ lang, onLangChange, t }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 12);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  const links = (
    <>
      <a href="#funciones" onClick={closeMenu}>{t.navigation.features}</a>
      <a href="#suscripciones" onClick={closeMenu}>{t.navigation.subscriptions}</a>
      <a href="#descargar" onClick={closeMenu}>{t.navigation.download}</a>
      <a href="#preguntas" onClick={closeMenu}>{t.navigation.questions}</a>
    </>
  );

  return (
    <header id="top" className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="nav-shell">
        <a className="brand-link" href="#top" aria-label={t.navigation.home}>
          <img src="/ludivo-logo.svg" alt="" width="32" height="32" />
          <span>Ludivo</span>
        </a>

        <nav className="desktop-nav" aria-label={t.navigation.primaryNav}>
          {links}
        </nav>

        <div className="desktop-actions">
          <LanguageSwitcher label={t.navigation.chooseLanguage} lang={lang} onChange={onLangChange} />
          <a
            className="github-link"
            href={INSTALLER_INFO.githubRepoUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={t.navigation.github}
          >
            <Github size={18} aria-hidden="true" />
          </a>
          <a className="button button-small button-primary nav-download" href="#descargar">
            {t.links.download}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="mobile-menu-toggle"
          aria-label={menuOpen ? t.navigation.closeMenu : t.navigation.openMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </div>

      <div id="mobile-navigation" className={`mobile-navigation${menuOpen ? " is-open" : ""}`} hidden={!menuOpen}>
        <nav aria-label={t.navigation.primaryNav}>{links}</nav>
        <div className="mobile-navigation-actions">
          <LanguageSwitcher label={t.navigation.chooseLanguage} lang={lang} onChange={onLangChange} />
          <a
            className="mobile-github"
            href={INSTALLER_INFO.githubRepoUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={t.navigation.github}
            onClick={closeMenu}
          >
            <Github size={18} aria-hidden="true" />
            {t.links.github}
          </a>
          <a className="button button-primary" href="#descargar" onClick={closeMenu}>
            {t.links.download}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
