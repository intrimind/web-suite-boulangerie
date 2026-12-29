export type Lang = 'fr' | 'ar';
export type AppId = 'stock' | 'salaire' | 'ventes';

export const ASSETS = {
  hero: '/src/assets/images/hero_bakery_interior_1798576604789.jpg',
  stock: '/src/assets/images/theme_bakery_stock_1798579243359.jpg',
  salaire: '/src/assets/images/theme_bakery_salary_1798579242451.jpg',
  ventes: '/src/assets/images/theme_bakery_sales_1798579243180.jpg',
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

export interface SiteCopy {
  nav: {
    apps: string;
    install: string;
    preview: string;
    contact: string;
    cta: string;
    langSwitchLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    footnote: string;
    imageAlt: string;
    metrics: { value: string; label: string; detail: string }[];
  };
  appsSection: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: { id: 'toutes' | AppId; label: string }[];
    items: AppCopy[];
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
    fullName: string;
    fullNamePlaceholder: string;
    bakeryName: string;
    bakeryNamePlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    selectedAppsLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    errName: string;
    errBakery: string;
    errPhone: string;
    errApps: string;
    sentTitle: string;
    sentText: (name: string, bakery: string) => string;
    summaryLabel: string;
    sentWhatsappBtn: string;
    sentTelegramBtn: string;
    sentEmailBtn: string;
    emailSubject: (bakery: string) => string;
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
    nav: {
      apps: 'Applications',
      install: 'Installation',
      preview: 'Aperçu',
      contact: 'Contact',
      cta: 'Commander',
      langSwitchLabel: 'العربية',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    hero: {
      kicker: 'Suite Android pour boulangeries · Hors ligne · DA',
      title: 'Pilotez votre boulangerie simplement depuis Android.',
      subtitle:
        'Intrimind regroupe trois applications pratiques et rapides pour gérer votre stock, les salaires de votre équipe et vos ventes au quotidien — même sans connexion Internet.',
      primaryCta: 'Télécharger les applications',
      secondaryCta: 'Comment installer (vidéo)',
      footnote:
        'Essai gratuit de 7 jours inclus · Téléchargement direct APK · Activation par Intrimind',
      imageAlt:
        'Intérieur lumineux d’une boulangerie artisanale avec comptoir en pierre et boiseries vert forêt',
      metrics: [
        {
          value: '7 jours',
          label: 'Essai gratuit inclus',
          detail: 'Testez avant d’acheter',
        },
        {
          value: '3 applications',
          label: 'Une suite complète',
          detail: 'Stock, Salaire et Ventes',
        },
        {
          value: '100 % hors ligne',
          label: 'Données sur appareil',
          detail: 'Fonctionne sans Internet',
        },
        {
          value: 'En DA',
          label: 'Adaptée au terrain',
          detail: 'Achats, dettes et paie',
        },
      ],
    },
    appsSection: {
      kicker: 'La suite Intrimind',
      title: 'Trois applications claires pour chaque poste de votre boulangerie.',
      subtitle:
        'Téléchargez chaque APK, profitez de 7 jours d’essai gratuit sur votre appareil, regardez la démo YouTube puis contactez-nous pour activer votre licence.',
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
            'Activation rapide via téléphone ou Telegram Intrimind',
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
    installSection: {
      kicker: 'Guide d’installation',
      title: 'Comment installer une application hors Google Play Store.',
      subtitle:
        'Nos applications sont livrées directement en fichiers APK officiels Intrimind. Suivez ces trois étapes simples — ou regardez la vidéo explicative à côté.',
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
      kicker: 'Aperçu interactif',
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
        note: 'Pour toute question ou pour activer la suite complète, appelez-nous ou écrivez sur Telegram.',
      },
    },
    benefitsSection: {
      kicker: 'Pourquoi choisir la suite Intrimind',
      title: 'Conçue pour le rythme réel d’une boulangerie.',
      items: [
        {
          number: '01',
          title: 'Fonctionne 100 % hors ligne',
          text: 'Toutes vos données restent enregistrées sur votre téléphone ou tablette Android. Une coupure Internet n’arrête jamais votre gestion.',
        },
        {
          number: '02',
          title: 'Essai gratuit de 7 jours avant achat',
          text: 'Chaque application s’ouvre avec 7 jours d’essai gratuit pour que vous puissiez la tester dans votre boulangerie avant de commander votre clé d’activation.',
        },
        {
          number: '03',
          title: 'Sauvegardes locales CSV',
          text: 'Dans Stock, sauvegardez et restaurez facilement vos bilans au format CSV dans un dossier de votre choix sur l’appareil.',
        },
        {
          number: '04',
          title: 'Accompagnement humain direct',
          text: 'Besoin d’aide pour installer ou activer une app ? Notre équipe répond directement par téléphone et sur Telegram.',
        },
      ],
    },
    contactSection: {
      kicker: 'Commander & activer',
      title: 'Contactez Intrimind pour obtenir vos clés d’activation.',
      subtitle:
        'Appelez-nous directement ou envoyez votre demande sur WhatsApp, Telegram ou e-mail. Nous vous accompagnons pas à pas lors de l’installation et de l’activation.',
      directPhoneLabel: 'Téléphone / Appel direct',
      whatsappLabel: 'WhatsApp',
      whatsappAction: '07 92 84 84 10',
      telegramLabel: 'Telegram',
      telegramAction: 'Ouvrir @intrimind',
      emailLabel: 'E-mail',
      formTitle: 'Préparer une demande de commande',
      fullName: 'Nom complet',
      fullNamePlaceholder: 'Karim Benali',
      bakeryName: 'Nom de la boulangerie',
      bakeryNamePlaceholder: 'Boulangerie de la Place',
      phone: 'Votre téléphone',
      phonePlaceholder: '05 52 14 43 87',
      selectedAppsLabel: 'Applications souhaitées',
      messageLabel: 'Message (facultatif)',
      messagePlaceholder: 'Précisez le nombre de téléphones ou vos questions...',
      submitBtn: 'Préparer mon message',
      errName: 'Veuillez saisir votre nom complet.',
      errBakery: 'Veuillez saisir le nom de votre boulangerie.',
      errPhone: 'Numéro invalide (format attendu : 05 52 14 43 87).',
      errApps: 'Sélectionnez au moins une application.',
      sentTitle: 'Votre message est prêt',
      sentText: (name, bakery) =>
        `Merci ${name}. Cliquez sur WhatsApp, Telegram ou E-mail ci-dessous : tout le récapitulatif pour ${bakery} est déjà pré-rempli, il suffit d’envoyer.`,
      summaryLabel: 'Récapitulatif pré-rempli',
      sentWhatsappBtn: 'Envoyer sur WhatsApp',
      sentTelegramBtn: 'Envoyer sur Telegram',
      sentEmailBtn: 'Envoyer par e-mail',
      emailSubject: (bakery) => `Commande Suite Intrimind — ${bakery}`,
      newMsgBtn: 'Modifier la demande',
    },
    videoModal: {
      close: 'Fermer la vidéo',
      openYoutube: 'Ouvrir sur YouTube',
    },
    footer: {
      tagline: 'Suite Android de gestion de boulangerie · Stock, Salaire et Ventes.',
      copyright: '© 2026 Intrimind. Tous droits réservés.',
    },
    currencySuffix: 'DA',
  },
  ar: {
    nav: {
      apps: 'التطبيقات',
      install: 'طريقة التثبيت',
      preview: 'معاينة',
      contact: 'تواصل معنا',
      cta: 'اطلب الآن',
      langSwitchLabel: 'FR',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
    },
    hero: {
      kicker: 'تطبيقات أندرويد للمخابز · بدون إنترنت · بالدينار الجزائري',
      title: 'سيّر مخبزتك بسهولة تامة من هاتفك الأندرويد.',
      subtitle:
        'تجمع باقة Intrimind ثلاثة تطبيقات عملية وسريعة لتسيير المخزون، أجور العمال، والمبيعات اليومية داخل المخبزة — وتعمل بشكل كامل حتى عند انقطاع الإنترنت.',
      primaryCta: 'تحميل التطبيقات',
      secondaryCta: 'طريقة التثبيت (فيديو)',
      footnote:
        'فترة تجربة مجانية لمدة 7 أيام · تحميل مباشر بصيغة APK · تفعيل عبر Intrimind',
      imageAlt: 'واجهة داخلية لمخبزة عصرية منظمة مع رفوف خشبية ومخبوزات طازجة',
      metrics: [
        {
          value: '7 أيام',
          label: 'تجربة مجانية كاملة',
          detail: 'جرّب قبل الشراء',
        },
        {
          value: '3 تطبيقات',
          label: 'باقة متكاملة',
          detail: 'المخزون، الأجور والمبيعات',
        },
        {
          value: 'بدون إنترنت',
          label: 'حفظ محلي على الجهاز',
          detail: 'لا تتوقف عند الانقطاع',
        },
        {
          value: 'د.ج',
          label: 'بالدينار الجزائري',
          detail: 'المشتريات، الديون والأجور',
        },
      ],
    },
    appsSection: {
      kicker: 'باقة Intrimind',
      title: 'ثلاثة تطبيقات واضحة لكل جانب من تسيير مخبزتك.',
      subtitle:
        'حمّل ملف APK مباشرة على هاتفك، استمتع بـ 7 أيام تجربة مجانية، شاهد فيديو الشرح على يوتيوب ثم تواصل معنا للحصول على مفتاح التفعيل.',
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
            'تفعيل سريع عبر الهاتف أو تيليجرام Intrimind',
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
    installSection: {
      kicker: 'دليل التثبيت',
      title: 'كيفية تثبيت التطبيق من خارج متجر Google Play.',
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
      kicker: 'معاينة تفاعلية',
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
        note: 'للاستفسار أو لتفعيل الباقة الكاملة، اتصل بنا أو راسلنا عبر تيليجرام.',
      },
    },
    benefitsSection: {
      kicker: 'لماذا تختار باقة Intrimind',
      title: 'مصممة لتلائم وتيرة العمل اليومية في المخبزة.',
      items: [
        {
          number: '01',
          title: 'تعمل 100% بدون إنترنت',
          text: 'كل بياناتك محفوظة محلياً داخل هاتفك أو جهازك اللوحي الأندرويد. لا يتعطل عملك بسبب انقطاع الشبكة.',
        },
        {
          number: '02',
          title: 'تجربة مجانية لمدة 7 أيام قبل الشراء',
          text: 'يبدأ كل تطبيق بفترة تجريبية مجانية مدتها 7 أيام لتجربته عملياً في مخبزتك قبل طلب مفتاح التفعيل الخاص بجهازك.',
        },
        {
          number: '03',
          title: 'نسخ احتياطية بصيغة CSV',
          text: 'في تطبيق المخزون يمكنك حفظ نسخة احتياطية واسترجاعها بسهولة في المجلد الذي تختاره على الجهاز.',
        },
        {
          number: '04',
          title: 'تواصل ودعم مباشر',
          text: 'نرافقك خطوة بخطوة في التثبيت والتفعيل عبر الهاتف وتيليجرام بدون تعقيد.',
        },
      ],
    },
    contactSection: {
      kicker: 'الطلب والتفعيل',
      title: 'تواصل مع Intrimind للحصول على مفاتيح التفعيل.',
      subtitle:
        'اتصل بنا مباشرة أو أرسل طلبك عبر واتساب أو تيليجرام أو البريد الإلكتروني. نساعدك في تثبيت التطبيقات وتفعيلها على أجهزتك.',
      directPhoneLabel: 'أرقام الهاتف المباشرة',
      whatsappLabel: 'واتساب',
      whatsappAction: '07 92 84 84 10',
      telegramLabel: 'تيليجرام',
      telegramAction: 'مراسلة @intrimind',
      emailLabel: 'البريد الإلكتروني',
      formTitle: 'تحضير طلب جديد',
      fullName: 'الاسم الكامل',
      fullNamePlaceholder: 'كريم بن علي',
      bakeryName: 'اسم المخبزة',
      bakeryNamePlaceholder: 'مخبزة الأمل',
      phone: 'رقم هاتفك',
      phonePlaceholder: '05 52 14 43 87',
      selectedAppsLabel: 'التطبيقات المطلوبة',
      messageLabel: 'رسالة إضافية (اختياري)',
      messagePlaceholder: 'اذكر عدد الهواتف أو أي استفسار...',
      submitBtn: 'تجهيز الرسالة',
      errName: 'يرجى كتابة الاسم الكامل.',
      errBakery: 'يرجى كتابة اسم المخبزة.',
      errPhone: 'رقم الهاتف غير صحيح (مثال: 05 52 14 43 87).',
      errApps: 'يرجى اختيار تطبيق واحد على الأقل.',
      sentTitle: 'طلبك جاهز للإرسال',
      sentText: (name, bakery) =>
        `شكراً ${name}. اضغط على واتساب أو تيليجرام أو البريد الإلكتروني أدناه: كل تفاصيل طلب ${bakery} مكتوبة مسبقاً وجاهزة للإرسال فوراً.`,
      summaryLabel: 'ملخص الرسالة الجاهزة',
      sentWhatsappBtn: 'إرسال عبر واتساب',
      sentTelegramBtn: 'إرسال عبر تيليجرام',
      sentEmailBtn: 'إرسال عبر البريد',
      emailSubject: (bakery) => `طلب باقة Intrimind — ${bakery}`,
      newMsgBtn: 'تعديل الطلب',
    },
    videoModal: {
      close: 'إغلاق الفيديو',
      openYoutube: 'فتح على يوتيوب',
    },
    footer: {
      tagline: 'باقة تطبيقات أندرويد لتسيير المخابز: المخزون، الأجور والمبيعات.',
      copyright: '© 2026 Intrimind. جميع الحقوق محفوظة.',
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
