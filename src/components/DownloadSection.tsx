import { useEffect, useRef, useState } from "react";
import { Check, Copy as CopyIcon, Download, Info, Terminal } from "lucide-react";
import { INSTALLER_INFO, type Copy } from "../i18n";
import type { TargetOS } from "../utils/os";
import { Reveal } from "./Reveal";

interface DownloadSectionProps {
  t: Copy;
  os: TargetOS | null;
  version: string;
}

type CopyKey = "exe" | "msi" | "appimage";

export function DownloadSection({ t, os, version }: DownloadSectionProps) {
  const [copiedKey, setCopiedKey] = useState<CopyKey | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  async function copyHash(key: CopyKey, hash: string) {
    try {
      await navigator.clipboard.writeText(hash);
      setCopiedKey(key);
      if (timer.current !== null) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Clipboard blocked
    }
  }

  return (
    <section
      id="descargar"
      className="download-section scroll-mt-20 border-t border-line/60 py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[720px]">
              <p className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-accent">
                {t.downloadSection.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-[clamp(34px,5vw,64px)] font-semibold leading-[1.03] tracking-[-0.025em] text-ink">
                {t.downloadSection.title}
              </h2>
            </div>

            <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2 font-mono text-[12.5px] text-muted">
              <span>{t.downloadSection.versionLabel}:</span>
              <span className="font-semibold text-ink">{version}</span>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Windows card */}
          <Reveal className="flex">
            <article
              className={`flex w-full flex-col justify-between rounded-2xl border bg-surface p-6 sm:p-8 ${
                os === "windows" ? "border-accent/55" : "border-line"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-[28px] font-semibold tracking-[-0.02em] text-ink">
                      {t.downloadSection.windows.title}
                    </h3>
                    <p className="mt-1 font-mono text-[12.5px] text-muted">
                      {t.downloadSection.windows.subtitle}
                    </p>
                  </div>
                  {os === "windows" && (
                    <span className="rounded-full border border-accent/40 bg-accent/15 px-3 py-1 font-mono text-[11.5px] font-medium text-accent">
                      {t.downloadSection.recommendedBadge}
                    </span>
                  )}
                </div>

                {/* Recommended .exe */}
                <div className="mt-7 rounded-xl border border-line bg-surface-2 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[15px] font-semibold text-ink">
                          {t.downloadSection.windows.exeLabel}
                        </span>
                        <span className="rounded-md bg-ink/10 px-2 py-0.5 font-mono text-[11px] font-medium text-ink">
                          {t.downloadSection.windows.recommendedTag}
                        </span>
                      </div>
                      <p className="mt-1 truncate font-mono text-[12px] text-muted">
                        {INSTALLER_INFO.exeName} · {INSTALLER_INFO.exeSize}
                      </p>
                    </div>

                    <a
                      href="/download/windows"
                      className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full bg-ink px-4 py-2 text-[13.5px] font-semibold text-bg transition-colors hover:bg-white"
                    >
                      <Download size={15} aria-hidden="true" />
                      <span>{t.downloadSection.windows.downloadExe}</span>
                    </a>
                  </div>

                  <div className="mt-4 flex items-center gap-2 border-t border-line pt-3">
                    <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                      {t.downloadSection.windows.shaLabel}
                    </span>
                    <code
                      title={INSTALLER_INFO.exeSha256}
                      className="min-w-0 flex-1 truncate font-mono text-[11.5px] text-muted"
                    >
                      {INSTALLER_INFO.exeSha256}
                    </code>
                    <button
                      type="button"
                      onClick={() => copyHash("exe", INSTALLER_INFO.exeSha256)}
                      aria-label={`${t.downloadSection.windows.copyHash} (${t.downloadSection.windows.exeLabel})`}
                      className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 font-mono text-[11.5px] text-ink transition-colors hover:border-accent"
                    >
                      {copiedKey === "exe" ? (
                        <>
                          <Check size={13} aria-hidden="true" className="text-accent" />
                          <span>{t.downloadSection.windows.copied}</span>
                        </>
                      ) : (
                        <>
                          <CopyIcon size={13} aria-hidden="true" />
                          <span>{t.downloadSection.windows.shaLabel}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Alternative .msi */}
                <div className="mt-3 rounded-xl border border-line bg-bg/60 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="min-w-0">
                      <span className="text-[14.5px] font-semibold text-ink">
                        {t.downloadSection.windows.msiLabel}
                      </span>
                      <p className="mt-1 truncate font-mono text-[12px] text-muted">
                        {INSTALLER_INFO.msiName} · {INSTALLER_INFO.msiSize}
                      </p>
                    </div>

                    <a
                      href="/download/msi"
                      className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-[13.5px] font-medium text-ink transition-colors hover:border-muted/60 hover:bg-surface-2"
                    >
                      <Download size={15} aria-hidden="true" />
                      <span>{t.downloadSection.windows.downloadMsi}</span>
                    </a>
                  </div>

                  <div className="mt-3.5 flex items-center gap-2 border-t border-line pt-3">
                    <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                      {t.downloadSection.windows.shaLabel}
                    </span>
                    <code
                      title={INSTALLER_INFO.msiSha256}
                      className="min-w-0 flex-1 truncate font-mono text-[11.5px] text-muted"
                    >
                      {INSTALLER_INFO.msiSha256}
                    </code>
                    <button
                      type="button"
                      onClick={() => copyHash("msi", INSTALLER_INFO.msiSha256)}
                      aria-label={`${t.downloadSection.windows.copyHash} (${t.downloadSection.windows.msiLabel})`}
                      className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 font-mono text-[11.5px] text-ink transition-colors hover:border-accent"
                    >
                      {copiedKey === "msi" ? (
                        <>
                          <Check size={13} aria-hidden="true" className="text-accent" />
                          <span>{t.downloadSection.windows.copied}</span>
                        </>
                      ) : (
                        <>
                          <CopyIcon size={13} aria-hidden="true" />
                          <span>{t.downloadSection.windows.shaLabel}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* SmartScreen note */}
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-line/80 bg-surface-2/60 p-4">
                <Info size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                <div className="text-[13px] leading-[1.6] text-muted">
                  <p className="font-semibold text-ink">
                    {t.downloadSection.windows.smartscreenTitle}
                  </p>
                  <p className="mt-0.5">{t.downloadSection.windows.smartscreenBody}</p>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Linux card */}
          <Reveal delay={80} className="flex">
            <article
              className={`flex w-full flex-col justify-between rounded-2xl border bg-surface p-6 sm:p-8 ${
                os === "linux" ? "border-accent/55" : "border-line"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-[28px] font-semibold tracking-[-0.02em] text-ink">
                      {t.downloadSection.linux.title}
                    </h3>
                    <p className="mt-1 font-mono text-[12.5px] text-muted">
                      {t.downloadSection.linux.subtitle}
                    </p>
                  </div>
                  {os === "linux" && (
                    <span className="rounded-full border border-accent/40 bg-accent/15 px-3 py-1 font-mono text-[11.5px] font-medium text-accent">
                      {t.downloadSection.recommendedBadge}
                    </span>
                  )}
                </div>

                {/* AppImage */}
                <div className="mt-7 rounded-xl border border-line bg-surface-2 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[15px] font-semibold text-ink">
                          {t.downloadSection.linux.appImageLabel}
                        </span>
                        <span className="rounded-md bg-ink/10 px-2 py-0.5 font-mono text-[11px] font-medium text-ink">
                          {t.downloadSection.linux.recommendedTag}
                        </span>
                      </div>
                      <p className="mt-1 truncate font-mono text-[12px] text-muted">
                        {INSTALLER_INFO.appImageName} · {INSTALLER_INFO.appImageSize}
                      </p>
                    </div>

                    <a
                      href="/download/linux"
                      className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full bg-ink px-4 py-2 text-[13.5px] font-semibold text-bg transition-colors hover:bg-white"
                    >
                      <Download size={15} aria-hidden="true" />
                      <span>{t.downloadSection.linux.downloadAppImage}</span>
                    </a>
                  </div>

                  <div className="mt-4 flex items-center gap-2 border-t border-line pt-3">
                    <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                      {t.downloadSection.linux.shaLabel}
                    </span>
                    <code
                      title={INSTALLER_INFO.appImageSha256}
                      className="min-w-0 flex-1 truncate font-mono text-[11.5px] text-muted"
                    >
                      {INSTALLER_INFO.appImageSha256}
                    </code>
                    <button
                      type="button"
                      onClick={() => copyHash("appimage", INSTALLER_INFO.appImageSha256)}
                      aria-label={`${t.downloadSection.linux.copyHash} (${t.downloadSection.linux.appImageLabel})`}
                      className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 font-mono text-[11.5px] text-ink transition-colors hover:border-accent"
                    >
                      {copiedKey === "appimage" ? (
                        <>
                          <Check size={13} aria-hidden="true" className="text-accent" />
                          <span>{t.downloadSection.linux.copied}</span>
                        </>
                      ) : (
                        <>
                          <CopyIcon size={13} aria-hidden="true" />
                          <span>{t.downloadSection.linux.shaLabel}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* chmod +x snippet */}
                <div className="mt-3 rounded-xl border border-line bg-bg/60 p-4 sm:p-5">
                  <div className="flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.06em] text-muted">
                    <Terminal size={13} aria-hidden="true" className="text-accent" />
                    <span>{t.downloadSection.linux.chmodLabel}</span>
                  </div>
                  <pre className="mt-2.5 overflow-x-auto font-mono text-[12.5px] leading-[1.6] text-ink">
                    <code>{`chmod +x ${INSTALLER_INFO.appImageName}\n./${INSTALLER_INFO.appImageName}`}</code>
                  </pre>
                </div>
              </div>

              <p className="mt-6 rounded-xl border border-line/80 bg-surface-2/60 p-4 text-[13px] leading-[1.6] text-muted">
                {t.downloadSection.linux.linuxBody}
              </p>
            </article>
          </Reveal>
        </div>

        <span aria-live="polite" className="sr-only">
          {copiedKey ? t.downloadSection.windows.copied : ""}
        </span>
      </div>
    </section>
  );
}
