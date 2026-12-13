const en = {
  navigation: {
    primaryNav: "Primary navigation",
    features: "Features",
    subscriptions: "Subscriptions",
    download: "Download",
    questions: "FAQ",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    chooseLanguage: "Choose language",
    github: "View Ludivo on GitHub",
    home: "Go to Ludivo home"
  },
  accessibility: {
    skipToContent: "Skip to content",
    screenshot: "Ludivo home screen showing the unified game library",
    copyHash: "Copy SHA-256",
    copied: "Hash copied",
    copyFailed: "Could not copy the hash"
  },
  metadata: {
    title: "Ludivo — Your PC games, all in one place",
    description:
      "One unified library for your PC games. Bring stores and folders together, see install evidence, and keep your privacy.",
    ogTitle: "Ludivo — Your PC games, all in one place",
    ogDescription:
      "Your unified PC game library. No accounts or telemetry, with real install evidence."
  },
  links: {
    news: "Release notes",
    github: "GitHub",
    download: "Download"
  },
  hero: {
    eyebrow: "One library. Every game.",
    titleLine1: "Your entire PC game library,",
    titleLine2: "finally in one place.",
    subtitle:
      "Ludivo brings together Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot and your own folders. See what's installed and why it knows, with no accounts or telemetry.",
    downloadWindows: "Download for Windows",
    downloadLinux: "Download for Linux",
    watchVideo: "Watch the video",
    versionLabel: "Version",
    sizeLabel: "installer",
    freeLabel: "free",
    windowLabel: "Unified library",
    chips: {
      verified: "Installed · manifest verified",
      coop: "Offline co-op",
      subscription: "Game Pass · your plan"
    }
  },
  stores: {
    eyebrow: "Your games, wherever they come from",
    customFolders: "Custom folders"
  },
  stats: {
    eyebrow: "Everything connected. Nothing extra.",
    downloads: "downloads",
    stores: "stores & sources",
    accounts: "accounts needed",
    size: "Windows installer",
    storesValue: "10",
    accountsValue: "0",
    sizeValue: "< 5 MiB"
  },
  sections: {
    eyebrow: "Real app screens, zero mockups",
    items: [
      {
        id: "evidence",
        eyebrow: "01 / Transparency",
        title: "It doesn't guess what's installed. It shows you why.",
        description:
          "Every game page explains the signals it found: a manifest, Windows registry entry, launcher report or verified folder on disk. Confidence isn't a black box.",
        bullets: [
          "Visible evidence for every game",
          "Real status, not a guess",
          "Launch plan, right there"
        ],
        alt: "Halo Infinite details in Ludivo showing 97% confidence and install evidence"
      },
      {
        id: "filters",
        eyebrow: "02 / Find your next game",
        title: "Filters for who you play with and how.",
        description:
          "Filter your library by game mode, online or offline co-op, crossplay, controller support and genre. Find something to play on the same PC, without the guesswork.",
        bullets: [
          "Offline co-op and split-screen",
          "Crossplay, PvP and multiplayer",
          "Single-player, genres and controller support"
        ],
        alt: "Ludivo filter panel with offline co-op, crossplay and genre options"
      },
      {
        id: "subscriptions",
        eyebrow: "03 / Subscriptions",
        title: "Your catalog, matched to your plan.",
        description:
          "Explore PC Game Pass by plan (PC, Ultimate, Premium or Essential), EA Play and Ubisoft+ Classics. Match the catalog against games you already installed; Install opens the game in its launcher.",
        bullets: [
          "Game Pass, EA Play and Ubisoft+ Classics catalogs",
          "See what's installed and what isn't",
          "Install opens the game's launcher"
        ],
        alt: "Game subscription catalog integrated into Ludivo"
      },
      {
        id: "duplicates",
        eyebrow: "04 / A tidier library",
        title: "Copies grouped. Sequels kept apart.",
        description:
          "Ludivo identifies every game by store and native ID, not just its title. It groups cross-store copies, avoids mixing sequels and lets you review each match.",
        bullets: [
          "Carefully grouped cross-store duplicates",
          "Different sequels stay separate",
          "Manual control to merge or split"
        ],
        alt: "Ludivo view grouping duplicate copies of a game across different stores"
      }
    ]
  },
  video: {
    eyebrow: "Take a closer look",
    title: "See Ludivo in action",
    description: "A video walkthrough of the Ludivo library and its features."
  },
  bento: {
    eyebrow: "Lightweight by design",
    title: "Everything you need. Nothing in your way.",
    cards: [
      {
        id: "updates",
        title: "Updates itself",
        description:
          "It tells you when a new version is available and installs it over the current one, keeping your library."
      },
      {
        id: "launcher",
        title: "Every game opens in its launcher",
        description:
          "If a game isn't installed yet, Ludivo opens its page in Steam, Epic, Xbox, EA app, Ubisoft Connect or Battle.net."
      },
      {
        id: "artwork",
        title: "Local artwork and playtime",
        description:
          "Caches cover art locally (Steam CDN, optional SteamGridDB and Wikidata for delisted games), imports Steam playtime without an API key and tracks your sessions."
      },
      {
        id: "lightweight",
        title: "Rust + SQLite",
        description:
          "Rust + Tauri 2 with a local SQLite database: a native app, without Electron or a heavyweight runtime."
      },
      {
        id: "linux",
        title: "Linux, too",
        description:
          "An x86_64 AppImage that detects Steam and Lutris and updates itself."
      },
      {
        id: "privacy",
        title: "Your library stays yours",
        description:
          "All local. No accounts, no telemetry and no uploading your library to the cloud."
      },
      {
        id: "languages",
        title: "Five languages",
        description:
          "The interface is available in Spanish, English, Brazilian Portuguese, French and German."
      }
    ]
  },
  download: {
    eyebrow: "Free, direct download",
    title: "Choose your operating system.",
    subtitle: "No account. No third-party installers.",
    windowsTitle: "For Windows",
    linuxTitle: "For Linux",
    recommended: "Recommended",
    downloadLabel: "Download",
    checksumLabel: "SHA-256",
    copyHash: "Copy hash",
    copied: "Copied",
    installer: ".exe installer",
    msi: "MSI package",
    appImage: "AppImage",
    windowsNote:
      "The first time you install, SmartScreen may show a warning because this release does not have a paid EV code-signing certificate yet. Choose More info → Run anyway, or verify the SHA-256.",
    linuxNote:
      "For x86_64. Make it executable with chmod +x, then open it. It also detects Steam and Lutris."
  },
  faq: {
    title: "Frequently asked questions",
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
        a: "This release does not have a paid EV code-signing certificate yet, so Windows may show a warning the first time. Choose More info → Run anyway, or verify the SHA-256."
      },
      {
        q: "Does it work on Linux?",
        a: "Yes. There is an x86_64 AppImage that detects Steam and Lutris. Make it executable with chmod +x and run it; it updates itself too."
      },
      {
        q: "Which languages are available?",
        a: "The interface is available in Spanish, English, Brazilian Portuguese, French and German."
      }
    ]
  },
  cta: {
    title: "Your entire library, in one place.",
    subtitle: "Free. Lightweight. Yours.",
    downloadWindows: "Download for Windows",
    downloadLinux: "Download for Linux"
  },
  footer: {
    navigationLabel: "Footer navigation",
    tagline: "Ludivo — Unified PC game library.",
    privacy: "All local · SQLite on your PC · No accounts or telemetry.",
    copyright: "© 2026 Ludivo"
  }
} as const;

export default en;
