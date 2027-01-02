export type Lang = 'fr' | 'ar';
export type AppId = 'stock' | 'salaire' | 'ventes';
export type OrderProductId = AppId | 'boutique';

export const ASSETS = {
  hero: '/src/assets/images/hero_bakery_interior_1798576604789.jpg',
  stock: '/src/assets/images/theme_bakery_stock_1798579243359.jpg',
  salaire: '/src/assets/images/theme_bakery_salary_1798579242451.jpg',
  ventes: '/src/assets/images/theme_bakery_sales_1798579243180.jpg',
  boutiqueHero: '/src/assets/images/theme_boutique_hero_1798846459281.jpg',
  boutiquePos: '/src/assets/images/theme_boutique_pos_1798846459008.jpg',
  boutiqueScreens: {
    pos: '/assets/aistudio/Capture_d__cran_du_2027-01-02_00-55-13_2d920d61.png',
    sales: '/assets/aistudio/Capture_d__cran_du_2027-01-02_00-55-37_e3b6197d.png',
    stock: '/assets/aistudio/Capture_d__cran_du_2027-01-02_00-56-24_be83f67e.png',
    suppliers: '/assets/aistudio/Capture_d__cran_du_2027-01-02_00-56-57_bc2dd7b3.png',
    security: '/assets/aistudio/Capture_d__cran_du_2027-01-02_00-57-36_4aa1ec97.png',
    hardware: '/assets/aistudio/Capture_d__cran_du_2027-01-02_00-53-13_278b86f7.png',
  },
} as const;

export const LINKS = {
  installShortUrl: 'https://youtube.com/shorts/AzGqDlYA1ng',
  installShortId: 'AzGqDlYA1ng',
  telegram: 'https://t.me/intrimind',
  whatsappUrl: 'https://wa.me/213792848410',
  email: 'intrimind@gmail.com',
  phone1Display: '05 52 14 43 87',
  phone1Href: 'tel:0552144387',
  phone2Display: '07 92 84 84 10',
  phone2Href: 'tel:0792848410',
  boutiqueExeUrl:
    'https://www.dropbox.com/scl/fi/1u1l8f71j5z3z2wyvb3sb/Gestion-Boutique-Setup-1.0.0.exe?rlkey=wrj0afaaajsear492gzjhzl74&st=s34rw40w&dl=1',
  boutiqueDemoUrl: 'https://gestion-boutique-demo.vercel.app',
  boutiqueCloudUrl: 'https://gestionnaire-de-vente.vercel.app',
  apps: {
    stock: {
      apkUrl:
        'https://www.dropbox.com/scl/fi/peyphhiyccjnu5o9bcsg7/Stock.apk?rlkey=btirrqe9t0t34a8067ndnlu06&st=6ml7ttlx&dl=1',
      shortUrl: 'https://www.youtube.com/shorts/Abu-eBGm36A',
      shortId: 'Abu-eBGm36A',
    },
    salaire: {
      apkUrl:
        'https://www.dropbox.com/scl/fi/itculkrzmu3iq5dgupmri/Salaire.apk?rlkey=14vnz9hwg923acijvjlahavzd&st=4fxj4de7&dl=1',
      shortUrl: 'https://www.youtube.com/shorts/34A6LW_ifB8',
      shortId: '34A6LW_ifB8',
    },
    ventes: {
      apkUrl:
        'https://www.dropbox.com/scl/fi/n10u08txdx971tikox62m/Vente.apk?rlkey=62u2jtxbzfc5wcsg6wmoyn77o&st=cuj63xk0&dl=1',
      shortUrl: 'https://www.youtube.com/shorts/6LA5kgD1tAM',
      shortId: '6LA5kgD1tAM',
    },
  },
} as const;

export interface AppCopy {
  id: AppId;
  number: string;
  name: string;
  kicker: string;
  summary: string;
  features: string[];
  outcome: string;
  imageAlt: string;
  downloadLabel: string;
  demoLabel: string;
  youtubeDirectLabel: string;
  tryLabel: string;
}

export interface BoutiqueScreenItem {
  id: 'pos' | 'sales' | 'stock' | 'suppliers' | 'security' | 'hardware';
  title: string;
  caption: string;
  alt: string;
}

