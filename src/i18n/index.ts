import { de } from "./locales/de";
import { en } from "./locales/en";
import { es, type Copy, type DeepPartial } from "./locales/es";
import { fr } from "./locales/fr";
import { ptBR } from "./locales/pt-BR";

export { INSTALLER_INFO } from "./info";
export type { Copy, DeepPartial };

export type Lang = "es" | "en" | "pt-BR" | "fr" | "de";
export type LangSlug = "es" | "en" | "pt" | "fr" | "de";

export interface LocaleConfig {
  code: Lang;
  slug: LangSlug;
  nativeName: string;
  htmlLang: string;
  ogLocale: string;
}

export const LOCALES: readonly LocaleConfig[] = [
  { code: "es", slug: "es", nativeName: "Español", htmlLang: "es", ogLocale: "es_ES" },
  { code: "en", slug: "en", nativeName: "English", htmlLang: "en", ogLocale: "en_US" },
  { code: "pt-BR", slug: "pt", nativeName: "Português (Brasil)", htmlLang: "pt-BR", ogLocale: "pt_BR" },
  { code: "fr", slug: "fr", nativeName: "Français", htmlLang: "fr", ogLocale: "fr_FR" },
  { code: "de", slug: "de", nativeName: "Deutsch", htmlLang: "de", ogLocale: "de_DE" }
] as const;

export const STORAGE_KEY = "ludivo.lang";

/** Dirección pública del sitio: la usan canonical, hreflang, sitemap y Open Graph. */
export const SITE_URL = "https://ludivo.vercel.app";

/** El español vive en la raíz; el resto, en su carpeta. */
export function localePath(locale: LocaleConfig): string {
  return locale.slug === "es" ? "/" : `/${locale.slug}/`;
}

const PARTIAL_DICTIONARIES: Record<Lang, DeepPartial<Copy>> = {
  es,
  en,
  "pt-BR": ptBR,
  fr,
  de
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mergeCopy<T>(fallback: T, override: DeepPartial<T> | undefined): T {
  if (override === undefined) return fallback;
  if (Array.isArray(fallback)) {
    if (!Array.isArray(override)) return fallback;
    return fallback.map((item, idx) =>
      mergeCopy(item, override[idx] as DeepPartial<typeof item> | undefined)
    ) as unknown as T;
  }
  if (isPlainObject(fallback) && isPlainObject(override)) {
    const result: Record<string, unknown> = { ...fallback };
    for (const key of Object.keys(fallback)) {
      result[key] = mergeCopy(
        fallback[key],
        override[key] as DeepPartial<unknown> | undefined
      );
    }
    return result as T;
  }
  return (override as T) ?? fallback;
}

export function resolveCopy(lang: Lang): Copy {
  if (lang === "es") return es;
  if (lang === "en") return en;
  return mergeCopy(en, PARTIAL_DICTIONARIES[lang]);
}

export function getLocaleByCode(code: string | null | undefined): LocaleConfig | undefined {
  if (!code) return undefined;
  return LOCALES.find((item) => item.code === code);
}

export function getLocaleBySlug(slug: string | null | undefined): LocaleConfig | undefined {
  if (!slug) return undefined;
  return LOCALES.find((item) => item.slug === slug);
}

export function extractSlugFromPath(pathname: string): LangSlug | null {
  const match = /^\/(es|en|pt|fr|de)(?:\/|$)/i.exec(pathname);
  if (!match) return null;
  return match[1].toLowerCase() as LangSlug;
}

function matchNavigatorLanguage(tag: string): Lang | null {
  const lower = tag.toLowerCase();
  if (lower === "pt-br" || lower.startsWith("pt")) return "pt-BR";
  if (lower.startsWith("es")) return "es";
  if (lower.startsWith("en")) return "en";
  if (lower.startsWith("fr")) return "fr";
  if (lower.startsWith("de")) return "de";
  return null;
}

export function readStoredLang(): Lang | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return getLocaleByCode(raw)?.code ?? null;
  } catch {
    return null;
  }
}

export function saveStoredLang(lang: Lang): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Storage unavailable
  }
}

export function detectInitialLang(): Lang {
  if (typeof window === "undefined") return "en";

  // 1) Slug in URL
  const slug = extractSlugFromPath(window.location.pathname);
  const fromSlug = getLocaleBySlug(slug);
  if (fromSlug) return fromSlug.code;

  // 2) Saved preference
  const fromStorage = readStoredLang();
  if (fromStorage) return fromStorage;

  // 3) navigator.languages
  const navLangs =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : navigator.language
        ? [navigator.language]
        : [];
  for (const tag of navLangs) {
    const matched = matchNavigatorLanguage(tag);
    if (matched) return matched;
  }

  // 4) Fallback
  return "en";
}

function upsertMeta(attr: "name" | "property", key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string): void {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function upsertHreflang(hreflang: string, href: string): void {
  let el = document.head.querySelector(
    `link[rel="alternate"][hreflang="${hreflang}"]`
  ) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "alternate");
    el.setAttribute("hreflang", hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function syncDocumentLocale(lang: Lang, copy: Copy): void {
  if (typeof document === "undefined") return;
  const locale = getLocaleByCode(lang) ?? LOCALES[1];

  document.documentElement.lang = locale.htmlLang;
  document.title = copy.meta.title;

  upsertMeta("name", "description", copy.meta.description);
  upsertMeta("property", "og:title", copy.meta.ogTitle);
  upsertMeta("property", "og:description", copy.meta.ogDescription);
  upsertMeta("property", "og:locale", locale.ogLocale);

  upsertMeta("property", "og:url", SITE_URL + localePath(locale));
  upsertCanonical(SITE_URL + localePath(locale));
  for (const loc of LOCALES) {
    upsertHreflang(loc.htmlLang, SITE_URL + localePath(loc));
  }
  upsertHreflang("x-default", `${SITE_URL}/`);
}
