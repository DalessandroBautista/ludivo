import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { Check, ChevronDown, Languages } from "lucide-react";
import { LOCALES, type LocaleCode } from "../i18n/index";

interface LanguageSwitcherProps {
  label: string;
  lang: LocaleCode;
  onChange: (locale: LocaleCode) => void;
}

export function LanguageSwitcher({ label, lang, onChange }: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const currentLocale = LOCALES.find((locale) => locale.code === lang) ?? LOCALES[0];

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function onKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape" || !open) return;
    event.preventDefault();
    event.stopPropagation();
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div ref={rootRef} className="language-switcher" onKeyDown={onKeyDown}>
      <button
        ref={triggerRef}
        type="button"
        className="language-trigger"
        aria-label={`${label}: ${currentLocale.nativeName}`}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <Languages size={16} aria-hidden="true" />
        <span>{currentLocale.nativeName}</span>
        <ChevronDown size={14} aria-hidden="true" className={open ? "rotate-180" : ""} />
      </button>
      {open ? (
        <ul id={menuId} className="language-menu" aria-label={label}>
          {LOCALES.map((locale) => (
            <li key={locale.code}>
              <button
                type="button"
                className="language-option"
                aria-pressed={lang === locale.code}
                onClick={() => {
                  setOpen(false);
                  triggerRef.current?.focus();
                  onChange(locale.code);
                }}
              >
                <span>{locale.nativeName}</span>
                {lang === locale.code ? <Check size={15} aria-hidden="true" className="language-current" /> : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
