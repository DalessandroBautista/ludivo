export const es = {
  meta: {
    title: "Ludivo — Tu biblioteca de PC, en un solo lugar",
    description:
      "Biblioteca unificada de juegos para PC. Junta Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot, Amazon y tus carpetas, con Ludivo Play para jugar con mando. Gratis, local y sin cuentas.",
    ogTitle: "Ludivo — Tu biblioteca de PC, en un solo lugar",
    ogDescription:
      "Steam, Epic, GOG, Game Pass, EA, Ubisoft, Battle.net, Riot, Amazon y tus carpetas en una sola app. Con Ludivo Play, a pantalla completa y con mando."
  },
  nav: {
    features: "Funciones",
    play: "Ludivo Play",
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
    eyebrow: "Nuevo: Ludivo Play",
    titleLine1: "Todos tus juegos",
    titleAccent: "de PC,",
    titleLine2: "del escritorio al sillón.",
    subtitle:
      "Steam, Epic, Game Pass, EA, Ubisoft y más en una sola biblioteca. Con Ludivo Play la usás a pantalla completa con el mando, en la tele, la ROG Ally o la Steam Deck.",
    ctaWindows: "Descargar para Windows",
    ctaLinux: "Descargar para Linux",
    ctaVideo: "Ver el video",
    ctaExplore: "Conocé Ludivo Play",
    ctaManual: "Ver descargas",
    storesLabel: "Funciona en",
    screenshotNote: "Ludivo Play · Inicio",
    noAccountLabel: "sin cuenta",
    freeLabel: "Gratis",
    screenshotAlt: "Inicio de Ludivo Play con Hades destacado y los juegos recientes",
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
      { name: "Amazon Games" },
      { name: "Lutris" },
      { name: "Carpetas propias" }
    ]
  },
  explore: {
    eyebrow: "En el escritorio",
    title: "Tu biblioteca toma forma.",
    subtitle: "Elegí una vista y descubrí lo que podés hacer con todo en un solo lugar."
  },
  stats: {
    downloads: "descargas",
    storesValue: 11,
    stores: "tiendas y fuentes",
    accountsValue: 0,
    accounts: "cuentas que crear",
    installerValue: "< 6 MiB",
    installer: "instalador nativo"
  },
  play: {
    eyebrow: "Nuevo en 0.5.0",
    title: "Ludivo Play: tu biblioteca, lista para el mando",
    subtitle: "Un modo a pantalla completa para jugar desde el sillón. Se abre con el botón Play del escritorio y comparte biblioteca, favoritos y tiendas.",
    tabsLabel: "Pantallas de Ludivo Play",
    tabs: {
      home: {
        label: "Inicio",
        caption: "Seguí con lo último que jugaste y encontrá lo que todavía no estrenaste.",
        alt: "Inicio de Ludivo Play con Seguir jugando y Sin estrenar"
      },
      library: {
        label: "Biblioteca",
        caption: "Instalados, todos o favoritos, con filtros por género y un selector para cada tienda.",
        alt: "Biblioteca de Ludivo Play en cuadrícula de portadas"
      },
      subscriptions: {
        label: "Suscripciones",
        caption: "Game Pass, EA Play y Ubisoft+ Classics, con filtros. Cambiás de plan de Game Pass cuando quieras.",
        alt: "Catálogo de PC Game Pass en Ludivo Play"
      },
      search: {
        label: "Buscar",
        caption: "Teclado en pantalla con atajos del mando para escribir rápido.",
        alt: "Teclado en pantalla de Ludivo Play buscando un juego"
      }
    },
    legendLabel: "Botones del mando",
    padLabel: "Símbolos",
    legend: {
      a: "Jugar",
      x: "Opciones",
      y: "Favorito",
      b: "Volver"
    },
    features: [
      {
        title: "Xbox o PlayStation",
        text: "La cruceta mueve el foco y LB/RB (L1/R1) cambian de sección. Elegís si ver los botones de Xbox o de PlayStation."
      },
      {
        title: "Menú rápido mientras jugás",
        text: "En Windows, mantené Start + Select un segundo para volver a Ludivo, cerrar el juego o cambiar el volumen."
      },
      {
        title: "Tus apps y tiendas a mano",
        text: "Abrí Steam, Discord o cualquier programa desde el menú, suspendé o apagá el equipo y elegí arrancar directo en Play."
      },
      {
        title: "ROG Ally y Steam Deck",
        text: "En la Ally usá la versión de Windows; en la Deck, el AppImage con --play. Es la primera versión para portátiles: si algo falla, contanos en GitHub."
      }
    ]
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
        "La identidad es (proveedor, id nativo), nunca el título suelto. Agrupa copias entre tiendas con veto automático de secuelas y te deja separar o fusionar a mano. Si separás dos copias, siguen separadas aunque agregues otra tienda.",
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
        title: "Menos de 6 MiB: Rust + SQLite",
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
        title: "Linux y Steam Deck",
        description:
          "AppImage para x86_64 que detecta Steam y Lutris, se actualiza solo y en la Steam Deck abre directo en Ludivo Play.",
        tag: "AppImage · Steam Deck · Lutris"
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
      subtitle: "x86_64 · Steam Deck · Steam y Lutris",
      appImageLabel: "AppImage",
      recommendedTag: "Auto-actualizable",
      shaLabel: "SHA-256",
      copyHash: "Copiar SHA-256",
      copied: "Copiado",
      downloadAppImage: "Descargar AppImage",
      chmodLabel: "Ejecución en terminal",
      linuxBody:
        "AppImage para x86_64, detecta Steam y Lutris. Dale permiso de ejecución (chmod +x) y abrilo; también se actualiza solo. En la Steam Deck, agregalo a Steam con el parámetro --play."
    }
  },
  history: {
    eyebrow: "Historial",
    title: "Versiones anteriores",
    subtitle: "¿No te gustó un cambio? Bajá la versión que prefieras e instalala encima: tu biblioteca y tus ajustes se conservan.",
    updateNote: "Al abrirla, Ludivo te avisa que hay una versión nueva, pero no se actualiza sola. Para que deje de avisar, apagá «Buscar actualizaciones al abrir Ludivo» en Ajustes.",
    current: "Actual",
    loading: "Cargando versiones…",
    error: "No se pudo cargar el historial.",
    allOnGithub: "Ver todas en GitHub",
    showAll: "Ver todas ({count})",
    showLess: "Ver menos",
    notes: "Cambios",
    noNotes: "Sin notas para esta versión."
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
        q: "¿Se puede usar con mando o en una portátil?",
        a: "Sí. Ludivo Play muestra tu biblioteca a pantalla completa y se maneja con mandos de Xbox o PlayStation. En la ROG Ally y otras portátiles con Windows usá el instalador de Windows. En la Steam Deck, agregá el AppImage a Steam como juego externo con el parámetro --play."
      },
      {
        q: "¿En qué idiomas está?",
        a: "Ludivo y esta web están disponibles en Español, English, Português (Brasil), Français y Deutsch."
      }
    ]
  },
  finalCta: {
    title: "Toda tu biblioteca, bajo tu control.",
    subtitle: "Gratis, en menos de 6 MiB y lista en segundos.",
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
