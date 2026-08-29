/* Chaabi Cash & Tasshilat Aarab — Martil — i18n content
   NOTE: AR/EN are first-draft translations — review before going live. */

const TRANSLATIONS = {

fr: {
  dir: "ltr",
  meta_title: "Chaabi Cash & Tasshilat Aarab — Martil",
  nav: { services: "Services", branches: "Agences", faq: "Questions", contact: "Contact" },
  warning: {
    normal: "Merci de rester calme, respectueux et organisé lors de votre visite en agence.",
    rush: "Période de forte affluence (1er au 4 du mois) — merci de patienter, un système de tickets peut être mis en place."
  },
  hero: {
    eyebrow: "Réseau Chaabi Cash — Martil",
    title_a: "Vos opérations financières,",
    title_b: "simples et rapides",
    lead: "Transfert d'argent, paiement de factures, impôts et bien plus — dans nos agences à Martil.",
    cta_primary: "Voir nos services",
    cta_secondary: "Trouver une agence",
    card_title: "Chaabi Cash & Tasshilat Aarab",
    card_sub: "Agence principale — Martil",
    hours_label: "Horaires",
    hours_value: "Lun–Sam 9h–23h · Dim 11h–23h",
    phone_label: "Téléphone",
    email_label: "Email",
    address_label: "Adresse"
  },
  services: {
    eyebrow: "Nos services",
    title: "Une agence, des dizaines de services",
    lead: "Transferts d'argent, paiement de factures, impôts, téléphonie et plus encore.",
    note: "Certains services supplémentaires sont disponibles en agence — n'hésitez pas à demander sur place.",
    categories: [
      { key: "transfert", icon: "💸", name: "Transfert d'argent", services: [
        { name: "Chaabi Express", desc: "Transfert d'argent national, rapide et sécurisé." },
        { name: "RIA / MoneyGram / Remitly", desc: "Réception de transferts internationaux." },
        { name: "Proxicash", desc: "Transfert d'argent international." },
        { name: "Western Union", desc: "Réception et envoi de fonds via Western Union." },
        { name: "Autres partenaires (Careem, SendWave...)", desc: "Réception de fonds depuis l'étranger." }
      ]},
      { key: "comptes", icon: "💳", name: "Comptes de paiement", services: [
        { name: "Compte ORA / ORA PRO", desc: "Ouverture et gestion de compte de paiement." },
        { name: "Chaabi Pay / Chaabi Pay Pro", desc: "Portefeuille digital pour vos paiements." },
        { name: "Tassbik Hbab Chaabi", desc: "Programme de fidélité et services associés." },
        { name: "Edition de solde", desc: "Consultation et édition de solde de compte." }
      ]},
      { key: "impots", icon: "🧾", name: "Impôts & Taxes", services: [
        { name: "DGI — Impôts et taxes", desc: "TH, IR, IS, TVA, e-timbre, immatriculation..." },
        { name: "DGI — Vignette automobile", desc: "Paiement de la vignette (TSAV)." },
        { name: "TGR", desc: "Douane, amendes et autres impôts." },
        { name: "Taxes diverses", desc: "Paiement de taxes diverses en agence." },
        { name: "Déclaration fiscale CPU", desc: "Déclaration du chiffre d'affaires CPU (contribution professionnelle unique)." }
      ]},
      { key: "eau", icon: "💧", name: "Eau & Électricité", services: [
        { name: "LYDEC / AMENDIS", desc: "Paiement de vos factures d'eau et d'électricité." },
        { name: "Régies SRM", desc: "Paiement selon votre région (ex-ONEE, RADEEC...)." },
        { name: "READL Online", desc: "Paiement de factures en ligne." }
      ]},
      { key: "telecom", icon: "📶", name: "Téléphonie & Internet", services: [
        { name: "Maroc Telecom", desc: "Paiement de factures et recharges." },
        { name: "Orange", desc: "Paiement de factures et recharges." },
        { name: "Inwi", desc: "Paiement de factures et recharges." }
      ]},
      { key: "transport", icon: "🚌", name: "Transport", services: [
        { name: "CTM", desc: "Achat de billets de bus." },
        { name: "ONCF", desc: "Achat de billets de train." },
        { name: "JAWAZ", desc: "Recharge rapide du tag autoroutier." },
        { name: "markoub.ma", desc: "Achat de billets en ligne." }
      ]},
      { key: "assurance", icon: "🛡️", name: "Assurance & Sécurité sociale", services: [
        { name: "CNSS", desc: "Immatriculation, déclarations et remboursements." },
        { name: "MAMDA & MCMA", desc: "Services d'assurance." },
        { name: "Programme Tayssir", desc: "Inscription au programme." },
        { name: "Aide Sociale Directe", desc: "Inscription au programme d'aide sociale directe." },
        { name: "Registre National de la Population (RNP)", desc: "Inscription au registre national de la population." },
        { name: "Registre Social Unifié (RSU)", desc: "Inscription au registre social unifié." },
        { name: "AMO Solidarité", desc: "Assurance maladie obligatoire de base pour les personnes ne pouvant pas cotiser." }
      ]},
      { key: "autres", icon: "🧩", name: "Autres services", services: [
        { name: "AmanPay", desc: "Paiement des commandes en ligne." },
        { name: "Attawfiq Micro-Finance", desc: "Services de micro-finance." },
        { name: "Warak Trading", desc: "Achat de consommables AMO-CNSS et enveloppes." },
        { name: "CHARI", desc: "Compte de paiement partenaire." }
      ]},
      { key: "foncier", icon: "🏠", name: "Foncier & Cadastre", services: [
        { name: "Certificat de propriété", desc: "Attestation de propriété d'un bien immobilier." },
        { name: "Plan cadastral", desc: "Extrait du plan cadastral de votre terrain." },
        { name: "Calcul de contenance", desc: "Calcul de la superficie d'un bien." },
        { name: "Consultation foncière", desc: "Paiement des droits de consultation foncière publique." }
      ]},
      { key: "administratif", icon: "🗂️", name: "Papiers administratifs", services: [
        { name: "Rendez-vous CIN", desc: "Prise de rendez-vous pour la carte d'identité nationale." },
        { name: "Registre de commerce", desc: "Démarches liées au registre de commerce." },
        { name: "Casier judiciaire", desc: "Demande de casier judiciaire." },
        { name: "Documents passeport", desc: "Documents requis pour une demande de passeport." },
        { name: "Mutation des véhicules", desc: "Changement de propriétaire d'un véhicule." }
      ]}
    ]
  },
  branches: {
    eyebrow: "Nos agences",
    title: "Retrouvez-nous à Martil",
    lead: "Une agence principale et plusieurs points de service dans la ville.",
    main_badge: "Agence principale",
    view_on_map: "Voir sur la carte",
    map_title: "Localisation de l'agence principale",
    map_hint: "Cliquez sur une agence pour la localiser sur la carte.",
    map_pending: "Position approximative — en attente de confirmation.",
    list: [
      { name: "Chaabi Cash & Tasshilat Aarab", address: "AV. ALOUROUBA, Martil", main: true, lat: 35.616944, lng: -5.273917 },
      { name: "Agence Hay Ahrik", address: "Rue El Manzah N°25, Hay Ahrik, Martil", lat: 35.62832, lng: -5.28759 },
      { name: "Espace Des Services Al Montazah", address: "Av. Moulay El Hassan N°90, Martil", lat: 35.614875, lng: -5.279411 },
      { name: "Martil Ser-Tran", address: "Av. Prince Héritier, Martil", lat: 35.615715, lng: -5.273047 },
      { name: "So Easy Cash", address: "Av. Dokaalah, Hay Diza, Martil", lat: 35.612683, lng: -5.273876 },
      { name: "Ask Cash", address: "Hay Chbar, Av. Moulay Rachid, Local N°2, Martil", lat: 35.626431, lng: -5.278367 },
      { name: "Rmelat Services", address: "Av. Sekka Rmelat N°12, Zkt 01, Martil", lat: 35.613361, lng: -5.332619 }
    ]
  },
  contact_strip: {
    phone: "Téléphone", email: "Email", address: "Adresse", hours: "Horaires"
  },
  chatbot: {
    title: "Assistant Chaabi Cash",
    subtitle: "Réponses rapides",
    greeting: "Bonjour 👋 Choisissez une question ci-dessous, ou rendez-vous en agence pour toute demande importante.",
    footnote: "Pour les demandes importantes, merci de vous présenter en agence.",
    faq: [
      { q: "Quels sont vos horaires d'ouverture toute l'année ?", a: "Nos horaires varient selon la saison :\n- Octobre à mai : 9h00 – 21h00.\n- Juin et septembre : 9h00 – 22h00.\n- Juillet et août : 9h00 – 23h00." },
      { q: "Où se trouve exactement votre agence ?", a: "Juste à côté du magasin \"Animal Paradise Nail\", en face du commissariat de police." },
      { q: "Êtes-vous ouverts tous les jours ?", a: "Oui, sauf pendant l'Aïd Al-Fitr (2 jours de fermeture) et l'Aïd Al-Adha (3 jours de fermeture)." },
      { q: "Que dois-je apporter pour recevoir un transfert d'argent ?", a: "Votre CIN, passeport ou carte de séjour. Attention : la personne qui reçoit l'argent doit se présenter elle-même en agence avec sa pièce d'identité (CIN, passeport ou carte de séjour) — personne d'autre ne peut le faire à sa place." },
      { q: "Que dois-je apporter pour envoyer de l'argent à quelqu'un ?", a: "Pour un envoi national, votre CIN suffit. Pour un envoi international, il faut votre CIN ainsi qu'un justificatif de lien familial avec le bénéficiaire." },
      { q: "Mon transfert a échoué ou n'a pas été reçu, que dois-je faire ?", a: "Si vous avez envoyé l'argent depuis notre agence, nous pouvons l'annuler sans frais de dossier supplémentaires (les frais initiaux restent non remboursables). Si vous êtes le destinataire, l'expéditeur doit se rendre à son agence d'envoi pour vérifier l'opération." },
      { q: "Quels sont les frais pour un envoi d'argent (national et international) ?", a: "- 100 DH → 5 DH de frais.\n- 200 DH → 10 DH.\n- 300 à 1000 DH → 35 DH.\n- 1000 à 5000 DH → 50 DH.\n- 5100 à 10 000 DH → 70 DH.\n\n- Pour plus de détails sur les frais nationaux, contactez l'agence.\n- Pour les tarifs internationaux, rendez-vous en agence ou contactez-nous — les frais dépendent de la devise." },
      { q: "Faites-vous le change de devises ?", a: "Non, nous ne proposons pas de service de change de devises en agence." },
      { q: "Peut-on vous contacter en dehors des horaires d'ouverture ?", a: "Nous sommes désolés, mais nous ne sommes pas disponibles en dehors des horaires d'ouverture." },
      { q: "Avez-vous d'autres agences à Martil ?", a: "Oui, nous avons plusieurs points de service à Martil : Hay Ahrik, Al Montazah, Ser-Tran, So Easy Cash, Ask Cash et Rmelat Services." }
    ]
  },
  footer: {
    tagline: "Réseau Chaabi Cash — filiale M2T, groupe Banque Populaire.",
    rights: "Tous droits réservés."
  }
},

ar: {
  dir: "rtl",
  meta_title: "شعبي كاش وتسهيلات أعراب — مرتيل",
  nav: { services: "الخدمات", branches: "الوكالات", faq: "الأسئلة", contact: "اتصل بنا" },
  warning: {
    normal: "يرجى الحفاظ على الهدوء والاحترام والتنظيم أثناء زيارتكم للوكالة.",
    rush: "فترة إقبال كبير (من 1 إلى 4 من كل شهر) — نرجو التحلي بالصبر، قد يتم اعتماد نظام التذاكر."
  },
  hero: {
    eyebrow: "شبكة شعبي كاش — مرتيل",
    title_a: "عملياتكم المالية،",
    title_b: "بسيطة وسريعة",
    lead: "تحويل الأموال، أداء الفواتير، الضرائب وأكثر — في وكالاتنا بمرتيل.",
    cta_primary: "اكتشف خدماتنا",
    cta_secondary: "ابحث عن وكالة",
    card_title: "شعبي كاش وتسهيلات أعراب",
    card_sub: "الوكالة الرئيسية — مرتيل",
    hours_label: "أوقات العمل",
    hours_value: "الإثنين-السبت 9:00-23:00 · الأحد 11:00-23:00",
    phone_label: "الهاتف",
    email_label: "البريد الإلكتروني",
    address_label: "العنوان"
  },
  services: {
    eyebrow: "خدماتنا",
    title: "وكالة واحدة، عشرات الخدمات",
    lead: "تحويل الأموال، أداء الفواتير، الضرائب، الاتصالات وأكثر.",
    note: "بعض الخدمات الإضافية متوفرة في الوكالة — لا تترددوا في السؤال هناك.",
    categories: [
      { key: "transfert", icon: "💸", name: "تحويل الأموال", services: [
        { name: "Chaabi Express", desc: "تحويل الأموال الوطني، سريع وآمن." },
        { name: "RIA / MoneyGram / Remitly", desc: "استلام التحويلات الدولية." },
        { name: "Proxicash", desc: "تحويل الأموال الدولي." },
        { name: "ويسترن يونيون", desc: "استلام وإرسال الأموال عبر ويسترن يونيون." },
        { name: "شركاء آخرون (Careem, SendWave...)", desc: "استلام الأموال من الخارج." }
      ]},
      { key: "comptes", icon: "💳", name: "حسابات الأداء", services: [
        { name: "حساب ORA / ORA PRO", desc: "فتح وتدبير حساب الأداء." },
        { name: "Chaabi Pay / Chaabi Pay Pro", desc: "محفظة رقمية لأداءاتكم اليومية." },
        { name: "Tassbik Hbab Chaabi", desc: "برنامج الولاء والخدمات المرتبطة به." },
        { name: "كشف الرصيد", desc: "استشارة وطباعة رصيد الحساب." }
      ]},
      { key: "impots", icon: "🧾", name: "الضرائب والرسوم", services: [
        { name: "DGI — الضرائب والرسوم", desc: "الضريبة على السكن، الدخل، الشركات، القيمة المضافة..." },
        { name: "DGI — الوثيقة الضريبية للسيارات", desc: "أداء الوثيقة الضريبية." },
        { name: "TGR", desc: "الجمارك والغرامات وضرائب أخرى." },
        { name: "ضرائب متنوعة", desc: "أداء ضرائب متنوعة بالوكالة." },
        { name: "التصريح الضريبي CPU", desc: "التصريح برقم المعاملات CPU (المساهمة المهنية الموحدة)." }
      ]},
      { key: "eau", icon: "💧", name: "الماء والكهرباء", services: [
        { name: "LYDEC / AMENDIS", desc: "أداء فواتير الماء والكهرباء." },
        { name: "الوكالات الجهوية SRM", desc: "الأداء حسب جهتكم." },
        { name: "READL Online", desc: "أداء الفواتير عبر الإنترنت." }
      ]},
      { key: "telecom", icon: "📶", name: "الهاتف والإنترنت", services: [
        { name: "اتصالات المغرب", desc: "أداء الفواتير والشحن." },
        { name: "أورانج", desc: "أداء الفواتير والشحن." },
        { name: "إنوي", desc: "أداء الفواتير والشحن." }
      ]},
      { key: "transport", icon: "🚌", name: "النقل", services: [
        { name: "CTM", desc: "شراء تذاكر الحافلات." },
        { name: "ONCF", desc: "شراء تذاكر القطار." },
        { name: "JAWAZ", desc: "شحن سريع لبطاقة الطريق السيار." },
        { name: "markoub.ma", desc: "شراء التذاكر عبر الإنترنت." }
      ]},
      { key: "assurance", icon: "🛡️", name: "التأمين والضمان الاجتماعي", services: [
        { name: "CNSS", desc: "التسجيل والتصريحات والاستردادات." },
        { name: "MAMDA & MCMA", desc: "خدمات التأمين." },
        { name: "برنامج تيسير", desc: "التسجيل في البرنامج." },
        { name: "الدعم الاجتماعي المباشر", desc: "التسجيل في برنامج الدعم الاجتماعي المباشر." },
        { name: "السجل الوطني للسكان", desc: "التسجيل في السجل الوطني للسكان." },
        { name: "السجل الاجتماعي الموحد", desc: "التسجيل في السجل الاجتماعي الموحد." },
        { name: "التأمين الإجباري الأساسي عن المرض «تضامن»", desc: "التغطية الصحية الأساسية الإجبارية للأشخاص غير القادرين على المساهمة." }
      ]},
      { key: "autres", icon: "🧩", name: "خدمات أخرى", services: [
        { name: "AmanPay", desc: "أداء الطلبيات عبر الإنترنت." },
        { name: "التوفيق للتمويل الأصغر", desc: "خدمات التمويل الأصغر." },
        { name: "Warak Trading", desc: "شراء مستلزمات AMO-CNSS والأظرفة." },
        { name: "CHARI", desc: "حساب أداء شريك." }
      ]},
      { key: "foncier", icon: "🏠", name: "العقار والمسح العقاري", services: [
        { name: "شهادة الملكية", desc: "إثبات ملكية عقار." },
        { name: "المخطط المساحي", desc: "مستخرج من المخطط المساحي لأرضكم." },
        { name: "حساب المساحة", desc: "حساب مساحة العقار." },
        { name: "الاطلاع العقاري", desc: "أداء رسوم الاطلاع العقاري العمومي." }
      ]},
      { key: "administratif", icon: "🗂️", name: "الوثائق الإدارية", services: [
        { name: "موعد البطاقة الوطنية", desc: "حجز موعد لاستخراج البطاقة الوطنية." },
        { name: "السجل التجاري", desc: "إجراءات السجل التجاري." },
        { name: "السجل العدلي", desc: "طلب السجل العدلي." },
        { name: "وثائق جواز السفر", desc: "الوثائق المطلوبة لطلب جواز السفر." },
        { name: "نقل ملكية السيارات", desc: "تغيير مالك السيارة." }
      ]}
    ]
  },
  branches: {
    eyebrow: "وكالاتنا",
    title: "تجدوننا في مرتيل",
    lead: "وكالة رئيسية وعدة نقاط خدمة في المدينة.",
    main_badge: "الوكالة الرئيسية",
    view_on_map: "عرض على الخريطة",
    map_title: "موقع الوكالة الرئيسية",
    map_hint: "انقر على وكالة لتحديد موقعها على الخريطة.",
    map_pending: "موقع تقريبي — في انتظار التأكيد.",
    list: [
      { name: "شعبي كاش وتسهيلات أعراب", address: "شارع العروبة، مرتيل", main: true, lat: 35.616944, lng: -5.273917 },
      { name: "وكالة حي أحريك", address: "زنقة المنزه رقم 25، حي أحريك، مرتيل", lat: 35.62832, lng: -5.28759 },
      { name: "فضاء الخدمات المنتزه", address: "شارع مولاي الحسن رقم 90، مرتيل", lat: 35.614875, lng: -5.279411 },
      { name: "مرتيل سير-تران", address: "شارع الأمير الوارث، مرتيل", lat: 35.615715, lng: -5.273047 },
      { name: "سو إيزي كاش", address: "شارع الدكالة، حي ديزا، مرتيل", lat: 35.612683, lng: -5.273876 },
      { name: "أسك كاش", address: "حي الشبار، شارع مولاي رشيد، محل رقم 2، مرتيل", lat: 35.626431, lng: -5.278367 },
      { name: "رمالات سيرفيس", address: "شارع سقة رمالات رقم 12، مرتيل", lat: 35.613361, lng: -5.332619 }
    ]
  },
  contact_strip: {
    phone: "الهاتف", email: "البريد الإلكتروني", address: "العنوان", hours: "أوقات العمل"
  },
  chatbot: {
    title: "مساعد شعبي كاش",
    subtitle: "أجوبة سريعة",
    greeting: "مرحباً 👋 اختاروا سؤالاً من الأسفل، أو توجهوا إلى الوكالة لأي طلب مهم.",
    footnote: "بالنسبة للطلبات المهمة، يرجى التوجه إلى الوكالة.",
    faq: [
      { q: "ما هي أوقات العمل خلال السنة؟", a: "تختلف أوقات العمل حسب الموسم:\n- من أكتوبر إلى ماي: من 9:00 إلى 21:00.\n- يونيو وشتنبر: من 9:00 إلى 22:00.\n- يوليوز وغشت: من 9:00 إلى 23:00." },
      { q: "أين تقع الوكالة بالضبط؟", a: "بجانب محل \"Animal Paradise Nail\"، مقابل مركز الشرطة." },
      { q: "هل أنتم مفتوحون كل يوم؟", a: "نعم، ما عدا عيد الفطر (يومان إغلاق) وعيد الأضحى (3 أيام إغلاق)." },
      { q: "ما الذي أحتاجه لاستلام حوالة مالية؟", a: "بطاقة التعريف الوطنية، جواز السفر أو بطاقة الإقامة. تنبيه: الشخص المستفيد من الحوالة يجب أن يحضر بنفسه إلى الوكالة ببطاقته (البطاقة الوطنية، جواز السفر أو بطاقة الإقامة) — لا يمكن لأي شخص آخر القيام بذلك بدلاً عنه." },
      { q: "ما الذي أحتاجه لإرسال أموال لشخص ما؟", a: "بالنسبة للتحويل الوطني، تكفي البطاقة الوطنية. بالنسبة للتحويل الدولي، يجب إحضار البطاقة الوطنية مع ما يثبت صلة القرابة مع المستفيد." },
      { q: "حوالتي فشلت أو لم تصل، ماذا أفعل؟", a: "إذا كنتم قد أرسلتم المبلغ من وكالتنا، يمكننا إلغاء العملية دون رسوم إضافية (الرسوم الأولية تبقى غير قابلة للاسترجاع). إذا كنتم المستفيدين وحدث لكم هذا، يجب على المرسل التوجه إلى وكالة الإرسال للتحقق من العملية." },
      { q: "ما هي رسوم إرسال الأموال (داخل المغرب ودوليًا)؟", a: "- 100 درهم ← 5 دراهم رسوم.\n- 200 درهم ← 10 دراهم.\n- من 300 إلى 1000 درهم ← 35 درهم.\n- من 1000 إلى 5000 درهم ← 50 درهم.\n- من 5100 إلى 10.000 درهم ← 70 درهم.\n\n- لمزيد من التفاصيل حول الرسوم الوطنية، يرجى التواصل مع الوكالة.\n- بالنسبة للتحويلات الدولية، يرجى التوجه إلى الوكالة أو التواصل معنا — الرسوم تعتمد على العملة." },
      { q: "هل تقومون بصرف العملات؟", a: "لا، لا نقدم خدمة صرف العملات في الوكالة." },
      { q: "هل يمكن التواصل معكم خارج أوقات العمل؟", a: "نعتذر، لكننا غير متاحين خارج أوقات العمل." },
      { q: "هل لديكم وكالات أخرى في مرتيل؟", a: "نعم، لدينا عدة نقاط خدمة في مرتيل: حي أحريك، المنتزه، سير-تران، سو إيزي كاش، أسك كاش ورمالات سيرفيس." }
    ]
  },
  footer: {
    tagline: "شبكة شعبي كاش — فرع M2T، مجموعة البنك الشعبي.",
    rights: "جميع الحقوق محفوظة."
  }
},

en: {
  dir: "ltr",
  meta_title: "Chaabi Cash & Tasshilat Aarab — Martil",
  nav: { services: "Services", branches: "Branches", faq: "FAQ", contact: "Contact" },
  warning: {
    normal: "Please stay calm, respectful and orderly during your visit to the branch.",
    rush: "High-traffic period (1st–4th of the month) — thank you for your patience, a ticket system may be in place."
  },
  hero: {
    eyebrow: "Chaabi Cash Network — Martil",
    title_a: "Your financial operations,",
    title_b: "simple and fast",
    lead: "Money transfer, bill payments, taxes and more — at our branches in Martil.",
    cta_primary: "See our services",
    cta_secondary: "Find a branch",
    card_title: "Chaabi Cash & Tasshilat Aarab",
    card_sub: "Main branch — Martil",
    hours_label: "Hours",
    hours_value: "Mon–Sat 9am–11pm · Sun 11am–11pm",
    phone_label: "Phone",
    email_label: "Email",
    address_label: "Address"
  },
  services: {
    eyebrow: "Our services",
    title: "One branch, dozens of services",
    lead: "Money transfers, bill payments, taxes, telecom and more.",
    note: "Some additional services are available in-branch — feel free to ask on site.",
    categories: [
      { key: "transfert", icon: "💸", name: "Money transfer", services: [
        { name: "Chaabi Express", desc: "Fast and secure domestic money transfer." },
        { name: "RIA / MoneyGram / Remitly", desc: "Receive international transfers." },
        { name: "Proxicash", desc: "International money transfer." },
        { name: "Western Union", desc: "Send and receive money via Western Union." },
        { name: "Other partners (Careem, SendWave...)", desc: "Receive funds from abroad." }
      ]},
      { key: "comptes", icon: "💳", name: "Payment accounts", services: [
        { name: "ORA / ORA PRO account", desc: "Open and manage a payment account." },
        { name: "Chaabi Pay / Chaabi Pay Pro", desc: "Digital wallet for everyday payments." },
        { name: "Tassbik Hbab Chaabi", desc: "Loyalty program and related services." },
        { name: "Balance statement", desc: "Check and print your account balance." }
      ]},
      { key: "impots", icon: "🧾", name: "Taxes & duties", services: [
        { name: "DGI — Taxes", desc: "Housing, income, corporate, VAT taxes and more." },
        { name: "DGI — Vehicle tax sticker", desc: "Pay the vehicle tax sticker (TSAV)." },
        { name: "TGR", desc: "Customs, fines and other taxes." },
        { name: "Various taxes", desc: "Payment of various taxes in-branch." },
        { name: "CPU tax declaration", desc: "CPU turnover declaration (unified professional contribution)." }
      ]},
      { key: "eau", icon: "💧", name: "Water & electricity", services: [
        { name: "LYDEC / AMENDIS", desc: "Pay your water and electricity bills." },
        { name: "SRM regional utilities", desc: "Payment depending on your region." },
        { name: "READL Online", desc: "Pay bills online." }
      ]},
      { key: "telecom", icon: "📶", name: "Phone & internet", services: [
        { name: "Maroc Telecom", desc: "Bill payments and top-ups." },
        { name: "Orange", desc: "Bill payments and top-ups." },
        { name: "Inwi", desc: "Bill payments and top-ups." }
      ]},
      { key: "transport", icon: "🚌", name: "Transport", services: [
        { name: "CTM", desc: "Bus ticket purchase." },
        { name: "ONCF", desc: "Train ticket purchase." },
        { name: "JAWAZ", desc: "Quick top-up for the highway tag." },
        { name: "markoub.ma", desc: "Online ticket purchase." }
      ]},
      { key: "assurance", icon: "🛡️", name: "Insurance & social security", services: [
        { name: "CNSS", desc: "Registration, declarations and reimbursements." },
        { name: "MAMDA & MCMA", desc: "Insurance services." },
        { name: "Tayssir Program", desc: "Program registration." },
        { name: "Direct Social Support", desc: "Registration for the Direct Social Support program." },
        { name: "National Population Register", desc: "Registration in the National Population Register." },
        { name: "Unified Social Register", desc: "Registration in the Unified Social Register." },
        { name: "AMO Solidarity", desc: "Compulsory basic health insurance for people unable to pay contributions." }
      ]},
      { key: "autres", icon: "🧩", name: "Other services", services: [
        { name: "AmanPay", desc: "Payment for online orders." },
        { name: "Attawfiq Micro-Finance", desc: "Micro-finance services." },
        { name: "Warak Trading", desc: "Purchase of AMO-CNSS supplies and envelopes." },
        { name: "CHARI", desc: "Partner payment account." }
      ]},
      { key: "foncier", icon: "🏠", name: "Property & land registry", services: [
        { name: "Property certificate", desc: "Proof of property ownership." },
        { name: "Cadastral plan", desc: "Extract of your land's cadastral plan." },
        { name: "Area calculation", desc: "Calculation of a property's surface area." },
        { name: "Land registry consultation", desc: "Payment of public land registry consultation fees." }
      ]},
      { key: "administratif", icon: "🗂️", name: "Administrative documents", services: [
        { name: "National ID appointment", desc: "Book an appointment for your national ID card." },
        { name: "Commercial register", desc: "Commercial register procedures." },
        { name: "Criminal record", desc: "Criminal record request." },
        { name: "Passport documents", desc: "Documents required for a passport application." },
        { name: "Vehicle transfer", desc: "Change of vehicle ownership." }
      ]}
    ]
  },
  branches: {
    eyebrow: "Our branches",
    title: "Find us in Martil",
    lead: "One main branch and several service points across the city.",
    main_badge: "Main branch",
    view_on_map: "View on map",
    map_title: "Main branch location",
    map_hint: "Click a branch to locate it on the map.",
    map_pending: "Approximate position — pending confirmation.",
    list: [
      { name: "Chaabi Cash & Tasshilat Aarab", address: "AV. ALOUROUBA, Martil", main: true, lat: 35.616944, lng: -5.273917 },
      { name: "Hay Ahrik Branch", address: "Rue El Manzah N°25, Hay Ahrik, Martil", lat: 35.62832, lng: -5.28759 },
      { name: "Al Montazah Service Space", address: "Av. Moulay El Hassan N°90, Martil", lat: 35.614875, lng: -5.279411 },
      { name: "Martil Ser-Tran", address: "Av. Prince Héritier, Martil", lat: 35.615715, lng: -5.273047 },
      { name: "So Easy Cash", address: "Av. Dokaalah, Hay Diza, Martil", lat: 35.612683, lng: -5.273876 },
      { name: "Ask Cash", address: "Hay Chbar, Av. Moulay Rachid, Local N°2, Martil", lat: 35.626431, lng: -5.278367 },
      { name: "Rmelat Services", address: "Av. Sekka Rmelat N°12, Zkt 01, Martil", lat: 35.613361, lng: -5.332619 }
    ]
  },
  contact_strip: {
    phone: "Phone", email: "Email", address: "Address", hours: "Hours"
  },
  chatbot: {
    title: "Chaabi Cash Assistant",
    subtitle: "Quick answers",
    greeting: "Hello 👋 Pick a question below, or visit the branch for any important request.",
    footnote: "For important requests, please visit the branch in person.",
    faq: [
      { q: "What are your opening hours throughout the year?", a: "Hours vary by season:\n- October to May: 9am – 9pm.\n- June and September: 9am – 10pm.\n- July and August: 9am – 11pm." },
      { q: "Where exactly is your branch located?", a: "Right next to the shop \"Animal Paradise Nail\", across from the police station." },
      { q: "Are you open every day?", a: "Yes, except during Eid Al-Fitr (2 days closed) and Eid Al-Adha (3 days closed)." },
      { q: "What do I need to receive a money transfer?", a: "Your national ID card, passport or residence card. Important: the person receiving the money must come to the branch in person with their own ID (national ID card, passport or residence card) — no one else can do it on their behalf." },
      { q: "What do I need to send money to someone?", a: "For a domestic transfer, your national ID card is enough. For an international transfer, you'll need your national ID card plus proof of family relationship with the recipient." },
      { q: "My transfer failed or wasn't received — what should I do?", a: "If you sent it from our branch, we can cancel it with no extra processing fee (the original fee stays non-refundable). If you're the recipient, the sender needs to go to their sending branch to check the transfer." },
      { q: "What are the fees for sending money (domestic and international)?", a: "- 100 MAD → 5 MAD fee.\n- 200 MAD → 10 MAD.\n- 300 to 1,000 MAD → 35 MAD.\n- 1,000 to 5,000 MAD → 50 MAD.\n- 5,100 to 10,000 MAD → 70 MAD.\n\n- For more details on domestic fees, contact the branch.\n- For international rates, visit the branch or contact us — fees depend on the currency." },
      { q: "Do you exchange currency?", a: "We do not provide currency exchange services here." },
      { q: "Can we contact you outside of working hours?", a: "We apologize, but we are unavailable outside of working hours." },
      { q: "Do you have other branches in Martil?", a: "Yes, we have several service points in Martil: Hay Ahrik, Al Montazah, Ser-Tran, So Easy Cash, Ask Cash and Rmelat Services." }
    ]
  },
  footer: {
    tagline: "Chaabi Cash Network — M2T subsidiary, Banque Populaire group.",
    rights: "All rights reserved."
  }
}

};
