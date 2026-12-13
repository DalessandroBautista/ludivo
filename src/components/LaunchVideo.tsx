import type { Copy } from "../i18n";
import { Reveal } from "./Reveal";

interface LaunchVideoProps {
  t: Copy;
}

export function LaunchVideo({ t }: LaunchVideoProps) {
  return (
    <section
      id="video"
      className="scroll-mt-20 border-t border-line/60 py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <div className="max-w-[700px]">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-accent">
              {t.video.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-[clamp(34px,5vw,64px)] font-semibold leading-[1.03] tracking-[-0.025em] text-ink">
              {t.video.title}
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.6] text-muted sm:text-[18px]">
              {t.video.subtitle}
            </p>
          </div>
        </Reveal>

        <Reveal delay={90} className="mt-10 sm:mt-12">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_28px_80px_rgba(0,0,0,0.6)]">
            <video
              controls
              preload="none"
              poster="/screenshots/01-home-1600.webp"
              src="/media/ludivo-launch.mp4"
              className="aspect-video w-full bg-bg"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
