import type { Copy } from "../i18n";

interface FeaturesProps {
  t: Copy;
}

// 1 column on mobile, 2 columns from `sm`. Dividers: top border per row,
// left border only for the right column once the grid is two columns.
function cellBorders(i: number) {
  if (i === 0) return "";
  if (i === 1) return "border-line sm:border-l";
  return `border-t border-line${i % 2 === 1 ? " sm:border-l" : ""}`;
}

export function Features({ t }: FeaturesProps) {
  return (
    <section className="mt-16">
      <div className="grid grid-cols-1 overflow-hidden rounded-card border border-line bg-panel sm:grid-cols-2">
        {t.features.items.map((item, i) => (
          <article key={item.id} className={`px-5 py-5 ${cellBorders(i)}`}>
            <h3 className="text-[17px] font-semibold text-ink">{item.title}</h3>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-muted">{item.description}</p>
            <p className="mt-3 font-mono text-[12px] text-muted/80">{item.keywords}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
