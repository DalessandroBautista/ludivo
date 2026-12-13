import type { Copy } from "../i18n";

interface StoresProps {
  t: Copy;
}

export function Stores({ t }: StoresProps) {
  const items = t.stores.items;

  return (
    <section
      aria-label={t.stores.eyebrow}
      className="border-y border-line bg-surface/40 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <p className="text-center font-mono text-[12px] uppercase tracking-[0.12em] text-muted">
          {t.stores.eyebrow}
        </p>
      </div>

      <div
        className="marquee-container relative mt-6 overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)"
        }}
      >
        <div className="marquee-track items-center gap-y-4">
          <ul className="flex shrink-0 flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 sm:flex-nowrap sm:gap-x-12 sm:px-6">
            {items.map((store) => (
              <li
                key={store.name}
                className="flex shrink-0 items-center gap-8 sm:gap-12"
              >
                <span className="font-display text-[20px] font-medium tracking-[-0.02em] text-ink/85 transition-colors hover:text-ink sm:text-[22px]">
                  {store.name}
                </span>
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-line" />
              </li>
            ))}
          </ul>

          <ul
            aria-hidden="true"
            className="marquee-clone flex shrink-0 items-center gap-x-8 px-4 sm:gap-x-12 sm:px-6"
          >
            {items.map((store) => (
              <li
                key={`${store.name}-dup`}
                className="flex shrink-0 items-center gap-8 sm:gap-12"
              >
                <span className="font-display text-[20px] font-medium tracking-[-0.02em] text-ink/85 sm:text-[22px]">
                  {store.name}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-line" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
