import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { getLocaleByCode, LOCALES, type Lang } from "../i18n";

interface LanguageMenuProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  label: string;
  direction?: "down" | "up";
  compact?: boolean;
}

export function LanguageMenu({
  lang,
  onLangChange,
  label,
  direction = "down",
  compact = false
}: LanguageMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const menuId = useId();
  const current = getLocaleByCode(lang) ?? LOCALES[1];

  useEffect(() => {
    if (!open) return;

    function onPointerDown(e: MouseEvent) {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function openAndFocus(index?: number) {
    setOpen(true);
    window.requestAnimationFrame(() => {
      const targetIndex =
        index ?? Math.max(0, LOCALES.findIndex((loc) => loc.code === lang));
      itemRefs.current[targetIndex]?.focus();
    });
  }

  function onTriggerKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open) {
        setOpen(false);
      } else {
        openAndFocus(e.key === "ArrowDown" ? 0 : undefined);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      openAndFocus(LOCALES.length - 1);
    }
  }

  function onItemKeyDown(e: React.KeyboardEvent, idx: number) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      itemRefs.current[(idx + 1) % LOCALES.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      itemRefs.current[(idx - 1 + LOCALES.length) % LOCALES.length]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      itemRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      itemRefs.current[LOCALES.length - 1]?.focus();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  }

  function selectLocale(next: Lang) {
    onLangChange(next);
    setOpen(false);
    triggerRef.current?.focus();
  }

  const panelPosition =
    direction === "up" ? "bottom-full mb-2 right-0" : "top-full mt-2 right-0";

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${label}: ${current.nativeName}`}
        onClick={() => (open ? setOpen(false) : openAndFocus())}
        onKeyDown={onTriggerKeyDown}
        className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-line bg-surface/80 px-3 py-1.5 text-[13px] font-medium text-ink transition-colors hover:border-muted/60 hover:bg-surface-2"
      >
        <Globe size={15} aria-hidden="true" className="text-muted" />
        <span className={compact ? "hidden sm:inline" : ""}>{current.nativeName}</span>
        {compact && <span className="uppercase sm:hidden">{current.slug}</span>}
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={label}
          className={`absolute z-50 min-w-[210px] rounded-xl border border-line bg-surface p-1.5 shadow-[0_18px_48px_rgba(0,0,0,0.55)] ${panelPosition}`}
        >
          {LOCALES.map((loc, idx) => {
            const active = loc.code === lang;
            return (
              <button
                key={loc.code}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => selectLocale(loc.code)}
                onKeyDown={(e) => onItemKeyDown(e, idx)}
                className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-[13.5px] transition-colors ${
                  active
                    ? "bg-surface-2 font-semibold text-ink"
                    : "text-muted hover:bg-surface-2/70 hover:text-ink"
                }`}
              >
                <span>{loc.nativeName}</span>
                {active && <Check size={14} aria-hidden="true" className="shrink-0 text-accent" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
