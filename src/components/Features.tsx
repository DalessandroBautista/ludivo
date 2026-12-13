import {
  ArrowUpRight,
  Cpu,
  ExternalLink,
  Image,
  Languages,
  RefreshCw,
  Shield,
  Terminal,
  type LucideIcon
} from "lucide-react";
import type { Copy } from "../i18n/index";

interface FeaturesProps {
  t: Copy;
}

const CARD_ICONS: Record<string, LucideIcon> = {
  updates: RefreshCw,
  launcher: ExternalLink,
  artwork: Image,
  lightweight: Cpu,
  linux: Terminal,
  privacy: Shield,
  languages: Languages
};

export function Features({ t }: FeaturesProps) {
  return (
    <section className="bento-section" aria-labelledby="bento-title">
      <div className="section-heading bento-heading" data-reveal>
        <p className="eyebrow">{t.bento.eyebrow}</p>
        <h2 id="bento-title">{t.bento.title}</h2>
      </div>
      <div className="bento-grid">
        {t.bento.cards.map((card, index) => {
          const Icon = CARD_ICONS[card.id] ?? ArrowUpRight;
          return (
            <article
              className={`bento-card bento-${card.id}${index === 0 || index === 1 ? " bento-featured" : ""}`}
              key={card.id}
              data-reveal
            >
              <span className="bento-icon"><Icon size={20} aria-hidden="true" /></span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <span className="bento-orbit" aria-hidden="true" />
            </article>
          );
        })}
      </div>
    </section>
  );
}
