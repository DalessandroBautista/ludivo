import { INSTALLER_INFO, type Copy } from "../i18n";
import { RELEASES_URL } from "./Header";

interface FooterProps {
  t: Copy;
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="mx-auto w-full max-w-[720px] px-5 pb-12 pt-16 text-center">
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[12.5px] text-muted">
        <a
          href={RELEASES_URL}
          className="inline-flex min-h-[36px] items-center transition-colors hover:text-ink"
        >
          {t.links.news}
        </a>
        <a
          href={INSTALLER_INFO.githubRepoUrl}
          className="inline-flex min-h-[36px] items-center transition-colors hover:text-ink"
        >
          {t.links.github}
        </a>
        <a
          href="/download/windows"
          className="inline-flex min-h-[36px] items-center transition-colors hover:text-ink"
        >
          {t.links.download}
        </a>
      </div>
      <p className="mt-3 text-[12.5px] leading-relaxed text-muted">{t.footer.tagline}</p>
      <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{t.footer.privacy}</p>
      <p className="mt-4 text-[12.5px] text-muted/80">© 2026 Ludivo</p>
    </footer>
  );
}
