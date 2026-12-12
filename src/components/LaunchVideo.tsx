import type { Copy } from "../i18n";

interface LaunchVideoProps {
  t: Copy;
}

export function LaunchVideo({ t }: LaunchVideoProps) {
  return (
    <section className="mt-16">
      <h2 className="text-center text-[13px] font-medium uppercase tracking-[.08em] text-muted">
        {t.video.title}
      </h2>
      <div className="mt-4 overflow-hidden rounded-card border border-line bg-panel">
        <video
          controls
          preload="none"
          poster="/screenshots/01-home.png"
          className="aspect-video w-full"
          src="/media/ludivo-launch.mp4"
        />
      </div>
    </section>
  );
}
