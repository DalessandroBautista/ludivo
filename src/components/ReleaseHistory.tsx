import { useEffect, useState } from "react";
import { Download, ExternalLink, Info, Plus } from "lucide-react";
import { INSTALLER_INFO, type Copy } from "../i18n";
import { Reveal } from "./Reveal";

interface ReleaseFile {
  kind: "exe" | "msi" | "appimage";
  name: string;
  url: string;
  size: number | null;
}

interface Release {
  version: string;
  date: string | null;
  latest: boolean;
  url: string | null;
  notes: { es: string[]; en: string[] };
  files: ReleaseFile[];
}

interface ReleaseHistoryProps {
  t: Copy;
  htmlLang: string;
}

const FIRST = 5;
const LABELS: Record<ReleaseFile["kind"], string> = {
  exe: "Windows · .exe",
  msi: "Windows · .msi",
  appimage: "Linux · AppImage"
};

function size(bytes: number | null): string {
  return bytes ? `${(bytes / 1024 / 1024).toFixed(1)} MiB` : "";
}

function isRelease(value: unknown): value is Release {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return typeof item.version === "string" && Array.isArray(item.files) && typeof item.notes === "object";
}

export function ReleaseHistory({ t, htmlLang }: ReleaseHistoryProps) {
  const [releases, setReleases] = useState<Release[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [all, setAll] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch("/api/releases")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data: unknown) => {
        const list = (data as { releases?: unknown })?.releases;
        if (!alive) return;
        if (Array.isArray(list)) setReleases(list.filter(isRelease));
        else setFailed(true);
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);

  const dateFormat = new Intl.DateTimeFormat(htmlLang, { day: "numeric", month: "short", year: "numeric" });
  const shown = releases ? (all ? releases : releases.slice(0, FIRST)) : [];
  const notesFor = (release: Release) => (htmlLang.startsWith("es") ? release.notes.es : release.notes.en);

  return (
    <section id="versiones" className="scroll-mt-20 border-t border-line/60 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-accent">
              {t.history.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-[clamp(34px,5vw,56px)] font-semibold leading-[1.03] tracking-[-0.025em] text-ink">
              {t.history.title}
            </h2>
            <p className="mt-5 text-[16px] leading-[1.6] text-muted">{t.history.subtitle}</p>
            <p className="mt-5 flex gap-2.5 rounded-xl border border-line bg-surface px-4 py-3 text-[13.5px] leading-[1.55] text-muted">
              <Info size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
              <span>{t.history.updateNote}</span>
            </p>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-8">
            {!releases && (
              <div className="rounded-2xl border border-line bg-surface px-6 py-5 text-[15px] text-muted" role="status">
                {failed ? t.history.error : t.history.loading}{" "}
                <a href={INSTALLER_INFO.allReleasesUrl} className="font-medium text-accent underline-offset-4 hover:underline">
                  {t.history.allOnGithub}
                </a>
              </div>
            )}
            {releases && (
              <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
                {shown.map((release) => {
                  const notes = notesFor(release);
                  return (
                    <details key={release.version} className="group" open={release.latest}>
                      <summary className="flex min-h-[60px] cursor-pointer list-none items-center gap-4 px-6 py-4 [&::-webkit-details-marker]:hidden">
                        <span className="font-display text-[18px] font-semibold text-ink">{release.version}</span>
                        {release.latest && (
                          <span className="rounded-full border border-accent/40 bg-accent/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                            {t.history.current}
                          </span>
                        )}
                        {release.date && (
                          <time dateTime={release.date} className="font-mono text-[12.5px] text-muted">
                            {dateFormat.format(new Date(release.date))}
                          </time>
                        )}
                        <Plus
                          size={18}
                          aria-hidden="true"
                          className="ml-auto shrink-0 text-muted transition-transform duration-200 group-open:rotate-45 group-open:text-accent"
                        />
                      </summary>
                      <div className="px-6 pb-6">
                        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">{t.history.notes}</p>
                        {notes.length ? (
                          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[14.5px] leading-[1.6] text-ink/85">
                            {notes.map((line) => (
                              <li key={line}>{line}</li>
                            ))}
                          </ul>
                        ) : (
                          <p className="mt-2 text-[14.5px] text-muted">{t.history.noNotes}</p>
                        )}
                        <div className="mt-5 flex flex-wrap gap-2.5">
                          {release.files.map((file) => (
                            <a
                              key={file.name}
                              href={file.url}
                              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-line bg-surface-2 px-4 py-2 text-[13.5px] font-medium text-ink transition-colors hover:border-accent/60"
                              title={file.name}
                            >
                              <Download size={15} aria-hidden="true" />
                              <span>{LABELS[file.kind]}</span>
                              {file.size && <span className="font-mono text-[11.5px] text-muted">{size(file.size)}</span>}
                            </a>
                          ))}
                          {release.url && (
                            <a
                              href={release.url}
                              className="inline-flex min-h-[40px] items-center gap-2 rounded-full px-3 py-2 text-[13.5px] text-muted transition-colors hover:text-ink"
                            >
                              <ExternalLink size={14} aria-hidden="true" />
                              GitHub
                            </a>
                          )}
                        </div>
                      </div>
                    </details>
                  );
                })}
              </div>
            )}
            {releases && releases.length > FIRST && (
              <button
                type="button"
                onClick={() => setAll((value) => !value)}
                className="mt-4 inline-flex min-h-[42px] items-center rounded-full border border-line px-5 text-[14px] font-medium text-ink transition-colors hover:border-accent/60"
              >
                {all ? t.history.showLess : t.history.showAll.replace("{count}", String(releases.length))}
              </button>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
