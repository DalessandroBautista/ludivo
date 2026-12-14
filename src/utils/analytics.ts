import { pageview } from "@vercel/analytics";

// Cada clic en un botón de descarga cuenta como una visita a /download/<sistema>.
// Así Vercel Web Analytics muestra las descargas por país, origen y dispositivo
// (el plan Hobby no incluye eventos propios, pero sí páginas).
export function trackDownloadClicks(): () => void {
  const onClick = (event: MouseEvent) => {
    const link = (event.target as Element | null)?.closest?.("a[href^='/download']");
    if (!(link instanceof HTMLAnchorElement)) return;
    const path = new URL(link.href, window.location.origin).pathname;
    pageview({ route: "/download/[os]", path });
  };
  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
}
