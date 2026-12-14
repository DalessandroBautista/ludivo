import type { Copy } from "./es";

export const fr: Copy = {
  meta: {
    title: "Ludivo — Votre bibliothèque PC, au même endroit",
    description:
      "Bibliothèque PC unifiée en Rust et Tauri 2. Rassemble Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot et vos dossiers. Gratuite, locale et sans compte.",
    ogTitle: "Ludivo — Votre bibliothèque PC, au même endroit",
    ogDescription:
      "Rassemblez Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot et vos dossiers dans une seule app native en Rust de moins de 5 MiB."
  },
  nav: {
    features: "Fonctionnalités",
    subscriptions: "Abonnements",
    download: "Télécharger",
    faq: "FAQ",
    github: "GitHub",
    primaryLabel: "Navigation principale",
    mobileLabel: "Navigation mobile",
    languageLabel: "Langue",
    menuOpen: "Ouvrir le menu de navigation",
    menuClose: "Fermer le menu de navigation",
    skipToContent: "Aller au contenu principal"
  },
  hero: {
    eyebrow: "Votre bibliothèque, en jeu",
    titleLine1: "Votre",
    titleAccent: "bibliothèque",
    titleLine2: "de jeux PC, au même endroit.",
    subtitle:
      "Trouvez quoi jouer, filtrez les jeux coop et lancez-les depuis leur launcher d'origine.",
    ctaWindows: "Télécharger pour Windows",
    ctaLinux: "Télécharger pour Linux",
    ctaVideo: "Voir la vidéo",
    ctaExplore: "Explorer l'application",
    ctaManual: "Voir les téléchargements",
    storesLabel: "Steam, Epic Games, Xbox et EA",
    screenshotNote: "Toutes vos boutiques · Une bibliothèque",
    noAccountLabel: "sans compte",
    freeLabel: "Gratuit",
    screenshotAlt: "Écran d'accueil de Ludivo montrant les jeux récents et toute la bibliothèque",
    stickers: {
      evidence: "Installé · manifeste vérifié",
      coop: "Co-op local",
      gamepass: "Game Pass · votre offre"
    }
  },
  stores: {
    eyebrow: "Compatible avec vos boutiques et dossiers",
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
      { name: "Dossiers personnels" }
    ]
  },
  explore: {
    eyebrow: "Une app familière",
    title: "Votre bibliothèque prend forme.",
    subtitle: "Choisissez une vue et découvrez ce que vous pouvez faire avec tous vos jeux au même endroit."
  },
  stats: {
    downloads: "téléchargements",
    storesValue: 10,
    stores: "boutiques et sources",
    accountsValue: 0,
    accounts: "compte à créer",
    installerValue: "< 5 MiB",
    installer: "installateur natif"
  },
  featureSections: {
    evidence: {
      eyebrow: "Transparence de la détection",
      title: "Une confiance visible sur chaque jeu",
      description:
        "Au lieu de dire « installé » sans contexte, Ludivo affiche chaque signal réel : manifeste de la boutique, registre Windows, rapport du launcher et dossier vérifié sur le disque.",
      bullets: [
        "Manifeste, registre et chemin vérifié sur le disque",
        "Score de confiance et plan de lancement exact",
        "Aucun faux positif dû aux dossiers résiduels"
      ],
      alt: "Fiche de Halo Infinite dans Ludivo montrant 97 % de confiance et les preuves d'installation"
    },
    filters: {
      eyebrow: "Des filtres pensés pour ce soir",
      title: "Choisissez quoi jouer en quelques secondes",
      description:
        "Filtrez instantanément par Un joueur, PvP, Co-op en ligne, Co-op local (même PC), Crossplay, prise en charge manette et proportions par genre.",
      bullets: [
        "Co-op local pour jouer sur le même PC",
        "Crossplay et prise en charge manette en un clic",
        "Genres pondérés par le nombre réel de jeux"
      ],
      alt: "Panneau de filtres de Ludivo avec solo, multijoueur, co-op local et genres"
    },
    subscriptions: {
      eyebrow: "Abonnements PC",
      title: "Votre Game Pass, croisé avec votre PC",
      description:
        "Parcourez le PC Game Pass selon votre offre (PC, Ultimate, Premium ou Essential), EA Play et Ubisoft+ Classics, croisés avec ce que vous avez déjà installé. « Installer » ouvre la fiche du jeu dans son launcher.",
      bullets: [
        "PC Game Pass par offre, EA Play et Ubisoft+ Classics",
        "Croisé directement avec ce que vous avez déjà installé",
        "« Installer » ouvre la page officielle dans son launcher"
      ],
      alt: "Catalogue explorable du PC Game Pass intégré à Ludivo"
    },
    duplicates: {
      eyebrow: "Gestion des doublons",
      title: "Zéro fusion à l'aveugle",
      description:
        "L'identité est (fournisseur, id natif), jamais le titre seul. Regroupe les copies entre boutiques avec veto automatique des suites et vous laisse séparer ou fusionner à la main.",
      bullets: [
        "Identité par (boutique, id natif), sans mélanger les suites",
        "Choisissez la copie principale en un clic",
        "Séparation et fusion manuelles toujours disponibles"
      ],
      alt: "Vue des doublons entre boutiques dans Ludivo avec actions de séparation"
    }
  },
  video: {
    eyebrow: "En mouvement",
    title: "Voyez Ludivo en action",
    subtitle: "Un tour réel de la bibliothèque, des filtres, des preuves d'installation et des abonnements."
  },
  bento: {
    eyebrow: "Tout le reste",
    title: "Rapide, local et sans détour",
    items: {
      rust: {
        title: "Moins de 5 MiB : Rust + SQLite",
        description:
          "Sans Electron ni runtime lourd. Un binaire natif en Rust + Tauri 2 avec une base SQLite portable sur votre machine.",
        tag: "Rust · Tauri 2 · SQLite"
      },
      privacy: {
        title: "100 % local, zéro télémétrie",
        description:
          "Ne vous demande jamais de compte ni de mot de passe de boutique. Vos jeux restent sur votre PC ; la connexion ne sert qu'aux jaquettes, catalogues publics et mises à jour.",
        tag: "Sans compte · Sans pistage"
      },
      covers: {
        title: "Jaquettes locales et heures de jeu",
        description:
          "Met en cache jaquettes et fonds localement (Steam CDN, SteamGridDB en option et Wikidata pour les jeux retirés), importe vos heures Steam sans clé d'API et mesure les sessions.",
        tag: "Steam CDN · SteamGridDB · Wikidata"
      },
      launchers: {
        title: "Installez depuis son launcher",
        description:
          "Les jeux que vous n'avez pas installés ouvrent leur page directement dans Steam, Epic, Xbox, EA app, Ubisoft Connect ou Battle.net.",
        tag: "steam:// · msxbox:// · uplay://"
      },
      updates: {
        title: "Se met à jour tout seul",
        description:
          "Quand une nouvelle version sort, Ludivo vous prévient au lancement et l'installe par-dessus l'actuelle en un clic, sans perdre votre bibliothèque.",
        tag: "Mise à jour auto · 1 clic"
      },
      linux: {
        title: "Aussi sur Linux",
        description:
          "AppImage pour x86_64 qui détecte vos bibliothèques Steam et Lutris, avec mise à jour automatique intégrée.",
        tag: "AppImage · Steam · Lutris"
      },
      languages: {
        title: "En 5 langues",
        description:
          "Interface et site pensés pour être utilisés en Español, English, Português (Brasil), Français et Deutsch.",
        tag: "ES · EN · PT · FR · DE"
      }
    }
  },
  downloadSection: {
    eyebrow: "Téléchargement direct",
    title: "Choisissez votre système et jouez",
    versionLabel: "Version",
    recommendedBadge: "Détecté sur votre appareil",
    windows: {
      title: "Windows",
      subtitle: "Windows 10 / 11 · x64",
      exeLabel: "Installateur .exe",
      recommendedTag: "Recommandé",
      msiLabel: "Paquet .msi",
      shaLabel: "SHA-256",
      copyHash: "Copier le SHA-256",
      copied: "Copié",
      downloadExe: "Télécharger .exe",
      downloadMsi: "Télécharger .msi",
      smartscreenTitle: "Note sur SmartScreen",
      smartscreenBody:
        "Comme cette version n'a pas encore de certificat de signature numérique payant (EV), Windows peut afficher un avertissement préventif au premier lancement. Cliquez sur « Informations complémentaires » → « Exécuter quand même », ou vérifiez le SHA-256 ci-dessus."
    },
    linux: {
      title: "Linux",
      subtitle: "x86_64 · Steam et Lutris",
      appImageLabel: "AppImage",
      recommendedTag: "Auto-mise à jour",
      shaLabel: "SHA-256",
      copyHash: "Copier le SHA-256",
      copied: "Copié",
      downloadAppImage: "Télécharger l'AppImage",
      chmodLabel: "Exécution dans le terminal",
      linuxBody:
        "AppImage pour x86_64, détecte Steam et Lutris. Rendez-le exécutable (chmod +x) puis ouvrez-le ; il se met aussi à jour tout seul."
    }
  },
  faq: {
    eyebrow: "Questions fréquentes",
    title: "Questions",
    items: [
      {
        q: "Est-ce gratuit ?",
        a: "Oui. Ludivo est gratuit, sans achats ni publicité."
      },
      {
        q: "Dois-je créer un compte ?",
        a: "Non. Ludivo lit ce qui est déjà installé sur votre PC ; il ne demande jamais d'identifiant ni de mot de passe de boutique."
      },
      {
        q: "Quelles données quittent mon PC ?",
        a: "Votre bibliothèque reste dans une base SQLite locale. Ludivo ne se connecte que pour télécharger des jaquettes, des catalogues publics d'abonnement et chercher des mises à jour."
      },
      {
        q: "Comment se met-il à jour ?",
        a: "L'app vérifie au lancement si une nouvelle version existe. Le cas échéant, elle affiche un bouton Mettre à jour et l'installe par-dessus l'actuelle, en conservant votre bibliothèque."
      },
      {
        q: "Pourquoi Windows affiche-t-il un avertissement à l'installation ?",
        a: "Comme cette version n'a pas encore de certificat de signature numérique payant (EV), Windows peut afficher un avertissement préventif au premier lancement. Cliquez sur « Informations complémentaires » → « Exécuter quand même », ou vérifiez le SHA-256 ci-dessus."
      },
      {
        q: "Fonctionne-t-il sous Linux ?",
        a: "Oui. Il existe un AppImage pour x86_64 qui détecte Steam et Lutris. Rendez-le exécutable (chmod +x) puis ouvrez-le ; il se met aussi à jour tout seul."
      },
      {
        q: "Dans quelles langues est-il disponible ?",
        a: "Ludivo et ce site sont disponibles en Español, English, Português (Brasil), Français et Deutsch."
      }
    ]
  },
  finalCta: {
    title: "Toute votre bibliothèque, de nouveau sous contrôle.",
    subtitle: "Gratuit, moins de 5 MiB, prêt en quelques secondes.",
    ctaWindows: "Télécharger pour Windows",
    ctaLinux: "Télécharger pour Linux",
    secondaryLink: "Voir les hashs et options"
  },
  footer: {
    news: "Actualités",
    github: "GitHub",
    download: "Télécharger",
    tagline: "Ludivo — Bibliothèque PC unifiée.",
    privacy: "100 % local · SQLite sur votre PC · Sans compte ni télémétrie.",
    copyright: "© 2026 Ludivo",
    languageLabel: "Langue"
  }
};
