import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, Copy as CopyIcon, Download } from "lucide-react";
import { INSTALLER_INFO, type Copy } from "../i18n";

interface DownloadBoxProps {
  t: Copy;
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <span className="w-[110px] shrink-0 text-[14px] font-semibold text-ink">{label}</span>
      <div className="flex min-w-0 flex-1 items-center justify-end gap-3">{children}</div>
    </div>
  );
}

export function DownloadBox({ t }: DownloadBoxProps) {
  const [os, setOs] = useState<"windows" | "linux">(() =>
    typeof navigator !== "undefined" && /Linux/.test(navigator.userAgent) && !/Android/.test(navigator.userAgent)
      ? "linux"
      : "windows"
  );
  const [copied, setCopied] = useState(false);
  const sha = os === "linux" ? INSTALLER_INFO.appImageSha256 : INSTALLER_INFO.exeSha256;
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  async function copyHash() {
    try {
      await navigator.clipboard.writeText(sha);
      setCopied(true);
      if (timer.current !== null) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard blocked: nothing to show
    }
  }

  const iconButton =
    "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-btn transition-colors";

  return (
    <section className="pt-2">
      <div className="rounded-card border border-line bg-panel">
        <div role="tablist" aria-label={t.download.osLabel} className="flex items-center gap-1.5 px-4 pt-4">
          {(["windows", "linux"] as const).map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={os === id}
              onClick={() => setOs(id)}
              className={`inline-flex min-h-[30px] items-center rounded-chip px-3 text-[12.5px] font-medium transition-colors ${
                os === id ? "bg-panel-2 text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {t.download.tabs[id]}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="mt-3 divide-y divide-line border-t border-line">
          {os === "windows" ? (
            <>
              <Row label={t.download.rows.installer}>
                <span className="truncate font-mono text-[12px] text-muted">
                  {INSTALLER_INFO.exeName} · {INSTALLER_INFO.exeSize}
                </span>
                <a
                  href="/download/windows"
                  aria-label={`${t.download.downloadLabel}: ${t.download.rows.installer}`}
                  className={`${iconButton} bg-ink text-bg hover:bg-white`}
                >
                  <Download size={16} aria-hidden="true" />
                </a>
              </Row>

              <Row label={t.download.rows.msi}>
                <span className="truncate font-mono text-[12px] text-muted">
                  {INSTALLER_INFO.msiName} · {INSTALLER_INFO.msiSize}
                </span>
                <a
                  href="/download/msi"
                  aria-label={`${t.download.downloadLabel}: ${t.download.rows.msi}`}
                  className={`${iconButton} border border-line-strong text-muted hover:border-accent hover:text-ink`}
                >
                  <Download size={16} aria-hidden="true" />
                </a>
              </Row>
            </>
          ) : (
            <Row label={t.download.rows.appImage}>
              <span className="truncate font-mono text-[12px] text-muted">
                {INSTALLER_INFO.appImageName} · {INSTALLER_INFO.appImageSize}
              </span>
              <a
                href="/download/linux"
                aria-label={`${t.download.downloadLabel}: ${t.download.rows.appImage}`}
                className={`${iconButton} bg-ink text-bg hover:bg-white`}
              >
                <Download size={16} aria-hidden="true" />
              </a>
            </Row>
          )}

          <Row label={t.download.rows.checksum}>
            <span className="truncate font-mono text-[12px] text-muted" title={sha}>
              {sha}
            </span>
            <button
              type="button"
              onClick={copyHash}
              aria-label={t.download.copyHash}
              className={`${iconButton} border border-line-strong text-muted hover:border-accent hover:text-ink`}
            >
              {copied ? (
                <Check size={16} aria-hidden="true" className="text-accent" />
              ) : (
                <CopyIcon size={16} aria-hidden="true" />
              )}
            </button>
            <span aria-live="polite" className="sr-only">
              {copied ? t.download.copied : ""}
            </span>
          </Row>
        </div>
      </div>

      <p className="mt-3 px-1 text-[12.5px] leading-[1.6] text-muted">
        {os === "linux" ? t.download.linuxBody : t.download.smartscreenBody}
      </p>
    </section>
  );
}
