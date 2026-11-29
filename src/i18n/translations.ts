export type Language = 'pt-BR' | 'en' | 'es';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Translations {
  hero: {
    slogan: string;
    subtitle: string;
    description: string;
    guideLink: string;
    faqLink: string;
    discordLink: string;
    instagramLink: string;
  };
  preloader: {
    phrases: [string, string, string, string];
    cachedPhrase: string;
    loadingLabel: string;
  };
  auth: {
    titles: {
      login: string;
      signup: string;
      forgot: string;
    };
    fields: {
      accountLabel: string;
      accountPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      heroNameLabel: string;
      heroNamePlaceholder: string;
      passwordLabel: string;
      passwordPlaceholder: string;
      confirmPasswordLabel: string;
      confirmPasswordPlaceholder: string;
      rememberMe: string;
      showPassword: string;
      hidePassword: string;
    };
    actions: {
      login: string;
      loginLoading: string;
      signup: string;
      signupLoading: string;
      forgot: string;
      forgotLoading: string;
      forgotLink: string;
      noAccountPrefix: string;
      createAccountLink: string;
      hasAccountPrefix: string;
      backToLoginLink: string;
      installPwa: string;
      installIos: string;
      signOut: string;
      testLogin: string;
    };
    messages: {
      loginSuccess: string;
      signupSuccess: string;
      forgotSuccess: string;
      placeholderNoticeTitle: string;
      placeholderNoticeBody: string;
      passwordMismatch: string;
      passwordTooShort: string;
      invalidEmail: string;
      emptyFields: string;
      authenticatedTitle: string;
      authenticatedSubtitle: string;
    };
    errors: {
      invalidCredentials: string;
      emailNotConfirmed: string;
      userAlreadyExists: string;
      rateLimit: string;
      generic: string;
    };
  };
  guide: {
    title: string;
    close: string;
    pillars: {
      title: string;
      body: string;
    }[];
    tip: string;
  };
  faq: {
    title: string;
    subtitle: string;
    close: string;
    items: FaqItem[];
  };
  pwa: {
    iosTitle: string;
    iosStep1: string;
    iosStep2: string;
    iosClose: string;
    offlineBanner: string;
  };
  rotateDevice: {
    title: string;
    subtitle: string;
    hint: string;
  };
  characters: {
    title: string;
    slotsLabel: string;
    levelLabel: string;
    createSlotTitle: string;
    freeSlotSubtitle: string;
    lockedSlotTitle: string;
    lockedSlotSubtitle: string;
    signOut: string;
    deleteBtn: string;
    confirmDelete: string;
    playBtn: string;
    enteringWorld: string;
    testModeNotice: string;
  };
  createCharacter: {
    title: string;
    nameLabel: string;
    namePlaceholder: string;
    nameHint: string;
    nameError: string;
    classLabel: string;
    sexLabel: string;
    male: string;
    female: string;
    outfitNote: string;
    starterOutfitLabel: string;
    previewTitle: string;
    walkToggle: string;
    floorToggle: string;
    appearanceTitle: string;
    parts: {
      hair: string;
      primary: string;
      secondary: string;
      detail: string;
    };
    copyColors: string;
    copiedColors: string;
    pasteColors: string;
    randomColors: string;
    backBtn: string;
    createBtn: string;
    classes: {
      knight: { label: string; desc: string };
      paladin: { label: string; desc: string };
      sorcerer: { label: string; desc: string };
      druid: { label: string; desc: string };
    };
  };
  game: {
    backToCharacters: string;
    autoHuntOn: string;
    autoHuntOff: string;
    outfitBtn: string;
    zonesTitle: string;
    battleListTitle: string;
    serverLogTitle: string;
    hpLabel: string;
    manaLabel: string;
    xpLabel: string;
    goldLabel: string;
    outfitModalTitle: string;
    starterBadge: string;
    lockedOutfitNotice: string;
    applyOutfitBtn: string;
    closeBtn: string;
    unlockedOutfitsTitle: string;
    futureOutfitsTitle: string;
    citizenDesc: string;
    zones: {
      fields: { name: string; req: string };
      ruins: { name: string; req: string };
      outpost: { name: string; req: string };
    };
    logEntered: string;
    logHit: string;
    logLoot: string;
    logLevelUp: string;
    logOutfitUpdated: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  'pt-BR': {
    hero: {
      slogan: 'Cace, evolua e conquiste — mesmo quando estiver longe.',
      subtitle: 'O primeiro mundo clássico de RPG Idle no navegador.',
      description:
        'Explore dungeons icônicas, colecione montarias e evolua seu herói em tempo real ou AFK. Sem download, direto no PC ou celular.',
      guideLink: 'Guia de iniciantes',
      faqLink: 'Dúvidas (FAQ)',
      discordLink: 'Discord',
      instagramLink: 'Instagram',
    },
    preloader: {
      phrases: [
        'Abrindo os portões de Thais...',
        'Polindo Crystal Coins...',
        'Carregando mundo de Antica...',
        'Sintonizando o portal arcano...',
      ],
      cachedPhrase: 'Carregando Antica do cache local...',
      loadingLabel: 'Preparando reino',
    },
    auth: {
      titles: {
        login: 'Entrar',
        signup: 'Criar conta grátis',
        forgot: 'Recuperar senha',
      },
      fields: {
        accountLabel: 'Conta ou E-mail',
        accountPlaceholder: 'heroi@anticaidle.com',
        emailLabel: 'E-mail',
        emailPlaceholder: 'seu@email.com',
        heroNameLabel: 'Nome do Herói',
        heroNamePlaceholder: 'Ex: Lady Antica',
        passwordLabel: 'Senha',
        passwordPlaceholder: '••••••••',
        confirmPasswordLabel: 'Confirmar Senha',
        confirmPasswordPlaceholder: '••••••••',
        rememberMe: 'Lembrar minha conta neste aparelho',
        showPassword: 'Mostrar senha',
        hidePassword: 'Ocultar senha',
      },
      actions: {
        login: 'Entrar',
        loginLoading: 'Abrindo portões...',
        signup: 'Criar conta grátis',
        signupLoading: 'Forjando conta...',
        forgot: 'Enviar link de recuperação',
        forgotLoading: 'Enviando pergaminho...',
        forgotLink: 'Esqueci a senha',
        noAccountPrefix: 'Ainda não tem conta?',
        createAccountLink: 'Criar conta grátis',
        hasAccountPrefix: 'Já possui uma conta?',
        backToLoginLink: 'Entrar agora',
        installPwa: 'Instalar Antica Idle',
        installIos: 'Instalar no iPhone / iPad',
        signOut: 'Sair da Conta',
        testLogin: 'Entrar rápido (Modo Teste)',
      },
      messages: {
        loginSuccess: 'Acesso confirmado! Preparando sua jornada em Antica.',
        signupSuccess:
          'Conta criada! Verifique sua caixa de e-mail para confirmar o acesso.',
        forgotSuccess:
          'Se este e-mail estiver cadastrado, enviamos o link de recuperação para você.',
        placeholderNoticeTitle: 'Supabase pronto para conectar',
        placeholderNoticeBody:
          'Configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY para autenticar jogadores reais via Supabase Auth.',
        passwordMismatch: 'As senhas digitadas não coincidem.',
        passwordTooShort: 'A senha precisa ter pelo menos 6 caracteres.',
        invalidEmail: 'Informe um endereço de e-mail válido.',
        emptyFields: 'Preencha todos os campos obrigatórios.',
        authenticatedTitle: 'Sessão Ativa em Antica',
        authenticatedSubtitle: 'Conectado via Supabase Auth como',
      },
      errors: {
        invalidCredentials: 'Conta ou senha inválidos. Verifique seus dados.',
        emailNotConfirmed: 'Confirme seu e-mail antes de entrar no reino.',
        userAlreadyExists: 'Já existe uma conta cadastrada com este e-mail.',
        rateLimit: 'Muitas tentativas seguidas. Aguarde alguns instantes.',
        generic: 'Não foi possível concluir a solicitação. Tente novamente.',
      },
    },
    guide: {
      title: 'Guia de Iniciantes',
      close: 'Fechar',
      pillars: [
        {
          title: '1. Progressão em Tempo Real ou AFK',
          body: 'Seu herói continua caçando monstros, coletando ouro e acumulando experiência mesmo quando você fecha o navegador.',
        },
        {
          title: '2. Mundo Clássico em Grid (SQMs)',
          body: 'Inspirado na era dourada de 1997, cada dungeon, portal e batalha segue a estratégia clássica dos RPGs de navegador.',
        },
        {
          title: '3. Montarias & Equipamentos Raros',
          body: 'Desbloqueie montarias místicas, forje equipamentos raros e acumule Crystal Coins para enfrentar chefes em Antica.',
        },
      ],
      tip: 'Dica PWA: instale o Antica Idle na tela inicial do celular ou PC para abrir instantaneamente em tela cheia.',
    },
    faq: {
      title: 'Perguntas Frequentes (FAQ)',
      subtitle: 'Tudo o que você precisa saber antes de cruzar o portal de Antica.',
      close: 'Fechar',
      items: [
        {
          question: 'Preciso baixar algum instalador pesado?',
          answer:
            'Não! Antica Idle roda direto no navegador (PC, iOS e Android). Se quiser, você também pode instalar como App PWA leve direto pelo botão abaixo do login.',
        },
        {
          question: 'O jogo é gratuito?',
          answer:
            'Sim, criar sua conta e jogar em Antica é totalmente grátis. Basta clicar em "Criar conta grátis" no painel ao lado.',
        },
        {
          question: 'Como funciona o sistema Idle / AFK?',
          answer:
            'Mesmo quando você estiver fora ou trabalhando, seu personagem segue caçando na área escolhida e coleta recursos ao retornar.',
        },
        {
          question: 'Posso jogar a mesma conta no PC e no celular?',
          answer:
            'Sim! Seu progresso é salvo na nuvem com segurança. Basta entrar com a mesma conta em qualquer dispositivo.',
        },
      ],
    },
    pwa: {
      iosTitle: 'Instalar Antica Idle no iPhone / iPad',
      iosStep1: 'Toque no botão Compartilhar na barra do Safari.',
      iosStep2: 'Role para baixo e toque em "Adicionar à Tela de Início".',
      iosClose: 'Entendi',
      offlineBanner: 'Modo Offline — Recursos em cache local ativos',
    },
    rotateDevice: {
      title: 'Gire o celular para jogar',
      subtitle:
        'O Antica Idle foi desenvolvido para tela horizontal (modo paisagem) no iPhone, iPad e Android.',
      hint: 'Vire o aparelho de lado para entrar no reino.',
    },
    characters: {
      title: 'Personagens',
      slotsLabel: 'espaços',
      levelLabel: 'Nível',
      createSlotTitle: 'Criar personagem',
      freeSlotSubtitle: 'Espaço livre',
      lockedSlotTitle: 'Espaço trancado',
      lockedSlotSubtitle: 'Na Loja · 750 Antica Coins',
      signOut: 'Sair da conta',
      deleteBtn: 'Excluir',
      confirmDelete: 'Confirmar exclusão?',
      playBtn: 'Jogar',
      enteringWorld: 'Entrando em Antica com',
      testModeNotice: 'Modo de teste local ativo (sem Supabase configurado).',
    },
    createCharacter: {
      title: 'Novo personagem',
      nameLabel: 'Nome',
      namePlaceholder: 'Ex: Sir Thais',
      nameHint: '3 a 20 letras; palavras separadas por um espaço.',
      nameError: 'Informe um nome válido (3 a 20 letras, apenas letras e espaços simples).',
      classLabel: 'Classe',
      sexLabel: 'Sexo',
      male: 'Masculino',
      female: 'Feminino',
      outfitNote:
        'Você inicia sua jornada em Antica com o outfit padrão Citizen. Outros outfits, addons e montarias podem ser desbloqueados dentro do jogo.',
      starterOutfitLabel: 'Outfit Padrão: Citizen',
      previewTitle: 'Prévia',
      walkToggle: 'Andar',
      floorToggle: 'Mostrar chão',
      appearanceTitle: 'Mudar aparência',
      parts: {
        hair: 'Cabelo',
        primary: 'Primária',
        secondary: 'Secundária',
        detail: 'Detalhe',
      },
      copyColors: 'Copiar cores',
      copiedColors: 'Copiado!',
      pasteColors: 'Colar',
      randomColors: 'Aleatório',
      backBtn: 'Voltar',
      createBtn: 'Criar personagem',
      classes: {
        knight: {
          label: 'Knight',
          desc: 'Luta corpo a corpo com espada, machado ou clava. Muita vida e escudo: aguenta a linha de frente.',
        },
        paladin: {
          label: 'Paladin',
          desc: 'Atirador ágil com arcos e lanças sagradas. Equilíbrio entre dano à distância e defesa.',
        },
        sorcerer: {
          label: 'Sorcerer',
          desc: 'Mestre das artes arcanas e energia elemental. Alto poder ofensivo com magias devastadoras.',
        },
        druid: {
          label: 'Druid',
          desc: 'Guardião da natureza e cura. Combina magias de gelo, terra e suporte essencial em grupo.',
        },
      },
    },
    game: {
      backToCharacters: 'Personagens',
      autoHuntOn: 'Auto-Caça: Ativa',
      autoHuntOff: 'Auto-Caça: Pausada',
      outfitBtn: 'Outfit',
      zonesTitle: 'Zonas de Caça',
      battleListTitle: 'Lista de Batalha',
      serverLogTitle: 'Registro do Servidor',
      hpLabel: 'Vida',
      manaLabel: 'Mana',
      xpLabel: 'EXP',
      goldLabel: 'Ouro',
      outfitModalTitle: 'Personalizar Outfit',
      starterBadge: 'Padrão inicial da conta',
      lockedOutfitNotice: 'Desbloqueável dentro do jogo (Loja / Quests)',
      applyOutfitBtn: 'Aplicar Outfit',
      closeBtn: 'Fechar',
      unlockedOutfitsTitle: 'Outfit Atual',
      futureOutfitsTitle: 'Outros Outfits (Em breve)',
      citizenDesc: 'Traje clássico dos cidadãos de Thais e Antica. Personalize as 4 cores abaixo.',
      zones: {
        fields: { name: 'Campos de Thais', req: 'Rotworms e Ratos' },
        ruins: { name: 'Ruínas Antigas', req: 'Esqueletos e Rotworms' },
        outpost: { name: 'Posto dos Orcs', req: 'Orcs Guerreiros' },
      },
      logEntered: 'Bem-vindo a Antica! Você entrou com o outfit Citizen.',
      logHit: 'Você causou {dmg} de dano em {mob}.',
      logLoot: 'Espólio de {mob}: +{gold} moedas de ouro · +{xp} EXP.',
      logLevelUp: 'Você avançou para o nível {level}!',
      logOutfitUpdated: 'Cores do outfit Citizen atualizadas.',
    },
  },
  en: {
    hero: {
      slogan: 'Hunt, level up and conquer — even while away.',
      subtitle: 'The first classic Idle RPG world in your browser.',
      description:
        'Explore iconic dungeons, collect mounts and evolve your hero in real time or AFK. No downloads, straight on PC or mobile.',
      guideLink: "Beginner's guide",
      faqLink: 'FAQ',
      discordLink: 'Discord',
      instagramLink: 'Instagram',
    },
    preloader: {
      phrases: [
        'Opening the gates of Thais...',
        'Polishing Crystal Coins...',
        'Loading the realm of Antica...',
        'Attuning the arcane portal...',
      ],
      cachedPhrase: 'Loading Antica from local cache...',
      loadingLabel: 'Preparing realm',
    },
    auth: {
      titles: {
        login: 'Sign In',
        signup: 'Create free account',
        forgot: 'Recover password',
      },
      fields: {
        accountLabel: 'Account or Email',
        accountPlaceholder: 'hero@anticaidle.com',
        emailLabel: 'Email',
        emailPlaceholder: 'you@email.com',
        heroNameLabel: 'Hero Name',
        heroNamePlaceholder: 'e.g. Lady Antica',
        passwordLabel: 'Password',
        passwordPlaceholder: '••••••••',
        confirmPasswordLabel: 'Confirm Password',
        confirmPasswordPlaceholder: '••••••••',
        rememberMe: 'Remember my account on this device',
        showPassword: 'Show password',
        hidePassword: 'Hide password',
      },
      actions: {
        login: 'Sign In',
        loginLoading: 'Opening gates...',
        signup: 'Create free account',
        signupLoading: 'Forging account...',
        forgot: 'Send recovery link',
        forgotLoading: 'Sending scroll...',
        forgotLink: 'Forgot password',
        noAccountPrefix: "Don't have an account yet?",
        createAccountLink: 'Create free account',
        hasAccountPrefix: 'Already have an account?',
        backToLoginLink: 'Sign in now',
        installPwa: 'Install Antica Idle',
        installIos: 'Install on iPhone / iPad',
        signOut: 'Sign Out',
        testLogin: 'Quick Test Entry (Demo)',
      },
      messages: {
        loginSuccess: 'Access granted! Preparing your journey in Antica.',
        signupSuccess:
          'Account created! Check your inbox to confirm your email.',
        forgotSuccess:
          'If this email is registered, we have sent you recovery instructions.',
        placeholderNoticeTitle: 'Supabase ready to connect',
        placeholderNoticeBody:
          'Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to authenticate real players via Supabase Auth.',
        passwordMismatch: 'Passwords do not match.',
        passwordTooShort: 'Password must be at least 6 characters long.',
        invalidEmail: 'Please enter a valid email address.',
        emptyFields: 'Please fill in all required fields.',
        authenticatedTitle: 'Active Session in Antica',
        authenticatedSubtitle: 'Connected via Supabase Auth as',
      },
      errors: {
        invalidCredentials: 'Invalid account or password. Please check your credentials.',
        emailNotConfirmed: 'Please confirm your email before entering the realm.',
        userAlreadyExists: 'An account with this email already exists.',
        rateLimit: 'Too many attempts. Please wait a moment and try again.',
        generic: 'Unable to complete request. Please try again.',
      },
    },
    guide: {
      title: "Beginner's Guide",
      close: 'Close',
      pillars: [
        {
          title: '1. Real-Time or AFK Progression',
          body: 'Your hero keeps hunting monsters, gathering gold and earning experience even when you close the browser.',
        },
        {
          title: '2. Classic Grid World (SQMs)',
          body: 'Inspired by the golden era of 1997, every dungeon, portal and battle follows classic browser RPG strategy.',
        },
        {
          title: '3. Mounts & Rare Equipment',
          body: 'Unlock mystical mounts, forge rare gear and hoard Crystal Coins to challenge iconic bosses in Antica.',
        },
      ],
      tip: 'PWA Tip: install Antica Idle to your home screen on mobile or desktop for instant full-screen launch.',
    },
    faq: {
      title: 'Frequently Asked Questions (FAQ)',
      subtitle: 'Everything you need to know before stepping through the Antica portal.',
      close: 'Close',
      items: [
        {
          question: 'Do I need to download a heavy installer?',
          answer:
            'No! Antica Idle runs directly in your browser (PC, iOS and Android). You can also install it as a lightweight PWA right from the login card.',
        },
        {
          question: 'Is the game free to play?',
          answer:
            'Yes, creating your account and playing Antica Idle is completely free. Click "Create free account" on the panel.',
        },
        {
          question: 'How does Idle / AFK progression work?',
          answer:
            'Even while you are away or working, your hero continues hunting in your chosen zone and collects loot when you return.',
        },
        {
          question: 'Can I play with the same account on PC and mobile?',
          answer:
            'Yes! Your progress is securely saved in the cloud. Simply sign in with the same account on any device.',
        },
      ],
    },
    pwa: {
      iosTitle: 'Install Antica Idle on iPhone / iPad',
      iosStep1: 'Tap the Share button in Safari toolbar.',
      iosStep2: 'Scroll down and tap "Add to Home Screen".',
      iosClose: 'Got it',
      offlineBanner: 'Offline Mode — Using locally cached assets',
    },
    rotateDevice: {
      title: 'Rotate your phone to play',
      subtitle:
        'Antica Idle is designed for landscape mode on iPhone, iPad and Android.',
      hint: 'Turn your device sideways to enter the realm.',
    },
    characters: {
      title: 'Characters',
      slotsLabel: 'slots',
      levelLabel: 'Level',
      createSlotTitle: 'Create character',
      freeSlotSubtitle: 'Free slot',
      lockedSlotTitle: 'Locked slot',
      lockedSlotSubtitle: 'In Store · 750 Antica Coins',
      signOut: 'Sign out',
      deleteBtn: 'Delete',
      confirmDelete: 'Confirm delete?',
      playBtn: 'Play',
      enteringWorld: 'Entering Antica as',
      testModeNotice: 'Local test mode active (Supabase not configured yet).',
    },
    createCharacter: {
      title: 'New character',
      nameLabel: 'Name',
      namePlaceholder: 'e.g. Sir Thais',
      nameHint: '3 to 20 letters; words separated by a single space.',
      nameError: 'Enter a valid name (3 to 20 letters, single spaces only).',
      classLabel: 'Class',
      sexLabel: 'Sex',
      male: 'Male',
      female: 'Female',
      outfitNote:
        'You start your journey in Antica wearing the default Citizen outfit. Other outfits, addons and mounts can be unlocked in-game later.',
      starterOutfitLabel: 'Starter Outfit: Citizen',
      previewTitle: 'Preview',
      walkToggle: 'Walk',
      floorToggle: 'Show floor',
      appearanceTitle: 'Customize appearance',
      parts: {
        hair: 'Head',
        primary: 'Primary',
        secondary: 'Secondary',
        detail: 'Detail',
      },
      copyColors: 'Copy colors',
      copiedColors: 'Copied!',
      pasteColors: 'Paste',
      randomColors: 'Random',
      backBtn: 'Back',
      createBtn: 'Create character',
      classes: {
        knight: {
          label: 'Knight',
          desc: 'Melee fighter wielding sword, axe or club. High health and shield mastery for the front line.',
        },
        paladin: {
          label: 'Paladin',
          desc: 'Agile marksman with bows and holy spears. Balanced ranged damage and survivability.',
        },
        sorcerer: {
          label: 'Sorcerer',
          desc: 'Master of arcane arts and elemental energy. High burst damage with devastating spells.',
        },
        druid: {
          label: 'Druid',
          desc: 'Guardian of nature and healing. Combines ice and earth spells with vital party support.',
        },
      },
    },
    game: {
      backToCharacters: 'Characters',
      autoHuntOn: 'Auto-Hunt: Active',
      autoHuntOff: 'Auto-Hunt: Paused',
      outfitBtn: 'Outfit',
      zonesTitle: 'Hunting Grounds',
      battleListTitle: 'Battle List',
      serverLogTitle: 'Server Log',
      hpLabel: 'HP',
      manaLabel: 'Mana',
      xpLabel: 'EXP',
      goldLabel: 'Gold',
      outfitModalTitle: 'Customize Outfit',
      starterBadge: 'Account starter default',
      lockedOutfitNotice: 'Unlockable in-game (Store / Quests)',
      applyOutfitBtn: 'Apply Outfit',
      closeBtn: 'Close',
      unlockedOutfitsTitle: 'Current Outfit',
      futureOutfitsTitle: 'Other Outfits (Coming Soon)',
      citizenDesc: 'Classic attire of Thais and Antica citizens. Customize all 4 color channels below.',
      zones: {
        fields: { name: 'Thais Fields', req: 'Rotworms & Rats' },
        ruins: { name: 'Ancient Ruins', req: 'Skeletons & Rotworms' },
        outpost: { name: 'Orc Outpost', req: 'Orc Warriors' },
      },
      logEntered: 'Welcome to Antica! Entered world with Citizen outfit.',
      logHit: 'You deal {dmg} damage to {mob}.',
      logLoot: 'Loot of {mob}: +{gold} gold coins · +{xp} EXP.',
      logLevelUp: 'You advanced to level {level}!',
      logOutfitUpdated: 'Citizen outfit colors updated.',
    },
  },
  es: {
    hero: {
      slogan: 'Caza, evoluciona y conquista — incluso cuando estés lejos.',
      subtitle: 'El primer mundo clásico de RPG Idle en el navegador.',
      description:
        'Explora mazmorras icónicas, colecciona monturas y evoluciona a tu héroe en tiempo real o AFK. Sin descargas, directo en PC o móvil.',
      guideLink: 'Guía de principiantes',
      faqLink: 'Preguntas (FAQ)',
      discordLink: 'Discord',
      instagramLink: 'Instagram',
    },
    preloader: {
      phrases: [
        'Abriendo las puertas de Thais...',
        'Puliendo Crystal Coins...',
        'Cargando el reino de Antica...',
        'Sintonizando el portal arcano...',
      ],
      cachedPhrase: 'Cargando Antica desde caché local...',
      loadingLabel: 'Preparando reino',
    },
    auth: {
      titles: {
        login: 'Entrar',
        signup: 'Crear cuenta gratis',
        forgot: 'Recuperar contraseña',
      },
      fields: {
        accountLabel: 'Cuenta o Correo',
        accountPlaceholder: 'heroe@anticaidle.com',
        emailLabel: 'Correo electrónico',
        emailPlaceholder: 'tu@correo.com',
        heroNameLabel: 'Nombre del Héroe',
        heroNamePlaceholder: 'Ej: Lady Antica',
        passwordLabel: 'Contraseña',
        passwordPlaceholder: '••••••••',
        confirmPasswordLabel: 'Confirmar Contraseña',
        confirmPasswordPlaceholder: '••••••••',
        rememberMe: 'Recordar mi cuenta en este dispositivo',
        showPassword: 'Mostrar contraseña',
        hidePassword: 'Ocultar contraseña',
      },
      actions: {
        login: 'Entrar',
        loginLoading: 'Abriendo puertas...',
        signup: 'Crear cuenta gratis',
        signupLoading: 'Forjando cuenta...',
        forgot: 'Enviar enlace de recuperación',
        forgotLoading: 'Enviando pergamino...',
        forgotLink: 'Olvidé mi contraseña',
        noAccountPrefix: '¿Aún no tienes cuenta?',
        createAccountLink: 'Crear cuenta gratis',
        hasAccountPrefix: '¿Ya tienes una cuenta?',
        backToLoginLink: 'Entrar ahora',
        installPwa: 'Instalar Antica Idle',
        installIos: 'Instalar en iPhone / iPad',
        signOut: 'Cerrar Sesión',
        testLogin: 'Entrada rápida (Modo Prueba)',
      },
      messages: {
        loginSuccess: '¡Acceso confirmado! Preparando tu viaje en Antica.',
        signupSuccess:
          '¡Cuenta creada! Revisa tu correo electrónico para confirmar el acceso.',
        forgotSuccess:
          'Si este correo está registrado, te enviamos instrucciones de recuperación.',
        placeholderNoticeTitle: 'Supabase listo para conectar',
        placeholderNoticeBody:
          'Configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY para autenticar jugadores reales con Supabase Auth.',
        passwordMismatch: 'Las contraseñas no coinciden.',
        passwordTooShort: 'La contraseña debe tener al menos 6 caracteres.',
        invalidEmail: 'Ingresa un correo electrónico válido.',
        emptyFields: 'Completa todos los campos obligatorios.',
        authenticatedTitle: 'Sesión Activa en Antica',
        authenticatedSubtitle: 'Conectado con Supabase Auth como',
      },
      errors: {
        invalidCredentials: 'Cuenta o contraseña incorrectos.',
        emailNotConfirmed: 'Confirma tu correo electrónico antes de entrar al reino.',
        userAlreadyExists: 'Ya existe una cuenta registrada con este correo.',
        rateLimit: 'Demasiados intentos. Espera un momento e inténtalo de nuevo.',
        generic: 'No se pudo completar la solicitud. Inténtalo de nuevo.',
      },
    },
    guide: {
      title: 'Guía de Principiantes',
      close: 'Cerrar',
      pillars: [
        {
          title: '1. Progresión en Tiempo Real o AFK',
          body: 'Tu héroe sigue cazando monstruos, reuniendo oro y ganando experiencia incluso cuando cierras el navegador.',
        },
        {
          title: '2. Mundo Clásico en Cuadrícula (SQMs)',
          body: 'Inspirado en la era dorada de 1997, cada mazmorra, portal y batalla sigue la estrategia clásica de RPG.',
        },
        {
          title: '3. Monturas y Equipo Raro',
          body: 'Desbloquea monturas místicas, forja equipo raro y acumula Crystal Coins para desafiar jefes en Antica.',
        },
      ],
      tip: 'Consejo PWA: instala Antica Idle en la pantalla de inicio de tu móvil o PC para abrirlo en pantalla completa.',
    },
    faq: {
      title: 'Preguntas Frecuentes (FAQ)',
      subtitle: 'Todo lo que necesitas saber antes de cruzar el portal de Antica.',
      close: 'Cerrar',
      items: [
        {
          question: '¿Necesito descargar algún instalador pesado?',
          answer:
            '¡No! Antica Idle funciona directo en tu navegador (PC, iOS y Android). También puedes instalarlo como App PWA ligera desde el panel de acceso.',
        },
        {
          question: '¿El juego es gratuito?',
          answer:
            'Sí, crear tu cuenta y jugar en Antica Idle es totalmente gratis. Haz clic en "Crear cuenta gratis" en el panel.',
        },
        {
          question: '¿Cómo funciona el sistema Idle / AFK?',
          answer:
            'Incluso mientras estás desconectado o trabajando, tu personaje sigue cazando en la zona elegida y reúne botín al volver.',
        },
        {
          question: '¿Puedo jugar la misma cuenta en PC y móvil?',
          answer:
            '¡Sí! Tu progreso se guarda de forma segura en la nube. Solo inicia sesión con la misma cuenta en cualquier dispositivo.',
        },
      ],
    },
    pwa: {
      iosTitle: 'Instalar Antica Idle en iPhone / iPad',
      iosStep1: 'Toca el botón Compartir en la barra de Safari.',
      iosStep2: 'Desplázate hacia abajo y toca "Añadir a pantalla de inicio".',
      iosClose: 'Entendido',
      offlineBanner: 'Modo Sin Conexión — Recursos en caché local activos',
    },
    rotateDevice: {
      title: 'Gira tu teléfono para jugar',
      subtitle:
        'Antica Idle está diseñado para pantalla horizontal en iPhone, iPad y Android.',
      hint: 'Gira tu dispositivo de lado para entrar al reino.',
    },
    characters: {
      title: 'Personajes',
      slotsLabel: 'espacios',
      levelLabel: 'Nivel',
      createSlotTitle: 'Crear personaje',
      freeSlotSubtitle: 'Espacio libre',
      lockedSlotTitle: 'Espacio bloqueado',
      lockedSlotSubtitle: 'En Tienda · 750 Antica Coins',
      signOut: 'Cerrar sesión',
      deleteBtn: 'Eliminar',
      confirmDelete: '¿Confirmar eliminación?',
      playBtn: 'Jugar',
      enteringWorld: 'Entrando a Antica con',
      testModeNotice: 'Modo de prueba local activo (sin Supabase configurado).',
    },
    createCharacter: {
      title: 'Nuevo personaje',
      nameLabel: 'Nombre',
      namePlaceholder: 'Ej: Sir Thais',
      nameHint: '3 a 20 letras; palabras separadas por un espacio.',
      nameError: 'Ingresa un nombre válido (3 a 20 letras y espacios simples).',
      classLabel: 'Clase',
      sexLabel: 'Sexo',
      male: 'Masculino',
      female: 'Femenino',
      outfitNote:
        'Empiezas tu aventura en Antica con el outfit estándar Citizen. Otros outfits y monturas se desbloquean dentro del juego.',
      starterOutfitLabel: 'Outfit Estándar: Citizen',
      previewTitle: 'Vista previa',
      walkToggle: 'Caminar',
      floorToggle: 'Mostrar suelo',
      appearanceTitle: 'Cambiar apariencia',
      parts: {
        hair: 'Cabello',
        primary: 'Primaria',
        secondary: 'Secundaria',
        detail: 'Detalle',
      },
      copyColors: 'Copiar colores',
      copiedColors: '¡Copiado!',
      pasteColors: 'Pegar',
      randomColors: 'Aleatorio',
      backBtn: 'Volver',
      createBtn: 'Crear personaje',
      classes: {
        knight: {
          label: 'Knight',
          desc: 'Combate cuerpo a cuerpo con espada, hacha o maza. Gran resistencia y escudo en primera línea.',
        },
        paladin: {
          label: 'Paladin',
          desc: 'Tirador ágil con arcos y lanzas sagradas. Equilibrio entre daño a distancia y defensa.',
        },
        sorcerer: {
          label: 'Sorcerer',
          desc: 'Maestro de las artes arcanas y energía elemental. Alto poder ofensivo con hechizos devastadores.',
        },
        druid: {
          label: 'Druid',
          desc: 'Guardián de la naturaleza y sanación. Combina magia de hielo, tierra y soporte vital.',
        },
      },
    },
    game: {
      backToCharacters: 'Personajes',
      autoHuntOn: 'Auto-Caza: Activa',
      autoHuntOff: 'Auto-Caza: Pausada',
      outfitBtn: 'Outfit',
      zonesTitle: 'Zonas de Caza',
      battleListTitle: 'Lista de Batalla',
      serverLogTitle: 'Registro del Servidor',
      hpLabel: 'Vida',
      manaLabel: 'Maná',
      xpLabel: 'EXP',
      goldLabel: 'Oro',
      outfitModalTitle: 'Personalizar Outfit',
      starterBadge: 'Estándar inicial de la cuenta',
      lockedOutfitNotice: 'Desbloqueable en el juego (Tienda / Misiones)',
      applyOutfitBtn: 'Aplicar Outfit',
      closeBtn: 'Cerrar',
      unlockedOutfitsTitle: 'Outfit Actual',
      futureOutfitsTitle: 'Otros Outfits (Próximamente)',
      citizenDesc: 'Atuendo clásico de los ciudadanos de Thais y Antica. Personaliza los 4 colores.',
      zones: {
        fields: { name: 'Campos de Thais', req: 'Rotworms y Ratas' },
        ruins: { name: 'Ruinas Antiguas', req: 'Esqueletos y Rotworms' },
        outpost: { name: 'Puesto de Orcos', req: 'Orcos Guerreros' },
      },
      logEntered: '¡Bienvenido a Antica! Entraste con el outfit Citizen.',
      logHit: 'Causaste {dmg} de daño a {mob}.',
      logLoot: 'Botín de {mob}: +{gold} monedas de oro · +{xp} EXP.',
      logLevelUp: '¡Subiste al nivel {level}!',
      logOutfitUpdated: 'Colores del outfit Citizen actualizados.',
    },
  },
};
