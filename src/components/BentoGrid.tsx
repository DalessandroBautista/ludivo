import {
  Cpu,
  ExternalLink,
  Globe,
  Image as ImageIcon,
  Lock,
  RefreshCw,
  Terminal
} from "lucide-react";
import type { Copy } from "../i18n";
import { Reveal } from "./Reveal";

interface BentoGridProps {
  t: Copy;
}

const CARD_LAYOUT = [
  { key: "rust", span: "lg:col-span-7", icon: Cpu, accent: "bg-[#2f4a3f]/35 border-[#456d5c]/50" },
  { key: "privacy", span: "lg:col-span-5", icon: Lock, accent: "bg-surface border-line" },
  { key: "covers", span: "lg:col-span-4", icon: ImageIcon, accent: "bg-surface border-line" },
  { key: "launchers", span: "lg:col-span-4", icon: ExternalLink, accent: "bg-[#3b3561]/30 border-[#564f8a]/45" },
  { key: "updates", span: "lg:col-span-4", icon: RefreshCw, accent: "bg-surface border-line" },
  { key: "linux", span: "lg:col-span-6", icon: Terminal, accent: "bg-[#4a3f26]/30 border-[#6e5d38]/45" },
  { key: "languages", span: "lg:col-span-6", icon: Globe, accent: "bg-[#5a2e3a]/30 border-[#7e4453]/45" }
] as const;

export function BentoGrid({ t }: BentoGridProps) {
  return (
    <section className="border-t border-line/60 py-20 sm:py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <div className="max-w-[740px]">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-accent">
              {t.bento.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-[clamp(34px,5vw,64px)] font-semibold leading-[1.03] tracking-[-0.025em] text-ink">
              {t.bento.title}
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {CARD_LAYOUT.map((card, i) => {
            const Icon = card.icon;
            const copy = t.bento.items[card.key];
            return (
              <Reveal key={card.key} delay={(i % 3) * 60} className={`flex ${card.span}`}>
                <article
                  className={`flex w-full flex-col justify-between rounded-2xl border p-6 transition-colors hover:border-muted/50 sm:p-7 ${card.accent}`}
                >
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-2 text-accent">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-[22px] font-semibold leading-[1.2] tracking-[-0.015em] text-ink sm:text-[24px]">
                      {copy.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.6] text-muted">
                      {copy.description}
                    </p>
                  </div>

                  <p className="mt-6 font-mono text-[12px] tracking-[0.02em] text-muted/85">
                    {copy.tag}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
