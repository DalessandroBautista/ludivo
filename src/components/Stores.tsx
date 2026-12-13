import type { Copy } from "../i18n/index";

interface StoresProps {
  t: Copy;
}

export function Stores({ t }: StoresProps) {
  const names = [
    "Steam",
    "Epic Games",
    "GOG Galaxy",
    "Xbox / Game Pass",
    "EA app / EA Play",
    "Ubisoft Connect",
    "Battle.net",
    "Riot Games",
    "Lutris",
    t.stores.customFolders
  ];

  return (
    <section id="tiendas" className="stores-section" aria-label={t.stores.eyebrow}>
      <p className="eyebrow stores-eyebrow">{t.stores.eyebrow}</p>
      <div className="store-marquee" aria-label={names.join(", ")}>
        <div className="store-track">
          {[0, 1].map((copy) => (
            <div className="store-run" key={copy} aria-hidden={copy === 1}>
              {names.map((name, index) => (
                <span className="store-wordmark" key={`${copy}-${index}`}>{name}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
