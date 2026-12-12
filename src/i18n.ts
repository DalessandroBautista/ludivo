export type Lang = "es" | "en";

export interface ScreenshotTab {
  id: string;
  label: string;
  caption: string;
  src: string;
  alt: string;
}

export interface FeatureItem {
  id: string;
  badge: string;
  title: string;
  description: string;
}

export interface Copy {
  nav: {
    features: string;
    screenshots: string;
    video: string;
    download: string;
    cta: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    metaLine: string;
    msiLink: string;
    checksumLink: string;
  };
  showcase: {
    title: string;
    subtitle: string;
    tabs: ScreenshotTab[];
  };
  stores: {
    eyebrow: string;
    items: { name: string; detail: string }[];
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FeatureItem[];
  };
  video: {
    eyebrow: string;
    title: string;
    subtitle: string;
    fallbackNote: string;
  };
  download: {
    eyebrow: string;
    title: string;
    subtitle: string;
    winTitle: string;
    winReq: string;
    exeBtn: string;
    exeMeta: string;
    msiBtn: string;
    msiMeta: string;
    shaTitle: string;
    copyBtn: string;
    copiedBtn: string;
    smartscreenTitle: string;
    smartscreenBody: string;
    linuxTitle: string;
    linuxBadge: string;
    linuxBody: string;
    githubReleases: string;
  };
  footer: {
    tagline: string;
    privacy: string;
    releases: string;
  };
}

export const INSTALLER_INFO = {
  version: "v0.1.0",
  exeName: "Ludivo_0.1.0_x64-setup.exe",
  exeSize: "4.52 MiB",
  exeSha256: "281216ec8367bcbbc1cff82f4f5626f50406a9b3036bfa1140bbea5151b1ee22",
  msiName: "Ludivo_0.1.0_x64_en-US.msi",
  msiSize: "6.32 MiB",
  msiSha256: "174a9a27c6bae3bed2612988c03dd0b24b6bcd856801f365f4bcba9c838b78a2",
  githubRepoUrl: "https://github.com/DalessandroBautista/ludivo",
  githubReleasesUrl: "https://github.com/DalessandroBautista/ludivo/releases/tag/v0.1.0"
};

