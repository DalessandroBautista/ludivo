import type { Copy } from "./es";

export const fr: Copy = {
  meta: {
    title: "Ludivo — Votre bibliothèque PC, au même endroit",
    description:
      "Bibliothèque de jeux PC unifiée. Rassemble Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot, Amazon et vos dossiers, avec Ludivo Play pour jouer à la manette. Gratuit, local, sans compte.",
    ogTitle: "Ludivo — Votre bibliothèque PC, au même endroit",
    ogDescription:
      "Steam, Epic, GOG, Game Pass, EA, Ubisoft, Battle.net, Riot, Amazon et vos dossiers dans une seule appli. Avec Ludivo Play, en plein écran et à la manette."
  },
  nav: {
    features: "Fonctionnalités",
    play: "Ludivo Play",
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
    eyebrow: "Nouveau : Ludivo Play",
    titleLine1: "Tous vos",
    titleAccent: "jeux PC,",
    titleLine2: "du bureau au canapé.",
    subtitle:
      "Steam, Epic, Game Pass, EA, Ubisoft et d’autres dans une seule bibliothèque. Avec Ludivo Play, vous la parcourez en plein écran à la manette, sur la télé, la ROG Ally ou le Steam Deck.",
    ctaWindows: "Télécharger pour Windows",
    ctaLinux: "Télécharger pour Linux",
    ctaVideo: "Voir la vidéo",
    ctaExplore: "Découvrir Ludivo Play",
    ctaManual: "Voir les téléchargements",
    storesLabel: "Fonctionne sur",
    screenshotNote: "Ludivo Play · Accueil",
    noAccountLabel: "sans compte",
    freeLabel: "Gratuit",
    screenshotAlt: "Accueil de Ludivo Play avec Hades en vedette et les jeux récents",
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
      { name: "Amazon Games" },
      { name: "Lutris" },
      { name: "Dossiers personnels" }
    ]
  },
  explore: {
    eyebrow: "Sur le bureau",
    title: "Votre bibliothèque prend forme.",
    subtitle: "Choisissez une vue et découvrez ce que vous pouvez faire avec tous vos jeux au même endroit."
  },
  stats: {
    downloads: "téléchargements",
    storesValue: 11,
    stores: "boutiques et sources",
    accountsValue: 0,
    accounts: "compte à créer",
    installerValue: "< 6 MiB",
    installer: "installateur natif"
  },
  play: {
    eyebrow: "Nouveau dans la 0.5.0",
    title: "Ludivo Play : votre bibliothèque, prête pour la manette",
    subtitle: "Un mode plein écran pour jouer depuis le canapé. Il s’ouvre avec le bouton Play du bureau et partage bibliothèque, favoris et boutiques.",
    tabsLabel: "Écrans de Ludivo Play",
    tabs: {
      home: {
        label: "Accueil",
        caption: "Reprenez là où vous en étiez et retrouvez les jeux pas encore commencés.",
        alt: "Accueil de Ludivo Play avec les jeux récents et ceux pas encore lancés"
      },
      library: {
        label: "Bibliothèque",
        caption: "Installés, tous ou favoris, avec des filtres par genre et un sélecteur pour chaque boutique.",
        alt: "Bibliothèque de Ludivo Play en grille de jaquettes"
      },
      subscriptions: {
        label: "Abonnements",
        caption: "Game Pass, EA Play et Ubisoft+ Classics, avec des filtres. Changez de formule Game Pass quand vous voulez.",
        alt: "Catalogue PC Game Pass dans Ludivo Play"
      },
      search: {
        label: "Rechercher",
        caption: "Un clavier à l’écran avec des raccourcis manette pour écrire vite.",
        alt: "Clavier à l’écran de Ludivo Play pendant une recherche"
      }
    },
    legendLabel: "Boutons de la manette",
    padLabel: "Symboles",
    legend: {
      a: "Jouer",
      x: "Options",
      y: "Favori",
      b: "Retour"
    },
    features: [
      {
        title: "Xbox ou PlayStation",
        text: "La croix directionnelle déplace le focus et LB/RB (L1/R1) changent de section. Choisissez les boutons Xbox ou PlayStation."
      },
      {
        title: "Menu rapide en jeu",
        text: "Sous Windows, maintenez Start + Select une seconde pour revenir à Ludivo, fermer le jeu ou régler le volume."
      },
      {
        title: "Vos applis et boutiques sous la main",
        text: "Ouvrez Steam, Discord ou n’importe quel programme depuis le menu, mettez le PC en veille ou éteignez-le, et démarrez directement dans Play."
      },
      {
        title: "ROG Ally et Steam Deck",
        text: "Sur l’Ally, utilisez la version Windows ; sur le Deck, l’AppImage avec --play. C’est la première version pour portables : si quelque chose cloche, dites-le-nous sur GitHub."
      }
    ]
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
        "L'identité est (fournisseur, id natif), jamais le titre seul. Regroupe les copies entre boutiques avec veto automatique des suites et vous laisse séparer ou fusionner à la main. Les copies que vous séparez restent distinctes quand vous ajoutez une boutique.",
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
        title: "Moins de 6 MiB : Rust + SQLite",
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
        title: "Linux et Steam Deck",
        description:
          "AppImage pour x86_64 qui détecte Steam et Lutris, se met à jour tout seul et s’ouvre directement dans Ludivo Play sur le Steam Deck.",
        tag: "AppImage · Steam Deck · Lutris"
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
      subtitle: "x86_64 · Steam Deck · Steam et Lutris",
      appImageLabel: "AppImage",
      recommendedTag: "Auto-mise à jour",
      shaLabel: "SHA-256",
      copyHash: "Copier le SHA-256",
      copied: "Copié",
      downloadAppImage: "Télécharger l'AppImage",
      chmodLabel: "Exécution dans le terminal",
      linuxBody:
        "AppImage pour x86_64, détecte Steam et Lutris. Rendez-le exécutable (chmod +x) et lancez-le ; il se met aussi à jour tout seul. Sur le Steam Deck, ajoutez-le à Steam avec l’option de lancement --play."
    }
  },
  history: {
    eyebrow: "Historique",
    title: "Versions précédentes",
    subtitle: "Un changement ne vous plaît pas ? Téléchargez la version de votre choix et installez-la par-dessus : votre bibliothèque et vos réglages sont conservés.",
    updateNote: "À l’ouverture, Ludivo signale qu’une nouvelle version existe, mais ne se met jamais à jour tout seul. Pour ne plus voir l’avis, désactivez « Rechercher les mises à jour à l’ouverture de Ludivo » dans les Réglages.",
    current: "Actuelle",
    loading: "Chargement des versions…",
    error: "Impossible de charger l’historique.",
    allOnGithub: "Tout voir sur GitHub",
    showAll: "Tout voir ({count})",
    showLess: "Voir moins",
    notes: "Changements",
    noNotes: "Pas de notes pour cette version."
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
        q: "Peut-on l’utiliser à la manette ou sur une console portable ?",
        a: "Oui. Ludivo Play affiche votre bibliothèque en plein écran et se pilote avec une manette Xbox ou PlayStation. Sur la ROG Ally et les autres portables sous Windows, utilisez l’installateur Windows. Sur le Steam Deck, ajoutez l’AppImage à Steam comme jeu non-Steam avec l’option de lancement --play."
      },
      {
        q: "Dans quelles langues est-il disponible ?",
        a: "Ludivo et ce site sont disponibles en Español, English, Português (Brasil), Français et Deutsch."
      }
    ]
  },
  finalCta: {
    title: "Toute votre bibliothèque, de nouveau sous contrôle.",
    subtitle: "Gratuit, moins de 6 MiB, prêt en quelques secondes.",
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
