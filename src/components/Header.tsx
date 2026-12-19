import { useEffect, useId, useRef, useState } from "react";
import { Github, Menu, X } from "lucide-react";
import { INSTALLER_INFO, LOCALES, type Copy, type Lang } from "../i18n";
import { LanguageMenu } from "./LanguageMenu";

export const RELEASES_URL = INSTALLER_INFO.allReleasesUrl;

interface HeaderProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  t: Copy;
}

export function Header({ lang, onLangChange, t }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerId = useId();
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 16);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const navLinks = [
    { href: "#play", label: t.nav.play },
    { href: "#funciones", label: t.nav.features },
    { href: "#suscripciones", label: t.nav.subscriptions },
    { href: "#descargar", label: t.nav.download },
    { href: "#preguntas", label: t.nav.faq }
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? "border-b border-line bg-bg/85 backdrop-blur-md"
          : "border-b border-transparent bg-bg/0"
      }`}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-bg"
      >
        {t.nav.skipToContent}
      </a>

      <div className="mx-auto flex h-[68px] w-full max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex shrink-0 items-center gap-2.5 rounded-lg py-1">
          <img
            src="/imagenes/union.svg"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 shrink-0"
          />
          <span className="font-display text-[19px] font-semibold tracking-[-0.02em] text-ink">
            Ludivo
          </span>
        </a>

        <nav aria-label={t.nav.primaryLabel} className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1.5 text-[14px] font-medium text-muted transition-colors hover:bg-white/10 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <LanguageMenu lang={lang} onLangChange={onLangChange} label={t.nav.languageLabel} />

          <a
            href={INSTALLER_INFO.githubRepoUrl}
            aria-label={t.nav.github}
            className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-full border border-line bg-surface/80 text-muted transition-colors hover:border-muted/60 hover:text-ink"
          >
            <Github size={17} aria-hidden="true" />
          </a>

          <a
            href="#descargar"
            className="inline-flex h-[40px] items-center rounded-full bg-accent px-5 text-[13.5px] font-bold text-[#151712] transition-colors hover:bg-[#e1ff9a]"
          >
            {t.nav.download}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageMenu
            lang={lang}
            onLangChange={onLangChange}
            label={t.nav.languageLabel}
            compact
          />
          <button
            ref={menuBtnRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls={drawerId}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:bg-surface-2"
          >
            {mobileOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id={drawerId}
          className="border-t border-line bg-bg/95 px-5 pb-6 pt-4 backdrop-blur-md lg:hidden"
        >
          <nav aria-label={t.nav.mobileLabel} className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-[16px] font-medium text-ink transition-colors hover:bg-surface"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 border-t border-line pt-4">
            <p className="px-3 text-[11px] font-medium uppercase tracking-[0.08em] text-muted">
              {t.nav.languageLabel}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5 px-2">
              {LOCALES.map((loc) => {
                const active = loc.code === lang;
                return (
                  <button
                    key={loc.code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      onLangChange(loc.code);
                      setMobileOpen(false);
                    }}
                    className={`rounded-lg px-3 py-1.5 text-[13px] transition-colors ${
                      active
                        ? "bg-surface-2 font-semibold text-ink ring-1 ring-line"
                        : "text-muted hover:bg-surface hover:text-ink"
                    }`}
                  >
                    {loc.nativeName}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3 px-2">
            <a
              href="#descargar"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-[44px] flex-1 items-center justify-center rounded-full bg-accent px-4 text-[14px] font-bold text-[#151712] transition-colors hover:bg-[#e1ff9a]"
            >
              {t.nav.download}
            </a>
            <a
              href={INSTALLER_INFO.githubRepoUrl}
              aria-label={t.nav.github}
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:bg-surface-2"
            >
              <Github size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
