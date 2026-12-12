import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FolderCheck,
  Gamepad2,
  GitMerge,
  Image as ImageIcon,
  Layers,
  Play,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  AlertCircle
} from "lucide-react";
import { COPY, INSTALLER_INFO, type Lang } from "./i18n";
import ludivoLogo from "./assets/ludivo-logo.svg";

const FEATURE_ICONS = {
  evidence: ShieldCheck,
  filters: SlidersHorizontal,
  dedupe: GitMerge,
  subs: Layers,
  covers: ImageIcon,
  rust: Terminal
} as const;

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("en")) {
      return "en";
    }
    return "es";
  });
  const [activeTab, setActiveTab] = useState(0);
  const [copiedHash, setCopiedHash] = useState<"exe" | "msi" | null>(null);
  const [videoAvailable, setVideoAvailable] = useState<boolean>(true);

  const t = COPY[lang];
  const activeShot = t.showcase.tabs[activeTab] ?? t.showcase.tabs[0];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  async function copyHash(kind: "exe" | "msi", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedHash(kind);
      setTimeout(() => setCopiedHash((prev) => (prev === kind ? null : prev)), 2200);
    } catch {
      // Fallback ignored on restricted clipboards
    }
  }

  return (
    <div className="min-h-screen bg-[#100e16] text-[#f4efff]">
      {/* Fixed Navbar */}
      <header className="sticky top-0 z-50 border-b border-[#30283e]/80 bg-[#100e16]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a
            href="#top"
            className="flex min-h-[44px] items-center gap-2.5 rounded-lg pr-2 transition-opacity hover:opacity-90"
          >
            <img src={ludivoLogo} alt="Ludivo" className="h-9 w-9 shrink-0" width={36} height={36} />
            <span className="font-display text-lg font-bold tracking-tight text-[#f4efff]">
              Ludivo
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-[#aca2bb] md:flex">
            <a href="#capturas" className="transition-colors hover:text-[#f4efff]">
              {t.nav.screenshots}
            </a>
            <a href="#funciones" className="transition-colors hover:text-[#f4efff]">
              {t.nav.features}
            </a>
            <a href="#video" className="transition-colors hover:text-[#f4efff]">
              {t.nav.video}
            </a>
            <a href="#descarga" className="transition-colors hover:text-[#f4efff]">
              {t.nav.download}
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div
              role="group"
              aria-label="Language"
              className="flex items-center rounded-lg border border-[#30283e] bg-[#17141f] p-0.5 text-xs font-medium"
            >
              <button
                type="button"
                onClick={() => setLang("es")}
                className={`min-h-[34px] min-w-[36px] rounded-md px-2 transition-colors ${
                  lang === "es"
                    ? "bg-[#2a233a] text-[#f4efff]"
                    : "text-[#aca2bb] hover:text-[#f4efff]"
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`min-h-[34px] min-w-[36px] rounded-md px-2 transition-colors ${
                  lang === "en"
                    ? "bg-[#2a233a] text-[#f4efff]"
                    : "text-[#aca2bb] hover:text-[#f4efff]"
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="/download/windows"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#22c55e] px-4 text-sm font-semibold text-[#04210f] transition-colors hover:bg-[#16a34a]"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{t.nav.cta}</span>
              <span className="sm:hidden">.exe</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="ludivo-grid-bg relative border-b border-[#30283e]/70 pt-12 pb-16 sm:pt-16 sm:pb-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#493d5d] bg-[#17141f]/90 px-3.5 py-1.5 font-mono text-xs text-[#a8bcff]">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>{t.hero.badge}</span>
              </div>

              <h1 className="font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-[#f4efff] sm:text-5xl lg:text-6xl">
                {t.hero.titleLine1}{" "}
                <span className="bg-gradient-to-r from-[#a8bcff] via-[#d3ddff] to-[#8198e4] bg-clip-text text-transparent">
                  {t.hero.titleLine2}
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#aca2bb] sm:text-lg">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="/download/windows"
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#22c55e] px-6 text-base font-bold text-[#04210f] shadow-[0_10px_30px_rgba(34,197,94,0.22)] transition-all hover:bg-[#16a34a] sm:w-auto"
                >
                  <Download className="h-5 w-5 shrink-0" />
                  <span>{t.hero.primaryCta}</span>
                </a>

                <a
                  href="#video"
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-[#493d5d] bg-[#17141f] px-6 text-base font-semibold text-[#f4efff] transition-colors hover:border-[#a8bcff]/60 hover:bg-[#211c2d] sm:w-auto"
                >
                  <Play className="h-4 w-4 shrink-0 fill-current text-[#a8bcff]" />
                  <span>{t.hero.secondaryCta}</span>
                </a>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-[#aca2bb]">
                <span className="font-mono">{t.hero.metaLine}</span>
                <span aria-hidden="true" className="text-[#493d5d]">
                  ·
                </span>
                <a
                  href="/download/msi"
                  className="underline decoration-[#493d5d] underline-offset-4 transition-colors hover:text-[#f4efff]"
                >
                  {t.hero.msiLink}
                </a>
                <span aria-hidden="true" className="text-[#493d5d]">
                  ·
                </span>
                <a
                  href="#descarga"
                  className="underline decoration-[#493d5d] underline-offset-4 transition-colors hover:text-[#f4efff]"
                >
                  {t.hero.checksumLink}
                </a>
              </div>
            </div>

            {/* Interactive Screenshot Showcase */}
            <div id="capturas" className="mt-12 scroll-mt-24 sm:mt-16">
              <div className="mb-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <h2 className="font-display text-lg font-semibold text-[#f4efff]">
                    {t.showcase.title}
                  </h2>
                  <p className="text-sm text-[#aca2bb]">{t.showcase.subtitle}</p>
                </div>

                <div
                  role="tablist"
                  aria-label={t.showcase.title}
                  className="flex flex-wrap gap-1.5 rounded-xl border border-[#30283e] bg-[#17141f] p-1"
                >
                  {t.showcase.tabs.map((tab, index) => {
                    const selected = index === activeTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(index)}
                        className={`min-h-[40px] rounded-lg px-3.5 text-xs font-semibold transition-colors sm:text-sm ${
                          selected
                            ? "bg-[#2a233a] text-[#a8bcff] shadow-sm"
                            : "text-[#aca2bb] hover:bg-[#211c2d] hover:text-[#f4efff]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#30283e] bg-[#17141f] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
                {/* Window Chrome */}
                <div className="flex items-center justify-between border-b border-[#30283e] bg-[#14111c] px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#493d5d]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#493d5d]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#493d5d]" />
                    <span className="ml-2 font-mono text-xs text-[#aca2bb]">
                      Ludivo — {activeShot.label}
                    </span>
                  </div>
                  <span className="hidden font-mono text-[11px] text-[#aca2bb]/80 sm:inline">
                    1440×900 · Svelte 5 + Rust
                  </span>
                </div>

                <div className="relative aspect-[16/10] w-full bg-[#100e16]">
                  <img
                    src={activeShot.src}
                    alt={activeShot.alt}
                    width={2160}
                    height={1350}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="border-t border-[#30283e] bg-[#17141f] px-4 py-3 text-sm text-[#aca2bb]">
                  {activeShot.caption}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Supported Stores & Folders */}
        <section className="border-b border-[#30283e]/70 bg-[#14111c] py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="mb-6 text-center font-mono text-xs font-semibold tracking-wider text-[#a8bcff] uppercase">
              {t.stores.eyebrow}
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
              {t.stores.items.map((store) => (
                <div
                  key={store.name}
                  className="flex flex-col justify-between rounded-xl border border-[#30283e] bg-[#17141f] px-3.5 py-3"
                >
                  <div className="flex items-center gap-2">
                    <Gamepad2 className="h-4 w-4 shrink-0 text-[#a8bcff]" />
                    <span className="text-sm font-semibold text-[#f4efff]">{store.name}</span>
                  </div>
                  <span className="mt-1 text-xs text-[#aca2bb]">{store.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Bento */}
        <section id="funciones" className="scroll-mt-20 border-b border-[#30283e]/70 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#a8bcff] uppercase">
                {t.features.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f4efff] sm:text-4xl">
                {t.features.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#aca2bb]">
                {t.features.subtitle}
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {t.features.items.map((item) => {
                const Icon = FEATURE_ICONS[item.id as keyof typeof FEATURE_ICONS] ?? FolderCheck;
                return (
                  <article
                    key={item.id}
                    className="flex flex-col rounded-2xl border border-[#30283e] bg-[#17141f] p-6 transition-colors hover:border-[#493d5d]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#211c2d] text-[#a8bcff]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-[#30283e] bg-[#211c2d] px-2.5 py-1 font-mono text-[11px] font-medium text-[#aca2bb]">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#f4efff]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#aca2bb]">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Launch Film / Video Section */}
        <section id="video" className="scroll-mt-20 border-b border-[#30283e]/70 bg-[#14111c] py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mb-8 text-center">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#a8bcff] uppercase">
                {t.video.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f4efff] sm:text-4xl">
                {t.video.title}
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-base text-[#aca2bb]">{t.video.subtitle}</p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#30283e] bg-[#100e16] shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
              {videoAvailable ? (
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/screenshots/01-home.png"
                  onError={() => setVideoAvailable(false)}
                  className="aspect-video w-full bg-[#100e16]"
                >
                  <source src="/media/ludivo-launch.mp4" type="video/mp4" />
                </video>
              ) : (
                <div className="relative aspect-video w-full overflow-hidden">
                  <img
                    src="/screenshots/01-home.png"
                    alt={t.video.fallbackNote}
                    className="h-full w-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <img src={ludivoLogo} alt="Ludivo" className="mb-3 h-14 w-14" />
                    <p className="font-display text-lg font-semibold text-[#f4efff]">
                      {t.video.fallbackNote}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Download Section */}
        <section id="descarga" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mb-10 max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#a8bcff] uppercase">
                {t.download.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f4efff] sm:text-4xl">
                {t.download.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#aca2bb]">
                {t.download.subtitle}
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {/* Primary Windows Card */}
              <div className="rounded-2xl border border-[#493d5d] bg-[#17141f] p-6 sm:p-8 lg:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#f4efff]">
                      {t.download.winTitle}
                    </h3>
                    <p className="mt-1 text-sm text-[#aca2bb]">{t.download.winReq}</p>
                  </div>
                  <span className="rounded-full bg-[#22c55e]/15 px-3 py-1 font-mono text-xs font-semibold text-[#86efac]">
                    {INSTALLER_INFO.version}
                  </span>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <a
                    href="/download/windows"
                    className="flex min-h-[60px] flex-col justify-center rounded-xl bg-[#22c55e] px-5 py-3 text-[#04210f] transition-colors hover:bg-[#16a34a]"
                  >
                    <span className="flex items-center gap-2 text-base font-bold">
                      <Download className="h-4 w-4 shrink-0" />
                      {t.download.exeBtn}
                    </span>
                    <span className="mt-0.5 font-mono text-[11px] font-medium text-[#04210f]/80">
                      {t.download.exeMeta}
                    </span>
                  </a>

                  <a
                    href="/download/msi"
                    className="flex min-h-[60px] flex-col justify-center rounded-xl border border-[#493d5d] bg-[#211c2d] px-5 py-3 text-[#f4efff] transition-colors hover:border-[#a8bcff]/60 hover:bg-[#2a233a]"
                  >
                    <span className="flex items-center gap-2 text-base font-semibold">
                      <Download className="h-4 w-4 shrink-0 text-[#a8bcff]" />
                      {t.download.msiBtn}
                    </span>
                    <span className="mt-0.5 font-mono text-[11px] text-[#aca2bb]">
                      {t.download.msiMeta}
                    </span>
                  </a>
                </div>

                {/* SHA-256 Block */}
                <div className="mt-6 rounded-xl border border-[#30283e] bg-[#100e16] p-4">
                  <p className="mb-2.5 font-mono text-xs font-semibold text-[#a8bcff] uppercase">
                    {t.download.shaTitle}
                  </p>
                  <div className="space-y-2 text-xs">
                    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <span className="font-mono font-semibold text-[#f4efff]">.exe </span>
                        <code className="break-all font-mono text-[11px] text-[#aca2bb]">
                          {INSTALLER_INFO.exeSha256}
                        </code>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyHash("exe", INSTALLER_INFO.exeSha256)}
                        className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 self-start rounded-lg border border-[#30283e] bg-[#17141f] px-2.5 font-mono text-[11px] text-[#f4efff] transition-colors hover:border-[#a8bcff]/60 sm:self-auto"
                      >
                        {copiedHash === "exe" ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#86efac]" />
                            {t.download.copiedBtn}
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#aca2bb]" />
                            {t.download.copyBtn}
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex flex-col gap-1.5 border-t border-[#30283e]/60 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <span className="font-mono font-semibold text-[#f4efff]">.msi </span>
                        <code className="break-all font-mono text-[11px] text-[#aca2bb]">
                          {INSTALLER_INFO.msiSha256}
                        </code>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyHash("msi", INSTALLER_INFO.msiSha256)}
                        className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 self-start rounded-lg border border-[#30283e] bg-[#17141f] px-2.5 font-mono text-[11px] text-[#f4efff] transition-colors hover:border-[#a8bcff]/60 sm:self-auto"
                      >
                        {copiedHash === "msi" ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#86efac]" />
                            {t.download.copiedBtn}
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#aca2bb]" />
                            {t.download.copyBtn}
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* SmartScreen Transparent Note */}
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#30283e] bg-[#211c2d]/60 p-4 text-xs leading-relaxed text-[#aca2bb]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#fcd34d]" />
                  <div>
                    <p className="font-semibold text-[#f4efff]">{t.download.smartscreenTitle}</p>
                    <p className="mt-0.5">{t.download.smartscreenBody}</p>
                  </div>
                </div>
              </div>

              {/* Linux / Releases Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#30283e] bg-[#17141f] p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[#f4efff]">
                      {t.download.linuxTitle}
                    </h3>
                    <span className="rounded-full border border-[#30283e] bg-[#211c2d] px-2.5 py-0.5 font-mono text-[11px] text-[#a8bcff]">
                      {t.download.linuxBadge}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#aca2bb]">
                    {t.download.linuxBody}
                  </p>
                </div>

                <a
                  href={INSTALLER_INFO.githubReleasesUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#493d5d] bg-[#211c2d] px-4 text-sm font-semibold text-[#f4efff] transition-colors hover:border-[#a8bcff]/60 hover:bg-[#2a233a]"
                >
                  <span>{t.download.githubReleases}</span>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#a8bcff]" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#30283e] bg-[#14111c] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-sm text-[#aca2bb] sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <img src={ludivoLogo} alt="Ludivo" className="h-7 w-7 shrink-0" width={28} height={28} />
            <div>
              <p className="font-semibold text-[#f4efff]">{t.footer.tagline}</p>
              <p className="text-xs text-[#aca2bb]">{t.footer.privacy}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="font-mono text-[#a8bcff]">{INSTALLER_INFO.version}</span>
            <a
              href={INSTALLER_INFO.githubReleasesUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#f4efff]"
            >
              <span>{t.footer.releases}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