export interface SiteCopy {
  pageTitle: string;
  nav: {
    home: string;
    apps: string;
    faq: string;
    install: string;
    contact: string;
    cta: string;
    langSwitchLabel: string;
    openMenu: string;
    closeMenu: string;
    mainNavLabel: string;
    mobileNavLabel: string;
    dropdown: {
      bakeryTitle: string;
      bakeryMeta: string;
      bakeryItems: { id: AppId; label: string }[];
      boutiqueTitle: string;
      boutiqueMeta: string;
      boutiqueDesc: string;
      boutiqueDemoLink: string;
      boutiqueCloudLink: string;
    };
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    bakeryCard: {
      meta: string;
      title: string;
      desc: string;
      cta: string;
    };
    boutiqueCard: {
      meta: string;
      title: string;
      desc: string;
      cta: string;
      downloadCta: string;
      demoCta: string;
      cloudLoginCta: string;
    };
    footnote: string;
  };
  appsSection: {
    kicker: string;
    title: string;
    subtitle: string;
    requestLicenseLabel: string;
    filters: { id: 'toutes' | AppId; label: string }[];
    items: AppCopy[];
  };
  boutiqueSection: {
    kicker: string;
    meta: string;
    title: string;
    subtitle: string;
    audienceLabel: string;
    audienceText: string;
    primaryCta: string;
    demoCta: string;
    cloudCta: string;
    secondaryCta: string;
    footnote: string;
    heroAlt: string;
    posAlt: string;
    metrics: { value: string; label: string; detail: string }[];
    accessModesKicker: string;
    accessModesTitle: string;
    accessModesSubtitle: string;
    accessModes: {
      id: 'demo' | 'windows' | 'cloud';
      title: string;
      subtitle: string;
      description: string;
      cta: string;
      kind: 'external-demo' | 'external-exe' | 'external-cloud';
      recommended?: boolean;
    }[];
    accessModesContactCta: string;
    featuresTitle: string;
    featuresSubtitle: string;
    featureGroups: {
      number: string;
      title: string;
      items: { name: string; desc: string }[];
    }[];
    screensKicker: string;
    screensTitle: string;
    screensSubtitle: string;
    screensZoomHint: string;
    screensCloseLabel: string;
    screensPrevLabel: string;
    screensNextLabel: string;
    screens: BoutiqueScreenItem[];
    highlightsTitle: string;
    highlights: { number: string; title: string; text: string }[];
    offerTitle: string;
    offerSteps: { number: string; title: string; text: string }[];
    offerNote: string;
  };
  installSection: {
    kicker: string;
    title: string;
    subtitle: string;
    steps: { number: string; title: string; text: string }[];
    watchOnYoutube: string;
    videoTitle: string;
    playOverlayLabel: string;
    note: string;
  };
  previewSection: {
    kicker: string;
    title: string;
    subtitle: string;
    tabs: { id: AppId; label: string }[];
    reset: string;
    stock: {
      title: string;
      desc: string;
      subInventory: string;
      subFinances: string;
      colProduct: string;
      colStock: string;
      colThreshold: string;
      colBorrowed: string;
      colLent: string;
      colStatus: string;
      statusCritical: string;
      statusWarn: string;
      statusOk: string;
      formTitle: string;
      labelItem: string;
      labelType: string;
      labelQty: string;
      labelPartner: string;
      validateBtn: string;
      recentTitle: string;
      movementLabels: Record<
        | 'ENTREE'
        | 'SORTIE'
        | 'EMPRUNT'
        | 'PRET'
        | 'RETOUR_EMPRUNT'
        | 'RETOUR_PRET',
        string
      >;
      totalPurchased: string;
      totalPaid: string;
      totalDebt: string;
      colSupplier: string;
      colPurchase: string;
      colPaid: string;
      colDebt: string;
      colAction: string;
      settled: string;
      paidBadge: string;
      payBtnPrefix: string;
      paymentMsg: (amount: string, supplier: string) => string;
    };
    salaire: {
      title: string;
      desc: string;
      totalPayroll: string;
      colEmployee: string;
      colType: string;
      colBase: string;
      colNet: string;
      selectedLabel: string;
      amountLabel: string;
      btnAbsence: string;
      btnAdvance: string;
      btnBonus: string;
      historyTitle: string;
      emptyHistory: string;
      paymentTypes: Record<'HOURLY' | 'DAILY' | 'WEEKLY' | 'MONTHLY', string>;
      evAbsence: string;
      evAdvance: string;
      evBonus: string;
    };
    ventes: {
      title: string;
      desc: string;
      btnDemo: string;
      btnDownload: string;
      note: string;
    };
  };
  benefitsSection: {
    kicker: string;
    title: string;
    items: { number: string; title: string; text: string }[];
  };
  faqSection: {
    kicker: string;
    title: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  contactSection: {
    kicker: string;
    title: string;
    subtitle: string;
    directPhoneLabel: string;
    whatsappLabel: string;
    whatsappAction: string;
    telegramLabel: string;
    telegramAction: string;
    emailLabel: string;
    formTitle: string;
    formSubtitle: string;
    tabs: {
      bakery: string;
      bakerySub: string;
      boutique: string;
      boutiqueSub: string;
    };
    fullName: string;
    fullNamePlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    messageLabel: string;
    submitBtn: string;
    errName: string;
    errPhone: string;
    errApps: string;
    bakery: {
      tag: string;
      formTitle: string;
      formSubtitle: string;
      businessLabel: string;
      businessPlaceholder: string;
      errBusiness: string;
      appsLabel: string;
      devicesLabel: string;
      codeLabel: string;
      codePlaceholder: string;
      messagePlaceholder: string;
      emailSubject: (business: string, apps: string) => string;
    };
    boutique: {
      tag: string;
      cloudTag: string;
      formTitle: string;
      formSubtitle: string;
      modeLabel: string;
      modeWindows: string;
      modeCloud: string;
      businessLabel: string;
      businessPlaceholder: string;
      errBusiness: string;
      activityLabel: string;
      activityPlaceholder: string;
      pcsLabel: string;
      codeLabel: string;
      codePlaceholder: string;
      codeHint: string;
      messagePlaceholder: string;
      emailSubject: (business: string) => string;
      cloudEmailSubject: (business: string) => string;
    };
    sentTitle: string;
    sentText: (name: string, productTag: string) => string;
    summaryLabel: string;
    sentWhatsappBtn: string;
    sentTelegramBtn: string;
    sentEmailBtn: string;
    copyMessageBtn: string;
    copiedBtn: string;
    telegramHint: string;
    newMsgBtn: string;
  };
  videoModal: {
    close: string;
    openYoutube: string;
  };
  footer: {
    tagline: string;
    copyright: string;
  };
  currencySuffix: string;
}

export const TRANSLATIONS: Record<Lang, SiteCopy> = {
  fr: {
    pageTitle:
      'Intrimind — Logiciels de gestion hors ligne (Boulangerie & Boutique)',
    nav: {
      home: 'Accueil',
      apps: 'Applications',
      faq: 'Questions',
      install: 'Installation',
      contact: 'Contact',
      cta: 'Contact',
      langSwitchLabel: 'العربية',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      mainNavLabel: 'Navigation principale',
      mobileNavLabel: 'Navigation mobile',
      dropdown: {
        bakeryTitle: 'Suite Boulangerie',
        bakeryMeta: 'Android · Essai gratuit 7 jours',
        bakeryItems: [
          { id: 'stock', label: '01. Gestion de Stock' },
          { id: 'salaire', label: '02. Gestion des Salaires' },
          { id: 'ventes', label: '03. Gestion des Ventes' },
        ],
        boutiqueTitle: 'Gestion Boutique',
        boutiqueMeta: 'Windows · Démo en ligne · Web Cloud',
        boutiqueDesc:
          'Caisse POS, douchette, étiquettes code-barres, commandes, devis et clôture Z.',
        boutiqueDemoLink: 'Tester la démo',
        boutiqueCloudLink: 'Accès client Web',
      },
    },
    hero: {
      kicker: 'Logiciels de gestion hors ligne · Dinar algérien (DA)',
      title: 'Des logiciels simples et fiables pour gérer votre commerce.',
      subtitle:
        'Intrimind conçoit des applications prêtes à l’emploi sur Android et Windows : vos données restent sur vos propres appareils, sans abonnement mensuel ni dépendance à Internet.',
      bakeryCard: {
        meta: 'Android · Essai gratuit 7 jours',
        title: 'Suite Boulangerie',
        desc: 'Trois applications dédiées aux fournils et boulangeries : Stock (emprunts, prêts & dettes), Salaire et Ventes.',
        cta: 'Voir la Suite Boulangerie',
      },
      boutiqueCard: {
        meta: 'Windows · Démo en ligne · Web Cloud',
        title: 'Gestion Boutique',
        desc: 'Logiciel complet de caisse (POS) et gestion de détail : tickets 80/58 mm, stock, étiquettes EAN-13, devis et clôture Z.',
        cta: 'Voir Gestion Boutique',
        downloadCta: 'Télécharger (.exe — essai 15 j)',
        demoCta: 'Essayer la démo en ligne',
        cloudLoginCta: 'Déjà client Web ? Se connecter',
      },
      footnote:
        'Téléchargements directs · Essais gratuits sans engagement · Support direct téléphone, WhatsApp & Telegram',
    },
    appsSection: {
      kicker: 'Suite Boulangerie · Android',
      title: 'Trois applications Android pour chaque poste de votre boulangerie.',
      subtitle:
        'Téléchargez chaque APK, profitez de 7 jours d’essai gratuit sur votre appareil, regardez la démo YouTube puis contactez-nous pour activer votre licence.',
      requestLicenseLabel: 'Activer cette app',
      filters: [
        { id: 'toutes', label: 'Toutes (3)' },
        { id: 'stock', label: 'Stock' },
        { id: 'salaire', label: 'Salaire' },
        { id: 'ventes', label: 'Ventes' },
      ],
      items: [
        {
          id: 'stock',
          number: '01',
          name: 'Gestion de Stock',
          kicker: 'Matières premières · Emballages · Dettes',
          summary:
            'Gardez un œil précis sur vos sacs de farine, levure, huile et emballages. Enregistrez les entrées, sorties, emprunts et prêts entre boulangeries partenaires, ainsi que vos achats à crédit et versements fournisseurs.',
          features: [
            'Alertes automatiques dès qu’un produit atteint son seuil minimal',
            'Suivi des emprunts et prêts avec les confrères boulangers',
            'Comptes fournisseurs en DA (achat, payé cash et dette restante)',
            'Sauvegarde et restauration complète au format CSV',
          ],
          outcome: 'Essai gratuit de 7 jours · Évite les ruptures et suit les dettes',
          imageAlt:
            'Réserve de boulangerie organisée avec sacs de farine, bocaux de levure et sachets kraft',
          downloadLabel: 'Télécharger Stock.apk',
          demoLabel: 'Lire la démo ici',
          youtubeDirectLabel: 'Voir sur YouTube',
          tryLabel: 'Aperçu interactif',
        },
        {
          id: 'salaire',
          number: '02',
          name: 'Gestion des Salaires',
          kicker: 'Équipe · Avances · Absences · Primes',
          summary:
            'Fini les calculs sur cahier en fin de mois. Enregistrez vos employés selon leur mode de paie et saisissez chaque absence, avance ou prime en un geste pour obtenir le net à payer exact.',
          features: [
            'Paie horaire, journalière, hebdomadaire ou mensuelle',
            'Ajout rapide d’une absence (1 jour), d’une avance ou d’une prime',
            'Calcul immédiat du net à payer par employé et du total masse salariale',
            'Rappel quotidien configurable et verrouillage par mot de passe',
          ],
          outcome: 'Essai gratuit de 7 jours · Clarté totale avec votre équipe',
          imageAlt:
            'Bureau calme de boulangerie avec tablette, carnet et tablier plié',
          downloadLabel: 'Télécharger Salaire.apk',
          demoLabel: 'Lire la démo ici',
          youtubeDirectLabel: 'Voir sur YouTube',
          tryLabel: 'Aperçu interactif',
        },
        {
          id: 'ventes',
          number: '03',
          name: 'Gestion des Ventes',
          kicker: 'Comptoir · Recettes · Suivi journalier',
          summary:
            'Complétez votre suite Android avec le suivi de vos ventes quotidiennes en boulangerie. Visionnez la vidéo de démonstration sur YouTube pour découvrir l’interface et téléchargez directement l’application.',
          features: [
            'Téléchargement direct du fichier Vente.apk',
            'Démonstration complète disponible en vidéo courte (Short)',
            'Conçue pour fonctionner en complément de Stock et Salaire',
            'Activation rapide via téléphone, WhatsApp ou Telegram',
          ],
          outcome: 'Essai gratuit de 7 jours · Complète toute votre gestion',
          imageAlt:
            'Comptoir de boulangerie lors d’une vente de baguettes chaudes en sachet kraft',
          downloadLabel: 'Télécharger Vente.apk',
          demoLabel: 'Lire la démo ici',
          youtubeDirectLabel: 'Voir sur YouTube',
          tryLabel: 'Aperçu',
        },
      ],
    },
    boutiqueSection: {
      kicker: 'Commerces & boutiques de détail · Windows · Web',
      meta: 'Windows 64 bits · Démo en ligne · Web Cloud · Français · Dinar algérien (DA) · Version 1.0.0',
      title: 'Gestion Boutique',
      subtitle:
        'Logiciel de caisse et de gestion complète pour boutiques et commerces de détail — disponible en version Windows hors ligne, en démo interactive et en accès Web Cloud privé.',
      audienceLabel: 'Pensé pour',
      audienceText:
        'Magasins de décoration, prêt-à-porter, quincaillerie, cosmétique, accessoires et boutiques multi-articles.',
      primaryCta: 'Télécharger (.exe — essai 15 j)',
      demoCta: 'Essayer la démo en ligne',
      cloudCta: 'Espace Web Cloud',
      secondaryCta: 'Demander une licence à vie ou un accès Web',
      footnote:
        'Installateur Windows .exe prêt à l’emploi · Démo en ligne sans compte · Espace Web privé sur invitation',
      heroAlt:
        'Intérieur moderne d’une boutique de décoration avec comptoir de caisse, ordinateur et douchette code-barres',
      posAlt:
        'Poste de caisse avec douchette code-barres, rouleaux de tickets thermiques et étiquettes adhésives',
      metrics: [
        {
          value: '15 jours',
          label: 'Essai gratuit complet',
          detail: 'Aucune donnée perdue ensuite',
        },
        {
          value: '3 modes',
          label: 'Windows · Démo · Web',
          detail: 'Selon votre besoin terrain',
        },
        {
          value: '80 & 58 mm',
          label: 'Tickets thermiques',
          detail: 'Douchette USB compatible',
        },
        {
          value: 'EAN-13 (613)',
          label: 'Codes-barres & étiquettes',
          detail: '4 formats d’étiquettes',
        },
      ],
      accessModesKicker: '3 modes d’accès',
      accessModesTitle: 'Choisissez la formule adaptée à votre boutique.',
      accessModesSubtitle:
        'Testez immédiatement dans le navigateur, installez la version Windows hors ligne sur votre PC ou demandez votre espace Web privé synchronisé.',
      accessModes: [
        {
          id: 'demo',
          title: 'Démo en ligne (gratuite, immédiate)',
          subtitle: 'Navigateur · Sans installation · Sans compte',
          description:
            'Testez l’application directement dans le navigateur sans rien installer ni créer de compte. Mode bac à sable : les données d’exemple sont réinitialisées à chaque actualisation, les exports sont désactivés et les tickets portent la mention « DÉMO ».',
          cta: 'Essayer la démo en ligne',
          kind: 'external-demo',
        },
        {
          id: 'windows',
          title: 'Windows .exe (100 % hors ligne)',
          subtitle: 'Recommandé · Essai 15 jours · Licence à vie',
          description:
            'Logiciel installé directement sur votre PC, sans dépendance à Internet et sans abonnement mensuel. Essai gratuit de 15 jours, vos vraies données restent sur votre ordinateur, impression réelle des tickets (80/58 mm) et étiquettes code-barres, puis activation unique à vie.',
          cta: 'Télécharger (.exe — essai 15 j)',
          kind: 'external-exe',
          recommended: true,
        },
        {
          id: 'cloud',
          title: 'Web Cloud (accès client privé, sur invitation)',
          subtitle: 'PC, tablette & téléphone · Synchronisation en ligne',
          description:
            'La version complète accessible depuis n’importe quel appareil (PC, tablette ou téléphone) avec sauvegarde et synchronisation automatiques en ligne. Chaque boutique dispose de son propre espace sécurisé et strictement isolé, créé manuellement par IntriMind (aucune inscription publique). Idéal pour les commerçants qui veulent consulter leurs ventes, stock et commandes à distance ou travailler sur plusieurs appareils.',
          cta: 'Accès client Web',
          kind: 'external-cloud',
        },
      ],
      accessModesContactCta: 'Demander une licence à vie ou un accès Web',
      featuresTitle: 'Tout ce qu’il faut pour piloter votre boutique au quotidien.',
      featuresSubtitle:
        'Chaque module est intégré dans le même logiciel Windows, prêt à fonctionner dès l’installation avec votre matériel habituel.',
      featureGroups: [
        {
          number: '01',
          title: 'Caisse (POS) & Ventes',
          items: [
            {
              name: 'Caisse rapide au comptoir',
              desc: 'Compatible douchette code-barres USB, remises, paiements espèces, carte, virement ou chèque, et impression de tickets thermiques 80 mm et 58 mm.',
            },
            {
              name: 'Tableau de bord clair',
              desc: 'Vue rapide du chiffre d’affaires, des ventes récentes, des ruptures de stock et des échéances de commandes.',
            },
            {
              name: 'Ventes & Retours clients',
              desc: 'Historique filtrable, réimpression de tickets et gestion des retours avec bon de retour imprimable.',
            },
          ],
        },
        {
          number: '02',
          title: 'Stock, Catalogue & Étiquettes',
          items: [
            {
              name: 'Stock & catalogue complet',
              desc: 'Articles, références (SKU), codes-barres EAN-13 (préfixe Algérie 613), détection automatique des doublons, catégories personnalisables, mouvements et export CSV.',
            },
            {
              name: 'Impression d’étiquettes code-barres',
              desc: 'Formats intégrés 45×35, 40×20, 50×30 et 60×40 mm pour étiqueter vos rayons rapidement.',
            },
          ],
        },
        {
          number: '03',
          title: 'Commandes, Devis & Clients',
          items: [
            {
              name: 'Commandes & Devis',
              desc: 'Création de devis convertibles en commandes, remise client automatique (%), gestion des acomptes avec reçu imprimable, suivi des statuts et alertes d’échéance.',
            },
            {
              name: 'Fichier client',
              desc: 'Coordonnées, historique complet des achats et commandes, et remise dédiée par client.',
            },
          ],
        },
        {
          number: '04',
          title: 'Fournisseurs & Clôture de caisse (Z)',
          items: [
            {
              name: 'Fournisseurs & Réceptions',
              desc: 'Annuaire fournisseurs, bons de livraison (BL), import CSV de factures fournisseurs et entrée automatique en stock.',
            },
            {
              name: 'Comptabilité & Clôture (Z)',
              desc: 'Suivi des dépenses par catégorie, estimation de marge, ventilation des ventes du jour par mode de paiement, calcul de l’écart du tiroir-caisse et export CSV.',
            },
          ],
        },
        {
          number: '05',
          title: 'Sécurité & confort d’utilisation',
          items: [
            {
              name: 'Accès Gérant & mode Vendeur',
              desc: 'Compte Gérant protégeable par mot de passe et mode Vendeur à accès limité pour sécuriser votre caisse.',
            },
            {
              name: 'Sauvegarde locale & confort',
              desc: 'Sauvegarde et restauration JSON vers clé USB ou disque externe, mode clair et mode sombre, test matériel intégré (douchette, tickets, étiquettes) et menu clic droit natif (Copier / Coller / Couper).',
            },
          ],
        },
      ],
      screensKicker: 'Aperçu réel du logiciel',
      screensTitle: 'Six captures réelles de Gestion Boutique.',
      screensSubtitle:
        'Interface sombre haute lisibilité (mode clair également inclus) avec données de démonstration. Cliquez sur une capture pour l’agrandir.',
      screensZoomHint: 'Agrandir',
      screensCloseLabel: 'Fermer l’aperçu',
      screensPrevLabel: 'Capture précédente',
      screensNextLabel: 'Capture suivante',
      screens: [
        {
          id: 'pos',
          title: 'Caisse (POS) & vente rapide',
          caption:
            'Scan code-barres USB, ticket en cours, remise % / DA et règlement Espèces ou Carte CIB / Edahabia.',
          alt: 'Capture d’écran de la Caisse (POS) de Gestion Boutique avec douchette prête et ticket en cours',
        },
        {
          id: 'sales',
          title: 'Historique des ventes & retours',
          caption:
            'Chiffre d’affaires, panier moyen, gestion des retours partiels, réimpression de tickets et export CSV.',
          alt: 'Capture d’écran de l’historique des ventes de Gestion Boutique avec filtres et réimpression de tickets',
        },
        {
          id: 'stock',
          title: 'Stock & catalogue EAN-13',
          caption:
            'Références SKU, codes-barres Algérie (préfixe 613), calcul automatique de marge et alertes de stock bas.',
          alt: 'Capture d’écran du module Stock et Catalogue de Gestion Boutique avec codes-barres EAN-13 et marges',
        },
        {
          id: 'suppliers',
          title: 'Fournisseurs & bons d’achat (BL)',
          caption:
            'Saisie de bons de livraison, import CSV, entrée automatique en stock et accès direct aux étiquettes.',
          alt: 'Capture d’écran des fournisseurs et bons d’achat de Gestion Boutique avec import CSV',
        },
        {
          id: 'security',
          title: 'Sécurité Gérant & catégories',
          caption:
            'Protection par mot de passe du mode Gérant, accès Vendeur limité et catégories d’articles ou dépenses.',
          alt: 'Capture d’écran des paramètres de sécurité Gérant et des catégories personnalisées dans Gestion Boutique',
        },
        {
          id: 'hardware',
          title: 'Paramètres & test du matériel',
          caption:
            'En-tête des tickets personnalisable et test intégré pour douchette USB, imprimante 80 mm et étiquettes 45×35.',
          alt: 'Capture d’écran des paramètres magasin et du test matériel Windows dans Gestion Boutique',
        },
      ],
      highlightsTitle: 'Pourquoi les commerçants choisissent Gestion Boutique',
      highlights: [
        {
          number: '01',
          title: 'Zéro Internet requis, zéro abonnement',
          text: 'Toutes vos données restent sur votre propre ordinateur Windows. Vous achetez votre licence une seule fois, à vie.',
        },
        {
          number: '02',
          title: 'Conçu pour les commerces algériens',
          text: 'Devise en dinar algérien (DA), génération EAN-13 préfixe 613 et tickets thermiques 80 mm et 58 mm prêts dès le premier jour.',
        },
        {
          number: '03',
          title: 'Données de démo incluses',
          text: 'Testez toutes les fonctions en 2 minutes avec des exemples prêts, puis videz tout en un clic pour démarrer avec votre vrai stock.',
        },
      ],
      offerTitle: 'Comment passer de l’essai gratuit à la licence à vie',
      offerSteps: [
        {
          number: '01',
          title: 'Téléchargez et essayez pendant 15 jours',
          text: 'Installez Gestion-Boutique-Setup-1.0.0.exe sur votre PC Windows. Toutes les fonctionnalités sont débloquées et aucune donnée n’est perdue à la fin de l’essai.',
        },
        {
          number: '02',
          title: 'Activez votre licence à vie hors ligne',
          text: 'Contactez Intrimind (WhatsApp, téléphone ou Telegram) en indiquant le Code Appareil affiché dans le logiciel pour recevoir votre clé d’activation liée à votre PC.',
        },
      ],
      offerNote: 'Paiement unique · Aucune mensualité · Activation hors ligne',
    },
    installSection: {
      kicker: 'Guide d’installation · Android',
      title: 'Comment installer une application boulangerie hors Google Play Store.',
      subtitle:
        'Nos applications Android sont livrées directement en fichiers APK officiels Intrimind. Suivez ces trois étapes simples — ou regardez la vidéo explicative à côté.',
      steps: [
        {
          number: '01',
          title: 'Téléchargez le fichier APK',
          text: 'Appuyez sur le bouton de téléchargement de Stock.apk, Salaire.apk ou Vente.apk depuis votre téléphone Android.',
        },
        {
          number: '02',
          title: 'Autorisez l’installation depuis le navigateur',
          text: 'À l’ouverture du fichier, si Android demande l’autorisation pour les applications inconnues, activez-la une seule fois dans les paramètres.',
        },
        {
          number: '03',
          title: 'Testez 7 jours gratuitement, puis activez',
          text: 'Dès l’ouverture, vous disposez d’une période d’essai gratuit de 7 jours pour tester l’application en conditions réelles. Contactez-nous ensuite pour obtenir votre clé d’activation définitive.',
        },
      ],
      watchOnYoutube: 'Ouvrir le guide sur YouTube',
      videoTitle: 'Guide vidéo : installer une app hors Play Store',
      playOverlayLabel: 'Lancer le guide vidéo',
      note: 'Si un écran de sécurité s’affiche sur Android, vous pouvez aussi ouvrir directement la vidéo sur YouTube avec le bouton ci-dessous.',
    },
    previewSection: {
      kicker: 'Aperçu interactif · Suite Boulangerie',
      title: 'Testez les principales fonctions avant d’installer.',
      subtitle:
        'Manipulez des exemples réalistes en DA directement dans cette page pour comprendre la logique de Stock et Salaire.',
      tabs: [
        { id: 'stock', label: '01. Stock' },
        { id: 'salaire', label: '02. Salaire' },
        { id: 'ventes', label: '03. Ventes' },
      ],
      reset: 'Réinitialiser',
      stock: {
        title: 'Stock · Inventaire, Emprunts & Dettes',
        desc: 'Données d’exemple en dinar algérien. Enregistrez un mouvement ou réglez une partie d’une dette fournisseur.',
        subInventory: 'Stock & Mouvements',
        subFinances: 'Finances (DA)',
        colProduct: 'Produit',
        colStock: 'Stock',
        colThreshold: 'Seuil',
        colBorrowed: 'Emprunté',
        colLent: 'Prêté',
        colStatus: 'État',
        statusCritical: 'Seuil atteint',
        statusWarn: 'Attention',
        statusOk: 'Suffisant',
        formTitle: 'Enregistrer un mouvement',
        labelItem: 'Article',
        labelType: 'Type',
        labelQty: 'Quantité',
        labelPartner: 'Boulangerie partenaire',
        validateBtn: 'Valider',
        recentTitle: 'Derniers mouvements',
        movementLabels: {
          ENTREE: 'Entrée',
          SORTIE: 'Sortie',
          EMPRUNT: 'Emprunt',
          PRET: 'Prêt',
          RETOUR_EMPRUNT: 'Retour emprunt',
          RETOUR_PRET: 'Retour prêt',
        },
        totalPurchased: 'Total achats',
        totalPaid: 'Réglé cash',
        totalDebt: 'Dettes fournisseurs',
        colSupplier: 'Fournisseur',
        colPurchase: 'Achat',
        colPaid: 'Réglé',
        colDebt: 'Dette',
        colAction: 'Action',
        settled: 'Soldé',
        paidBadge: 'Payé',
        payBtnPrefix: 'Verser',
        paymentMsg: (amount, supplier) =>
          `Versement de ${amount} enregistré pour ${supplier}.`,
      },
      salaire: {
        title: 'Salaire · Employés & Net à payer',
        desc: 'Cliquez sur un employé puis ajoutez une absence, une avance ou une prime pour voir le net recalculé immédiatement.',
        totalPayroll: 'Masse salariale totale',
        colEmployee: 'Employé',
        colType: 'Mode',
        colBase: 'Base',
        colNet: 'Net à payer',
        selectedLabel: 'Employé sélectionné',
        amountLabel: 'Montant pour avance ou prime (DA)',
        btnAbsence: 'Absence',
        btnAdvance: 'Avance',
        btnBonus: 'Prime',
        historyTitle: 'Historique de paie',
        emptyHistory: 'Aucun mouvement enregistré.',
        paymentTypes: {
          HOURLY: 'Horaire',
          DAILY: 'Journalier',
          WEEKLY: 'Hebdomadaire',
          MONTHLY: 'Mensuel',
        },
        evAbsence: 'Absence (1 Jour)',
        evAdvance: 'Avance',
        evBonus: 'Prime',
      },
      ventes: {
        title: 'Gestion des Ventes · Démonstration vidéo',
        desc: 'Découvrez en vidéo courte le fonctionnement exact de l’application Ventes et téléchargez directement le fichier Vente.apk.',
        btnDemo: 'Regarder la démo vidéo',
        btnDownload: 'Télécharger Vente.apk',
        note: 'Pour toute question ou pour activer la suite complète, appelez-nous ou écrivez sur WhatsApp / Telegram.',
      },
    },
    benefitsSection: {
      kicker: 'L’approche Intrimind',
      title: 'Des logiciels pensés pour le terrain, pas pour vous abonner.',
      items: [
        {
          number: '01',
          title: '100 % hors ligne sur vos appareils',
          text: 'Sur Android comme sur Windows, vos données restent enregistrées localement. Une coupure Internet n’arrête jamais votre activité.',
        },
        {
          number: '02',
          title: 'Essais gratuits complets avant achat',
          text: '7 jours d’essai gratuit sur la Suite Boulangerie (Android) et 15 jours d’essai gratuit sur Gestion Boutique (Windows).',
        },
        {
          number: '03',
          title: 'Sauvegardes locales simples',
          text: 'Export CSV pour vos stocks et bilans de boulangerie, et sauvegarde/restauration JSON sur clé USB pour Gestion Boutique.',
        },
        {
          number: '04',
          title: 'Accompagnement humain direct',
          text: 'Besoin d’aide pour installer ou activer une licence ? Nous répondons directement par téléphone, WhatsApp et Telegram.',
        },
      ],
    },
    faqSection: {
      kicker: 'Questions fréquentes',
      title: 'Tout savoir avant d’installer ou d’activer.',
      subtitle:
        'Les réponses rapides sur l’essai gratuit, le fonctionnement hors ligne, le matériel compatible et les licences.',
      items: [
        {
          q: 'Que se passe-t-il à la fin des 7 jours (Android) ou 15 jours (Windows) ?',
          a: 'Aucune donnée n’est supprimée. Votre stock, vos ventes, vos employés et vos clients restent enregistrés sur votre appareil et reprennent immédiatement après l’activation de votre licence.',
        },
        {
          q: 'Faut-il une connexion Internet pour utiliser les logiciels au quotidien ?',
          a: 'Non. La Suite Boulangerie (Android) et Gestion Boutique (Windows) fonctionnent 100 % hors ligne. Internet n’est utile que pour le téléchargement initial et pour nous contacter lors de l’activation.',
        },
        {
          q: 'Y a-t-il un abonnement mensuel ou annuel ?',
          a: 'Non. La licence Gestion Boutique (Windows) est un paiement unique à vie, sans mensualité. Contactez-nous sur WhatsApp, téléphone ou Telegram pour connaître le tarif de chaque application selon le nombre d’appareils.',
        },
        {
          q: 'Puis-je utiliser un logiciel sur plusieurs téléphones ou ordinateurs ?',
          a: 'Chaque licence est liée à un appareil (téléphone Android ou PC Windows via son Code Appareil). Précisez simplement le nombre d’appareils souhaité dans le formulaire de commande.',
        },
        {
          q: 'Quelles imprimantes et douchettes sont compatibles avec Gestion Boutique ?',
          a: 'Toute douchette code-barres USB standard, les imprimantes de tickets thermiques 80 mm et 58 mm, et les étiquettes code-barres 45×35, 40×20, 50×30 et 60×40 mm. Un test matériel intégré est inclus dans les paramètres.',
        },
        {
          q: 'Comment sauvegarder mes données en toute sécurité ?',
          a: 'Dans la Suite Boulangerie, exportez vos données au format CSV. Dans Gestion Boutique, utilisez la sauvegarde/restauration locale (fichier JSON) pour copier vos données sur une clé USB ou un disque externe.',
        },
      ],
    },
    contactSection: {
      kicker: 'Commander & activer',
      title: 'Contactez Intrimind pour obtenir vos clés d’activation.',
      subtitle:
        'Choisissez le logiciel concerné ci-contre : le formulaire s’adapte automatiquement et le message envoyé mentionne clairement l’application demandée.',
      directPhoneLabel: 'Téléphone / Appel direct',
      whatsappLabel: 'WhatsApp',
      whatsappAction: '07 92 84 84 10',
      telegramLabel: 'Telegram',
      telegramAction: 'Ouvrir @intrimind',
      emailLabel: 'E-mail',
      formTitle: 'Préparer une demande d’activation',
      formSubtitle:
        'Sélectionnez d’abord le produit pour afficher ses champs dédiés.',
      tabs: {
        bakery: 'Suite Boulangerie',
        bakerySub: 'Android · Essai 7 jours',
        boutique: 'Gestion Boutique',
        boutiqueSub: 'Windows · Licence à vie',
      },
      fullName: 'Nom complet',
      fullNamePlaceholder: 'Karim Benali',
      phone: 'Votre téléphone',
      phonePlaceholder: '05 52 14 43 87',
      messageLabel: 'Message / questions (facultatif)',
      submitBtn: 'Préparer mon message',
      errName: 'Veuillez saisir votre nom complet.',
      errPhone: 'Numéro invalide (format attendu : 05 52 14 43 87).',
      errApps: 'Sélectionnez au moins une application Android.',
      bakery: {
        tag: '[DEMANDE : Suite Boulangerie — Android]',
        formTitle: 'Commander ou activer la Suite Boulangerie',
        formSubtitle:
          'Remplissez uniquement les infos de votre boulangerie : le message envoyé mentionnera automatiquement Suite Boulangerie (Android) et les applications choisies.',
        businessLabel: 'Nom de la boulangerie',
        businessPlaceholder: 'Boulangerie de la Place',
        errBusiness: 'Veuillez saisir le nom de votre boulangerie.',
        appsLabel: 'Applications souhaitées',
        devicesLabel: 'Nombre de téléphones Android',
        codeLabel: 'Code / ID affiché dans l’app (facultatif)',
        codePlaceholder: 'Si affiché après les 7 jours d’essai',
        messagePlaceholder:
          'Questions sur l’installation, la sauvegarde CSV ou l’activation...',
        emailSubject: (business, apps) =>
          `[Suite Boulangerie] ${apps} — ${business}`,
      },
      boutique: {
        tag: '[DEMANDE : Gestion Boutique — Windows]',
        cloudTag: '[DEMANDE : Gestion Boutique — Accès Web Cloud]',
        formTitle: 'Demander une licence à vie ou un accès Web',
        formSubtitle:
          'Choisissez le mode souhaité (Windows hors ligne ou Web Cloud sur invitation) et indiquez les infos de votre commerce : le message envoyé mentionnera clairement votre choix.',
        modeLabel: 'Mode souhaité',
        modeWindows: 'Windows .exe (licence à vie hors ligne)',
        modeCloud: 'Web Cloud (accès client privé, sur invitation)',
        businessLabel: 'Nom de la boutique',
        businessPlaceholder: 'Décor Home / Boutique El Amal',
        errBusiness: 'Veuillez saisir le nom de votre boutique.',
        activityLabel: 'Type de commerce',
        activityPlaceholder: 'Décoration, prêt-à-porter, quincaillerie…',
        pcsLabel: 'Nombre de PC Windows',
        codeLabel: 'Code Appareil Windows (facultatif)',
        codePlaceholder: 'Ex. affiché dans Activer la licence',
        codeHint:
          'Nécessaire uniquement pour générer votre clé d’activation à vie liée à votre PC.',
        messagePlaceholder:
          'Questions sur la douchette, l’imprimante 80/58 mm, la licence ou l’espace Web...',
        emailSubject: (business) =>
          `[Gestion Boutique] Licence à vie — ${business}`,
        cloudEmailSubject: (business) =>
          `[Gestion Boutique] Accès Web Cloud — ${business}`,
      },
      sentTitle: 'Votre message est prêt',
      sentText: (name, productTag) =>
        `Merci ${name}. Votre message porte clairement la mention ${productTag} pour un traitement immédiat. Cliquez sur WhatsApp, Telegram ou E-mail pour l’envoyer.`,
      summaryLabel: 'Message pré-rempli prêt à envoyer',
      sentWhatsappBtn: 'Envoyer sur WhatsApp',
      sentTelegramBtn: 'Ouvrir Telegram',
      sentEmailBtn: 'Envoyer par e-mail',
      copyMessageBtn: 'Copier le message',
      copiedBtn: 'Message copié !',
      telegramHint:
        'Astuce Telegram : cliquez sur « Copier le message » puis collez-le dans la conversation @intrimind.',
      newMsgBtn: 'Modifier la demande',
    },
    videoModal: {
      close: 'Fermer la vidéo',
      openYoutube: 'Ouvrir sur YouTube',
    },
    footer: {
      tagline:
        'Intrimind · Logiciels de gestion hors ligne — Suite Boulangerie (Android) & Gestion Boutique (Windows).',
      copyright: '© 2027 Intrimind. Tous droits réservés.',
    },
    currencySuffix: 'DA',
  },
  ar: {
    pageTitle: 'Intrimind — برامج تسيير بدون إنترنت (المخابز والمحلات)',
    nav: {
      home: 'الرئيسية',
      apps: 'التطبيقات',
      faq: 'الأسئلة الشائعة',
      install: 'التثبيت',
      contact: 'تواصل معنا',
      cta: 'تواصل معنا',
      langSwitchLabel: 'FR',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      mainNavLabel: 'القائمة الرئيسية',
      mobileNavLabel: 'قائمة الهاتف',
      dropdown: {
        bakeryTitle: 'باقة المخابز (Suite Boulangerie)',
        bakeryMeta: 'أندرويد · تجربة مجانية 7 أيام',
        bakeryItems: [
          { id: 'stock', label: '01. تسيير المخزون (Stock)' },
          { id: 'salaire', label: '02. تسيير الأجور (Salaire)' },
          { id: 'ventes', label: '03. تسيير المبيعات (Ventes)' },
        ],
        boutiqueTitle: 'Gestion Boutique',
        boutiqueMeta: 'ويندوز · تجربة مباشرة · Web Cloud',
        boutiqueDesc:
          'برنامج كاشير (POS)، قارئ باركود، طباعة ملصقات، طلبيات، عروض أسعار وإغلاق الصندوق Z.',
        boutiqueDemoLink: 'جرّب النسخة التجريبية',
        boutiqueCloudLink: 'دخول عملاء الويب',
      },
    },
    hero: {
      kicker: 'برامج تسيير بدون إنترنت · بالدينار الجزائري (د.ج)',
      title: 'برامج بسيطة وموثوقة لتسيير تجارتك بكل راحة.',
      subtitle:
        'تطور Intrimind تطبيقات جاهزة للعمل على أندرويد وويندوز: تبقى بياناتك محفوظة على أجهزتك الخاصة، بدون اشتراك شهري وبدون الحاجة للإنترنت.',
      bakeryCard: {
        meta: 'أندرويد · تجربة مجانية 7 أيام',
        title: 'باقة المخابز',
        desc: 'ثلاثة تطبيقات مخصصة للمخابز: المخزون (مع الاستعارة والديون)، الأجور والمبيعات.',
        cta: 'اكتشف باقة المخابز',
      },
      boutiqueCard: {
        meta: 'ويندوز · تجربة مباشرة · Web Cloud',
        title: 'Gestion Boutique',
        desc: 'برنامج كاشير وتسيير كامل للمحلات: تذاكر 80/58 مم، المخزون، باركود EAN-13، الطلبيات وإغلاق الصندوق.',
        cta: 'اكتشف Gestion Boutique',
        downloadCta: 'تحميل (.exe — تجربة 15 يوماً)',
        demoCta: 'جرّب العرض التفاعلي عبر المتصفح',
        cloudLoginCta: 'لديك حساب ويب؟ تسجيل الدخول',
      },
      footnote:
        'تحميل مباشر · تجارب مجانية بدون التزام · دعم مباشر عبر الهاتف وواتساب وتيليجرام',
    },
    appsSection: {
      kicker: 'باقة المخابز · أندرويد',
      title: 'ثلاثة تطبيقات واضحة لكل جانب من تسيير مخبزتك.',
      subtitle:
        'حمّل ملف APK مباشرة على هاتفك، استمتع بـ 7 أيام تجربة مجانية، شاهد فيديو الشرح على يوتيوب ثم تواصل معنا للحصول على مفتاح التفعيل.',
      requestLicenseLabel: 'طلب تفعيل التطبيق',
      filters: [
        { id: 'toutes', label: 'الكل (3)' },
        { id: 'stock', label: 'المخزون' },
        { id: 'salaire', label: 'الأجور' },
        { id: 'ventes', label: 'المبيعات' },
      ],
      items: [
        {
          id: 'stock',
          number: '01',
          name: 'تسيير المخزون (Stock)',
          kicker: 'المواد الأولية · التغليف · ديون الممونين',
          summary:
            'تابع بدقة أكياس الفرينة، الخميرة، الزيت ومواد التغليف. سجّل الدخول والخروج، الاستعارة والإعارة مع المخابز الشريكة، وتتبع مشترياتك وديون الممونين بالدينار الجزائري.',
          features: [
            'تنبيهات تلقائية عند وصول أي منتج إلى الحد الأدنى',
            'تسيير الاستعارة والإعارة والإرجاع مع المخابز الأخرى',
            'حسابات الممونين (المشتريات، المدفوع نقداً والباقي كدين)',
            'نسخ احتياطي واسترجاع كامل للبيانات بصيغة CSV',
          ],
          outcome: 'تجربة مجانية 7 أيام · يمنع نفاد المواد ويضبط الديون',
          imageAlt: 'مخزن مخبزة مرتب بأكياس الفرينة وعلب الخميرة وأكياس الخبز',
          downloadLabel: 'تحميل Stock.apk',
          demoLabel: 'تشغيل الفيديو هنا',
          youtubeDirectLabel: 'رابط يوتيوب',
          tryLabel: 'معاينة تفاعلية',
        },
        {
          id: 'salaire',
          number: '02',
          name: 'تسيير الأجور (Salaire)',
          kicker: 'العمال · التسبيقات · الغيابات · المنح',
          summary:
            'وداعاً لحسابات الدفتر في نهاية الشهر. أضف عمالك حسب نظام الأجر، وسجّل الغيابات والتسبيقات والمنح بضغطة واحدة ليُحسب الصافي المستحق لكل عامل تلقائياً.',
          features: [
            'دعم الأجر بالساعة، اليومي، الأسبوعي والشهري',
            'تسجيل سريع لغياب (يوم واحد)، تسبيق أو منحة',
            'حساب فوري لصافي الأجر لكل عامل ومجموع الأجور',
            'تذكير يومي قابل للضبط وحماية بكلمة مرور',
          ],
          outcome: 'تجربة مجانية 7 أيام · شفافية تامة مع العمال',
          imageAlt: 'مكتب هادئ في مخبزة مع جهاز لوحي ودفتر ومئزر خباز مطوي',
          downloadLabel: 'تحميل Salaire.apk',
          demoLabel: 'تشغيل الفيديو هنا',
          youtubeDirectLabel: 'رابط يوتيوب',
          tryLabel: 'معاينة تفاعلية',
        },
        {
          id: 'ventes',
          number: '03',
          name: 'تسيير المبيعات (Ventes)',
          kicker: 'البيع · المداخيل · المتابعة اليومية',
          summary:
            'أكمل باقة مخبزتك بتطبيق متابعة المبيعات اليومية على الأندرويد. شاهد فيديو العرض التوضيحي على يوتيوب للتعرف على الواجهة، وحمّل ملف التطبيق مباشرة على جهازك.',
          features: [
            'تحميل مباشر لملف Vente.apk',
            'فيديو توضيحي قصير (Short) يشرح التطبيق عملياً',
            'مصمم ليكمل تطبيقي المخزون والأجور في نفس الباقة',
            'تفعيل سريع عبر الهاتف أو واتساب أو تيليجرام',
          ],
          outcome: 'تجربة مجانية 7 أيام · يكمّل كل تفاصيل التسيير',
          imageAlt: 'منضدة مخبزة أثناء تسليم كيس خبز طازج لأحد الزبائن',
          downloadLabel: 'تحميل Vente.apk',
          demoLabel: 'تشغيل الفيديو هنا',
          youtubeDirectLabel: 'رابط يوتيوب',
          tryLabel: 'معاينة',
        },
      ],
    },
    boutiqueSection: {
      kicker: 'المحلات والتجارة بالتجزئة · ويندوز · ويب',
      meta: 'ويندوز 64 بت · عرض مباشر · Web Cloud · واجهة بالفرنسية · الدينار الجزائري (د.ج) · الإصدار 1.0.0',
      title: 'Gestion Boutique',
      subtitle:
        'برنامج كاشير وتسيير شامل للمحلات ونقاط البيع بالتجزئة — متوفر بنسخة ويندوز بدون إنترنت، وعرض تفاعلي مباشر، ونسخة Web Cloud خاصة للعملاء.',
      audienceLabel: 'موجه إلى',
      audienceText:
        'محلات الديكور، الملابس الجاهزة، الخردوات، مستحضرات التجميل، الإكسسوارات والمحلات متعددة المنتجات.',
      primaryCta: 'تحميل (.exe — تجربة 15 يوماً)',
      demoCta: 'جرّب العرض التفاعلي عبر المتصفح',
      cloudCta: 'فضاء عملاء الويب',
      secondaryCta: 'طلب رخصة مدى الحياة أو حساب ويب',
      footnote:
        'مثبّت ويندوز .exe جاهز للتشغيل · عرض تفاعلي بدون حساب · مساحة ويب خاصة بدعوة من IntriMind',
      heroAlt:
        'واجهة محل ديكور عصري مع منضدة كاشير وحاسوب وقارئ باركود',
      posAlt:
        'مكتب كاشير يضم قارئ باركود ولفائف تذاكر حرارية وملصقات بيضاء',
      metrics: [
        {
          value: '15 يوماً',
          label: 'تجربة مجانية كاملة',
          detail: 'بدون فقدان أي بيانات بعدها',
        },
        {
          value: '3 خيارات',
          label: 'ويندوز · ديمو · ويب',
          detail: 'حسب احتياجات محلك',
        },
        {
          value: '80 و 58 مم',
          label: 'تذاكر حرارية',
          detail: 'يدعم قارئ الباركود USB',
        },
        {
          value: 'EAN-13 (613)',
          label: 'باركود وملصقات',
          detail: '4 مقاسات جاهزة للطباعة',
        },
      ],
      accessModesKicker: '3 طرق للاستخدام',
      accessModesTitle: 'اختر الصيغة الأنسب لمحلك التجاري.',
      accessModesSubtitle:
        'جرّب البرنامج فوراً في المتصفح، أو ثبّت نسخة ويندوز بدون إنترنت على حاسوبك، أو اطلب مساحة ويب خاصة ومزامَنة.',
      accessModes: [
        {
          id: 'demo',
          title: 'عرض تفاعلي مباشر (مجاني وفوري)',
          subtitle: 'المتصفح · بدون تثبيت · بدون حساب',
          description:
            'جرّب البرنامج مباشرة عبر المتصفح دون الحاجة لأي تثبيت أو إنشاء حساب. وضع تجريبي معزول: تتم إعادة ضبط البيانات عند تحديث الصفحة، التصدير معطّل والتذاكر تحمل عبارة « DÉMO ».',
          cta: 'جرّب العرض التفاعلي عبر المتصفح',
          kind: 'external-demo',
        },
        {
          id: 'windows',
          title: 'نسخة ويندوز .exe (100% بدون إنترنت)',
          subtitle: 'موصى به · تجربة 15 يوماً · رخصة مدى الحياة',
          description:
            'برنامج مثبّت مباشرة على حاسوبك، بدون اعتماد على الإنترنت وبدون اشتراك شهري. تجربة مجانية لمدة 15 يوماً، تبقى بياناتك الحقيقية على جهازك مع طباعة فعلية للتذاكر (80/58 مم) وملصقات الباركود، ثم تفعيل واحد مدى الحياة.',
          cta: 'تحميل (.exe — تجربة 15 يوماً)',
          kind: 'external-exe',
          recommended: true,
        },
        {
          id: 'cloud',
          title: 'Web Cloud (دخول خاص للعملاء بدعوة)',
          subtitle: 'حاسوب، لوحي وهاتف · مزامنة تلقائية',
          description:
            'النسخة الكاملة متاحة من أي جهاز (حاسوب، جهاز لوحي أو هاتف) مع حفظ ومزامنة تلقائية عبر الإنترنت. لكل محل مساحته الخاصة الآمنة والمعزولة تماماً، يتم إنشاؤها يدوياً من طرف IntriMind (بدون تسجيل عام). مثالية للتجار الذين يرغبون في متابعة المبيعات والمخزون والطلبيات عن بُعد أو العمل على عدة أجهزة.',
          cta: 'دخول عملاء الويب',
          kind: 'external-cloud',
        },
      ],
      accessModesContactCta: 'طلب رخصة مدى الحياة أو حساب ويب',
      featuresTitle: 'كل ما تحتاجه لتسيير محلك التجاري يومياً.',
      featuresSubtitle:
        'جميع الوظائف مدمجة في برنامج واحد على ويندوز ويعمل مباشرة مع أجهزتك المعتادة.',
      featureGroups: [
        {
          number: '01',
          title: 'الكاشير (POS) والمبيعات',
          items: [
            {
              name: 'نقطة بيع سريعة',
              desc: 'متوافقة مع قارئ الباركود USB، الخصومات، الدفع نقداً أو بالبطاقة أو التحويل أو الشيك، وطباعة تذاكر حرارية 80 مم و58 مم.',
            },
            {
              name: 'لوحة تحكم واضحة',
              desc: 'عرض سريع لرقم الأعمال، آخر المبيعات، المنتجات المنتهية ومواعيد الطلبيات.',
            },
            {
              name: 'المبيعات والمرتجعات',
              desc: 'سجل قابل للتصفية، إعادة طباعة التذاكر وتسيير مرتجعات الزبائن مع وصل إرجاع قابل للطباعة.',
            },
          ],
        },
        {
          number: '02',
          title: 'المخزون، الفهرس والملصقات',
          items: [
            {
              name: 'تسيير المخزون والكتالوج',
              desc: 'المنتجات، المراجع (SKU)، باركود EAN-13 (بادئة الجزائر 613)، كشف تلقائي للمنتجات المكررة، فئات مخصصة، سجل الحركات وتصدير CSV.',
            },
            {
              name: 'طباعة ملصقات الباركود',
              desc: 'مقاسات جاهزة: 45×35، 40×20، 50×30 و60×40 مم لترقيم المنتجات بسرعة.',
            },
          ],
        },
        {
          number: '03',
          title: 'الطلبيات، عروض الأسعار والزبائن',
          items: [
            {
              name: 'الطلبيات وعروض الأسعار',
              desc: 'إنشاء عروض أسعار وتحويلها إلى طلبيات، خصم تلقائي للزبون (%)، تسيير العربون مع وصل مطبوع، متابعة الحالة وتنبيهات المواعيد.',
            },
            {
              name: 'ملف الزبائن',
              desc: 'بيانات الاتصال، سجل المشتريات والطلبيات ونسبة خصم خاصة بكل زبون.',
            },
          ],
        },
        {
          number: '04',
          title: 'الممونون وإغلاق الصندوق (Z)',
          items: [
            {
              name: 'الممونون والاستلام',
              desc: 'دليل الممونين، وصولات التسليم (BL)، استيراد فواتير الممونين بصيغة CSV وإدخال تلقائي للمخزون.',
            },
            {
              name: 'المحاسبة وإغلاق الصندوق (Z)',
              desc: 'تتبع المصاريف حسب الفئة، تقدير الهامش، توزيع مبيعات اليوم حسب طريقة الدفع، حساب فرق الصندوق وتصدير CSV.',
            },
          ],
        },
        {
          number: '05',
          title: 'الأمان وسهولة الاستخدام',
          items: [
            {
              name: 'وضع المدير ووضع البائع',
              desc: 'حساب مدير محمي بكلمة مرور ووضع بائع بصلاحيات محدودة لحماية الصندوق.',
            },
            {
              name: 'نسخ احتياطي محلي وراحة يومية',
              desc: 'حفظ واسترجاع JSON على مفتاح USB أو قرص خارجي، وضع فاتح ومظلم، اختبار مدمج للأجهزة (القارئ والطابعات) وقائمة زر أيمن أصلية (نسخ / لصق / قص).',
            },
          ],
        },
      ],
      screensKicker: 'لقطات حقيقية من البرنامج',
      screensTitle: 'ست صور فعلية من واجهة Gestion Boutique.',
      screensSubtitle:
        'واجهة داكنة مريحة للعين (مع توفر الوضع الفاتح أيضاً) وبيانات تجريبية جاهزة. اضغط على أي صورة لتكبيرها.',
      screensZoomHint: 'تكبير',
      screensCloseLabel: 'إغلاق المعاينة',
      screensPrevLabel: 'الصورة السابقة',
      screensNextLabel: 'الصورة التالية',
      screens: [
        {
          id: 'pos',
          title: 'شاشة الكاشير (POS) والبيع السريع',
          caption:
            'قارئ باركود USB، الفاتورة الحالية، خصم % أو د.ج والدفع نقداً أو ببطاقة CIB / الذهبية.',
          alt: 'لقطة شاشة الكاشير في برنامج Gestion Boutique مع قارئ الباركود والفاتورة الحالية',
        },
        {
          id: 'sales',
          title: 'سجل المبيعات والمرتجعات',
          caption:
            'رقم الأعمال، متوسط السلة، تسيير المرتجعات الجزئية، إعادة طباعة التذاكر وتصدير CSV.',
          alt: 'لقطة شاشة سجل المبيعات في برنامج Gestion Boutique مع الفلاتر وإعادة الطباعة',
        },
        {
          id: 'stock',
          title: 'المخزون والكتالوج (EAN-13)',
          caption:
            'المراجع SKU، باركود الجزائر (بادئة 613)، حساب الهامش تلقائياً وتنبيهات نفاد المخزون.',
          alt: 'لقطة شاشة المخزون والكتالوج في برنامج Gestion Boutique مع رموز الباركود والهوامش',
        },
        {
          id: 'suppliers',
          title: 'الممونون ووصولات الشراء (BL)',
          caption:
            'إدخال وصولات التسليم، استيراد CSV، تحديث المخزون تلقائياً وزر مباشر لطباعة الملصقات.',
          alt: 'لقطة شاشة الممونين ووصولات الشراء في برنامج Gestion Boutique مع استيراد CSV',
        },
        {
          id: 'security',
          title: 'أمان المدير والفئات المخصصة',
          caption:
            'حماية وضع المدير بكلمة مرور، صلاحيات محدودة للبائع وتخصيص فئات المنتجات والمصاريف.',
          alt: 'لقطة شاشة إعدادات كلمة مرور المدير والفئات المخصصة في برنامج Gestion Boutique',
        },
        {
          id: 'hardware',
          title: 'الإعدادات واختبار الأجهزة',
          caption:
            'تخصيص رأس التذكرة واختبار مدمج لقارئ الباركود وطابعة التذاكر 80 مم وملصقات 45×35.',
          alt: 'لقطة شاشة إعدادات المحل واختبار الأجهزة في برنامج Gestion Boutique',
        },
      ],
      highlightsTitle: 'لماذا يختار التجار Gestion Boutique',
      highlights: [
        {
          number: '01',
          title: 'بدون إنترنت وبدون اشتراك',
          text: 'جميع بياناتك محفوظة على حاسوبك الخاص بنظام ويندوز. تدفع مرة واحدة للحصول على رخصة مدى الحياة.',
        },
        {
          number: '02',
          title: 'مصمم للسوق الجزائري',
          text: 'العملة بالدينار الجزائري (د.ج)، باركود EAN-13 ببادئة 613، وتذاكر حرارية 80 مم و58 مم جاهزة.',
        },
        {
          number: '03',
          title: 'بيانات تجريبية مدمجة',
          text: 'جرّب كل الخصائص في دقيقتين ثم افرغ البيانات التجريبية بضغطة واحدة للبدء بمخزونك الحقيقي.',
        },
      ],
      offerTitle: 'خطوات الانتقال من التجربة المجانية إلى رخصة مدى الحياة',
      offerSteps: [
        {
          number: '01',
          title: 'حمّل البرنامج وجرّبه لمدة 15 يوماً',
          text: 'ثبّت Gestion-Boutique-Setup-1.0.0.exe على حاسوب ويندوز. كل المزايا مفتوحة ولا تضيع أي بيانات بعد انتهاء المدة.',
        },
        {
          number: '02',
          title: 'فعّل رخصتك مدى الحياة بدون إنترنت',
          text: 'تواصل مع Intrimind (واتساب، هاتف أو تيليجرام) وأرسل رمز الجهاز (Code Appareil) الظاهر في البرنامج للحصول على مفتاح التفعيل الخاص بحاسوبك.',
        },
      ],
      offerNote: 'دفعة واحدة · بدون رسوم شهرية · تفعيل محلي بدون إنترنت',
    },
    installSection: {
      kicker: 'دليل التثبيت · أندرويد',
      title: 'كيفية تثبيت تطبيقات المخابز من خارج متجر Google Play.',
      subtitle:
        'نوفر لك ملفات APK الرسمية مباشرة من Intrimind. اتبع هذه الخطوات الثلاث البسيطة أو شاهد الفيديو التوضيحي المرفق.',
      steps: [
        {
          number: '01',
          title: 'حمّل ملف التطبيق (APK)',
          text: 'اضغط على زر التحميل الخاص بتطبيق Stock.apk أو Salaire.apk أو Vente.apk من هاتفك الأندرويد.',
        },
        {
          number: '02',
          title: 'فعّل خيار التثبيت من المتصفح',
          text: 'عند فتح الملف، إذا طلب منك النظام السماح بالتثبيت من مصادر غير معروفة، قم بتفعيل الخيار مرة واحدة في الإعدادات.',
        },
        {
          number: '03',
          title: 'جرّب 7 أيام مجاناً ثم فعّل المفتاح',
          text: 'عند فتح التطبيق تحصل مباشرة على فترة تجربة مجانية لمدة 7 أيام لتختبره داخل مخبزتك. بعدها تواصل معنا للحصول على مفتاح التفعيل النهائي.',
        },
      ],
      watchOnYoutube: 'فتح الشرح على يوتيوب',
      videoTitle: 'فيديو توضيحي: تثبيت تطبيق خارج المتجر',
      playOverlayLabel: 'تشغيل فيديو الشرح',
      note: 'إذا تعذر تشغيل الفيديو المضمن في متصفحك، يمكنك فتحه مباشرة على يوتيوب من الزر أسفله.',
    },
    previewSection: {
      kicker: 'معاينة تفاعلية · باقة المخابز',
      title: 'جرّب أهم الخصائص مباشرة قبل التثبيت.',
      subtitle:
        'نماذج تجريبية بالدينار الجزائري لتفهم طريقة عمل تطبيقي المخزون والأجور بوضوح.',
      tabs: [
        { id: 'stock', label: '01. المخزون' },
        { id: 'salaire', label: '02. الأجور' },
        { id: 'ventes', label: '03. المبيعات' },
      ],
      reset: 'إعادة الضبط',
      stock: {
        title: 'المخزون · الجرد، الاستعارة والديون',
        desc: 'بيانات تجريبية بالدينار الجزائري. سجّل حركة جديدة أو ادفع جزءاً من دين ممون.',
        subInventory: 'المخزون والحركات',
        subFinances: 'المالية والديون',
        colProduct: 'المنتج',
        colStock: 'المخزون',
        colThreshold: 'الحد الأدنى',
        colBorrowed: 'مستعار',
        colLent: 'مُعار',
        colStatus: 'الحالة',
        statusCritical: 'بلغ الحد',
        statusWarn: 'تنبيه',
        statusOk: 'كافٍ',
        formTitle: 'تسجيل حركة جديدة',
        labelItem: 'المادة',
        labelType: 'نوع الحركة',
        labelQty: 'الكمية',
        labelPartner: 'المخبزة الشريكة',
        validateBtn: 'تأكيد',
        recentTitle: 'آخر الحركات',
        movementLabels: {
          ENTREE: 'دخول',
          SORTIE: 'خروج',
          EMPRUNT: 'استعارة',
          PRET: 'إعارة',
          RETOUR_EMPRUNT: 'إرجاع مستعار',
          RETOUR_PRET: 'استرجاع مُعار',
        },
        totalPurchased: 'مجموع المشتريات',
        totalPaid: 'المدفوع نقداً',
        totalDebt: 'ديون الممونين',
        colSupplier: 'الممون',
        colPurchase: 'المشتريات',
        colPaid: 'المدفوع',
        colDebt: 'الباقي (دين)',
        colAction: 'إجراء',
        settled: 'خالص',
        paidBadge: 'مدفوع',
        payBtnPrefix: 'دفع',
        paymentMsg: (amount, supplier) =>
          `تم تسجيل دفعة بقيمة ${amount} لصالح ${supplier}.`,
      },
      salaire: {
        title: 'الأجور · العمال والصافي المستحق',
        desc: 'اختر عاملاً من الجدول ثم أضف غياباً أو تسبيقاً أو منحة لملاحظة تحديث صافي الأجر فوراً.',
        totalPayroll: 'إجمالي كتلة الأجور',
        colEmployee: 'العامل',
        colType: 'النظام',
        colBase: 'الأجر الأساسي',
        colNet: 'الصافي للدفع',
        selectedLabel: 'العامل المحدد',
        amountLabel: 'المبلغ للتسبيق أو المنحة (د.ج)',
        btnAbsence: 'غياب',
        btnAdvance: 'تسبيق',
        btnBonus: 'منحة',
        historyTitle: 'سجل الأجر',
        emptyHistory: 'لا توجد حركات مسجلة.',
        paymentTypes: {
          HOURLY: 'بالساعة',
          DAILY: 'يومي',
          WEEKLY: 'أسبوعي',
          MONTHLY: 'شهري',
        },
        evAbsence: 'غياب (يوم واحد)',
        evAdvance: 'تسبيق',
        evBonus: 'منحة',
      },
      ventes: {
        title: 'تسيير المبيعات · عرض فيديو',
        desc: 'شاهد الفيديو القصير للتعرف على تفاصيل تطبيق المبيعات وحمّل ملف Vente.apk مباشرة.',
        btnDemo: 'مشاهدة فيديو الشرح',
        btnDownload: 'تحميل Vente.apk',
        note: 'للاستفسار أو لتفعيل الباقة الكاملة، اتصل بنا أو راسلنا عبر واتساب أو تيليجرام.',
      },
    },
    benefitsSection: {
      kicker: 'منهجية Intrimind',
      title: 'برامج عملية للعمل الحقيقي، بدون اشتراكات متكررة.',
      items: [
        {
          number: '01',
          title: 'تعمل 100% بدون إنترنت على أجهزتك',
          text: 'سواء على أندرويد أو ويندوز، بياناتك محفوظة محلياً ولا يتوقف عملك بسبب انقطاع الشبكة.',
        },
        {
          number: '02',
          title: 'تجارب مجانية كاملة قبل الشراء',
          text: '7 أيام تجربة مجانية لباقة المخابز (أندرويد) و15 يوماً تجربة مجانية لبرنامج Gestion Boutique (ويندوز).',
        },
        {
          number: '03',
          title: 'نسخ احتياطية محلية بسيطة',
          text: 'تصدير CSV لتطبيق المخزون، وحفظ واسترجاع JSON على مفتاح USB لبرنامج Gestion Boutique.',
        },
        {
          number: '04',
          title: 'تواصل ودعم مباشر',
          text: 'هل تحتاج مساعدة في التثبيت أو التفعيل؟ نجيبك مباشرة عبر الهاتف وواتساب وتيليجرام.',
        },
      ],
    },
    faqSection: {
      kicker: 'الأسئلة الشائعة',
      title: 'كل ما تحتاج معرفته قبل التثبيت أو التفعيل.',
      subtitle:
        'إجابات سريعة حول الفترة التجريبية، العمل بدون إنترنت، الأجهزة المتوافقة والنسخ الاحتياطي.',
      items: [
        {
          q: 'ماذا يحدث بعد انتهاء 7 أيام (أندرويد) أو 15 يوماً (ويندوز)؟',
          a: 'لا تُحذف أي بيانات. تبقى المنتجات والمبيعات والعمال والزبائن محفوظة على جهازك وتواصل العمل بها مباشرة بعد تفعيل الرخصة.',
        },
        {
          q: 'هل أحتاج إلى إنترنت لاستعمال البرامج يومياً؟',
          a: 'لا. باقة المخابز (أندرويد) وبرنامج Gestion Boutique (ويندوز) يعملان 100% بدون إنترنت. تحتاج الإنترنت فقط لتحميل البرنامج أول مرة أو التواصل معنا للتفعيل.',
        },
        {
          q: 'هل يوجد اشتراك شهري أو سنوي؟',
          a: 'لا. رخصة Gestion Boutique (ويندوز) تُدفع مرة واحدة مدى الحياة بدون أي اشتراك شهري. تواصل معنا عبر واتساب أو الهاتف أو تيليجرام لمعرفة السعر حسب عدد الأجهزة.',
        },
        {
          q: 'هل يمكن تشغيل البرنامج على أكثر من هاتف أو حاسوب؟',
          a: 'كل رخصة مرتبطة بجهاز واحد (هاتف أندرويد أو حاسوب ويندوز عبر رمز الجهاز Code Appareil). حدّد عدد الأجهزة المطلوب في نموذج الطلب.',
        },
        {
          q: 'ما هي الطابعات وقارئات الباركود المتوافقة مع Gestion Boutique؟',
          a: 'يدعم أي قارئ باركود USB قياسي، طابعات التذاكر الحرارية 80 مم و58 مم، وملصقات الباركود 45×35 و40×20 و50×30 و60×40 مم، مع أداة اختبار مدمجة في الإعدادات.',
        },
        {
          q: 'كيف أحفظ نسخة احتياطية من بياناتي؟',
          a: 'في باقة المخابز يمكنك تصدير البيانات بصيغة CSV. وفي Gestion Boutique يمكنك حفظ واسترجاع ملف JSON محلياً على مفتاح USB أو قرص خارجي.',
        },
      ],
    },
    contactSection: {
      kicker: 'الطلب والتفعيل',
      title: 'تواصل مع Intrimind للحصول على مفاتيح التفعيل.',
      subtitle:
        'اختر البرنامج المطلوب في النموذج المقابل: تتغير الحقول تلقائياً وتُضاف إشارة واضحة باسم البرنامج في الرسالة المرسلة.',
      directPhoneLabel: 'أرقام الهاتف المباشرة',
      whatsappLabel: 'واتساب',
      whatsappAction: '07 92 84 84 10',
      telegramLabel: 'تيليجرام',
      telegramAction: 'مراسلة @intrimind',
      emailLabel: 'البريد الإلكتروني',
      formTitle: 'تحضير طلب تفعيل',
      formSubtitle: 'اختر المنتج أولاً لعرض الحقول الخاصة به.',
      tabs: {
        bakery: 'باقة المخابز',
        bakerySub: 'أندرويد · تجربة 7 أيام',
        boutique: 'Gestion Boutique',
        boutiqueSub: 'ويندوز · رخصة مدى الحياة',
      },
      fullName: 'الاسم الكامل',
      fullNamePlaceholder: 'كريم بن علي',
      phone: 'رقم هاتفك',
      phonePlaceholder: '05 52 14 43 87',
      messageLabel: 'رسالة أو استفسار (اختياري)',
      submitBtn: 'تجهيز الرسالة',
      errName: 'يرجى كتابة الاسم الكامل.',
      errPhone: 'رقم الهاتف غير صحيح (مثال: 05 52 14 43 87).',
      errApps: 'يرجى اختيار تطبيق واحد على الأقل.',
      bakery: {
        tag: '[طلب تفعيل : باقة المخابز — Android]',
        formTitle: 'طلب أو تفعيل باقة المخابز (Android)',
        formSubtitle:
          'املأ بيانات مخبزتك فقط: ستتضمن الرسالة تلقائياً اسم باقة المخابز والتطبيقات التي اخترتها.',
        businessLabel: 'اسم المخبزة',
        businessPlaceholder: 'مخبزة الأمل',
        errBusiness: 'يرجى كتابة اسم المخبزة.',
        appsLabel: 'التطبيقات المطلوبة',
        devicesLabel: 'عدد هواتف أندرويد',
        codeLabel: 'الرمز الظاهر في التطبيق (اختياري)',
        codePlaceholder: 'إن ظهر بعد انتهاء تجربة 7 أيام',
        messagePlaceholder: 'استفسار حول التثبيت أو النسخ الاحتياطي أو التفعيل...',
        emailSubject: (business, apps) =>
          `[باقة المخابز] ${apps} — ${business}`,
      },
      boutique: {
        tag: '[طلب ترخيص : Gestion Boutique — Windows]',
        cloudTag: '[طلب حساب : Gestion Boutique — Web Cloud]',
        formTitle: 'طلب رخصة مدى الحياة أو حساب ويب',
        formSubtitle:
          'اختر الصيغة المطلوبة (نسخة ويندوز بدون إنترنت أو Web Cloud بدعوة خاصة) وأدخل بيانات محلك: ستحمل الرسالة اختيارك بوضوح.',
        modeLabel: 'الصيغة المطلوبة',
        modeWindows: 'نسخة ويندوز .exe (رخصة مدى الحياة بدون إنترنت)',
        modeCloud: 'Web Cloud (دخول خاص للعملاء بدعوة)',
        businessLabel: 'اسم المحل أو البوتيك',
        businessPlaceholder: 'محل ديكور أو بوتيك الأمل',
        errBusiness: 'يرجى كتابة اسم المحل.',
        activityLabel: 'نوع النشاط',
        activityPlaceholder: 'ديكور، ملابس، خردوات، تجميل…',
        pcsLabel: 'عدد حواسيب ويندوز',
        codeLabel: 'رمز الجهاز (Code Appareil) — اختياري',
        codePlaceholder: 'الظاهر في نافذة تفعيل الرخصة',
        codeHint:
          'يُطلب فقط لتوليد مفتاح التفعيل مدى الحياة المرتبط بحاسوبك.',
        messagePlaceholder:
          'استفسار حول قارئ الباركود أو طابعة التذاكر 80/58 مم أو الرخصة أو حساب الويب...',
        emailSubject: (business) =>
          `[Gestion Boutique] رخصة مدى الحياة — ${business}`,
        cloudEmailSubject: (business) =>
          `[Gestion Boutique] حساب Web Cloud — ${business}`,
      },
      sentTitle: 'طلبك جاهز للإرسال',
      sentText: (name, productTag) =>
        `شكراً ${name}. تحمل رسالتك العنوان الواضح ${productTag} لنعرف مباشرة أي برنامج تقصد. اضغط على واتساب أو تيليجرام أو البريد الإلكتروني للإرسال.`,
      summaryLabel: 'نص الرسالة الجاهزة للإرسال',
      sentWhatsappBtn: 'إرسال عبر واتساب',
      sentTelegramBtn: 'فتح تيليجرام',
      sentEmailBtn: 'إرسال عبر البريد',
      copyMessageBtn: 'نسخ الرسالة',
      copiedBtn: 'تم النسخ!',
      telegramHint:
        'ملاحظة تيليجرام: اضغط على «نسخ الرسالة» ثم الصقها مباشرة في محادثة @intrimind.',
      newMsgBtn: 'تعديل الطلب',
    },
    videoModal: {
      close: 'إغلاق الفيديو',
      openYoutube: 'فتح على يوتيوب',
    },
    footer: {
      tagline:
        'Intrimind · برامج تسيير بدون إنترنت — باقة المخابز (أندرويد) وGestion Boutique (ويندوز).',
      copyright: '© 2027 Intrimind. جميع الحقوق محفوظة.',
    },
    currencySuffix: 'د.ج',
  },
};

export function formatCurrency(amount: number, lang: Lang): string {
  const num = new Intl.NumberFormat('fr-FR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
  return `${num} ${TRANSLATIONS[lang].currencySuffix}`;
}
