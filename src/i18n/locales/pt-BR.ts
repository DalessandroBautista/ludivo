import type { Copy } from "./es";

export const ptBR: Copy = {
  meta: {
    title: "Ludivo — Sua biblioteca de jogos para PC, em um só lugar",
    description:
      "Biblioteca unificada de jogos para PC. Reúne Steam, Epic, GOG, Xbox / Game Pass, EA app, Ubisoft Connect, Battle.net, Riot, Amazon e suas pastas, com o Ludivo Play para jogar com controle. Grátis, local e sem contas.",
    ogTitle: "Ludivo — Sua biblioteca de jogos para PC, em um só lugar",
    ogDescription:
      "Steam, Epic, GOG, Game Pass, EA, Ubisoft, Battle.net, Riot, Amazon e suas pastas em um só app. Com o Ludivo Play, em tela cheia e com controle."
  },
  nav: {
    features: "Recursos",
    play: "Ludivo Play",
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
    eyebrow: "Novo: Ludivo Play",
    titleLine1: "Todos os seus",
    titleAccent: "jogos de PC,",
    titleLine2: "da mesa ao sofá.",
    subtitle:
      "Steam, Epic, Game Pass, EA, Ubisoft e mais em uma só biblioteca. Com o Ludivo Play você usa tudo em tela cheia com o controle, na TV, no ROG Ally ou no Steam Deck.",
    ctaWindows: "Baixar para Windows",
    ctaLinux: "Baixar para Linux",
    ctaVideo: "Ver o vídeo",
    ctaExplore: "Conheça o Ludivo Play",
    ctaManual: "Ver downloads",
    storesLabel: "Funciona em",
    screenshotNote: "Ludivo Play · Início",
    noAccountLabel: "sem conta",
    freeLabel: "Grátis",
    screenshotAlt: "Início do Ludivo Play com Hades em destaque e os jogos recentes",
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
      { name: "Amazon Games" },
      { name: "Lutris" },
      { name: "Pastas próprias" }
    ]
  },
  explore: {
    eyebrow: "No desktop",
    title: "Sua biblioteca ganha forma.",
    subtitle: "Escolha uma vista e descubra o que você pode fazer com seus jogos em um só lugar."
  },
  stats: {
    downloads: "downloads",
    storesValue: 11,
    stores: "lojas e fontes",
    accountsValue: 0,
    accounts: "contas para criar",
    installerValue: "< 6 MiB",
    installer: "instalador nativo"
  },
  play: {
    eyebrow: "Novo na 0.5.0",
    title: "Ludivo Play: sua biblioteca, pronta para o controle",
    subtitle: "Um modo em tela cheia para jogar do sofá. Abre pelo botão Play do desktop e compartilha biblioteca, favoritos e lojas.",
    tabsLabel: "Telas do Ludivo Play",
    tabs: {
      home: {
        label: "Início",
        caption: "Continue de onde parou e encontre os jogos que você ainda não começou.",
        alt: "Início do Ludivo Play com Continuar jogando e Ainda não jogados"
      },
      library: {
        label: "Biblioteca",
        caption: "Instalados, todos ou favoritos, com filtros por gênero e um seletor para cada loja.",
        alt: "Biblioteca do Ludivo Play em grade de capas"
      },
      subscriptions: {
        label: "Assinaturas",
        caption: "Game Pass, EA Play e Ubisoft+ Classics, com filtros. Troque o plano do Game Pass quando quiser.",
        alt: "Catálogo do PC Game Pass no Ludivo Play"
      },
      search: {
        label: "Buscar",
        caption: "Teclado na tela com atalhos do controle para digitar rápido.",
        alt: "Teclado na tela do Ludivo Play buscando um jogo"
      }
    },
    legendLabel: "Botões do controle",
    padLabel: "Símbolos",
    legend: {
      a: "Jogar",
      x: "Opções",
      y: "Favorito",
      b: "Voltar"
    },
    features: [
      {
        title: "Xbox ou PlayStation",
        text: "O direcional move o foco e LB/RB (L1/R1) trocam de seção. Você escolhe ver os botões de Xbox ou de PlayStation."
      },
      {
        title: "Menu rápido enquanto joga",
        text: "No Windows, segure Start + Select por um segundo para voltar ao Ludivo, fechar o jogo ou mudar o volume."
      },
      {
        title: "Seus apps e lojas à mão",
        text: "Abra a Steam, o Discord ou qualquer programa pelo menu, suspenda ou desligue o PC e escolha iniciar direto no Play."
      },
      {
        title: "ROG Ally e Steam Deck",
        text: "No Ally, use a versão de Windows; no Deck, o AppImage com --play. É a primeira versão para portáteis: se algo falhar, conte no GitHub."
      }
    ]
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
        "A identidade é (fornecedor, id nativo), nunca o título solto. Agrupa cópias entre lojas com veto automático de sequências e deixa você separar ou fundir manualmente. As cópias que você separa continuam separadas quando adiciona outra loja.",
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
        title: "Menos de 6 MiB: Rust + SQLite",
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
        title: "Linux e Steam Deck",
        description:
          "AppImage para x86_64 que detecta Steam e Lutris, se atualiza sozinho e no Steam Deck abre direto no Ludivo Play.",
        tag: "AppImage · Steam Deck · Lutris"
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
      subtitle: "x86_64 · Steam Deck · Steam e Lutris",
      appImageLabel: "AppImage",
      recommendedTag: "Auto-atualizável",
      shaLabel: "SHA-256",
      copyHash: "Copiar SHA-256",
      copied: "Copiado",
      downloadAppImage: "Baixar AppImage",
      chmodLabel: "Execução no terminal",
      linuxBody:
        "AppImage para x86_64, detecta Steam e Lutris. Dê permissão de execução (chmod +x) e abra; ele também se atualiza sozinho. No Steam Deck, adicione-o à Steam com o parâmetro --play."
    }
  },
  history: {
    eyebrow: "Histórico",
    title: "Versões anteriores",
    subtitle: "Não gostou de uma mudança? Baixe a versão que preferir e instale por cima: sua biblioteca e seus ajustes continuam.",
    updateNote: "Ao abrir, o Ludivo avisa que há uma versão nova, mas nunca se atualiza sozinho. Para parar o aviso, desative “Buscar atualizações ao abrir o Ludivo” nos Ajustes.",
    current: "Atual",
    loading: "Carregando versões…",
    error: "Não foi possível carregar o histórico.",
    allOnGithub: "Ver todas no GitHub",
    showAll: "Ver todas ({count})",
    showLess: "Ver menos",
    notes: "Mudanças",
    noNotes: "Sem notas para esta versão."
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
        q: "Dá para usar com controle ou em um portátil?",
        a: "Sim. O Ludivo Play mostra sua biblioteca em tela cheia e funciona com controles de Xbox ou PlayStation. No ROG Ally e em outros portáteis com Windows, use o instalador de Windows. No Steam Deck, adicione o AppImage à Steam como jogo externo com o parâmetro --play."
      },
      {
        q: "Em quais idiomas está?",
        a: "O Ludivo e este site estão disponíveis em Español, English, Português (Brasil), Français e Deutsch."
      }
    ]
  },
  finalCta: {
    title: "Toda a sua biblioteca, sob seu controle.",
    subtitle: "Grátis, em menos de 6 MiB e pronto em segundos.",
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
