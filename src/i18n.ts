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
  title: string;
  description: string;
  keywords: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Copy {
  links: {
    news: string;
    github: string;
    download: string;
  };
  hero: {
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
  };
  download: {
    tabs: {
      windows: string;
      linux: string;
    };
    rows: {
      appImage: string;
      installer: string;
      msi: string;
      checksum: string;
    };
    downloadLabel: string;
    osLabel: string;
    copyHash: string;
    copied: string;
    smartscreenBody: string;
    linuxBody: string;
  };
  stats: {
    downloads: string;
    version: string;
    stores: string;
    accounts: string;
  };
  showcase: {
    title: string;
    prev: string;
    next: string;
    tabs: ScreenshotTab[];
  };
  video: {
    title: string;
  };
  features: {
    items: FeatureItem[];
  };
  stores: {
    eyebrow: string;
    items: { name: string }[];
  };
  faq: {
    title: string;
    items: FaqItem[];
  };
  footer: {
    tagline: string;
    privacy: string;
  };
}

export const INSTALLER_INFO = {
  version: "v0.2.1",
  exeName: "Ludivo_0.2.1_x64-setup.exe",
  exeSize: "4.86 MiB",
  exeSha256: "732c5ed11323ad344e01a23510550a21eea9358a2fda3809c95c38fbf5db41b5",
  msiName: "Ludivo_0.2.1_x64_en-US.msi",
  msiSize: "6.94 MiB",
  msiSha256: "9b946e83eed935d2661050e7b44a9df2e75d5ddc3fdf08a90f02a8c83bd47a1d",
  appImageName: "Ludivo_0.2.1_amd64.AppImage",
  appImageSize: "82.0 MiB",
  appImageSha256: "74472d2534c7af46801d9dd6092c1ff86bb31b093f56bc990157ab0b55806c44",
  githubRepoUrl: "https://github.com/DalessandroBautista/ludivo",
  githubReleasesUrl: "https://github.com/DalessandroBautista/ludivo/releases/tag/v0.2.1"
};