export const COPY: Record<Lang, Copy> = {
  es: {
    nav: {
      features: "Funciones",
      screenshots: "Capturas",
      video: "Video",
      download: "Descarga",
      cta: "Descargar .exe"
    },
    hero: {
      badge: "v0.1.0 · Windows 10/11 (64-bit) · 4.52 MiB · Gratis",
      titleLine1: "Toda tu biblioteca de PC,",
      titleLine2: "por fin en un solo lugar.",
      subtitle:
        "Junta lo que tenés en Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot y tus propias carpetas. Te muestra qué está instalado y por qué lo sabe, sin cuentas ni telemetría.",
      primaryCta: "Descargar para Windows (.exe)",
      secondaryCta: "Ver presentación",
      metaLine: "Ludivo_0.1.0_x64-setup.exe · 4.52 MiB · Nativo en Rust + Tauri 2",
      msiLink: "Paquete MSI (.msi)",
      checksumLink: "Ver SHA-256"
    },
    showcase: {
      title: "Interfaz real, cero promesas vacías",
      subtitle: "Capturas directas de Ludivo corriendo sobre una biblioteca unificada.",
      tabs: [
        {
          id: "home",
          label: "Biblioteca",
          caption: "Vista de inicio con acceso rápido, carátulas en caché local y estado real en disco.",
          src: "/screenshots/01-home.png",
          alt: "Pantalla de inicio de Ludivo mostrando juegos recientes y biblioteca completa"
        },
        {
          id: "filters",
          label: "Filtros Co-op",
          caption: "Filtros agrupados por modo de juego, cooperativo online/offline, crossplay y géneros.",
          src: "/screenshots/02-library-filters.png",
          alt: "Panel de filtros de Ludivo con grupos de un jugador, multijugador, co-op offline y géneros"
        },
        {
          id: "detail",
          label: "Evidencia",
          caption: "Cada juego instalado explica qué señales lo confirman (registro, manifiesto, disco) y su plan de lanzamiento.",
          src: "/screenshots/03-game-detail.png",
          alt: "Ficha de Halo Infinite en Ludivo mostrando 97% de confianza y evidencias de instalación"
        },
        {
          id: "duplicates",
          label: "Duplicados",
          caption: "Agrupa copias entre tiendas sin mezclar títulos distintos y te deja separar o fusionar a mano.",
          src: "/screenshots/04-duplicates.png",
          alt: "Vista de duplicados entre tiendas de Ludivo con controles de separación"
        },
        {
          id: "subscriptions",
          label: "Game Pass",
          caption: "Explora PC Game Pass, EA Play y Ubisoft+ Classics cruzados contra lo que ya instalaste.",
          src: "/screenshots/05-subscriptions.png",
          alt: "Catálogo explorable de PC Game Pass integrado dentro de Ludivo"
        }
      ]
    },
    stores: {
      eyebrow: "Compatible con tus tiendas y carpetas",
      items: [
        { name: "Steam", detail: "Biblioteca local sin API key" },
        { name: "Epic Games", detail: "Manifiestos .item" },
        { name: "GOG Galaxy", detail: "Info y base local" },
        { name: "Xbox / Game Pass", detail: "Appx + catálogo" },
        { name: "EA app / EA Play", detail: "Instalados y suscripción" },
        { name: "Ubisoft Connect", detail: "Biblioteca + Classics" },
        { name: "Battle.net", detail: "Detección de registro" },
        { name: "Riot Games", detail: "Cliente y firma" },
        { name: "Lutris", detail: "Base SQLite en Linux" },
        { name: "Carpetas propias", detail: "Ejecutables locales" }
      ]
    },
    features: {
      eyebrow: "Por qué existe Ludivo",
      title: "Hecho para arreglar lo que duele en otros launchers",
      subtitle:
        "No intenta clonar Playnite ni esconder procesos opacos: parsers nativos en Rust, identidad explícita y datos locales bajo tu control.",
      items: [
        {
          id: "evidence",
          badge: "Transparencia",
          title: "Confianza visible en cada juego",
          description:
            "En vez de decirte 'instalado' sin contexto, muestra cada señal real: manifiesto, registro de Windows, reporte del launcher y carpeta verificada en disco."
        },
        {
          id: "filters",
          badge: "Descubrimiento",
          title: "Filtros pensados para jugar hoy",
          description:
            "Filtra al instante por Un jugador, PvP, Co-op online, Co-op offline (pantalla dividida / misma PC), Crossplay, soporte de joystick y géneros."
        },
        {
          id: "dedupe",
          badge: "Identidad",
          title: "Cero fusiones a ciegas",
          description:
            "La identidad es (proveedor, id nativo), nunca el título suelto. Incluye veto automático de secuelas y revisión manual para fusionar o separar copias."
        },
        {
          id: "subs",
          badge: "Suscripciones",
          title: "PC Game Pass, EA Play y Ubisoft+",
          description:
            "Explora los catálogos incluidos en tus suscripciones dentro de Ludivo, con filtro por género o co-op y cruce automático con lo que ya tenés."
        },
        {
          id: "covers",
          badge: "Arte y horas",
          title: "Carátulas locales y tiempo jugado",
          description:
            "Descarga portadas y fondos en caché local (Steam CDN, SteamGridDB opcional y Wikidata para títulos retirados), importa horas de Steam y mide sesiones."
        },
        {
          id: "rust",
          badge: "Arquitectura",
          title: "4.52 MiB en Rust + SQLite",
          description:
            "Sin Electron ni runtime pesado. Un binario rápido con base SQLite local y portable: nada se sube a la nube y no te pide crear cuenta."
        }
      ]
    },
    video: {
      eyebrow: "En 30 segundos",
      title: "Mirá Ludivo en acción",
      subtitle:
        "Un recorrido rápido por la biblioteca unificada, filtros de co-op offline, detección transparente y duplicados entre tiendas.",
      fallbackNote: "Video de presentación de Ludivo v0.1.0 (1920×1080)."
    },
    download: {
      eyebrow: "Descarga directa",
      title: "Instalá Ludivo v0.1.0 en Windows",
      subtitle:
        "Instalador oficial compilado en GitHub Actions desde el código fuente. Elegí el instalador NSIS (.exe) recomendado o el paquete MSI.",
      winTitle: "Windows 10 / 11 (x64)",
      winReq: "Arquitectura 64-bit · Sin dependencias externas · Desinstalador limpio incluido",
      exeBtn: "Descargar instalador (.exe)",
      exeMeta: "Ludivo_0.1.0_x64-setup.exe · 4.52 MiB · Recomendado",
      msiBtn: "Descargar paquete (.msi)",
      msiMeta: "Ludivo_0.1.0_x64_en-US.msi · 6.32 MiB",
      shaTitle: "Verificación SHA-256",
      copyBtn: "Copiar hash",
      copiedBtn: "Copiado",
      smartscreenTitle: "Nota sobre Windows SmartScreen",
      smartscreenBody:
        "Como esta v0.1.0 aún no cuenta con firma digital paga (EV), Windows puede mostrar un aviso preventivo la primera vez. Hacé clic en «Más información» → «Ejecutar de todas formas», o verificá el SHA-256 arriba.",
      linuxTitle: "Linux (Tauri + servidor HTTP)",
      linuxBadge: "Desde fuente",
      linuxBody:
        "El núcleo en Rust y el servidor HTTP local funcionan nativamente en Linux (incluye soporte de Lutris). Instaladores AppImage/deb empaquetados próximamente.",
      githubReleases: "Ver release v0.1.0 en GitHub"
    },
    footer: {
      tagline: "Ludivo — Biblioteca unificada de juegos para PC.",
      privacy: "100% local · SQLite en tu PC · Sin cuentas ni telemetría.",
      releases: "Releases en GitHub"
    }
  },
  en: {
    nav: {
      features: "Features",
      screenshots: "Screenshots",
      video: "Video",
      download: "Download",
      cta: "Download .exe"
    },
    hero: {
      badge: "v0.1.0 · Windows 10/11 (64-bit) · 4.52 MiB · Free",
      titleLine1: "Your entire PC game library,",
      titleLine2: "finally in one place.",
      subtitle:
        "Brings together Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot and your own folders. Shows what is installed and why it knows, with no account or telemetry.",
      primaryCta: "Download for Windows (.exe)",
      secondaryCta: "Watch launch film",
      metaLine: "Ludivo_0.1.0_x64-setup.exe · 4.52 MiB · Built with Rust + Tauri 2",
      msiLink: "MSI installer (.msi)",
      checksumLink: "SHA-256 checksum"
    },
    showcase: {
      title: "Real app screens, zero mockups",
      subtitle: "Actual captures of Ludivo running over a unified multi-store library.",
      tabs: [
        {
          id: "home",
          label: "Library",
          caption: "Home view with quick launch, locally cached cover art and verified disk status.",
          src: "/screenshots/01-home.png",
          alt: "Ludivo home screen showing recent games and full library grid"
        },
        {
          id: "filters",
          label: "Co-op Filters",
          caption: "Grouped filters for play mode, online & offline co-op, crossplay, controller support and genres.",
          src: "/screenshots/02-library-filters.png",
          alt: "Ludivo filter panel showing single-player, multiplayer, offline co-op and genre bars"
        },
        {
          id: "detail",
          label: "Evidence",
          caption: "Every installed game explains its detection signals (registry, manifest, disk) and launch plan.",
          src: "/screenshots/03-game-detail.png",
          alt: "Halo Infinite detail view in Ludivo showing 97% confidence and detection evidence"
        },
        {
          id: "duplicates",
          label: "Duplicates",
          caption: "Groups cross-store copies safely without merging sequels, with manual split/merge overrides.",
          src: "/screenshots/04-duplicates.png",
          alt: "Ludivo cross-store duplicates view with manual split actions"
        },
        {
          id: "subscriptions",
          label: "Game Pass",
          caption: "Browse PC Game Pass, EA Play and Ubisoft+ Classics crossed with what you already installed.",
          src: "/screenshots/05-subscriptions.png",
          alt: "Explorable PC Game Pass catalog integrated inside Ludivo"
        }
      ]
    },
    stores: {
      eyebrow: "Supported stores, launchers & local folders",
      items: [
        { name: "Steam", detail: "Local cache, no API key" },
        { name: "Epic Games", detail: ".item manifests" },
        { name: "GOG Galaxy", detail: "Local metadata & DB" },
        { name: "Xbox / Game Pass", detail: "Appx + full catalog" },
        { name: "EA app / EA Play", detail: "Installed + subscription" },
        { name: "Ubisoft Connect", detail: "Library + Classics" },
        { name: "Battle.net", detail: "Registry detection" },
        { name: "Riot Games", detail: "Client & launch" },
        { name: "Lutris", detail: "Linux SQLite DB" },
        { name: "Custom folders", detail: "Local executables" }
      ]
    },
    features: {
      eyebrow: "Why Ludivo",
      title: "Built to fix what hurts in desktop launchers",
      subtitle:
        "Not another bloated wrapper: native Rust parsers, explicit per-store identity, and local-first storage you can inspect.",
      items: [
        {
          id: "evidence",
          badge: "Transparency",
          title: "Visible install confidence",
          description:
            "Instead of guessing 'installed', Ludivo lists every signal: store manifest, Windows registry, launcher report, and verified directory on disk."
        },
        {
          id: "filters",
          badge: "Discovery",
          title: "Filters built for tonight's session",
          description:
            "Filter instantly by Single-player, PvP, Online Co-op, Offline Co-op (same PC), Crossplay, controller support, and genre proportions."
        },
        {
          id: "dedupe",
          badge: "Identity",
          title: "Zero blind merges",
          description:
            "Identity keys are (provider, native_id), never fuzzy title strings. Sequels are vetoed automatically and you keep full merge/split control."
        },
        {
          id: "subs",
          badge: "Subscriptions",
          title: "PC Game Pass, EA Play & Ubisoft+",
          description:
            "Explore subscription catalogs inside Ludivo with genre & co-op filters, crossed automatically against games already in your library."
        },
        {
          id: "covers",
          badge: "Art & Time",
          title: "Local artwork cache & playtime",
          description:
            "Caches covers and heroes locally (Steam CDN, optional SteamGridDB, Wikidata for delisted games), imports Steam hours and tracks sessions."
        },
        {
          id: "rust",
          badge: "Architecture",
          title: "4.52 MiB Rust + SQLite",
          description:
            "No Electron, no heavy runtime. Fast native binary with a portable local SQLite database — no cloud lock-in and no login wall."
        }
      ]
    },
    video: {
      eyebrow: "In 29 seconds",
      title: "See Ludivo in action",
      subtitle:
        "A quick tour across the unified library, offline co-op filters, install evidence, and cross-store deduplication.",
      fallbackNote: "Ludivo v0.1.0 launch film (1920×1080)."
    },
    download: {
      eyebrow: "Direct download",
      title: "Install Ludivo v0.1.0 on Windows",
      subtitle:
        "Clean build compiled in GitHub Actions. Grab the recommended NSIS installer (.exe) or the MSI package.",
      winTitle: "Windows 10 / 11 (x64)",
      winReq: "64-bit architecture · Zero external runtimes · Clean uninstaller included",
      exeBtn: "Download installer (.exe)",
      exeMeta: "Ludivo_0.1.0_x64-setup.exe · 4.52 MiB · Recommended",
      msiBtn: "Download MSI (.msi)",
      msiMeta: "Ludivo_0.1.0_x64_en-US.msi · 6.32 MiB",
      shaTitle: "SHA-256 verification",
      copyBtn: "Copy hash",
      copiedBtn: "Copied",
      smartscreenTitle: "Windows SmartScreen note",
      smartscreenBody:
        "Since v0.1.0 is an indie release without a paid EV code-signing certificate yet, Windows may warn on first launch. Click «More info» → «Run anyway», or verify the SHA-256 above.",
      linuxTitle: "Linux (Tauri + local HTTP server)",
      linuxBadge: "Build from source",
      linuxBody:
        "The Rust core and local HTTP server run natively on Linux (including Lutris support). Packaged AppImage/.deb releases are planned next.",
      githubReleases: "View v0.1.0 on GitHub Releases"
    },
    footer: {
      tagline: "Ludivo — Unified PC game library.",
      privacy: "100% local · Stored in SQLite on your PC · No accounts, no telemetry.",
      releases: "GitHub Releases"
    }
  }
};
