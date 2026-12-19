// Mismo dibujo que los botones de Ludivo Play (ui/src/lib/play/PadKey.svelte).
export type PadAction = "a" | "x" | "y" | "b";

const KEYS: Record<PadAction, { xbox: string; xboxColor: string; psColor: string }> = {
  a: { xbox: "A", xboxColor: "#9fe882", psColor: "#8fc8ff" },
  b: { xbox: "B", xboxColor: "#ff807a", psColor: "#ff858d" },
  x: { xbox: "X", xboxColor: "#7dc1ff", psColor: "#efa1d7" },
  y: { xbox: "Y", xboxColor: "#ffda73", psColor: "#67e1ca" }
};

export function PadKey({ action, ps, className = "" }: { action: PadAction; ps: boolean; className?: string }) {
  const key = KEYS[action];
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={`pad-key ${className}`} style={{ color: ps ? key.psColor : key.xboxColor }}>
      <circle cx="16" cy="16" r="15" fill="#171e2b" stroke="#f3f7ff88" strokeWidth="1.2" />
      {ps ? (
        <g stroke="currentColor" strokeWidth="2.55" strokeLinejoin="round" strokeLinecap="round" fill="none">
          {action === "a" && <path d="M9.8 9.8 22.2 22.2M22.2 9.8 9.8 22.2" />}
          {action === "b" && <circle cx="16" cy="16" r="8.4" />}
          {action === "x" && <rect x="8.8" y="8.8" width="14.4" height="14.4" rx=".5" />}
          {action === "y" && <path d="M16 6.7 25.2 22.6H6.8Z" />}
        </g>
      ) : (
        <text x="16" y="22.8" textAnchor="middle" fill="currentColor" fontFamily="Inter, Segoe UI, sans-serif" fontSize="19" fontWeight="700">
          {key.xbox}
        </text>
      )}
    </svg>
  );
}

export function Keycap({ children }: { children: string }) {
  return <kbd className="pad-cap">{children}</kbd>;
}
