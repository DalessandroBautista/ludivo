import type { Copy } from "./es";

export const de: Copy = {
  meta: {
    title: "Ludivo — Deine Spielebibliothek, alles an einem Ort",
    description:
      "Vereinheitlichte PC-Spielebibliothek. Bündelt Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot, Amazon und deine Ordner, mit Ludivo Play zum Spielen mit Controller. Kostenlos, lokal, ohne Konto.",
    ogTitle: "Ludivo — Deine Spielebibliothek, alles an einem Ort",
    ogDescription:
      "Steam, Epic, GOG, Game Pass, EA, Ubisoft, Battle.net, Riot, Amazon und deine Ordner in einer App. Mit Ludivo Play im Vollbild und mit Controller."
  },
  nav: {
    features: "Funktionen",
    play: "Ludivo Play",
    subscriptions: "Abos",
    download: "Download",
    faq: "FAQ",
    github: "GitHub",
    primaryLabel: "Hauptnavigation",
    mobileLabel: "Mobile Navigation",
    languageLabel: "Sprache",
    menuOpen: "Navigationsmenü öffnen",
    menuClose: "Navigationsmenü schließen",
    skipToContent: "Zum Hauptinhalt springen"
  },
  hero: {
    eyebrow: "Neu: Ludivo Play",
    titleLine1: "Alle deine",
    titleAccent: "PC-Spiele,",
    titleLine2: "vom Schreibtisch aufs Sofa.",
    subtitle:
      "Steam, Epic, Game Pass, EA, Ubisoft und mehr in einer Bibliothek. Mit Ludivo Play steuerst du sie im Vollbild mit dem Controller – am Fernseher, auf dem ROG Ally oder dem Steam Deck.",
    ctaWindows: "Für Windows herunterladen",
    ctaLinux: "Für Linux herunterladen",
    ctaVideo: "Video ansehen",
    ctaExplore: "Ludivo Play ansehen",
    ctaManual: "Downloads ansehen",
    storesLabel: "Läuft auf",
    screenshotNote: "Ludivo Play · Start",
    noAccountLabel: "ohne Konto",
    freeLabel: "Kostenlos",
    screenshotAlt: "Ludivo-Play-Startseite mit Hades im Fokus und den zuletzt gespielten Spielen",
    stickers: {
      evidence: "Installiert · Manifest geprüft",
      coop: "Offline-Koop",
      gamepass: "Game Pass · dein Tarif"
    }
  },
  stores: {
    eyebrow: "Kompatibel mit deinen Stores und Ordnern",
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
      { name: "Eigene Ordner" }
    ]
  },
  explore: {
    eyebrow: "Auf dem Desktop",
    title: "Deine Bibliothek nimmt Form an.",
    subtitle: "Wähle eine Ansicht und entdecke, was du mit all deinen Spielen an einem Ort machen kannst."
  },
  stats: {
    downloads: "Downloads",
    storesValue: 11,
    stores: "Stores & Quellen",
    accountsValue: 0,
    accounts: "Konten nötig",
    installerValue: "< 6 MiB",
    installer: "nativer Installer"
  },
  play: {
    eyebrow: "Neu in 0.5.0",
    title: "Ludivo Play: deine Bibliothek, bereit für den Controller",
    subtitle: "Ein Vollbildmodus zum Spielen vom Sofa aus. Er startet über den Play-Button auf dem Desktop und teilt Bibliothek, Favoriten und Stores.",
    tabsLabel: "Ansichten von Ludivo Play",
    tabs: {
      home: {
        label: "Start",
        caption: "Mach dort weiter, wo du aufgehört hast, und finde Spiele, die du noch nicht angefangen hast.",
        alt: "Ludivo-Play-Startseite mit Weiterspielen und noch nicht gespielten Spielen"
      },
      library: {
        label: "Bibliothek",
        caption: "Installiert, alle oder Favoriten, mit Genrefiltern und einer Auswahl für jeden Store.",
        alt: "Ludivo-Play-Bibliothek als Raster aus Covern"
      },
      subscriptions: {
        label: "Abos",
        caption: "Game Pass, EA Play und Ubisoft+ Classics, mit Filtern. Den Game-Pass-Plan wechselst du jederzeit.",
        alt: "PC-Game-Pass-Katalog in Ludivo Play"
      },
      search: {
        label: "Suchen",
        caption: "Bildschirmtastatur mit Controller-Kürzeln zum schnellen Tippen.",
        alt: "Bildschirmtastatur von Ludivo Play bei der Suche nach einem Spiel"
      }
    },
    legendLabel: "Controller-Tasten",
    padLabel: "Symbole",
    legend: {
      a: "Spielen",
      x: "Optionen",
      y: "Favorit",
      b: "Zurück"
    },
    features: [
      {
        title: "Xbox oder PlayStation",
        text: "Das Steuerkreuz bewegt den Fokus, LB/RB (L1/R1) wechseln den Bereich. Du wählst, ob Xbox- oder PlayStation-Tasten angezeigt werden."
      },
      {
        title: "Schnellmenü im Spiel",
        text: "Unter Windows hältst du Start + Select eine Sekunde gedrückt, um zu Ludivo zurückzukehren, das Spiel zu schließen oder die Lautstärke zu ändern."
      },
      {
        title: "Apps und Stores griffbereit",
        text: "Öffne Steam, Discord oder jedes Programm aus dem Menü, schick den PC in den Ruhezustand oder fahr ihn herunter und starte direkt in Play."
      },
      {
        title: "ROG Ally und Steam Deck",
        text: "Auf dem Ally nimmst du die Windows-Version, auf dem Deck das AppImage mit --play. Es ist die erste Version für Handhelds: Wenn etwas hakt, sag uns auf GitHub Bescheid."
      }
    ]
  },
  featureSections: {
    evidence: {
      eyebrow: "Transparente Erkennung",
      title: "Sichtbares Vertrauen bei jedem Spiel",
      description:
        "Statt «installiert» ohne Kontext zu behaupten, zeigt Ludivo jedes echte Signal: Store-Manifest, Windows-Registrierung, Launcher-Bericht und verifizierter Ordner auf der Festplatte.",
      bullets: [
        "Manifest, Registrierung und geprüfter Pfad auf der Festplatte",
        "Konfidenz-Score und exakter Startplan",
        "Keine Fehlalarme durch Restordner"
      ],
      alt: "Halo-Infinite-Eintrag in Ludivo mit 97 % Konfidenz und Installationsnachweisen"
    },
    filters: {
      eyebrow: "Filter für den Feierabend",
      title: "In Sekunden auswählen, was du spielst",
      description:
        "Filtere sofort nach Einzelspieler, PvP, Online-Koop, Offline-Koop (gleicher PC), Crossplay, Controller-Unterstützung und Genre-Anteilen.",
      bullets: [
        "Offline-Koop für denselben PC",
        "Crossplay und Controller-Support mit einem Klick",
        "Genres nach echter Spielanzahl gewichtet"
      ],
      alt: "Ludivo-Filterleiste mit Einzelspieler, Mehrspieler, Offline-Koop und Genres"
    },
    subscriptions: {
      eyebrow: "PC-Abos",
      title: "Dein Game Pass, abgeglichen mit deinem PC",
      description:
        "Durchstöbere den PC Game Pass für deinen Tarif (PC, Ultimate, Premium oder Essential), EA Play und Ubisoft+ Classics, abgeglichen mit dem, was du bereits installiert hast. «Installieren» öffnet den Spieleintrag im jeweiligen Launcher.",
      bullets: [
        "PC Game Pass nach Tarif, EA Play und Ubisoft+ Classics",
        "Direkt abgeglichen mit bereits Installiertem",
        "«Installieren» öffnet die offizielle Seite im Launcher"
      ],
      alt: "Durchstöberbarer PC-Game-Pass-Katalog, integriert in Ludivo"
    },
    duplicates: {
      eyebrow: "Dubletten-Kontrolle",
      title: "Keine blinden Zusammenführungen",
      description:
        "Die Identität ist (Anbieter, native ID), nie der lose Titel. Gruppiert Kopien über Stores hinweg mit automatischem Sequel-Veto und lässt dich manuell trennen oder zusammenführen. Getrennte Kopien bleiben auch nach dem Hinzufügen eines weiteren Stores getrennt.",
      bullets: [
        "Identität nach (Store, native ID), ohne Sequels zu vermischen",
        "Wähle die primäre Kopie mit einem Klick",
        "Manuelles Trennen und Zusammenführen jederzeit"
      ],
      alt: "Dubletten-Ansicht zwischen Stores in Ludivo mit Trenn-Aktionen"
    }
  },
  video: {
    eyebrow: "In Bewegung",
    title: "Sieh Ludivo in Aktion",
    subtitle: "Ein echter Rundgang durch Bibliothek, Filter, Installationsnachweise und Abos."
  },
  bento: {
    eyebrow: "Alles Weitere",
    title: "Schnell, lokal und unkompliziert",
    items: {
      rust: {
        title: "Unter 6 MiB: Rust + SQLite",
        description:
          "Kein Electron, keine schwergewichtige Laufzeit. Ein schnelles natives Binary in Rust + Tauri 2 mit portabler SQLite-Datenbank auf deinem Rechner.",
        tag: "Rust · Tauri 2 · SQLite"
      },
      privacy: {
        title: "100 % lokal, null Telemetrie",
        description:
          "Fragt nie nach Store-Konten oder Passwörtern. Deine Spiele bleiben auf deinem PC; verbunden wird nur für Cover, öffentliche Kataloge und Updates.",
        tag: "Ohne Konto · Ohne Tracking"
      },
      covers: {
        title: "Lokale Cover und Spielzeit",
        description:
          "Speichert Cover und Hintergründe lokal im Cache (Steam CDN, optional SteamGridDB, Wikidata für entfernte Titel), importiert Steam-Stunden ohne API-Key und misst Sitzungen.",
        tag: "Steam CDN · SteamGridDB · Wikidata"
      },
      launchers: {
        title: "Installation über den Launcher",
        description:
          "Spiele, die du nicht installiert hast, öffnen ihre Seite direkt in Steam, Epic, Xbox, EA app, Ubisoft Connect oder Battle.net.",
        tag: "steam:// · msxbox:// · uplay://"
      },
      updates: {
        title: "Aktualisiert sich selbst",
        description:
          "Wenn eine neue Version erscheint, meldet sich Ludivo beim Start und installiert sie mit einem Klick über die aktuelle – deine Bibliothek bleibt erhalten.",
        tag: "Auto-Update · 1 Klick"
      },
      linux: {
        title: "Linux und Steam Deck",
        description:
          "AppImage für x86_64, das Steam und Lutris erkennt, sich selbst aktualisiert und auf dem Steam Deck direkt in Ludivo Play startet.",
        tag: "AppImage · Steam Deck · Lutris"
      },
      languages: {
        title: "In 5 Sprachen",
        description:
          "App und Website sind für Español, English, Português (Brasil), Français und Deutsch ausgelegt.",
        tag: "ES · EN · PT · FR · DE"
      }
    }
  },
  downloadSection: {
    eyebrow: "Direkter Download",
    title: "Wähle dein System und spiel los",
    versionLabel: "Version",
    recommendedBadge: "Auf deinem Gerät erkannt",
    windows: {
      title: "Windows",
      subtitle: "Windows 10 / 11 · x64",
      exeLabel: ".exe-Installer",
      recommendedTag: "Empfohlen",
      msiLabel: ".msi-Paket",
      shaLabel: "SHA-256",
      copyHash: "SHA-256 kopieren",
      copied: "Kopiert",
      downloadExe: ".exe herunterladen",
      downloadMsi: ".msi herunterladen",
      smartscreenTitle: "Hinweis zu SmartScreen",
      smartscreenBody:
        "Da diese Version noch kein kostenpflichtiges EV-Codesign-Zertifikat trägt, kann Windows beim ersten Start einen Warnhinweis anzeigen. Klicke auf «Weitere Informationen» → «Trotzdem ausführen», oder prüfe den SHA-256 oben."
    },
    linux: {
      title: "Linux",
      subtitle: "x86_64 · Steam Deck · Steam & Lutris",
      appImageLabel: "AppImage",
      recommendedTag: "Selbstaktualisierend",
      shaLabel: "SHA-256",
      copyHash: "SHA-256 kopieren",
      copied: "Kopiert",
      downloadAppImage: "AppImage herunterladen",
      chmodLabel: "Ausführung im Terminal",
      linuxBody:
        "AppImage für x86_64, erkennt Steam und Lutris. Mach es ausführbar (chmod +x) und starte es; es aktualisiert sich auch selbst. Auf dem Steam Deck fügst du es mit der Startoption --play zu Steam hinzu."
    }
  },
  history: {
    eyebrow: "Verlauf",
    title: "Frühere Versionen",
    subtitle: "Gefällt dir eine Änderung nicht? Lade die gewünschte Version und installiere sie darüber: Bibliothek und Einstellungen bleiben erhalten.",
    updateNote: "Beim Start weist Ludivo auf eine neue Version hin, aktualisiert sich aber nie von selbst. Um den Hinweis abzuschalten, deaktiviere „Beim Start von Ludivo nach Updates suchen“ in den Einstellungen.",
    current: "Aktuell",
    loading: "Versionen werden geladen…",
    error: "Der Verlauf konnte nicht geladen werden.",
    allOnGithub: "Alle auf GitHub ansehen",
    showAll: "Alle anzeigen ({count})",
    showLess: "Weniger anzeigen",
    notes: "Änderungen",
    noNotes: "Keine Hinweise zu dieser Version."
  },
  faq: {
    eyebrow: "Häufige Fragen",
    title: "Fragen",
    items: [
      {
        q: "Ist es kostenlos?",
        a: "Ja. Ludivo ist kostenlos, ohne Käufe und ohne Werbung."
      },
      {
        q: "Brauche ich ein Konto?",
        a: "Nein. Ludivo liest, was bereits auf deinem PC installiert ist; es fragt nie nach Benutzername oder Passwort eines Stores."
      },
      {
        q: "Welche Daten verlassen meinen PC?",
        a: "Deine Bibliothek bleibt in einer lokalen SQLite-Datenbank. Ludivo verbindet sich nur, um Cover herunterzuladen, öffentliche Abo-Kataloge zu holen und nach Updates zu suchen."
      },
      {
        q: "Wie aktualisiert es sich?",
        a: "Die App prüft beim Start, ob eine neue Version verfügbar ist. Falls ja, zeigt sie eine Schaltfläche „Aktualisieren“ und installiert sie über die aktuelle – deine Bibliothek bleibt erhalten."
      },
      {
        q: "Warum zeigt Windows bei der Installation eine Warnung?",
        a: "Da diese Version noch kein kostenpflichtiges EV-Codesign-Zertifikat trägt, kann Windows beim ersten Start einen Warnhinweis anzeigen. Klicke auf «Weitere Informationen» → «Trotzdem ausführen», oder prüfe den SHA-256 oben."
      },
      {
        q: "Funktioniert es unter Linux?",
        a: "Ja. Es gibt ein AppImage für x86_64, das Steam und Lutris erkennt. Mach es ausführbar (chmod +x) und öffne es; es aktualisiert sich auch selbst."
      },
      {
        q: "Kann ich es mit Controller oder auf einem Handheld nutzen?",
        a: "Ja. Ludivo Play zeigt deine Bibliothek im Vollbild und lässt sich mit Xbox- oder PlayStation-Controllern bedienen. Auf dem ROG Ally und anderen Windows-Handhelds nimmst du den Windows-Installer. Auf dem Steam Deck fügst du das AppImage als Nicht-Steam-Spiel mit der Startoption --play zu Steam hinzu."
      },
      {
        q: "In welchen Sprachen ist es verfügbar?",
        a: "Ludivo und diese Website sind in Español, English, Português (Brasil), Français und Deutsch verfügbar."
      }
    ]
  },
  finalCta: {
    title: "Deine ganze Bibliothek, wieder unter deiner Kontrolle.",
    subtitle: "Kostenlos, unter 6 MiB und in Sekunden einsatzbereit.",
    ctaWindows: "Für Windows herunterladen",
    ctaLinux: "Für Linux herunterladen",
    secondaryLink: "Hashes & Optionen ansehen"
  },
  footer: {
    news: "Neuigkeiten",
    github: "GitHub",
    download: "Download",
    tagline: "Ludivo — Vereinheitlichte PC-Spielebibliothek.",
    privacy: "100 % lokal · SQLite auf deinem PC · Ohne Konto, ohne Telemetrie.",
    copyright: "© 2026 Ludivo",
    languageLabel: "Sprache"
  }
};
