import type { Copy } from "./es";

export const en: Copy = {
  meta: {
    title: "Ludivo — Your PC game library, all in one place",
    description:
      "Unified PC game library. Combines Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot, Amazon and local folders, with Ludivo Play for controller gaming. Free, local, no account.",
    ogTitle: "Ludivo — Your PC game library, all in one place",
    ogDescription:
      "Steam, Epic, GOG, Game Pass, EA, Ubisoft, Battle.net, Riot, Amazon & local folders in one app. With Ludivo Play, full screen and controller-ready."
  },
  nav: {
    features: "Features",
    play: "Ludivo Play",
    subscriptions: "Subscriptions",
    download: "Download",
    faq: "FAQ",
    github: "GitHub",
    primaryLabel: "Primary navigation",
    mobileLabel: "Mobile navigation",
    languageLabel: "Language",
    menuOpen: "Open navigation menu",
    menuClose: "Close navigation menu",
    skipToContent: "Skip to main content"
  },
  hero: {
    eyebrow: "New: Ludivo Play",
    titleLine1: "All your",
    titleAccent: "PC games,",
    titleLine2: "from desk to couch.",
    subtitle:
      "Steam, Epic, Game Pass, EA, Ubisoft and more in one library. With Ludivo Play you browse it full screen with a controller, on your TV, ROG Ally or Steam Deck.",
    ctaWindows: "Download for Windows",
    ctaLinux: "Download for Linux",
    ctaVideo: "Watch the video",
    ctaExplore: "Meet Ludivo Play",
    ctaManual: "View downloads",
    storesLabel: "Runs on",
    screenshotNote: "Ludivo Play · Home",
    noAccountLabel: "no account",
    freeLabel: "Free",
    screenshotAlt: "Ludivo Play home with Hades highlighted and recent games",
    stickers: {
      evidence: "Installed · verified manifest",
      coop: "Offline co-op",
      gamepass: "Game Pass · your plan"
    }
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
      { name: "Amazon Games" },
      { name: "Lutris" },
      { name: "Custom folders" }
    ]
  },
  explore: {
    eyebrow: "On the desktop",
    title: "Your library takes shape.",
    subtitle: "Pick a view to see what you can do with all your games in one place."
  },
  stats: {
    downloads: "downloads",
    storesValue: 11,
    stores: "stores & sources",
    accountsValue: 0,
    accounts: "accounts needed",
    installerValue: "< 6 MiB",
    installer: "native installer"
  },
  play: {
    eyebrow: "New in 0.5.0",
    title: "Ludivo Play: your library, controller-ready",
    subtitle: "A full-screen mode for playing from the couch. Open it with the Play button on the desktop; it shares your library, favorites and stores.",
    tabsLabel: "Ludivo Play screens",
    tabs: {
      home: {
        label: "Home",
        caption: "Pick up where you left off and find the games you haven't started yet.",
        alt: "Ludivo Play home with Continue playing and Not started yet"
      },
      library: {
        label: "Library",
        caption: "Installed, all or favorites, with genre filters and a picker for every store.",
        alt: "Ludivo Play library as a grid of covers"
      },
      subscriptions: {
        label: "Subscriptions",
        caption: "Game Pass, EA Play and Ubisoft+ Classics, with filters. Switch your Game Pass plan any time.",
        alt: "PC Game Pass catalog in Ludivo Play"
      },
      search: {
        label: "Search",
        caption: "An on-screen keyboard with controller shortcuts for fast typing.",
        alt: "Ludivo Play on-screen keyboard searching for a game"
      }
    },
    legendLabel: "Controller buttons",
    padLabel: "Symbols",
    legend: {
      a: "Play",
      x: "Options",
      y: "Favorite",
      b: "Back"
    },
    features: [
      {
        title: "Xbox or PlayStation",
        text: "The D-pad moves focus and LB/RB (L1/R1) switch sections. Choose whether to see Xbox or PlayStation buttons."
      },
      {
        title: "Quick menu while you play",
        text: "On Windows, hold Start + Select for a second to return to Ludivo, close the game or change the volume."
      },
      {
        title: "Your apps and stores at hand",
        text: "Open Steam, Discord or any program from the menu, sleep or shut down your PC, and choose to start straight into Play."
      },
      {
        title: "ROG Ally and Steam Deck",
        text: "On the Ally, use the Windows version; on the Deck, the AppImage with --play. This is the first handheld release: if something breaks, tell us on GitHub."
      }
    ]
  },
  featureSections: {
    evidence: {
      eyebrow: "Detection transparency",
      title: "Visible install confidence",
      description:
        "Instead of guessing «installed» without context, Ludivo lists every real signal: store manifest, Windows registry, launcher report, and verified directory on disk.",
      bullets: [
        "Manifest, registry & verified disk path",
        "Confidence score & exact launch plan",
        "No false positives from leftover folders"
      ],
      alt: "Halo Infinite detail view in Ludivo showing 97% confidence and detection evidence"
    },
    filters: {
      eyebrow: "Filters built for tonight",
      title: "Pick what to play in seconds",
      description:
        "Filter instantly by Single-player, PvP, Online Co-op, Offline Co-op (same PC), Crossplay, controller support, and genre proportions.",
      bullets: [
        "Offline co-op for same-PC split-screen",
        "Crossplay & controller support in one click",
        "Genres weighted by real game counts"
      ],
      alt: "Ludivo filter panel showing single-player, multiplayer, offline co-op and genre bars"
    },
    subscriptions: {
      eyebrow: "PC subscriptions",
      title: "Game Pass, matched to your PC",
      description:
        "Browse PC Game Pass for your plan (PC, Ultimate, Premium or Essential), EA Play and Ubisoft+ Classics, matched against what you already installed. «Install» opens the game's page in its own launcher.",
      bullets: [
        "PC Game Pass by tier, EA Play & Ubisoft+ Classics",
        "Cross-checked with what's already installed",
        "«Install» opens the official store page in its launcher"
      ],
      alt: "Explorable PC Game Pass catalog integrated inside Ludivo"
    },
    duplicates: {
      eyebrow: "Cross-store dedupe",
      title: "Zero blind merges",
      description:
        "Identity keys are (provider, native_id), never fuzzy title strings. Groups cross-store copies safely with automatic sequel veto and manual merge or split overrides. Copies you split stay separate when you add another store.",
      bullets: [
        "Keyed on (provider, native_id), never merges sequels",
        "Pick the primary copy in one click",
        "Manual split and merge controls anytime"
      ],
      alt: "Ludivo cross-store duplicates view with manual split actions"
    }
  },
  video: {
    eyebrow: "In motion",
    title: "See Ludivo in action",
    subtitle: "A quick look at the unified library, co-op filters, install evidence, and subscriptions."
  },
  bento: {
    eyebrow: "Everything else",
    title: "Fast, local, out of your way",
    items: {
      rust: {
        title: "Under 6 MiB: Rust + SQLite",
        description:
          "No Electron, no heavy runtime. A fast native Rust + Tauri 2 binary with a portable local SQLite database.",
        tag: "Rust · Tauri 2 · SQLite"
      },
      privacy: {
        title: "100% local, zero telemetry",
        description:
          "Never asks for store logins or passwords. Your library stays on your PC; it only connects for cover art, public catalogs and updates.",
        tag: "No accounts · No tracking"
      },
      covers: {
        title: "Local artwork cache & playtime",
        description:
          "Caches covers and heroes locally (Steam CDN, optional SteamGridDB, Wikidata for delisted titles), imports Steam hours without an API key and tracks sessions.",
        tag: "Steam CDN · SteamGridDB · Wikidata"
      },
      launchers: {
        title: "Install from its launcher",
        description:
          "Games you haven't installed open their page directly in Steam, Epic, Xbox, EA app, Ubisoft Connect or Battle.net.",
        tag: "steam:// · msxbox:// · uplay://"
      },
      updates: {
        title: "Updates itself",
        description:
          "When a new version ships, Ludivo notifies you on launch and installs it over your current one in a click, keeping your library intact.",
        tag: "Auto-update · 1 click"
      },
      linux: {
        title: "Linux and Steam Deck",
        description:
          "AppImage for x86_64 that detects Steam and Lutris, updates itself and opens straight into Ludivo Play on Steam Deck.",
        tag: "AppImage · Steam Deck · Lutris"
      },
      languages: {
        title: "In 5 languages",
        description:
          "App and website built for Español, English, Português (Brasil), Français and Deutsch.",
        tag: "ES · EN · PT · FR · DE"
      }
    }
  },
  downloadSection: {
    eyebrow: "Direct download",
    title: "Pick your OS and play",
    versionLabel: "Version",
    recommendedBadge: "Detected on your device",
    windows: {
      title: "Windows",
      subtitle: "Windows 10 / 11 · x64",
      exeLabel: ".exe Installer",
      recommendedTag: "Recommended",
      msiLabel: ".msi Package",
      shaLabel: "SHA-256",
      copyHash: "Copy SHA-256",
      copied: "Copied",
      downloadExe: "Download .exe",
      downloadMsi: "Download .msi",
      smartscreenTitle: "SmartScreen note",
      smartscreenBody:
        "Since this release doesn't carry a paid EV code-signing certificate yet, Windows may warn on first launch. Click «More info» → «Run anyway», or verify the SHA-256 above."
    },
    linux: {
      title: "Linux",
      subtitle: "x86_64 · Steam Deck · Steam & Lutris",
      appImageLabel: "AppImage",
      recommendedTag: "Self-updating",
      shaLabel: "SHA-256",
      copyHash: "Copy SHA-256",
      copied: "Copied",
      downloadAppImage: "Download AppImage",
      chmodLabel: "Run in terminal",
      linuxBody:
        "AppImage for x86_64, detects Steam and Lutris. Make it executable (chmod +x) and run it; it updates itself too. On Steam Deck, add it to Steam with the --play launch option."
    }
  },
  history: {
    eyebrow: "History",
    title: "Previous versions",
    subtitle: "Didn't like a change? Download the version you prefer and install it over the current one: your library and settings stay.",
    updateNote: "When it opens, Ludivo tells you a new version is out, but it never updates on its own. To stop the notice, turn off “Check for updates when Ludivo opens” in Settings.",
    current: "Current",
    loading: "Loading versions…",
    error: "Couldn't load the history.",
    allOnGithub: "See all on GitHub",
    showAll: "Show all ({count})",
    showLess: "Show less",
    notes: "Changes",
    noNotes: "No notes for this version."
  },
  faq: {
    eyebrow: "Common questions",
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
      },
      {
        q: "Can I use it with a controller or on a handheld?",
        a: "Yes. Ludivo Play shows your library full screen and works with Xbox or PlayStation controllers. On ROG Ally and other Windows handhelds, use the Windows installer. On Steam Deck, add the AppImage to Steam as a non-Steam game with the --play launch option."
      },
      {
        q: "Which languages is it available in?",
        a: "Ludivo and this website are available in Español, English, Português (Brasil), Français, and Deutsch."
      }
    ]
  },
  finalCta: {
    title: "Your whole library, back under control.",
    subtitle: "Free, under 6 MiB, and ready in seconds.",
    ctaWindows: "Download for Windows",
    ctaLinux: "Download for Linux",
    secondaryLink: "View hashes & options"
  },
  footer: {
    news: "News",
    github: "GitHub",
    download: "Download",
    tagline: "Ludivo — Unified PC game library.",
    privacy: "100% local · Stored in SQLite on your PC · No accounts, no telemetry.",
    copyright: "© 2026 Ludivo",
    languageLabel: "Language"
  }
};
