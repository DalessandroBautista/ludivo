import { useEffect, useRef, useState } from "react";
import { Check, Copy, Download, Monitor, ShieldCheck, TerminalSquare } from "lucide-react";
import { INSTALLER_INFO, type Copy as CopyType } from "../i18n/index";

interface DownloadBoxProps {
  t: CopyType;
}

interface DownloadArtifactProps {
  label: string;
  fileName: string;
  size: string;
  sha256: string;
  href: string;
  recommended?: boolean;
  t: CopyType;
}

function DownloadArtifact({
  label,
  fileName,
  size,
  sha256,
  href,
  recommended = false,
  t
}: DownloadArtifactProps) {
  const [copyState, setCopyState] = useState<"copied" | "failed" | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
  }, []);

  async function copyHash() {
    try {
      await navigator.clipboard.writeText(sha256);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setCopyState(null), 1800);
  }

  const statusText = copyState === "copied"
    ? t.download.copied
    : copyState === "failed"
      ? t.accessibility.copyFailed
      : "";

  return (
    <div className={`download-artifact${recommended ? " is-recommended" : ""}`}>
      <div className="artifact-main">
        <div className="artifact-heading">
          <div>
            <p className="artifact-label">{label}</p>
            {recommended ? <span className="recommended-badge">{t.download.recommended}</span> : null}
          </div>
          <a
            className={`button ${recommended ? "button-primary" : "button-secondary"} artifact-download`}
            href={href}
            aria-label={`${t.download.downloadLabel}: ${label}`}
          >
            <Download size={16} aria-hidden="true" />
            <span>{t.download.downloadLabel}</span>
          </a>
        </div>
        <p className="artifact-filename" title={fileName}>{fileName}</p>
        <p className="artifact-size">{size}</p>
      </div>
      <div className="artifact-checksum">
        <div className="checksum-heading">
          <span>{t.download.checksumLabel}</span>
          <button type="button" className="copy-hash" onClick={copyHash} aria-label={`${t.download.copyHash}: ${label}`}>
            {copyState === "copied" ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            <span>{copyState === "copied" ? t.download.copied : t.download.copyHash}</span>
          </button>
        </div>
        <code className="checksum-value">{sha256}</code>
        <span className="sr-only" aria-live="polite">{statusText}</span>
      </div>
    </div>
  );
}

export function DownloadBox({ t }: DownloadBoxProps) {
  return (
    <section id="descargar" className="download-section" aria-labelledby="download-title">
      <div className="section-heading" data-reveal>
        <p className="eyebrow">{t.download.eyebrow}</p>
        <h2 id="download-title">{t.download.title}</h2>
        <p>{t.download.subtitle}</p>
      </div>

      <div className="download-grid">
        <article className="download-card" data-reveal>
          <div className="download-card-heading">
            <div className="platform-icon windows-icon" aria-hidden="true"><Monitor size={21} /></div>
            <h3>{t.download.windowsTitle}</h3>
          </div>
          <DownloadArtifact
            label={t.download.installer}
            fileName={INSTALLER_INFO.exeName}
            size={INSTALLER_INFO.exeSize}
            sha256={INSTALLER_INFO.exeSha256}
            href="/download/windows"
            recommended
            t={t}
          />
          <DownloadArtifact
            label={t.download.msi}
            fileName={INSTALLER_INFO.msiName}
            size={INSTALLER_INFO.msiSize}
            sha256={INSTALLER_INFO.msiSha256}
            href="/download/msi"
            t={t}
          />
          <p className="platform-note">
            <ShieldCheck size={16} aria-hidden="true" />
            <span>{t.download.windowsNote}</span>
          </p>
        </article>

        <article className="download-card linux-download-card" data-reveal>
          <div className="download-card-heading">
            <div className="platform-icon linux-icon" aria-hidden="true"><TerminalSquare size={21} /></div>
            <h3>{t.download.linuxTitle}</h3>
          </div>
          <DownloadArtifact
            label={t.download.appImage}
            fileName={INSTALLER_INFO.appImageName}
            size={INSTALLER_INFO.appImageSize}
            sha256={INSTALLER_INFO.appImageSha256}
            href="/download/linux"
            recommended
            t={t}
          />
          <p className="platform-note">
            <ShieldCheck size={16} aria-hidden="true" />
            <span>{t.download.linuxNote}</span>
          </p>
        </article>
      </div>
    </section>
  );
}
