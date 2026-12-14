export const es = {
  meta: {
    title: "Ludivo — Tu biblioteca de PC, en un solo lugar",
    description:
      "Biblioteca unificada de juegos para PC en Rust y Tauri 2. Junta Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot y tus carpetas. Gratis, local y sin cuentas.",
    ogTitle: "Ludivo — Tu biblioteca de PC, en un solo lugar",
    ogDescription:
      "Junta Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot y tus carpetas en una sola app nativa de menos de 5 MiB en Rust."
  },
  nav: {
    features: "Funciones",
    subscriptions: "Suscripciones",
    download: "Descargar",
    faq: "Preguntas",
    github: "GitHub",
    primaryLabel: "Navegación principal",
    mobileLabel: "Navegación móvil",
    languageLabel: "Idioma",
    menuOpen: "Abrir menú de navegación",
    menuClose: "Cerrar menú de navegación",
    skipToContent: "Ir al contenido principal"
  },
  hero: {
    eyebrow: "Tu biblioteca, en juego",
    titleLine1: "Todas tus",
    titleAccent: "bibliotecas",
    titleLine2: "de juegos en un solo lugar.",
    subtitle:
      "Encontrá qué jugar, filtrá por cooperativo y abrí cada juego desde su launcher original.",
    ctaWindows: "Descargar para Windows",
    ctaLinux: "Descargar para Linux",
    ctaVideo: "Ver el video",
    ctaExplore: "Explorar la app",
    ctaManual: "Ver descargas",
    storesLabel: "Steam, Epic Games, Xbox y EA",
    screenshotNote: "Todas tus tiendas · Una biblioteca",
    noAccountLabel: "sin cuenta",
    freeLabel: "Gratis",
    screenshotAlt: "Pantalla de inicio de Ludivo mostrando juegos recientes y biblioteca completa",
    stickers: {
      evidence: "Instalado · manifiesto verificado",
      coop: "Co-op offline",
      gamepass: "Game Pass · tu plan"
    }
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
  explore: {
    eyebrow: "Una app que ya conocés",
    title: "Tu biblioteca toma forma.",
    subtitle: "Elegí una vista y descubrí lo que podés hacer con todo en un solo lugar."
  },
  stats: {
    downloads: "descargas",
    storesValue: 10,
    stores: "tiendas y fuentes",
    accountsValue: 0,
    accounts: "cuentas que crear",
    installerValue: "< 5 MiB",
    installer: "instalador nativo"
  },
  featureSections: {
    evidence: {
      eyebrow: "Transparencia de detección",
      title: "Confianza visible en cada juego",
      description:
        "En vez de decirte «instalado» sin contexto, muestra cada señal real: manifiesto de la tienda, registro de Windows, reporte del launcher y carpeta verificada en disco.",
      bullets: [
        "Manifiesto, registro y ruta verificada en disco",
        "Porcentaje de confianza y plan de lanzamiento exacto",
        "Sin falsos positivos de carpetas residuales"
      ],
      alt: "Ficha de Halo Infinite en Ludivo mostrando 97% de confianza y evidencias de instalación"
    },
    filters: {
      eyebrow: "Filtros pensados para hoy",
      title: "Elegí qué jugar en segundos",
      description:
        "Filtrá al instante por Un jugador, PvP, Co-op online, Co-op offline (pantalla dividida / misma PC), Crossplay, soporte de joystick y proporciones por género.",
      bullets: [
        "Co-op offline para jugar en la misma PC",
        "Crossplay y soporte de control en un clic",
        "Géneros con cantidad real de juegos"
      ],
      alt: "Panel de filtros de Ludivo con grupos de un jugador, multijugador, co-op offline y géneros"
    },
    subscriptions: {
      eyebrow: "Suscripciones de PC",
      title: "Tu Game Pass, cruzado con tu PC",
      description:
        "Explorá PC Game Pass según tu plan (PC, Ultimate, Premium o Essential), EA Play y Ubisoft+ Classics, cruzados con lo que ya instalaste. «Instalar» abre la ficha del juego en su launcher.",
      bullets: [
        "PC Game Pass por plan, EA Play y Ubisoft+ Classics",
        "Cruce directo con lo que ya tenés instalado",
        "«Instalar» abre la ficha oficial en su launcher"
      ],
      alt: "Catálogo explorable de PC Game Pass integrado dentro de Ludivo"
    },
    duplicates: {
      eyebrow: "Control de duplicados",
      title: "Cero fusiones a ciegas",
      description:
        "La identidad es (proveedor, id nativo), nunca el título suelto. Agrupa copias entre tiendas con veto automático de secuelas y te deja separar o fusionar a mano.",
      bullets: [
        "Identidad por (tienda, id nativo), sin mezclar secuelas",
        "Elegís qué copia es la principal con un clic",
        "Separación y fusión manual siempre disponibles"
      ],
      alt: "Vista de duplicados entre tiendas de Ludivo con controles de separación"
    }
  },
  video: {
    eyebrow: "En movimiento",
    title: "Mirá Ludivo en acción",
    subtitle: "Un recorrido real por la biblioteca, los filtros, la evidencia de instalación y las suscripciones."
  },
  bento: {
    eyebrow: "Todo lo demás",
    title: "Rápido, local y sin vueltas",
    items: {
      rust: {
        title: "Menos de 5 MiB: Rust + SQLite",
        description:
          "Sin Electron ni runtimes pesados. Un binario nativo en Rust + Tauri 2 con base SQLite portable en tu equipo.",
        tag: "Rust · Tauri 2 · SQLite"
      },
      privacy: {
        title: "100% local, cero telemetría",
        description:
          "No te pide crear cuenta ni contraseñas de tiendas. Tus juegos quedan en tu PC; solo se conecta para portadas, catálogos públicos y actualizaciones.",
        tag: "Sin cuentas · Sin tracking"
      },
      covers: {
        title: "Carátulas locales y horas jugadas",
        description:
          "Descarga portadas y fondos en caché local (Steam CDN, SteamGridDB opcional y Wikidata para retirados), importa horas de Steam sin API key y mide sesiones.",
        tag: "Steam CDN · SteamGridDB · Wikidata"
      },
      launchers: {
        title: "Instalá desde su launcher",
        description:
          "Los juegos que no tenés instalados abren su ficha directa en Steam, Epic, Xbox, EA app, Ubisoft Connect o Battle.net.",
        tag: "steam:// · msxbox:// · uplay://"
      },
      updates: {
        title: "Se actualiza sola",
        description:
          "Cuando sale una versión nueva, Ludivo te avisa al abrir y se instala sobre la actual con un clic, sin perder tu biblioteca.",
        tag: "Auto-update · 1 clic"
      },
      linux: {
        title: "También en Linux",
        description:
          "AppImage para x86_64 que detecta tus bibliotecas de Steam y Lutris, con actualización automática integrada.",
        tag: "AppImage · Steam · Lutris"
      },
      languages: {
        title: "En 5 idiomas",
        description:
          "Interfaz y sitio pensados para usar en Español, English, Português (Brasil), Français y Deutsch.",
        tag: "ES · EN · PT · FR · DE"
      }
    }
  },
  downloadSection: {
    eyebrow: "Descarga directa",
    title: "Elegí tu sistema y jugá",
    versionLabel: "Versión",
    recommendedBadge: "Detectado en tu equipo",
    windows: {
      title: "Windows",
      subtitle: "Windows 10 / 11 · x64",
      exeLabel: "Instalador .exe",
      recommendedTag: "Recomendado",
      msiLabel: "Paquete .msi",
      shaLabel: "SHA-256",
      copyHash: "Copiar SHA-256",
      copied: "Copiado",
      downloadExe: "Descargar .exe",
      downloadMsi: "Descargar .msi",
      smartscreenTitle: "Nota sobre SmartScreen",
      smartscreenBody:
        "Como esta versión aún no cuenta con firma digital paga (EV), Windows puede mostrar un aviso preventivo la primera vez. Hacé clic en «Más información» → «Ejecutar de todas formas», o verificá el SHA-256 de arriba."
    },
    linux: {
      title: "Linux",
      subtitle: "x86_64 · Steam y Lutris",
      appImageLabel: "AppImage",
      recommendedTag: "Auto-actualizable",
      shaLabel: "SHA-256",
      copyHash: "Copiar SHA-256",
      copied: "Copiado",
      downloadAppImage: "Descargar AppImage",
      chmodLabel: "Ejecución en terminal",
      linuxBody:
        "AppImage para x86_64, detecta Steam y Lutris. Dale permiso de ejecución (chmod +x) y abrilo; también se actualiza solo."
    }
  },
  faq: {
    eyebrow: "Dudas comunes",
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
      },
      {
        q: "¿En qué idiomas está?",
        a: "Ludivo y esta web están disponibles en Español, English, Português (Brasil), Français y Deutsch."
      }
    ]
  },
  finalCta: {
    title: "Toda tu biblioteca, bajo tu control.",
    subtitle: "Gratis, en menos de 5 MiB y lista en segundos.",
    ctaWindows: "Descargar para Windows",
    ctaLinux: "Descargar para Linux",
    secondaryLink: "Ver hashes y opciones"
  },
  footer: {
    news: "Novedades",
    github: "GitHub",
    download: "Descargar",
    tagline: "Ludivo — Biblioteca unificada de juegos para PC.",
    privacy: "100% local · SQLite en tu PC · Sin cuentas ni telemetría.",
    copyright: "© 2026 Ludivo",
    languageLabel: "Idioma"
  }
};

type WidenLiteral<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer U)[]
        ? WidenLiteral<U>[]
        : T extends object
          ? { [K in keyof T]: WidenLiteral<T[K]> }
          : T;

export type Copy = WidenLiteral<typeof es>;
export type DeepPartial<T> = T extends (infer U)[]
  ? DeepPartial<U>[]
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T;
