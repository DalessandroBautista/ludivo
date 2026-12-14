import type { Copy } from "./es";

export const ptBR: Copy = {
  meta: {
    title: "Ludivo — Sua biblioteca de jogos para PC, em um só lugar",
    description:
      "Biblioteca unificada de jogos para PC em Rust e Tauri 2. Reúne Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot e suas pastas. Grátis, local e sem contas.",
    ogTitle: "Ludivo — Sua biblioteca de jogos para PC, em um só lugar",
    ogDescription:
      "Reúna Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot e suas pastas em um só app nativo em Rust com menos de 5 MiB."
  },
  nav: {
    features: "Recursos",
    subscriptions: "Assinaturas",
    download: "Baixar",
    faq: "Perguntas",
    github: "GitHub",
    primaryLabel: "Navegação principal",
    mobileLabel: "Navegação móvel",
    languageLabel: "Idioma",
    menuOpen: "Abrir menu de navegação",
    menuClose: "Fechar menu de navegação",
    skipToContent: "Ir para o conteúdo principal"
  },
  hero: {
    eyebrow: "Sua biblioteca, em jogo",
    titleLine1: "Sua",
    titleAccent: "biblioteca",
    titleLine2: "de jogos para PC, tudo em um só lugar.",
    subtitle:
      "Encontre o que jogar, filtre por cooperativo e abra cada jogo pelo launcher original.",
    ctaWindows: "Baixar para Windows",
    ctaLinux: "Baixar para Linux",
    ctaVideo: "Ver o vídeo",
    ctaExplore: "Explorar o app",
    ctaManual: "Ver downloads",
    storesLabel: "Steam, Epic Games, Xbox e EA",
    screenshotNote: "Todas as suas lojas · Uma biblioteca",
    noAccountLabel: "sem conta",
    freeLabel: "Grátis",
    screenshotAlt: "Tela inicial do Ludivo mostrando jogos recentes e a biblioteca completa",
    stickers: {
      evidence: "Instalado · manifesto verificado",
      coop: "Co-op offline",
      gamepass: "Game Pass · seu plano"
    }
  },
  stores: {
    eyebrow: "Compatível com suas lojas e pastas",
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
      { name: "Pastas próprias" }
    ]
  },
  explore: {
    eyebrow: "Um app que você já conhece",
    title: "Sua biblioteca ganha forma.",
    subtitle: "Escolha uma vista e descubra o que você pode fazer com seus jogos em um só lugar."
  },
  stats: {
    downloads: "downloads",
    storesValue: 10,
    stores: "lojas e fontes",
    accountsValue: 0,
    accounts: "contas para criar",
    installerValue: "< 5 MiB",
    installer: "instalador nativo"
  },
  featureSections: {
    evidence: {
      eyebrow: "Transparência na detecção",
      title: "Confiança visível em cada jogo",
      description:
        "Em vez de dizer «instalado» sem contexto, mostra cada sinal real: manifesto da loja, registro do Windows, relatório do launcher e pasta verificada no disco.",
      bullets: [
        "Manifesto, registro e caminho verificado no disco",
        "Pontuação de confiança e plano de inicialização exato",
        "Sem falsos positivos de pastas residuais"
      ],
      alt: "Ficha do Halo Infinite no Ludivo mostrando 97% de confiança e evidências de instalação"
    },
    filters: {
      eyebrow: "Filtros pensados para hoje",
      title: "Escolha o que jogar em segundos",
      description:
        "Filtre na hora por Um jogador, PvP, Co-op online, Co-op offline (mesmo PC), Crossplay, suporte a controle e proporções por gênero.",
      bullets: [
        "Co-op offline para jogar no mesmo PC",
        "Crossplay e suporte a controle em um clique",
        "Gêneros com a quantidade real de jogos"
      ],
      alt: "Painel de filtros do Ludivo com grupos de um jogador, multijogador, co-op offline e gêneros"
    },
    subscriptions: {
      eyebrow: "Assinaturas de PC",
      title: "Seu Game Pass, cruzado com seu PC",
      description:
        "Explore o PC Game Pass de acordo com seu plano (PC, Ultimate, Premium ou Essential), EA Play e Ubisoft+ Classics, cruzados com o que você já instalou. «Instalar» abre a ficha do jogo no launcher dele.",
      bullets: [
        "PC Game Pass por plano, EA Play e Ubisoft+ Classics",
        "Cruzado direto com o que você já tem instalado",
        "«Instalar» abre a página oficial no launcher"
      ],
      alt: "Catálogo explorável do PC Game Pass integrado ao Ludivo"
    },
    duplicates: {
      eyebrow: "Controle de duplicados",
      title: "Zero fusões às cegas",
      description:
        "A identidade é (fornecedor, id nativo), nunca o título solto. Agrupa cópias entre lojas com veto automático de sequências e deixa você separar ou fundir manualmente.",
      bullets: [
        "Identidade por (loja, id nativo), sem misturar sequências",
        "Escolha qual cópia é a principal com um clique",
        "Separação e fusão manual sempre disponíveis"
      ],
      alt: "Visão de duplicados entre lojas do Ludivo com controles de separação"
    }
  },
  video: {
    eyebrow: "Em movimento",
    title: "Veja o Ludivo em ação",
    subtitle: "Um passeio real pela biblioteca, filtros, evidência de instalação e assinaturas."
  },
  bento: {
    eyebrow: "Todo o resto",
    title: "Rápido, local e sem complicação",
    items: {
      rust: {
        title: "Menos de 5 MiB: Rust + SQLite",
        description:
          "Sem Electron nem runtimes pesados. Um binário nativo em Rust + Tauri 2 com banco SQLite portátil no seu computador.",
        tag: "Rust · Tauri 2 · SQLite"
      },
      privacy: {
        title: "100% local, zero telemetria",
        description:
          "Não pede conta nem senhas das lojas. Seus jogos ficam no seu PC; só conecta para capas, catálogos públicos e atualizações.",
        tag: "Sem contas · Sem rastreamento"
      },
      covers: {
        title: "Capas locais e horas jogadas",
        description:
          "Baixa capas e fundos em cache local (Steam CDN, SteamGridDB opcional e Wikidata para retirados), importa horas da Steam sem chave de API e mede sessões.",
        tag: "Steam CDN · SteamGridDB · Wikidata"
      },
      launchers: {
        title: "Instale pelo launcher",
        description:
          "Os jogos que você não tem instalados abrem a página direto na Steam, Epic, Xbox, EA app, Ubisoft Connect ou Battle.net.",
        tag: "steam:// · msxbox:// · uplay://"
      },
      updates: {
        title: "Atualiza sozinho",
        description:
          "Quando sai uma versão nova, o Ludivo avisa ao abrir e instala por cima da atual com um clique, sem perder sua biblioteca.",
        tag: "Auto-update · 1 clique"
      },
      linux: {
        title: "Também no Linux",
        description:
          "AppImage para x86_64 que detecta suas bibliotecas da Steam e do Lutris, com atualização automática integrada.",
        tag: "AppImage · Steam · Lutris"
      },
      languages: {
        title: "Em 5 idiomas",
        description:
          "Interface e site pensados para usar em Español, English, Português (Brasil), Français e Deutsch.",
        tag: "ES · EN · PT · FR · DE"
      }
    }
  },
  downloadSection: {
    eyebrow: "Download direto",
    title: "Escolha seu sistema e jogue",
    versionLabel: "Versão",
    recommendedBadge: "Detectado no seu computador",
    windows: {
      title: "Windows",
      subtitle: "Windows 10 / 11 · x64",
      exeLabel: "Instalador .exe",
      recommendedTag: "Recomendado",
      msiLabel: "Pacote .msi",
      shaLabel: "SHA-256",
      copyHash: "Copiar SHA-256",
      copied: "Copiado",
      downloadExe: "Baixar .exe",
      downloadMsi: "Baixar .msi",
      smartscreenTitle: "Nota sobre o SmartScreen",
      smartscreenBody:
        "Como esta versão ainda não tem certificado de assinatura digital pago (EV), o Windows pode mostrar um aviso preventivo na primeira vez. Clique em «Mais informações» → «Executar assim mesmo», ou verifique o SHA-256 acima."
    },
    linux: {
      title: "Linux",
      subtitle: "x86_64 · Steam e Lutris",
      appImageLabel: "AppImage",
      recommendedTag: "Auto-atualizável",
      shaLabel: "SHA-256",
      copyHash: "Copiar SHA-256",
      copied: "Copiado",
      downloadAppImage: "Baixar AppImage",
      chmodLabel: "Execução no terminal",
      linuxBody:
        "AppImage para x86_64, detecta Steam e Lutris. Dê permissão de execução (chmod +x) e abra; ele também se atualiza sozinho."
    }
  },
  faq: {
    eyebrow: "Dúvidas comuns",
    title: "Perguntas",
    items: [
      {
        q: "É grátis?",
        a: "Sim. O Ludivo é grátis e não tem compras nem publicidade."
      },
      {
        q: "Preciso criar uma conta?",
        a: "Não. O Ludivo lê o que você já tem instalado no PC; não pede usuário nem senha de nenhuma loja."
      },
      {
        q: "Que dados saem do meu PC?",
        a: "Sua biblioteca fica em um banco SQLite local. O Ludivo só conecta para baixar capas, catálogos públicos de assinaturas e buscar atualizações."
      },
      {
        q: "Como ele atualiza?",
        a: "O app verifica se há uma versão nova ao abrir. Se houver, mostra um botão Atualizar e instala por cima da atual, mantendo sua biblioteca."
      },
      {
        q: "Por que o Windows mostra um aviso ao instalar?",
        a: "Como esta versão ainda não tem certificado de assinatura digital pago (EV), o Windows pode mostrar um aviso preventivo na primeira vez. Clique em «Mais informações» → «Executar assim mesmo», ou verifique o SHA-256 acima."
      },
      {
        q: "Funciona no Linux?",
        a: "Sim. Há um AppImage para x86_64 que detecta Steam e Lutris. Dê permissão de execução (chmod +x) e abra; ele também se atualiza sozinho."
      },
      {
        q: "Em quais idiomas está?",
        a: "O Ludivo e este site estão disponíveis em Español, English, Português (Brasil), Français e Deutsch."
      }
    ]
  },
  finalCta: {
    title: "Toda a sua biblioteca, sob seu controle.",
    subtitle: "Grátis, em menos de 5 MiB e pronto em segundos.",
    ctaWindows: "Baixar para Windows",
    ctaLinux: "Baixar para Linux",
    secondaryLink: "Ver hashes e opções"
  },
  footer: {
    news: "Novidades",
    github: "GitHub",
    download: "Baixar",
    tagline: "Ludivo — Biblioteca unificada de jogos para PC.",
    privacy: "100% local · SQLite no seu PC · Sem contas nem telemetria.",
    copyright: "© 2026 Ludivo",
    languageLabel: "Idioma"
  }
};