export const COPY: Record<Lang, Copy> = {
  es: {
    links: {
      news: "Novedades",
      github: "GitHub",
      download: "Descargar"
    },
    hero: {
      titleLine1: "Toda tu biblioteca de PC,",
      titleLine2: "por fin en un solo lugar.",
      subtitle:
        "Junta lo que tenés en Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot y tus propias carpetas. Te muestra qué está instalado y por qué lo sabe, sin cuentas ni telemetría."
    },
    download: {
      tabs: {
        windows: "Windows",
        linux: "Linux"
      },
      rows: {
        appImage: "AppImage",
        installer: "Instalador",
        msi: "MSI",
        checksum: "SHA-256"
      },
      downloadLabel: "Descargar",
      osLabel: "Sistema operativo",
      copyHash: "Copiar hash",
      copied: "Copiado",
      smartscreenBody:
        "Como esta versión aún no cuenta con firma digital paga (EV), Windows puede mostrar un aviso preventivo la primera vez. Hacé clic en «Más información» → «Ejecutar de todas formas», o verificá el SHA-256 de arriba.",
      linuxBody:
        "AppImage para x86_64, detecta Steam y Lutris. Dale permiso de ejecución (chmod +x) y abrilo; también se actualiza solo."
    },
    stats: {
      downloads: "descargas",
      version: "última versión",
      stores: "tiendas y fuentes",
      accounts: "cuentas que crear"
    },
    showcase: {
      title: "Interfaz real, cero promesas vacías",
      prev: "Captura anterior",
      next: "Captura siguiente",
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
          caption:
            "PC Game Pass según tu plan (PC, Ultimate, Premium o Essential), EA Play y Ubisoft+ Classics, cruzados con lo que ya instalaste. Instalar abre la ficha del juego en su launcher.",
          src: "/screenshots/05-subscriptions.png",
          alt: "Catálogo explorable de PC Game Pass integrado dentro de Ludivo"
        }
      ]
    },
    video: {
      title: "Mirá Ludivo en acción"
    },
    features: {
      items: [
        {
          id: "subs",
          title: "Suscripciones de PC",
          description:
            "Explorá PC Game Pass según tu plan, EA Play y Ubisoft+ Classics, con filtros por género y co-op, y mirá qué tenés instalado.",
          keywords: "Game Pass · EA Play · Ubisoft+"
        },
        {
          id: "filters",
          title: "Filtros pensados para jugar hoy",
          description:
            "Filtra al instante por Un jugador, PvP, Co-op online, Co-op offline (pantalla dividida / misma PC), Crossplay, soporte de joystick y géneros.",
          keywords: "Co-op offline · Crossplay · PvP"
        },
        {
          id: "evidence",
          title: "Confianza visible en cada juego",
          description:
            "En vez de decirte 'instalado' sin contexto, muestra cada señal real: manifiesto, registro de Windows, reporte del launcher y carpeta verificada en disco.",
          keywords: "manifest · registry · disk"
        },
        {
          id: "dedupe",
          title: "Cero fusiones a ciegas",
          description:
            "La identidad es (proveedor, id nativo), nunca el título suelto. Incluye veto automático de secuelas y revisión manual para fusionar o separar copias.",
          keywords: "provider:id · merge · split"
        },
        {
          id: "covers",
          title: "Carátulas locales y tiempo jugado",
          description:
            "Descarga portadas y fondos en caché local (Steam CDN, SteamGridDB opcional y Wikidata para títulos retirados), importa horas de Steam y mide sesiones.",
          keywords: "Steam CDN · SteamGridDB · Wikidata"
        },
        {
          id: "rust",
          title: "Menos de 5 MiB: Rust + SQLite",
          description:
            "Sin Electron ni runtime pesado. Un binario rápido con base SQLite local y portable: nada se sube a la nube y no te pide crear cuenta.",
          keywords: "Rust · Tauri 2 · SQLite"
        },
        {
          id: "updates",
          title: "Se actualiza sola",
          description:
            "Cuando sale una versión nueva, Ludivo te avisa y se instala sobre la que tenés con un clic. Sin volver a la web.",
          keywords: "auto-update · signed"
        },
        {
          id: "launchers",
          title: "Instalá desde su launcher",
          description:
            "Los juegos que no tenés instalados abren su ficha en Steam, Epic, la app de Xbox, EA app, Ubisoft Connect o Battle.net.",
          keywords: "steam:// · msxbox:// · uplay://"
        }
      ]
    },
    stores: {
      eyebrow: "Compatible con tus tiendas y carpetas",
      items: [
        { name: "Steam" },
        { name: "Epic Games" },
        { name: "GOG Galaxy" },
        { name: "Xbox / Game Pass" },
        { name: "EA app / EA Play" },
        { name: "Ubisoft Connect" },
        { name: "Battle.net" },
        { name: "Riot Games" },
        { name: "Lutris" },
        { name: "Carpetas propias" }
      ]
    },
    faq: {
      title: "Preguntas",
      items: [
        {
          q: "¿Es gratis?",
          a: "Sí. Ludivo es gratis y no tiene compras ni publicidad."
        },
        {
          q: "¿Necesito crear una cuenta?",
          a: "No. Ludivo lee lo que ya tenés instalado en tu PC; no pide usuario ni contraseña de ninguna tienda."
        },
        {
          q: "¿Qué datos salen de mi PC?",
          a: "Tu biblioteca queda en una base SQLite local. Ludivo sólo se conecta para bajar portadas, catálogos públicos de suscripciones y buscar actualizaciones."
        },
        {
          q: "¿Cómo se actualiza?",
          a: "La app revisa si hay una versión nueva al abrir. Si la hay, te muestra un botón Actualizar y la instala sobre la actual, conservando tu biblioteca."
        },
        {
          q: "¿Por qué Windows muestra un aviso al instalar?",
          a: "Como esta versión aún no cuenta con firma digital paga (EV), Windows puede mostrar un aviso preventivo la primera vez. Hacé clic en «Más información» → «Ejecutar de todas formas», o verificá el SHA-256 de arriba."
        },
        {
          q: "¿Funciona en Linux?",
          a: "Sí. Hay un AppImage para x86_64 que detecta Steam y Lutris. Dale permiso de ejecución (chmod +x) y abrilo; también se actualiza solo."
        }
      ]
    },
    footer: {
      tagline: "Ludivo — Biblioteca unificada de juegos para PC.",
      privacy: "100% local · SQLite en tu PC · Sin cuentas ni telemetría."
    }
  },
  en: {
    links: {
      news: "News",
      github: "GitHub",
      download: "Download"
    },
    hero: {
      titleLine1: "Your entire PC game library,",
      titleLine2: "finally in one place.",
      subtitle:
        "Brings together Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot and your own folders. Shows what is installed and why it knows, with no account or telemetry."
    },
    download: {
      tabs: {
        windows: "Windows",
        linux: "Linux"
      },
      rows: {
        appImage: "AppImage",
        installer: "Installer",
        msi: "MSI",
        checksum: "SHA-256"
      },
      downloadLabel: "Download",
      osLabel: "Operating system",
      copyHash: "Copy hash",
      copied: "Copied",
      smartscreenBody:
        "Since this release doesn't carry a paid EV code-signing certificate yet, Windows may warn on first launch. Click «More info» → «Run anyway», or verify the SHA-256 above.",
      linuxBody:
        "AppImage for x86_64, detects Steam and Lutris. Make it executable (chmod +x) and run it; it updates itself too."
    },
    stats: {
      downloads: "downloads",
      version: "latest version",
      stores: "stores & sources",
      accounts: "accounts needed"
    },
    showcase: {
      title: "Real app screens, zero mockups",
      prev: "Previous screenshot",
      next: "Next screenshot",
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
          caption:
            "PC Game Pass for your plan (PC, Ultimate, Premium or Essential), EA Play and Ubisoft+ Classics, matched against what you already installed. Install opens the game's page in its own launcher.",
          src: "/screenshots/05-subscriptions.png",
          alt: "Explorable PC Game Pass catalog integrated inside Ludivo"
        }
      ]
    },
    video: {
      title: "See Ludivo in action"
    },
    features: {
      items: [
        {
          id: "subs",
          title: "PC subscriptions",
          description:
            "Browse PC Game Pass for your plan, EA Play and Ubisoft+ Classics, filter by genre and co-op, and see what you already have.",
          keywords: "Game Pass · EA Play · Ubisoft+"
        },
        {
          id: "filters",
          title: "Filters built for tonight's session",
          description:
            "Filter instantly by Single-player, PvP, Online Co-op, Offline Co-op (same PC), Crossplay, controller support, and genre proportions.",
          keywords: "Co-op offline · Crossplay · PvP"
        },
        {
          id: "evidence",
          title: "Visible install confidence",
          description:
            "Instead of guessing 'installed', Ludivo lists every signal: store manifest, Windows registry, launcher report, and verified directory on disk.",
          keywords: "manifest · registry · disk"
        },
        {
          id: "dedupe",
          title: "Zero blind merges",
          description:
            "Identity keys are (provider, native_id), never fuzzy title strings. Sequels are vetoed automatically and you keep full merge/split control.",
          keywords: "provider:id · merge · split"
        },
        {
          id: "covers",
          title: "Local artwork cache & playtime",
          description:
            "Caches covers and heroes locally (Steam CDN, optional SteamGridDB, Wikidata for delisted games), imports Steam hours and tracks sessions.",
          keywords: "Steam CDN · SteamGridDB · Wikidata"
        },
        {
          id: "rust",
          title: "Under 5 MiB: Rust + SQLite",
          description:
            "No Electron, no heavy runtime. Fast native binary with a portable local SQLite database — no cloud lock-in and no login wall.",
          keywords: "Rust · Tauri 2 · SQLite"
        },
        {
          id: "updates",
          title: "Updates itself",
          description:
            "When a new version ships, Ludivo tells you and installs it over your current one in a click. No trip back to the website.",
          keywords: "auto-update · signed"
        },
        {
          id: "launchers",
          title: "Install from its launcher",
          description:
            "Games you haven't installed open their page in Steam, Epic, the Xbox app, EA app, Ubisoft Connect or Battle.net.",
          keywords: "steam:// · msxbox:// · uplay://"
        }
      ]
    },
    stores: {
      eyebrow: "Supported stores, launchers & local folders",
      items: [
        { name: "Steam" },
        { name: "Epic Games" },
        { name: "GOG Galaxy" },
        { name: "Xbox / Game Pass" },
        { name: "EA app / EA Play" },
        { name: "Ubisoft Connect" },
        { name: "Battle.net" },
        { name: "Riot Games" },
        { name: "Lutris" },
        { name: "Custom folders" }
      ]
    },
    faq: {
      title: "Questions",
      items: [
        {
          q: "Is it free?",
          a: "Yes. Ludivo is free, with no purchases or ads."
        },
        {
          q: "Do I need an account?",
          a: "No. Ludivo reads what's already installed on your PC; it never asks for any store's username or password."
        },
        {
          q: "What data leaves my PC?",
          a: "Your library stays in a local SQLite database. Ludivo only connects to download cover art, public subscription catalogs and to check for updates."
        },
        {
          q: "How does it update?",
          a: "The app checks for a new version on launch. If there is one, it shows an Update button and installs it over the current one, keeping your library."
        },
        {
          q: "Why does Windows show a warning when installing?",
          a: "Since this release doesn't carry a paid EV code-signing certificate yet, Windows may warn on first launch. Click «More info» → «Run anyway», or verify the SHA-256 above."
        },
        {
          q: "Does it work on Linux?",
          a: "Yes. There is an AppImage for x86_64 that detects Steam and Lutris. Make it executable (chmod +x) and run it; it updates itself too."
        }
      ]
    },
    footer: {
      tagline: "Ludivo — Unified PC game library.",
      privacy: "100% local · Stored in SQLite on your PC · No accounts, no telemetry."
    }
  }
};
