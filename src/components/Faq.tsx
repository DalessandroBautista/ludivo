import { Plus } from "lucide-react";
import type { Copy } from "../i18n";

interface FaqProps {
  t: Copy;
}

export function Faq({ t }: FaqProps) {
  return (
    <section className="mt-16">
      <div className="rounded-card border border-line bg-panel">
        <h2 className="border-b border-line px-5 py-4 text-[15px] font-semibold text-ink">
          {t.faq.title}
        </h2>
        <div className="divide-y divide-line">
          {t.faq.items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex min-h-[52px] list-none items-center justify-between gap-4 px-5 py-4 text-[14.5px] font-medium text-ink transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <Plus
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-muted transition-transform group-open:rotate-45"
                />
              </summary>
              <p className="px-5 pb-4 text-[14px] leading-[1.65] text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
