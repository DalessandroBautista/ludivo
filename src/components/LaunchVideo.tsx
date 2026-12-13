import type { Copy } from "../i18n/index";

interface LaunchVideoProps {
  t: Copy;
}

export function LaunchVideo({ t }: LaunchVideoProps) {
  return (
    <section id="video" className="video-section" aria-labelledby="video-title" data-reveal>
      <div className="section-heading">
        <p className="eyebrow">{t.video.eyebrow}</p>
        <h2 id="video-title">{t.video.title}</h2>
        <p>{t.video.description}</p>
      </div>
      <div className="video-frame">
        <video
          controls
          preload="none"
          poster="/screenshots/01-home-960.webp"
          width="1920"
          height="1080"
          aria-label={t.video.description}
        >
          <source src="/media/ludivo-launch.mp4" type="video/mp4" />
        </video>
      </div>
    </section>
  );
}
