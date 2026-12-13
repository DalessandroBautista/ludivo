import { ArrowUpRight, Check } from "lucide-react";
import type { Copy } from "../i18n/index";

interface FeatureStoriesProps {
  t: Copy;
}

const SCREENSHOTS: Record<string, { src: string; srcSet: string }> = {
  evidence: {
    src: "/screenshots/03-game-detail-1600.webp",
    srcSet: "/screenshots/03-game-detail-960.webp 960w, /screenshots/03-game-detail-1600.webp 1600w"
  },
  filters: {
    src: "/screenshots/02-library-filters-1600.webp",
    srcSet: "/screenshots/02-library-filters-960.webp 960w, /screenshots/02-library-filters-1600.webp 1600w"
  },
  subscriptions: {
    src: "/screenshots/05-subscriptions-1600.webp",
    srcSet: "/screenshots/05-subscriptions-960.webp 960w, /screenshots/05-subscriptions-1600.webp 1600w"
  },
  duplicates: {
    src: "/screenshots/04-duplicates-1600.webp",
    srcSet: "/screenshots/04-duplicates-960.webp 960w, /screenshots/04-duplicates-1600.webp 1600w"
  }
};

export function FeatureStories({ t }: FeatureStoriesProps) {
  return (
    <section id="funciones" className="feature-stories" aria-label={t.sections.eyebrow}>
      <div className="section-intro" data-reveal>
        <p className="eyebrow">{t.sections.eyebrow}</p>
      </div>
      {t.sections.items.map((item, index) => {
        const screenshot = SCREENSHOTS[item.id];
        const reverse = index % 2 === 1;
        const sectionId = item.id === "subscriptions" ? "suscripciones" : undefined;
        return (
          <article
            className={`feature-story${reverse ? " feature-story-reverse" : ""}`}
            id={sectionId}
            key={item.id}
            data-reveal
          >
            <div className="feature-copy">
              <p className="eyebrow feature-eyebrow">{item.eyebrow}</p>
              <h2>{item.title}</h2>
              <p className="feature-description">{item.description}</p>
              <ul className="feature-bullets">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>
                    <Check size={16} aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              {item.id === "subscriptions" ? (
                <a className="text-link" href="#descargar">
                  {t.navigation.download}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : null}
            </div>
            <div className="feature-visual">
              <div className="screenshot-frame">
                <div className="screenshot-topline" aria-hidden="true">
                  <span /><span /><span />
                </div>
                <img
                  className="parallax-shot"
                  src={screenshot.src}
                  srcSet={screenshot.srcSet}
                  sizes="(max-width: 760px) calc(100vw - 36px), (max-width: 1200px) 52vw, 640px"
                  alt={item.alt}
                  width="2160"
                  height="1350"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
