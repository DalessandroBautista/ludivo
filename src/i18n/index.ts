import de from "./locales/de.ts";
import en from "./locales/en.ts";
import es from "./locales/es.ts";
import fr from "./locales/fr.ts";
import ptBR from "./locales/pt-BR.ts";

export type DeepPartial<T> = T extends readonly (infer Item)[]
  ? readonly DeepPartial<Item>[]
  : T extends object
    ? { readonly [Key in keyof T]?: DeepPartial<T[Key]> }
    : T;

type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends readonly (infer Item)[]
      ? readonly Widen<Item>[]
      : T extends object
        ? { readonly [Key in keyof T]: Widen<T[Key]> }
        : T;

export type Copy = Widen<typeof es>;
const COMPLETE_EN_COPY: Copy = en;

export const LOCALES = [
  { code: "es", slug: "es", nativeName: "Español", htmlLang: "es-AR", ogLocale: "es_AR" },
  { code: "en", slug: "en", nativeName: "English", htmlLang: "en", ogLocale: "en_US" },
  { code: "pt-BR", slug: "pt", nativeName: "Português (Brasil)", htmlLang: "pt-BR", ogLocale: "pt_BR" },
  { code: "fr", slug: "fr", nativeName: "Français", htmlLang: "fr", ogLocale: "fr_FR" },
  { code: "de", slug: "de", nativeName: "Deutsch", htmlLang: "de", ogLocale: "de_DE" }
] as const;

export type LocaleCode = (typeof LOCALES)[number]["code"];
export type Locale = (typeof LOCALES)[number];

export interface LocaleDetectionInput {
  pathname: string;
  savedLanguage: string | null;
  languages: readonly string[];
}

const LOCALE_BY_CODE = new Map<string, Locale>(LOCALES.map((locale) => [locale.code.toLowerCase(), locale]));

function localeFromLanguage(value: string | null | undefined): Locale | undefined {
  if (!value) return undefined;
  const normalized = value.trim().replaceAll("_", "-").toLowerCase();
  const exact = LOCALE_BY_CODE.get(normalized);
  if (exact) return exact;
  if (normalized === "pt" || normalized.startsWith("pt-")) return LOCALE_BY_CODE.get("pt-br");
  const baseLanguage = normalized.split("-")[0];
  return LOCALE_BY_CODE.get(baseLanguage);
}

export function resolveLocale({ pathname, savedLanguage, languages }: LocaleDetectionInput): LocaleCode {
  const pathLocale = LOCALES.find((locale) => new RegExp(`^/${locale.slug}(?:/|$)`).test(pathname));
  if (pathLocale) return pathLocale.code;

  const storedLocale = localeFromLanguage(savedLanguage);
  if (storedLocale) return storedLocale.code;

  for (const language of languages) {
    const browserLocale = localeFromLanguage(language);
    if (browserLocale) return browserLocale.code;
  }

  return "en";
}

const DICTIONARIES: Record<LocaleCode, DeepPartial<Copy>> = {
  es,
  en: COMPLETE_EN_COPY,
  "pt-BR": ptBR,
  fr,
  de
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mergeCopy<T>(base: T, override: DeepPartial<T>): T {
  if (override === undefined) return base;
  if (!isRecord(base) || !isRecord(override)) return override as T;

  const merged: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(override)) {
    if (value === undefined) continue;
    const original = (base as Record<string, unknown>)[key];
    merged[key] =
      isRecord(original) && isRecord(value)
        ? mergeCopy(original, value)
        : value;
  }
  return merged as T;
}

const COPY_CACHE = new Map<LocaleCode, Copy>();

export function getCopy(locale: LocaleCode): Copy {
  const cached = COPY_CACHE.get(locale);
  if (cached) return cached;

  const copy = mergeCopy<Copy>(en, DICTIONARIES[locale]);
  COPY_CACHE.set(locale, copy);
  return copy;
}

export function getLocale(locale: LocaleCode): Locale {
  return LOCALES.find((option) => option.code === locale) ?? LOCALES[1];
}

export const INSTALLER_INFO = {
  version: "v0.2.1",
  exeName: "Ludivo_0.2.1_x64-setup.exe",
  exeSize: "4.86 MiB",
  exeSha256: "732c5ed11323ad344e01a23510550a21eea9358a2fda3809c95c38fbf5db41b5",
  msiName: "Ludivo_0.2.1_x64_en-US.msi",
  msiSize: "6.94 MiB",
  msiSha256: "9b946e83eed935d2661050e7b44a9df2e75d5ddc3fdf08a90f02a8c83bd47a1d",
  appImageName: "Ludivo_0.2.1_amd64.AppImage",
  appImageSize: "82.0 MiB",
  appImageSha256: "74472d2534c7af46801d9dd6092c1ff86bb31b093f56bc990157ab0b55806c44",
  githubRepoUrl: "https://github.com/DalessandroBautista/ludivo",
  githubReleasesUrl: "https://github.com/DalessandroBautista/ludivo/releases/tag/v0.2.1"
} as const;
