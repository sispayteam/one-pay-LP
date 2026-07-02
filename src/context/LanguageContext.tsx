import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar' | 'fr';

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  dir: 'ltr' | 'rtl';
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navbar
    'nav.features': 'Features',
    'nav.demo': 'Live Demo',
    'nav.audience': 'Target Retailers',
    'nav.pricing': 'Pricing',
    'nav.testimonials': 'Success Stories',
    'nav.faq': 'FAQ',
    'nav.bookDemo': 'Book an App Tour',
    'nav.startTrial': 'Download App',

    // Hero Section
    'hero.badge': 'New: VOUCHERFLOW MOBILE POS APP (v3.2)',
    'hero.title1': 'Sell Digital Products',
    'hero.title2': 'From Your Phone.',
    'hero.subtitle': 'Turn any iOS or Android device into a complete digital key POS. Activate gaming cards, prepaid credits, and print or SMS vouchers instantly to customers on-the-go.',
    'hero.bullet1': 'Scan barcodes using phone camera',
    'hero.bullet2': 'Send vouchers via SMS & WhatsApp',
    'hero.bullet3': 'Bluetooth thermal receipt printer sync',
    'hero.bullet4': 'Offline transactions with automated sync',
    'hero.btnDownload': 'Download Free App',
    'hero.btnTour': 'Watch App Tour',
    'hero.compatible': 'Compatible with iOS 15+ & Android 9.0+',
    'hero.statDownloads': '50k+ Mobile Downloads',
    'hero.statSales': '$45M+ Mobile Sales Processed',
    'hero.statRating': '4.9 ★ Average App Rating',

    // Hero Phone Simulator UI
    'sim.deviceRegister': 'Device Register #04',
    'sim.appName': 'VoucherFlow Mobile',
    'sim.todaySales': "Today's Sales",
    'sim.keysSold': 'Vouchers Sold',
    'sim.soldCount': '41 Keys',
    'sim.step1': '1. Select Digital Voucher',
    'sim.deliveryPhone': 'Delivery Phone (SMS)',
    'sim.btnActivate': 'Activate & Send Code',
    'sim.btnSecuring': 'Securing Retail Gateway...',
    'sim.btnReset': 'Reset / Simulate Another',
    'sim.statusActive': '● ACTIVE / DELIVERED',
    'sim.statusLabel': 'Voucher Status',
    'sim.secPIN': 'Secure Code PIN',
    'sim.receiptSent': 'Receipt sent via instant SMS to +1 (555) 902-8411',
    'sim.tapToSimulate': 'Tap Activate & Send Code above to simulate a live digital code checkout pipeline instantly on this virtual smartphone register.',

    // Features Section
    'features.badge': 'Enterprise Native',
    'features.title1': 'Experience Pocket',
    'features.title2': 'POS Mastery',
    'features.subtitle': 'Ditch the bulky desktop terminals and fragile cash registers. One lightweight app unites digital voucher distributors, instant camera scanning, and bluetooth ticket printing directly in your hand.',
    'features.pocketSales': 'Pocket Digital Sales',
    'features.pocketSalesDesc1': 'Sell digital gaming pins and codes instantly from your phone',
    'features.pocketSalesDesc2': 'Direct API link with global digital catalog distributors',
    'features.pocketSalesDesc3': 'Auto-activation on popular game publishers',
    'features.pocketSalesDesc4': 'Instant copy-paste voucher delivery',
    'features.pocketRegister': 'Pocket POS Register',
    'features.pocketRegisterDesc1': 'Zero-clutter touchscreen checkout interface',
    'features.pocketRegisterDesc2': 'Instant barcode scanning using your phone camera',
    'features.pocketRegisterDesc3': 'Automated Bluetooth printer pairing & receipt output',
    'features.pocketRegisterDesc4': 'Mobile cash, card, and digital wallet split checks',
    'features.crm': 'On-the-Go CRM Profiles',
    'features.crmDesc1': 'Keep client details handy for prompt voucher SMS delivery',
    'features.crmDesc2': 'Track purchase history and custom brand preferences',
    'features.crmDesc3': 'Interactive QR code scanning for digital loyalty cards',
    'features.crmDesc4': 'Quick messaging templates via WhatsApp & SMS',
    'features.supply': 'Supply Chain Operations',
    'features.supplyDesc1': 'Central distributor database loaded on your device',
    'features.supplyDesc2': 'One-tap stock replenishment from mobile screen',
    'features.supplyDesc3': 'Instant distributor invoice generation (PDF format)',
    'features.supplyDesc4': 'Reseller SLA status tracking & auto-alerts',
    'features.sync': 'Handheld Stock Sync',
    'features.syncDesc1': 'Monitor digital code limits and physical stock on the fly',
    'features.syncDesc2': 'Real-time key balance status and push warnings',
    'features.syncDesc3': 'Assign and transfer stock between retail branch locations',
    'features.syncDesc4': 'Scan inventory items with device camera to restock',
    'features.rewards': 'Apple & Google Wallet Passes',
    'features.rewardsDesc1': 'Reward points accrued instantly with mobile sales',
    'features.rewardsDesc2': 'Generate custom QR membership passes',
    'features.rewardsDesc3': 'Seamless push notification reminders for loyal clients',
    'features.rewardsDesc4': 'Tiered badges (Silver, Gold, VIP) display',
    'features.metrics': 'Handheld Sales Metrics',
    'features.metricsDesc1': 'Swipe-to-refresh sales reports & daily profit indicators',
    'features.metricsDesc2': 'Real-time cash-on-hand tracker and cashier logs',
    'features.metricsDesc3': 'Daily reports delivered via notification at closing time',
    'features.metricsDesc4': 'Product demand forecasts directly on the app main board',

    // Interactive Dashboard Section
    'db.badge': 'Interactive Platform Playground',
    'db.title1': 'Explore the Mobile Companion',
    'db.title2': 'Back-Office Hub',
    'db.subtitle': 'This live desktop portal operates in real-time sync with our mobile applications. Simulate sales processed on mobile registers, restock digital keys, search CRM records, and watch metrics update instantaneously.',
    'db.terminalVersion': 'VoucherFlow Mobile Companion Portal v4.16',

    // Target Audience
    'audience.badge': 'Retail Fit',
    'audience.title1': 'Tailored for High-Growth',
    'audience.title2': 'Retail Sectors',
    'audience.subtitle': 'Whether you run a regional chain of minimarts, a dynamic boutique, or an electronics megastore, VoucherFlow shifts your digital sales into overdrive.',

    // Pricing
    'pricing.badge': 'Transparent Plans',
    'pricing.title1': 'SaaS Pricing',
    'pricing.title2': 'Built to Scale',
    'pricing.subtitle': 'No hidden fees or locked contracts. Choose a registration tier that fits your store size today.',

    // Testimonials
    'testimonials.badge': 'Proven Results',
    'testimonials.title1': 'Reseller Success',
    'testimonials.title2': 'Stories',
    'testimonials.subtitle': 'See how progressive digital retailers and local shop operators unlocked huge margins with the VoucherFlow ecosystem.',

    // FAQ
    'faq.badge': 'Support & Guidance',
    'faq.title1': 'Frequently Asked',
    'faq.title2': 'Questions',
    'faq.subtitle': 'Everything you need to know about setting up your mobile digital POS, supplier integrations, and launching instantly.',

    // Final CTA
    'cta.title1': 'Ready to Modernize Your',
    'cta.title2': 'Mobile POS Team?',
    'cta.subtitle': 'Start selling high-yield digital vouchers and gift cards on-demand, automate inventory, and reward customers directly from your smartphone or tablet using the VoucherFlow Mobile App.',
    'cta.btnDownload': 'Download Mobile App',
    'cta.btnTour': 'Book an App Tour',
    'cta.guarantee': '★ Instant iOS & Android Setup',

    // Floating Contact FAB
    'fab.label': 'Book an App Tour',
    'fab.dismiss': 'Dismiss shortcut',
  },
  ar: {
    // Navbar
    'nav.features': 'المميزات',
    'nav.demo': 'العرض المباشر',
    'nav.audience': 'المتاجر المستهدفة',
    'nav.pricing': 'الأسعار',
    'nav.testimonials': 'قصص النجاح',
    'nav.faq': 'الأسئلة الشائعة',
    'nav.bookDemo': 'احجز جولة في التطبيق',
    'nav.startTrial': 'تحميل التطبيق',

    // Hero Section
    'hero.badge': 'جديد: تطبيق نقاط البيع المتنقل VoucherFlow (إصدار 3.2)',
    'hero.title1': 'بيع المنتجات الرقمية',
    'hero.title2': 'مباشرة من هاتفك.',
    'hero.subtitle': 'حوّل أي جهاز يعمل بنظام iOS أو Android إلى نقطة بيع متكاملة للمفاتيح والبطاقات الرقمية. قم بتنشيط بطاقات الألعاب، والأرصدة مسبقة الدفع، وأرسل القسائم فوراً للعملاء عبر SMS أو WhatsApp أثناء التنقل.',
    'hero.bullet1': 'مسح الباركود باستخدام كاميرا الهاتف',
    'hero.bullet2': 'إرسال القسائم فوراً عبر SMS و WhatsApp',
    'hero.bullet3': 'مزامنة الطابعات الحرارية المحمولة عبر البلوتوث',
    'hero.bullet4': 'معاملات بدون إنترنت مع مزامنة سحابية تلقائية',
    'hero.btnDownload': 'تحميل التطبيق مجاناً',
    'hero.btnTour': 'شاهد جولة في التطبيق',
    'hero.compatible': 'متوافق مع نظام iOS 15+ و Android 9.0+',
    'hero.statDownloads': '+50 ألف تحميل للتطبيق',
    'hero.statSales': '+45 مليون دولار مبيعات تمت معالجتها',
    'hero.statRating': '★ 4.9 متوسط تقييم التطبيق',

    // Hero Phone Simulator UI
    'sim.deviceRegister': 'جهاز الكاشير المحمول #04',
    'sim.appName': 'فوتشر فلو المحمول',
    'sim.todaySales': 'مبيعات اليوم',
    'sim.keysSold': 'القسائم المباعة',
    'sim.soldCount': '41 قسيمة',
    'sim.step1': '1. اختر القسيمة الرقمية',
    'sim.deliveryPhone': 'رقم هاتف المستلم (SMS)',
    'sim.btnActivate': 'تفعيل وإرسال الكود',
    'sim.btnSecuring': 'تأمين بوابة التجزئة...',
    'sim.btnReset': 'إعادة تعيين / محاكاة أخرى',
    'sim.statusActive': '● نشط / تم التسليم',
    'sim.statusLabel': 'حالة القسيمة',
    'sim.secPIN': 'كود قسيمة الأمان (PIN)',
    'sim.receiptSent': 'تم إرسال الإيصال فوراً عبر رسالة نصية إلى +1 (555) 902-8411',
    'sim.tapToSimulate': 'اضغط على "تفعيل وإرسال الكود" أعلاه لتجربة محاكاة مباشرة لعملية بيع وإرسال الكود الرقمي في هذا الكاشير الافتراضي.',

    // Features Section
    'features.badge': 'جاهز للشركات الكبرى',
    'features.title1': 'اختبر احترافية',
    'features.title2': 'نقاط البيع المحمولة',
    'features.subtitle': 'تخلص من أجهزة الكاشير الضخمة والقديمة. تطبيق واحد خفيف يجمع لك موزعي القسائم الرقمية، مسح الباركود الفوري عبر الكاميرا، وطباعة الفواتير عبر البلوتوث مباشرة من يدك.',
    'features.pocketSales': 'مبيعات رقمية في جيبك',
    'features.pocketSalesDesc1': 'بيع بطاقات وأكواد الألعاب الرقمية فوراً من هاتفك',
    'features.pocketSalesDesc2': 'اتصال برمجى مباشر (API) مع كبرى شبكات التوزيع العالمية',
    'features.pocketSalesDesc3': 'تفعيل تلقائي وفوري مع أشهر ناشري الألعاب',
    'features.pocketSalesDesc4': 'نسخ وإرسال القسائم فورياً للعميل',
    'features.pocketRegister': 'جهاز كاشير في جيبك',
    'features.pocketRegisterDesc1': 'واجهة مبيعات تعمل باللمس بتصميم مريح وبسيط',
    'features.pocketRegisterDesc2': 'مسح ذكي وفوري للباركود باستخدام كاميرا جهازك المحمول',
    'features.pocketRegisterDesc3': 'اقتران فوري عبر البلوتوث مع طابعات الإيصالات الحرارية',
    'features.pocketRegisterDesc4': 'دفع نقدي، بالبطاقة، أو عبر المحافظ الرقمية بكل مرونة',
    'features.crm': 'إدارة العملاء أثناء التنقل',
    'features.crmDesc1': 'حفظ بيانات وتفضيلات العملاء لإرسال القسائم عبر SMS بسرعة',
    'features.crmDesc2': 'تتبع سجل المشتريات والماركات المفضلة لكل عميل بدقة',
    'features.crmDesc3': 'مسح كود QR التفاعلي لبطاقات الولاء الرقمية بسهولة',
    'features.crmDesc4': 'قوالب رسائل جاهزة وسريعة عبر WhatsApp و SMS',
    'features.supply': 'عمليات سلاسل الإمداد',
    'features.supplyDesc1': 'قاعدة بيانات متكاملة ومباشرة مع الموزعين على جهازك',
    'features.supplyDesc2': 'تجديد مخزون الأكواد بضغطة واحدة من شاشة هاتفك',
    'features.supplyDesc3': 'توليد فواتير الشراء تلقائياً بصيغة PDF فورياً',
    'features.supplyDesc4': 'تتبع فوري ومستمر لجهوزية شبكة الموزعين مع التنبيه التلقائي',
    'features.sync': 'مزامنة المخزون في يدك',
    'features.syncDesc1': 'مراقبة كمية الأكواد الرقمية والمخزون الفعلي أثناء الحركة',
    'features.syncDesc2': 'تنبيهات فورية وإشعارات عند قرب نفاد الأكواد من المخزن',
    'features.syncDesc3': 'تحويل المخزون وتوزيعه بين فروع البيع المختلفة بكل سلاسة',
    'features.syncDesc4': 'مسح السلع بكاميرا الهاتف لتحديث فوري لكمية المخزون',
    'features.rewards': 'بطاقات محفظة آبل وجوجل',
    'features.rewardsDesc1': 'احتساب وإضافة نقاط الولاء فوراً عند إتمام المبيعات محمولاً',
    'features.rewardsDesc2': 'توليد بطاقات عضوية مخصصة برمز QR تفاعلي',
    'features.rewardsDesc3': 'إرسال تنبيهات وإشعارات تذكيرية ذكية للعملاء الأوفياء',
    'features.rewardsDesc4': 'عرض مستويات العضوية المختلفة (فضية، ذهبية، كبار الشخصيات VIP)',
    'features.metrics': 'مؤشرات المبيعات والربح',
    'features.metricsDesc1': 'تحديث فوري لتقارير المبيعات ونسب الأرباح اليومية بلمسة واحدة',
    'features.metricsDesc2': 'مراقبة المبالغ النقدية المتوفرة في الصناديق وتسجيلات الكاشيرية',
    'features.metricsDesc3': 'تقارير ختامية يومية تصلك عبر الإشعارات عند إغلاق الوردية',
    'features.metricsDesc4': 'توقعات ذكية بالطلب على المنتجات على لوحة التحكم الرئيسية للتطبيق',

    // Interactive Dashboard Section
    'db.badge': 'لوحة تحكم تفاعلية للمنصة',
    'db.title1': 'استكشف البوابة السحابية',
    'db.title2': 'المرافقة لتطبيق المحمول',
    'db.subtitle': 'تعمل هذه البوابة الإلكترونية الحية بمزامنة فورية كاملة مع تطبيقات المحمول لدينا. قم بمحاكاة مبيعات الكاشير المحمول، تجديد مخزون الأكواد الرقمية، تصفح سجلات العملاء، ومشاهدة التحديث الفوري للأرقام والرسوم البيانية.',
    'db.terminalVersion': 'البوابة السحابية المرافقة لتطبيق VoucherFlow v4.16',

    // Target Audience
    'audience.badge': 'ملائم لقطاعك',
    'audience.title1': 'مصمم خصيصاً لقطاعات',
    'audience.title2': 'التجزئة الواعدة',
    'audience.subtitle': 'سواء كنت تدير سلسلة متاجر بقالة إقليمية، أو متجر ألعاب متخصص، أو معرض إلكترونيات ضخم، فإن VoucherFlow يدفع مبيعاتك الرقمية إلى آفاق جديدة.',

    // Pricing
    'pricing.badge': 'باقات واضحة ومحددة',
    'pricing.title1': 'أسعار مرنة',
    'pricing.title2': 'تنمو مع أعمالك',
    'pricing.subtitle': 'لا توجد رسوم خفية أو عقود ملزمة طويلة الأجل. اختر باقة المبيعات المناسبة لحجم متجرك اليوم.',

    // Testimonials
    'testimonials.badge': 'نتائج مثبتة',
    'testimonials.title1': 'قصص نجاح',
    'testimonials.title2': 'موزعينا',
    'testimonials.subtitle': 'شاهد كيف حقق تجار التجزئة الرقميون وأصحاب المتاجر أرباحاً قياسية وهوامش تشغيل ممتازة مع تطبيق VoucherFlow.',

    // FAQ
    'faq.badge': 'الدعم والإرشاد',
    'faq.title1': 'الأسئلة الشائعة',
    'faq.title2': 'والأجوبة عليها',
    'faq.subtitle': 'كل ما تود معرفته عن إعداد كاشير القسائم الرقمية المتنقل، الربط مع الموزعين، والبدء في ثوانٍ.',

    // Final CTA
    'cta.title1': 'هل أنت مستعد لتحديث',
    'cta.title2': 'فريق كاشير المحمول الخاص بك؟',
    'cta.subtitle': 'ابدأ في بيع أكواد وقسائم الألعاب والبطاقات الرقمية عالية الربح عند الطلب، أتمت مخزونك، وكافئ عملائك مباشرة من هاتفك أو جهازك اللوحي باستخدام تطبيق VoucherFlow.',
    'cta.btnDownload': 'تحميل تطبيق المحمول الآن',
    'cta.btnTour': 'احجز جولة في التطبيق',
    'cta.guarantee': '★ إعداد فوري وسريع على نظامي iOS و Android',

    // Floating Contact FAB
    'fab.label': 'احجز جولة في التطبيق',
    'fab.dismiss': 'إغلاق الاختصار',
  },
  fr: {
    // Navbar
    'nav.features': 'Fonctionnalités',
    'nav.demo': 'Démo Live',
    'nav.audience': 'Secteurs Cibles',
    'nav.pricing': 'Tarifs',
    'nav.testimonials': 'Témoignages',
    'nav.faq': 'FAQ',
    'nav.bookDemo': 'Réserver une Démo',
    'nav.startTrial': 'Télécharger',

    // Hero Section
    'hero.badge': 'Nouveau: APPLICATION POS MOBILE VOUCHERFLOW (v3.2)',
    'hero.title1': 'Vendez des Produits Digitaux',
    'hero.title2': 'Depuis votre Téléphone.',
    'hero.subtitle': 'Transformez n\'importe quel appareil iOS ou Android en un terminal POS complet pour codes numériques. Activez des cartes de jeux, des recharges prépayées et envoyez des coupons instantanément par SMS ou WhatsApp.',
    'hero.bullet1': 'Scannez les codes-barres avec la caméra',
    'hero.bullet2': 'Envoyez les codes par SMS et WhatsApp',
    'hero.bullet3': 'Synchronisation Bluetooth imprimante thermique',
    'hero.bullet4': 'Transactions hors-ligne avec synchronisation auto',
    'hero.btnDownload': 'Télécharger l\'application gratuitement',
    'hero.btnTour': 'Découvrir l\'application',
    'hero.compatible': 'Compatible avec iOS 15+ et Android 9.0+',
    'hero.statDownloads': 'Plus de 50k Téléchargements',
    'hero.statSales': 'Plus de $45M de Ventes Traitées',
    'hero.statRating': '★ Note moyenne de 4.9 sur les stores',

    // Hero Phone Simulator UI
    'sim.deviceRegister': 'Caisse Mobile Enregistrée #04',
    'sim.appName': 'VoucherFlow Mobile',
    'sim.todaySales': 'Ventes du jour',
    'sim.keysSold': 'Coupons vendus',
    'sim.soldCount': '41 Codes',
    'sim.step1': '1. Sélectionner le coupon digital',
    'sim.deliveryPhone': 'Téléphone de livraison (SMS)',
    'sim.btnActivate': 'Activer et envoyer le code',
    'sim.btnSecuring': 'Sécurisation de la transaction...',
    'sim.btnReset': 'Réinitialiser / Nouvelle simulation',
    'sim.statusActive': '● ACTIF / LIVRÉ',
    'sim.statusLabel': 'Statut du coupon',
    'sim.secPIN': 'Code d\'accès sécurisé (PIN)',
    'sim.receiptSent': 'Reçu envoyé instantanément par SMS au +1 (555) 902-8411',
    'sim.tapToSimulate': 'Appuyez sur "Activer et envoyer le code" ci-dessus pour simuler un tunnel de vente de code numérique en direct sur ce terminal de caisse virtuelle.',

    // Features Section
    'features.badge': 'Technologie Entreprise',
    'features.title1': 'Découvrez la caisse',
    'features.title2': 'Mobile de Demain',
    'features.subtitle': 'Oubliez les terminaux de bureau encombrants et les caisses enregistreuses fragiles. Une seule application légère regroupe vos distributeurs de coupons, le scan rapide et l\'impression bluetooth.',
    'features.pocketSales': 'Ventes Digitales de Poche',
    'features.pocketSalesDesc1': 'Vendez des codes de jeu numériques instantanément depuis votre smartphone',
    'features.pocketSalesDesc2': 'Liaison API directe avec les distributeurs mondiaux de catalogues de jeux',
    'features.pocketSalesDesc3': 'Activation automatique auprès des éditeurs de jeux populaires',
    'features.pocketSalesDesc4': 'Livraison instantanée des codes par copier-coller ou SMS',
    'features.pocketRegister': 'Caisse Enregistreuse de Poche',
    'features.pocketRegisterDesc1': 'Interface tactile épurée conçue pour les ventes rapides',
    'features.pocketRegisterDesc2': 'Lecture instantanée des codes-barres avec l\'appareil photo',
    'features.pocketRegisterDesc3': 'Couplage Bluetooth automatique des imprimantes de reçus thermiques',
    'features.pocketRegisterDesc4': 'Modes de paiements multiples: Espèces, cartes et portefeuilles mobiles',
    'features.crm': 'Profils Clients en Mobilité',
    'features.crmDesc1': 'Conservez les coordonnées clients pour un envoi SMS ultra-rapide',
    'features.crmDesc2': 'Suivez l\'historique des achats et les marques préférées de chaque client',
    'features.crmDesc3': 'Lecture interactive des codes QR pour les cartes de fidélité numériques',
    'features.crmDesc4': 'Modèles de messages rapides via WhatsApp et SMS intégrés',
    'features.supply': 'Opérations de Chaîne Logistique',
    'features.supplyDesc1': 'Base de données distributeurs connectée sur votre appareil mobile',
    'features.supplyDesc2': 'Réapprovisionnement des stocks en un clic depuis votre écran',
    'features.supplyDesc3': 'Génération instantanée des factures d\'achat au format PDF',
    'features.supplyDesc4': 'Suivi direct des SLA distributeurs avec notifications de baisse de clés',
    'features.sync': 'Synchronisation des Stocks',
    'features.syncDesc1': 'Surveillez le niveau des codes digitaux et du stock physique en temps réel',
    'features.syncDesc2': 'Alertes de stock bas et alertes push configurables',
    'features.syncDesc3': 'Transférez et répartissez vos stocks facilement entre plusieurs boutiques',
    'features.syncDesc4': 'Scannez les articles avec la caméra de l\'appareil pour reconstituer les stocks',
    'features.rewards': 'Cartes de Fidélité Apple & Google Wallet',
    'features.rewardsDesc1': 'Cumul instantané des points de fidélité lors des encaissements mobiles',
    'features.rewardsDesc2': 'Générez des cartes de membre QR personnalisables',
    'features.rewardsDesc3': 'Rappels automatiques par notifications push pour vos clients réguliers',
    'features.rewardsDesc4': 'Affichage des badges de niveau (Argent, Or, VIP) personnalisé',
    'features.metrics': 'Mesures de Vente de Poche',
    'features.metricsDesc1': 'Glissez pour rafraîchir les rapports de vente et la marge du jour',
    'features.metricsDesc2': 'Suivi de caisse et journal des mouvements d\'espèces en temps réel',
    'features.metricsDesc3': 'Rapport quotidien livré par notification à la fermeture du magasin',
    'features.metricsDesc4': 'Prévisions de ventes intelligentes affichées directement sur l\'application',

    // Interactive Dashboard Section
    'db.badge': 'Espace d\'Expérimentation Interactif',
    'db.title1': 'Explorez le Portail Sensationnel',
    'db.title2': 'Compagnon de Bureau',
    'db.subtitle': 'Ce portail de démonstration web fonctionne en synchronisation complète avec nos applications mobiles. Simulez des ventes sur des terminaux mobiles, réapprovisionnez des clés de jeu et observez vos indicateurs s\'ajuster en temps réel.',
    'db.terminalVersion': 'Portail de Gestion Sensationnel VoucherFlow v4.16',

    // Target Audience
    'audience.badge': 'Adapté à Votre Secteur',
    'audience.title1': 'Conçu pour les Commerces',
    'audience.title2': 'À Forte Croissance',
    'audience.subtitle': 'Que vous gériez une chaîne régionale de superettes, une boutique branchée ou un grand magasin d\'électronique, VoucherFlow décuple vos ventes de cartes cadeaux.',

    // Pricing
    'pricing.badge': 'Tarification Transparente',
    'pricing.title1': 'Tarifs d\'Abonnement',
    'pricing.title2': 'Adaptés à Votre Taille',
    'pricing.subtitle': 'Aucun frais caché ni engagement à long terme. Choisissez l\'offre de terminaux qui correspond à votre commerce.',

    // Testimonials
    'testimonials.badge': 'Résultats Prouvés',
    'testimonials.title1': 'Histoires de Réussite',
    'testimonials.title2': 'De Nos Partenaires',
    'testimonials.subtitle': 'Découvrez comment les détaillants de cartes cadeaux et les gérants de commerces locaux augmentent considérablement leurs bénéfices avec VoucherFlow.',

    // FAQ
    'faq.badge': 'Aide & Support',
    'faq.title1': 'Questions les Plus',
    'faq.title2': 'Fréquemment Posées',
    'faq.subtitle': 'Tout ce que vous devez savoir pour configurer votre terminal mobile, vos fournisseurs de codes et lancer vos ventes rapidement.',

    // Final CTA
    'cta.title1': 'Prêt à Moderniser Vos',
    'cta.title2': 'Terminaux de Caisse ?',
    'cta.subtitle': 'Commencez à distribuer des codes cadeaux de jeux vidéo à forte marge à la demande, automatisez vos stocks et fidélisez vos clients depuis votre smartphone avec l\'application VoucherFlow.',
    'cta.btnDownload': 'Télécharger l\'Application',
    'cta.btnTour': 'Réserver un Essai',
    'cta.guarantee': '★ Installation instantanée sur iOS et Android',

    // Floating Contact FAB
    'fab.label': 'Prendre rendez-vous',
    'fab.dismiss': 'Masquer le raccourci',
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [dir, setDir] = useState<'ltr' | 'rtl'>('ltr');

  useEffect(() => {
    const updatedDir = language === 'ar' ? 'rtl' : 'ltr';
    setDir(updatedDir);
    document.documentElement.dir = updatedDir;
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language]?.[key] || translations['en']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, dir, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
