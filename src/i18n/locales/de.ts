import type { Copy } from "./es";

export const de: Copy = {
  meta: {
    title: "Ludivo — Deine Spielebibliothek, alles an einem Ort",
    description:
      "Vereinheitlichte PC-Spielebibliothek in Rust und Tauri 2. Bündelt Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot und deine Ordner. Kostenlos, lokal und ohne Konto.",
    ogTitle: "Ludivo — Deine Spielebibliothek, alles an einem Ort",
    ogDescription:
      "Bündle Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot und deine Ordner in einer nativen Rust-App unter 5 MiB."
  },
  nav: {
    features: "Funktionen",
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
    eyebrow: "Deine Bibliothek, im Spiel",
    titleLine1: "Deine",
    titleAccent: "Spielebibliothek,",
    titleLine2: "alles an einem Ort.",
    subtitle:
      "Finde dein nächstes Spiel, filtere nach Koop und starte es direkt im ursprünglichen Launcher.",
    ctaWindows: "Für Windows herunterladen",
    ctaLinux: "Für Linux herunterladen",
    ctaVideo: "Video ansehen",
    ctaExplore: "App erkunden",
    ctaManual: "Downloads ansehen",
    storesLabel: "Steam, Epic Games, Xbox und EA",
    screenshotNote: "Alle deine Stores · Eine Bibliothek",
    noAccountLabel: "ohne Konto",
    freeLabel: "Kostenlos",
    screenshotAlt: "Ludivo-Startbildschirm mit zuletzt gespielten Spielen und der gesamten Bibliothek",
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
      { name: "Lutris" },
      { name: "Eigene Ordner" }
    ]
  },
  explore: {
    eyebrow: "Eine vertraute App",
    title: "Deine Bibliothek nimmt Form an.",
    subtitle: "Wähle eine Ansicht und entdecke, was du mit all deinen Spielen an einem Ort machen kannst."
  },
  stats: {
    downloads: "Downloads",
    storesValue: 10,
    stores: "Stores & Quellen",
    accountsValue: 0,
    accounts: "Konten nötig",
    installerValue: "< 5 MiB",
    installer: "nativer Installer"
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
        "Die Identität ist (Anbieter, native ID), nie der lose Titel. Gruppiert Kopien über Stores hinweg mit automatischem Sequel-Veto und lässt dich manuell trennen oder zusammenführen.",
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
        title: "Unter 5 MiB: Rust + SQLite",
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
        title: "Läuft auch unter Linux",
        description:
          "AppImage für x86_64, das deine Steam- und Lutris-Bibliotheken erkennt, mit integrierter automatischer Aktualisierung.",
        tag: "AppImage · Steam · Lutris"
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
      subtitle: "x86_64 · Steam & Lutris",
      appImageLabel: "AppImage",
      recommendedTag: "Selbstaktualisierend",
      shaLabel: "SHA-256",
      copyHash: "SHA-256 kopieren",
      copied: "Kopiert",
      downloadAppImage: "AppImage herunterladen",
      chmodLabel: "Ausführung im Terminal",
      linuxBody:
        "AppImage für x86_64, erkennt Steam und Lutris. Mach es ausführbar (chmod +x) und öffne es; es aktualisiert sich auch selbst."
    }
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
        q: "In welchen Sprachen ist es verfügbar?",
        a: "Ludivo und diese Website sind in Español, English, Português (Brasil), Français und Deutsch verfügbar."
      }
    ]
  },
  finalCta: {
    title: "Deine ganze Bibliothek, wieder unter deiner Kontrolle.",
    subtitle: "Kostenlos, unter 5 MiB und in Sekunden einsatzbereit.",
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
