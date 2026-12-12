import type { Copy } from "../i18n";

interface StoresProps {
  t: Copy;
}

export function Stores({ t }: StoresProps) {
  return (
    <section className="mt-16 text-center">
      <h2 className="text-[13px] font-medium uppercase tracking-[.08em] text-muted">
        {t.stores.eyebrow}
      </h2>
      <p className="mx-auto mt-3 max-w-[600px] font-mono text-[12.5px] leading-[1.9] text-muted">
        {t.stores.items.map((store) => store.name).join(" · ")}
      </p>
    </section>
  );
}
