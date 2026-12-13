import { Plus } from "lucide-react";
import type { Copy } from "../i18n/index";

interface FaqProps {
  t: Copy;
}

export function Faq({ t }: FaqProps) {
  return (
    <section id="preguntas" className="faq-section" aria-labelledby="faq-title">
      <div className="section-heading faq-heading" data-reveal>
        <p className="eyebrow">{t.faq.title}</p>
        <h2 id="faq-title">{t.faq.title}</h2>
      </div>
      <div className="faq-list">
        {t.faq.items.map((item) => (
          <details className="faq-item" key={item.q}>
            <summary>
              <span>{item.q}</span>
              <Plus size={19} aria-hidden="true" />
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
