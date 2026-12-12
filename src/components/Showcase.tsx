import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Copy } from "../i18n";

interface ShowcaseProps {
  t: Copy;
}

export function Showcase({ t }: ShowcaseProps) {
  const tabs = t.showcase.tabs;
  const count = tabs.length;

  const [index, setIndex] = useState(0);
  const [manual, setManual] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const pointerX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const goTo = useCallback(
    (next: number, user = true) => {
      setIndex(((next % count) + count) % count);
      if (user) setManual(true);
    },
    [count]
  );

  // Autoplay: 6 s, paused on hover, focus within, hidden tab, or reduced motion.
  useEffect(() => {
    if (manual || hovering || focused || reduced) return;
    const id = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setIndex((i) => (i + 1) % count);
    }, 6000);
    return () => window.clearInterval(id);
  }, [manual, hovering, focused, reduced, count]);

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    }
  }

  function onPointerDown(event: React.PointerEvent) {
    pointerX.current = event.clientX;
  }

  function onPointerUp(event: React.PointerEvent) {
    if (pointerX.current === null) return;
    const dx = event.clientX - pointerX.current;
    pointerX.current = null;
    if (Math.abs(dx) >= 40) goTo(index + (dx < 0 ? 1 : -1));
  }

  const arrowButton =
    "absolute top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-panel text-muted transition-colors hover:border-accent hover:text-ink";

  return (
    <section
      id="capturas"
      aria-roledescription="carousel"
      aria-label={t.showcase.title}
      className="mt-16"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <h2 className="text-center text-[13px] font-medium uppercase tracking-[.08em] text-muted">
        {t.showcase.title}
      </h2>

      <div
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="relative left-1/2 mt-5 w-[min(960px,calc(100vw-40px))] -translate-x-1/2"
      >
        <div className="relative overflow-hidden rounded-card border border-line bg-panel-2">
          <div
            className="showcase-track flex"
            style={{ transform: `translateX(-${index * 100}%)` }}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
          >
            {tabs.map((tab, i) => (
              <div key={tab.id} className="w-full shrink-0" style={{ aspectRatio: "16 / 10" }}>
                <img
                  src={tab.src}
                  alt={tab.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                  draggable={false}
                  className="h-full w-full select-none object-cover object-top"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label={t.showcase.prev}
            className={`${arrowButton} left-3`}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label={t.showcase.next}
            className={`${arrowButton} right-3`}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label={t.showcase.title}
          className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
        >
          {tabs.map((tab, i) => {
            const active = i === index;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => goTo(i)}
                className={`min-h-[36px] border-b-2 pb-1 text-[13px] transition-colors ${
                  active
                    ? "border-accent text-ink"
                    : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="mx-auto mt-4 max-w-[600px] text-center text-[15px] leading-[1.6] text-muted">
          {tabs[index]?.caption}
        </p>
      </div>
    </section>
  );
}
