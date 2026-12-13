const es = {
  navigation: {
    primaryNav: "Navegación principal",
    features: "Funciones",
    subscriptions: "Suscripciones",
    download: "Descargar",
    questions: "Preguntas",
    openMenu: "Abrir menú de navegación",
    closeMenu: "Cerrar menú de navegación",
    chooseLanguage: "Elegir idioma",
    github: "Ver Ludivo en GitHub",
    home: "Ir al inicio de Ludivo"
  },
  accessibility: {
    skipToContent: "Saltar al contenido",
    screenshot: "Pantalla de inicio de Ludivo con la biblioteca unificada de juegos",
    copyHash: "Copiar SHA-256",
    copied: "Hash copiado",
    copyFailed: "No se pudo copiar el hash"
  },
  metadata: {
    title: "Ludivo — Todos tus juegos de PC, en un solo lugar",
    description:
      "Una biblioteca unificada para tus juegos de PC. Reúne tus tiendas y carpetas, muestra evidencia de instalación y respeta tu privacidad.",
    ogTitle: "Ludivo — Todos tus juegos de PC, en un solo lugar",
    ogDescription:
      "Tu biblioteca de PC, unificada. Sin cuentas ni telemetría; con evidencia real de instalación."
  },
  links: {
    news: "Novedades",
    github: "GitHub",
    download: "Descargar"
  },
  hero: {
    eyebrow: "Una biblioteca. Todos tus juegos.",
    titleLine1: "Toda tu biblioteca de PC,",
    titleLine2: "por fin en un solo lugar.",
    subtitle:
      "Ludivo reúne Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot y tus propias carpetas. Ves qué está instalado y por qué lo sabe, sin cuentas ni telemetría.",
    downloadWindows: "Descargar para Windows",
    downloadLinux: "Descargar para Linux",
    watchVideo: "Ver el video",
    versionLabel: "Versión",
    sizeLabel: "instalador",
    freeLabel: "gratis",
    windowLabel: "Biblioteca unificada",
    chips: {
      verified: "Instalado · manifiesto verificado",
      coop: "Co-op offline",
      subscription: "Game Pass · tu plan"
    }
  },
  stores: {
    eyebrow: "Tus juegos, vengan de donde vengan",
    customFolders: "Carpetas propias"
  },
  stats: {
    eyebrow: "Todo conectado. Nada de más.",
    downloads: "descargas",
    stores: "tiendas y fuentes",
    accounts: "cuentas que crear",
    size: "instalador Windows",
    storesValue: "10",
    accountsValue: "0",
    sizeValue: "< 5 MiB"
  },
  sections: {
    eyebrow: "Capturas reales, cero promesas vacías",
    items: [
      {
        id: "evidence",
        eyebrow: "01 / Transparencia",
        title: "No adivina si está instalado. Te muestra por qué.",
        description:
          "Cada ficha explica qué señales encontró: manifiesto, registro de Windows, reporte del launcher o carpeta verificada en disco. La confianza no es una caja negra.",
        bullets: [
          "Evidencia visible para cada juego",
          "Estado real, no una suposición",
          "Plan de lanzamiento a la vista"
        ],
        alt: "Ficha de Halo Infinite en Ludivo con 97 % de confianza y evidencia de instalación"
      },
      {
        id: "filters",
        eyebrow: "02 / Encontrá tu próxima partida",
        title: "Filtros para elegir con quién y cómo jugar.",
        description:
          "Filtrá tu biblioteca por modo de juego, co-op online u offline, crossplay, joystick y géneros. Encontrá algo para jugar en la misma PC, sin vueltas.",
        bullets: [
          "Co-op offline y pantalla dividida",
          "Crossplay, PvP y multijugador",
          "Un jugador, géneros y soporte de joystick"
        ],
        alt: "Panel de filtros de Ludivo con opciones de co-op offline, crossplay y géneros"
      },
      {
        id: "subscriptions",
        eyebrow: "03 / Suscripciones",
        title: "Tu catálogo, según el plan que tenés.",
        description:
          "Explorá PC Game Pass según tu plan (PC, Ultimate, Premium o Essential), EA Play y Ubisoft+ Classics. Cruzá el catálogo con lo que ya instalaste; «Instalar» abre el juego en su launcher.",
        bullets: [
          "Catálogos de Game Pass, EA Play y Ubisoft+ Classics",
          "Distinguí lo instalado de lo que todavía no está",
          "El botón «Instalar» abre su launcher"
        ],
        alt: "Catálogo de suscripciones de juegos integrado en Ludivo"
      },
      {
        id: "duplicates",
        eyebrow: "04 / Una biblioteca limpia",
        title: "Copias agrupadas. Secuelas, separadas.",
        description:
          "Ludivo identifica cada juego por tienda e ID nativo, no sólo por el título. Agrupa copias entre tiendas, evita mezclar secuelas y te deja revisar cada caso.",
        bullets: [
          "Duplicados entre tiendas, agrupados con cuidado",
          "Secuelas distintas, siempre separadas",
          "Control manual para fusionar o separar"
        ],
        alt: "Vista de Ludivo que agrupa duplicados de un juego entre distintas tiendas"
      }
    ]
  },
  video: {
    eyebrow: "Una mirada de cerca",
    title: "Mirá Ludivo en acción",
    description: "Recorrido en video por la biblioteca y las funciones de Ludivo."
  },
  bento: {
    eyebrow: "Liviana por diseño",
    title: "Todo lo que necesitás. Nada que te estorbe.",
    cards: [
      {
        id: "updates",
        title: "Se actualiza sola",
        description:
          "Te avisa cuando hay una versión nueva y la instala sobre la actual, conservando tu biblioteca."
      },
      {
        id: "launcher",
        title: "Cada juego abre desde su launcher",
        description:
          "Si todavía no está instalado, Ludivo abre su ficha en Steam, Epic, Xbox, EA app, Ubisoft Connect o Battle.net."
      },
      {
        id: "artwork",
        title: "Carátulas locales y horas jugadas",
        description:
          "Guarda carátulas en caché local (Steam CDN, SteamGridDB opcional y Wikidata para títulos retirados), importa horas de Steam sin API key y mide tus sesiones."
      },
      {
        id: "lightweight",
        title: "Rust + SQLite",
        description:
          "Rust + Tauri 2 y una base SQLite local: una app nativa sin Electron ni un runtime pesado."
      },
      {
        id: "linux",
        title: "También en Linux",
        description:
          "AppImage para x86_64; detecta Steam y Lutris, y se actualiza sola."
      },
      {
        id: "privacy",
        title: "Tu biblioteca se queda con vos",
        description:
          "Todo local. Sin cuentas, sin telemetría y sin subir tu biblioteca a la nube."
      },
      {
        id: "languages",
        title: "En cinco idiomas",
        description:
          "Interfaz disponible en español, inglés, portugués de Brasil, francés y alemán."
      }
    ]
  },
  download: {
    eyebrow: "Descarga directa y gratuita",
    title: "Elegí tu sistema operativo.",
    subtitle: "Sin cuenta. Sin instaladores de terceros.",
    windowsTitle: "Para Windows",
    linuxTitle: "Para Linux",
    recommended: "Recomendado",
    downloadLabel: "Descargar",
    checksumLabel: "SHA-256",
    copyHash: "Copiar hash",
    copied: "Copiado",
    installer: "Instalador .exe",
    msi: "Paquete MSI",
    appImage: "AppImage",
    windowsNote:
      "La primera vez, SmartScreen puede mostrar un aviso porque esta versión todavía no tiene firma digital paga (EV). Podés elegir «Más información» → «Ejecutar de todas formas» o verificar el SHA-256.",
    linuxNote:
      "Para x86_64. Dale permiso de ejecución con chmod +x y abrilo. También detecta Steam y Lutris."
  },
  faq: {
    title: "Preguntas frecuentes",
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
        a: "Esta versión todavía no tiene firma digital paga (EV), así que Windows puede mostrar un aviso preventivo la primera vez. Elegí «Más información» → «Ejecutar de todas formas», o verificá el SHA-256."
      },
      {
        q: "¿Funciona en Linux?",
        a: "Sí. Hay un AppImage para x86_64 que detecta Steam y Lutris. Dale permiso de ejecución con chmod +x y abrilo; también se actualiza solo."
      },
      {
        q: "¿En qué idiomas está?",
        a: "La interfaz está disponible en español, inglés, portugués de Brasil, francés y alemán."
      }
    ]
  },
  cta: {
    title: "Tu biblioteca completa, en un solo lugar.",
    subtitle: "Gratis. Liviana. Tuya.",
    downloadWindows: "Descargar para Windows",
    downloadLinux: "Descargar para Linux"
  },
  footer: {
    navigationLabel: "Navegación del pie de página",
    tagline: "Ludivo — Biblioteca unificada de juegos para PC.",
    privacy: "Todo local · SQLite en tu PC · Sin cuentas ni telemetría.",
    copyright: "© 2026 Ludivo"
  }
} as const;

export default es;
