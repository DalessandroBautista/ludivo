import { Plus } from "lucide-react";
import type { Copy } from "../i18n";
import { Reveal } from "./Reveal";

interface FaqProps {
  t: Copy;
}

export function Faq({ t }: FaqProps) {
  return (
    <section
      id="preguntas"
      className="scroll-mt-20 border-t border-line/60 py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-accent">
              {t.faq.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-[clamp(34px,5vw,64px)] font-semibold leading-[1.03] tracking-[-0.025em] text-ink">
              {t.faq.title}
            </h2>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-8">
            <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
              {t.faq.items.map((item) => (
                <details key={item.q} className="group">
                  <summary className="flex min-h-[60px] list-none items-center justify-between gap-5 px-6 py-4 text-[16px] font-medium text-ink transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                    <span>{item.q}</span>
                    <Plus
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-muted transition-transform duration-200 group-open:rotate-45 group-open:text-accent"
                    />
                  </summary>
                  <p className="px-6 pb-5 text-[15px] leading-[1.65] text-muted">{item.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
