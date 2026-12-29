import type { LucideIcon } from "lucide-react";
import {
  Boxes,
  Calculator,
  Headset,
  LineChart,
  PackageCheck,
  PhoneCall,
  ScanBarcode,
  ShoppingCart,
  Truck,
} from "lucide-react";

export type BlogTopic =
  | "ERP"
  | "Inventory"
  | "Warehouse"
  | "Accounting"
  | "POS"
  | "Automation"
  | "Telephony"
  | "Projects"
  | "Development";

export type BlogArticle = {
  slug: string;
  title: string;
  deck: string;
  topic: BlogTopic;
  readTime: string;
  publishedAt: string;
  audience: string;
  operatingQuestion: string;
  directAnswer?: { en: string; ar: string };
  evidence?: { label: { en: string; ar: string }; href: string }[];
  signals: { label: string; value: string }[];
  visual: "operations-board" | "warehouse-flow" | "finance-close" | "inventory-exceptions";
  icon: LucideIcon;
  detailSections?: string[];
  datePublished?: string;
  dateModified?: string;
};

export const blogArticles: BlogArticle[] = [
  {
    slug: "mobile-app-development-egypt",
    title: "Mobile app development in Egypt: how to plan, build and launch an app that works",
    deck: "Planning an iOS and Android app in Egypt: native or cross-platform, the backend, Arabic, payments, App Store and Google Play review, and choosing a team.",
    topic: "Development",
    readTime: "9 min read",
    publishedAt: "December 2026",
    audience: "Founders, product and marketing leads in Egypt",
    operatingQuestion:
      "What does an Egyptian business need to plan before building a mobile app, and how should it choose who builds it?",
    directAnswer: {
      en: "Plan the backend, roles and payments before the screens: most app problems in Egypt come from orders, bookings, payments and notifications, not design. Build for iOS and Android with a cross-platform framework such as React Native or Flutter unless you need heavy device features, make Arabic and right-to-left complete from the first release, and choose a team that builds and supports the backend and the store releases, and hands you the code.",
      ar: "خطط للخلفية والأدوار والمدفوعات قبل الشاشات: أغلب مشكلات التطبيقات في مصر تأتي من الطلبات والحجوزات والمدفوعات والإشعارات لا من التصميم. ابن لـ iOS وأندرويد بإطار متعدد المنصات مثل React Native أو Flutter إلا إذا احتجت خصائص جهاز ثقيلة، واجعل العربية والاتجاه من اليمين إلى اليسار كاملين من الإصدار الأول، واختر فريقا يبني الخلفية وإصدارات المتاجر ويدعمها ويسلمك الكود.",
    },
    evidence: [
      {
        label: {
          en: "JAWAD booking app for iOS and Android",
          ar: "تطبيق حجز جواد لـ iOS وأندرويد",
        },
        href: "/work/jawad-horse-riding-booking-platform",
      },
      {
        label: {
          en: "Taggz AI event photography app and platform",
          ar: "تطبيق ومنصة تاجز لتصوير الفعاليات",
        },
        href: "/work/taggz-ai-event-photography-platform",
      },
      {
        label: {
          en: "WikiFood backend for vendor, customer and delivery apps",
          ar: "خلفية ويكي فود لتطبيقات التاجر والعميل والتوصيل",
        },
        href: "/work/wikifood-commerce-delivery-backend",
      },
      {
        label: {
          en: "Apple App Store Review Guidelines",
          ar: "إرشادات مراجعة متجر Apple",
        },
        href: "https://developer.apple.com/app-store/review/guidelines/",
      },
      {
        label: {
          en: "Google Play Developer Policy Center",
          ar: "مركز سياسات مطوري Google Play",
        },
        href: "https://play.google.com/about/developer-content-policy/",
      },
    ],
    visual: "operations-board",
    icon: Boxes,
    detailSections: [
      "start-with-the-job",
      "native-or-cross-platform",
      "the-backend",
      "egypt-requirements",
      "store-launch",
      "timeline-and-releases",
      "choosing-a-team",
      "how-we-work",
    ],
    datePublished: "2026-12-13",
    dateModified: "2026-12-13",
    signals: [
      { label: "Platforms", value: "iOS and Android" },
      { label: "Plan first", value: "Backend and roles" },
      { label: "Must have", value: "Arabic, payments, ownership" },
    ],
  },
  {
    slug: "website-development-egypt",
    title: "Website development in Egypt: building a fast, bilingual site that brings in business",
    deck: "What to plan before building a website in Egypt: its main job, Arabic and English, mobile speed, search and AI visibility, ownership, and choosing a team.",
    topic: "Development",
    readTime: "8 min read",
    publishedAt: "December 2026",
    audience: "Business owners, marketing and sales leads in Egypt",
    operatingQuestion:
      "What should an Egyptian company plan before building a website, and how should it choose who builds it?",
    directAnswer: {
      en: "Decide the one job the website must do, such as bringing in leads, selling online, or proving credibility to large clients, then build for that. In Egypt that means complete Arabic and English with right-to-left layouts, fast loading on mid-range phones, pages that answer what buyers search for, and a site whose code, domain, hosting and content you own.",
      ar: "حدد المهمة الأساسية للموقع، مثل جلب العملاء المحتملين أو البيع أونلاين أو إثبات المصداقية لدى العملاء الكبار، ثم ابن من أجلها. وفي مصر يعني ذلك عربية وإنجليزية كاملتين مع الاتجاه من اليمين إلى اليسار، وتحميلا سريعا على الهواتف متوسطة الإمكانات، وصفحات تجيب عما يبحث عنه المشترون، وموقعا تملك كوده ونطاقه واستضافته ومحتواه.",
    },
    evidence: [
      {
        label: {
          en: "Al Nasser storefront (Lighthouse 100)",
          ar: "واجهة متجر النصر (Lighthouse 100)",
        },
        href: "/work/alnasser-ecommerce",
      },
      {
        label: {
          en: "Medad Al Qemam corporate website",
          ar: "الموقع المؤسسي لمداد القمم",
        },
        href: "/work/medad-alqemam",
      },
      {
        label: {
          en: "Forsa Logistics bilingual website",
          ar: "موقع فرصة للخدمات اللوجستية ثنائي اللغة",
        },
        href: "/work/forsa-logistics-website",
      },
      {
        label: {
          en: "Google: Core Web Vitals",
          ar: "Google: مؤشرات أداء الويب الأساسية",
        },
        href: "https://web.dev/articles/vitals",
      },
    ],
    visual: "operations-board",
    icon: LineChart,
    detailSections: [
      "one-job",
      "arabic-and-english",
      "speed-on-mobile",
      "search-and-ai",
      "content-and-ownership",
      "timeline",
      "choosing-a-team",
      "how-we-work",
    ],
    datePublished: "2026-12-13",
    dateModified: "2026-12-13",
    signals: [
      { label: "Goal", value: "Leads, sales or trust" },
      { label: "Must have", value: "Arabic and English" },
      { label: "Measure", value: "Speed and enquiries" },
    ],
  },
  {
    slug: "custom-erp-development-egypt",
    title:
      "Custom ERP development in Egypt: when to build, what to include, and how to choose a partner",
    deck: "How Egyptian companies choose between Odoo and a custom ERP: first modules, e-invoicing, Arabic and English, code ownership, timelines and partner questions.",
    topic: "ERP",
    readTime: "9 min read",
    publishedAt: "December 2026",
    audience: "Owners, CEOs, finance and operations leads in Egypt",
    operatingQuestion:
      "Should an Egyptian company build a custom ERP, and how should it choose who builds it?",
    directAnswer: {
      en: "Build a custom ERP in Egypt when your core workflows (orders, stock, delivery, approvals, payments) do not fit a packaged ERP such as Odoo without heavy customization. Start with the one or two workflows that cost you most, make Egyptian Tax Authority e-invoicing, Arabic and English, and roles part of the first release, and choose a partner who maps your operations before quoting and hands over your data and source code.",
      ar: "ابن نظام ERP مخصصا في مصر عندما لا تناسب عملياتك الأساسية (الطلبات والمخزون والتوصيل والموافقات والمدفوعات) نظاما جاهزا مثل Odoo دون تعديلات كبيرة. ابدأ بعملية أو عمليتين تكلفانك أكثر، واجعل الفاتورة الإلكترونية لمصلحة الضرائب المصرية والعربية والإنجليزية والصلاحيات جزءا من الإصدار الأول، واختر شريكا يرسم عملياتك قبل التسعير ويسلمك بياناتك والكود المصدري.",
    },
    evidence: [
      {
        label: {
          en: "Elnasser e-commerce and logistics engine",
          ar: "محرك التجارة واللوجستيات للناصر",
        },
        href: "/work/elnasser-backend-dashboard",
      },
      {
        label: {
          en: "WikiFood multi-vendor commerce backend",
          ar: "خلفية التجارة متعددة التجار لويكي فود",
        },
        href: "/work/wikifood-commerce-delivery-backend",
      },
      {
        label: {
          en: "Kenz contractor and consultant management system",
          ar: "نظام كنز لإدارة المقاولين والاستشاريين",
        },
        href: "/work/kenz",
      },
      {
        label: {
          en: "Blueprint Authority construction platform",
          ar: "منصة Blueprint Authority للإنشاءات",
        },
        href: "/work/blueprint-authority-construction-platform",
      },
      {
        label: {
          en: "Egyptian Tax Authority e-invoicing API documentation",
          ar: "توثيق واجهات الفاتورة الإلكترونية لمصلحة الضرائب المصرية",
        },
        href: "https://sdk.invoicing.eta.gov.eg/api/",
      },
    ],
    visual: "operations-board",
    icon: Boxes,
    detailSections: [
      "what-is-custom-erp",
      "packaged-or-custom",
      "first-modules",
      "egypt-requirements",
      "ownership",
      "timeline",
      "choosing-partner",
      "how-we-work",
    ],
    datePublished: "2026-12-13",
    dateModified: "2026-12-13",
    signals: [
      { label: "Decision", value: "Packaged vs custom" },
      { label: "First release", value: "1–2 core workflows" },
      { label: "Must have", value: "E-invoicing, Arabic, ownership" },
    ],
  },
  {
    slug: "construction-project-management-platform-blueprint-authority",
    title:
      "One record from drawing to payment: building Blueprint Authority for construction projects",
    deck: "How owners, design consultants and contractors in Egypt run design review, sealed tenders, contracts, site inspections and payment certificates on one shared record, in Arabic and English.",
    topic: "Projects",
    readTime: "5 min read",
    publishedAt: "December 2026",
    audience: "Construction owners, consultants and contractors in Egypt",
    operatingQuestion:
      "How do three companies on one construction project share one truth without seeing each other's private data?",
    directAnswer: {
      en: "Blueprint Authority is a construction project platform where the owner, design consultant and contractor work on one shared, auditable record from the first drawing to the final payment. Bids stay encrypted until the committee opens them, contracts are signed on the exact version, payment claims can only include inspected and approved work, and each person sees only what their role allows, in Arabic and English.",
      ar: "Blueprint Authority منصة لمشاريع البناء يعمل فيها المالك والاستشاري والمقاول على سجل واحد مشترك وقابل للتدقيق من أول رسم حتى آخر دفعة. تبقى العطاءات مشفرة حتى تفتحها اللجنة، وتوقع العقود على النسخة نفسها، ولا يشمل المستخلص إلا أعمالا تم استلامها واعتمادها، ويرى كل شخص ما يسمح به دوره فقط، بالعربية والإنجليزية.",
    },
    evidence: [
      {
        label: {
          en: "Blueprint Authority case study",
          ar: "دراسة حالة Blueprint Authority",
        },
        href: "/work/blueprint-authority-construction-platform",
      },
    ],
    visual: "operations-board",
    icon: Boxes,
    detailSections: ["the-problem", "design-and-tender", "contract-and-site", "payment-and-trust"],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Stages", value: "Design to payment" },
      { label: "Users", value: "3 companies" },
      { label: "Language", value: "Arabic and English" },
    ],
  },
  {
    slug: "multi-vendor-delivery-platform-wikifood",
    title: "Building a multi-vendor commerce and delivery backend: the WikiFood story",
    deck: "How one Laravel backend runs a multi-vendor web store and three mobile apps for vendors, customers, and delivery teams across food, grocery, pharmacy, and parcels.",
    topic: "Projects",
    readTime: "5 min read",
    publishedAt: "December 2026",
    audience: "Marketplace founders, operations and product teams",
    operatingQuestion:
      "How do you keep orders, stock, vendors, and drivers consistent across four apps?",
    directAnswer: {
      en: "WikiFood runs a multi-vendor e-commerce web app and three mobile apps (vendor, customer, and delivery) on one Laravel 10 backend. Orders, sub-orders, stock, POS, wallets, promotions, and delivery status all live in a single API, so every app works from the same records.",
      ar: "تشغل ويكي فود متجرا إلكترونيا متعدد التجار وثلاثة تطبيقات موبايل (للتاجر والعميل والتوصيل) على خلفية Laravel 10 واحدة. الطلبات والطلبات الفرعية والمخزون ونقاط البيع والمحافظ والعروض وحالة التوصيل كلها في واجهة برمجية واحدة، فتعمل كل التطبيقات من السجلات نفسها.",
    },
    evidence: [
      {
        label: {
          en: "WikiFood case study",
          ar: "دراسة حالة ويكي فود",
        },
        href: "/work/wikifood-commerce-delivery-backend",
      },
    ],
    visual: "operations-board",
    icon: ShoppingCart,
    detailSections: [
      "the-platform",
      "orders-and-stock",
      "catalog-and-imports",
      "payments-and-growth",
    ],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Apps", value: "Web and 3 mobile" },
      { label: "Core", value: "Laravel 10 API" },
      { label: "Scope", value: "Orders to payouts" },
    ],
  },
  {
    slug: "online-printing-delivery-platform-printout",
    title: "An online printing and delivery platform: how we built the Printout backend",
    deck: "Custom print ordering with live pricing, PDF validation, Paymob payments, vendor production, and delivery tracking, all served by one Laravel REST API.",
    topic: "Projects",
    readTime: "5 min read",
    publishedAt: "December 2026",
    audience: "Founders of on-demand service platforms, product and engineering leads",
    operatingQuestion:
      "How do you price and produce a custom print order that a customer uploads from their phone?",
    directAnswer: {
      en: "Printout connects customers, admins, print vendors, and delivery drivers through separate API modules on one Laravel 10 backend. It prices custom print jobs from paper, size, pages, and materials, validates uploaded PDFs safely, takes Paymob or cash payments, and tracks each order from production to delivery.",
      ar: "تربط برينت أوت العملاء والإدارة والمطابع ومندوبي التوصيل عبر وحدات برمجية منفصلة على خلفية Laravel 10 واحدة. تسعر أعمال الطباعة المخصصة حسب الورق والمقاس والصفحات والخامات، وتتحقق من ملفات PDF المرفوعة بأمان، وتقبل الدفع عبر Paymob أو نقدا، وتتابع كل طلب من التنفيذ إلى التوصيل.",
    },
    evidence: [
      {
        label: {
          en: "Printout case study",
          ar: "دراسة حالة برينت أوت",
        },
        href: "/work/printout-laravel-rest-api",
      },
    ],
    visual: "operations-board",
    icon: Boxes,
    detailSections: [
      "the-platform",
      "pricing-and-files",
      "payments-and-lifecycle",
      "delivery-and-reporting",
    ],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Users", value: "4 app modules" },
      { label: "Pricing", value: "Dynamic per job" },
      { label: "Outcome", value: "Tracked delivery" },
    ],
  },
  {
    slug: "ai-event-photography-platform-taggz",
    title: "AI face matching for event photos: building the Taggz platform",
    deck: "A Laravel API, a Next.js dashboard, and an App Store app that let attendees find every event photo they appear in, with large-scale uploads, subscriptions, and moderation.",
    topic: "Projects",
    readTime: "5 min read",
    publishedAt: "December 2026",
    audience: "Product founders, event and photography businesses",
    operatingQuestion: "How do thousands of event photos reach the right attendees automatically?",
    directAnswer: {
      en: "Taggz lets event hosts upload large photo sets and uses AI face matching so each attendee sees the photos they appear in. It runs on a Laravel 13 API and a Next.js 16 dashboard, with resumable uploads, event roles, Stripe and Paymob billing, moderation, and analytics.",
      ar: "تتيح تاجز لمنظمي الفعاليات رفع مجموعات كبيرة من الصور وتستخدم مطابقة الوجوه بالذكاء الاصطناعي ليرى كل حاضر الصور التي ظهر فيها. تعمل على واجهة Laravel 13 ولوحة تحكم Next.js 16، مع رفع قابل للاستئناف وأدوار للفعالية وفوترة عبر Stripe و Paymob ومراجعة للمحتوى وتحليلات.",
    },
    evidence: [
      {
        label: {
          en: "Taggz case study",
          ar: "دراسة حالة تاجز",
        },
        href: "/work/taggz-ai-event-photography-platform",
      },
    ],
    visual: "operations-board",
    icon: Boxes,
    detailSections: ["the-product", "uploads-at-scale", "roles-and-billing", "dashboard-and-ops"],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Core", value: "AI face matching" },
      { label: "Uploads", value: "Resumable, at scale" },
      { label: "Apps", value: "API, dashboard, iOS" },
    ],
  },
  {
    slug: "horse-riding-booking-app-egypt-jawad",
    title: "A booking marketplace app for horse riding in Egypt: the JAWAD story",
    deck: "A bilingual React Native app for iOS and Android that connects riders with stables, horses, events, riding schools, and photographers, with role-based tools for each business.",
    topic: "Projects",
    readTime: "5 min read",
    publishedAt: "December 2026",
    audience: "Marketplace founders, tourism and leisure businesses",
    operatingQuestion:
      "How do you let riders book stables, events, and photographers in one checkout?",
    directAnswer: {
      en: "JAWAD is a React Native booking marketplace for horse riding experiences in Egypt. Riders browse verified stables, horses, events, schools, and photographers and book through one guided checkout with coupons and online payment, while stable owners, schools, and photographers manage their own listings and bookings.",
      ar: "جواد منصة حجز مبنية بـ React Native لتجارب ركوب الخيل في مصر. يتصفح المستخدمون الإسطبلات والخيول والفعاليات والمدارس والمصورين الموثقين ويحجزون عبر عملية دفع واحدة موجهة بكوبونات ودفع إلكتروني، بينما يدير أصحاب الإسطبلات والمدارس والمصورون قوائمهم وحجوزاتهم بأنفسهم.",
    },
    evidence: [
      {
        label: {
          en: "JAWAD case study",
          ar: "دراسة حالة جواد",
        },
        href: "/work/jawad-horse-riding-booking-platform",
      },
    ],
    visual: "operations-board",
    icon: Boxes,
    detailSections: [
      "the-marketplace",
      "booking-and-checkout",
      "business-tools",
      "bilingual-native",
    ],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Platforms", value: "iOS and Android" },
      { label: "Roles", value: "4 user types" },
      { label: "Language", value: "Arabic and English" },
    ],
  },
  {
    slug: "ecommerce-logistics-backend-elnasser",
    title: "An e-commerce and logistics backend for a retail group: the Elnasser engine",
    deck: "How a Laravel backend serves a storefront and three mobile apps with unlimited category depth, a delivery fee engine, driver payroll, loyalty tiers, and phone OTP sign-in.",
    topic: "Projects",
    readTime: "5 min read",
    publishedAt: "December 2026",
    audience: "Retail and logistics leaders, CTOs",
    operatingQuestion:
      "What does a retail backend need when delivery, loyalty, and a deep catalog all run together?",
    directAnswer: {
      en: "The Elnasser backend is a Laravel e-commerce and logistics engine that powers a website and three mobile apps for users, vendors, and delivery. It supports unlimited category depth with recursive SQL, a delivery fee engine based on distance and volumetric weight, payroll for salaried and freelance drivers, Bronze, Silver, and Gold loyalty tiers, and phone OTP onboarding.",
      ar: "خلفية الناصر محرك تجارة إلكترونية ولوجستيات مبني على Laravel يشغل موقعا وثلاثة تطبيقات موبايل للمستخدمين والتجار والتوصيل. يدعم فئات غير محدودة العمق باستعلامات SQL متكررة، ومحركا لرسوم التوصيل حسب المسافة والوزن الحجمي، ورواتب للمندوبين الثابتين والمستقلين، ومستويات ولاء برونزية وفضية وذهبية، وتسجيلا برمز OTP على الهاتف.",
    },
    evidence: [
      {
        label: {
          en: "Elnasser case study",
          ar: "دراسة حالة الناصر",
        },
        href: "/work/elnasser-backend-dashboard",
      },
    ],
    visual: "warehouse-flow",
    icon: Truck,
    detailSections: ["the-system", "catalog-depth", "delivery-engine", "loyalty-and-ops"],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Apps", value: "Web and 3 mobile" },
      { label: "Logistics", value: "Fees and payroll" },
      { label: "Catalog", value: "Unlimited depth" },
    ],
  },
  {
    slug: "retail-brand-storefront-alnasser",
    title: "A fast bilingual storefront for a retail brand with 52 branches: Al Nasser",
    deck: "How we built Al Nasser's React storefront for Egypt and Kuwait with Arabic and English, WebGL visuals, and a perfect Lighthouse performance and SEO score.",
    topic: "Projects",
    readTime: "5 min read",
    publishedAt: "December 2026",
    audience: "Retail and marketing leaders, brand owners",
    operatingQuestion: "Can a brand site be visually rich and still load instantly on a phone?",
    directAnswer: {
      en: "Al Nasser's storefront is a React 18 and TypeScript landing site for a retail brand with more than 52 branches in Egypt and Kuwait. It combines Arabic and English with full right-to-left support, a lightweight Three.js background, and careful code splitting, and it scores 100 for performance and SEO in Google Lighthouse.",
      ar: "واجهة النصر موقع مبني بـ React 18 و TypeScript لعلامة تجزئة تضم أكثر من 52 فرعا في مصر والكويت. يجمع العربية والإنجليزية مع دعم كامل للاتجاه من اليمين إلى اليسار، وخلفية Three.js خفيفة، وتقسيما دقيقا للكود، ويحقق 100 في الأداء وتحسين محركات البحث في Google Lighthouse.",
    },
    evidence: [
      {
        label: {
          en: "Al Nasser case study",
          ar: "دراسة حالة النصر",
        },
        href: "/work/alnasser-ecommerce",
      },
    ],
    visual: "operations-board",
    icon: ShoppingCart,
    detailSections: ["the-brand", "performance-first", "visuals-without-cost", "bilingual-gcc"],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Reach", value: "52+ branches" },
      { label: "Score", value: "Lighthouse 100" },
      { label: "Language", value: "Arabic and English" },
    ],
  },
  {
    slug: "ugc-influencer-marketplace-igc",
    title: "A two-sided marketplace for brands and UGC creators: building IGC",
    deck: "How IGC connects brands with influencers and UGC creators through dual onboarding, a searchable marketplace, real-time messaging, secure checkout, and ROI analytics.",
    topic: "Projects",
    readTime: "5 min read",
    publishedAt: "December 2026",
    audience: "Marketing leaders, marketplace and agency founders",
    operatingQuestion:
      "How do brands find the right creators and measure what a campaign returned?",
    directAnswer: {
      en: "IGC is a two-sided marketplace where brands find and hire influencers and UGC creators. Built with React Router v7 and TypeScript, it has separate onboarding for brands and creators with OTP verification, a filterable creator marketplace with real-time messaging, secure checkout and order management, and ROI calculators with performance charts.",
      ar: "IGC سوق ذو طرفين تجد فيه العلامات التجارية المؤثرين وصناع المحتوى وتتعاقد معهم. بنيت بـ React Router v7 و TypeScript، وفيها تسجيل منفصل للعلامات وصناع المحتوى مع التحقق برمز OTP، وسوق لصناع المحتوى قابل للتصفية مع محادثات لحظية، ودفع آمن وإدارة للطلبات، وحاسبات للعائد مع رسوم أداء.",
    },
    evidence: [
      {
        label: {
          en: "IGC case study",
          ar: "دراسة حالة IGC",
        },
        href: "/work/igc-influencer-ugc-platform",
      },
    ],
    visual: "finance-close",
    icon: LineChart,
    detailSections: [
      "the-marketplace",
      "discovery-and-messaging",
      "orders-and-roi",
      "architecture",
    ],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Sides", value: "Brands and creators" },
      { label: "Measure", value: "ROI analytics" },
      { label: "Stack", value: "React Router v7" },
    ],
  },
  {
    slug: "contracting-company-website-saudi-medad-alqemam",
    title: "A corporate website for a Saudi contracting company: Medad Al Qemam",
    deck: "How we built an interactive, bilingual corporate platform with Three.js and GSAP for a contracting company presenting civil engineering and infrastructure work in Saudi Arabia.",
    topic: "Projects",
    readTime: "5 min read",
    publishedAt: "December 2026",
    audience: "Construction and contracting companies, marketing leads in Saudi Arabia",
    operatingQuestion:
      "How does a contracting company show the scale of its work online without a slow site?",
    directAnswer: {
      en: "Medad Al Qemam's website is a React 18 and TypeScript corporate platform for a contracting company in Saudi Arabia. It uses Three.js hero scenes and GSAP scroll animations to present civil engineering and infrastructure projects, with Arabic and English and full right-to-left support, while lazy loading and asset optimization keep it fast.",
      ar: "موقع مداد القمم منصة مؤسسية مبنية بـ React 18 و TypeScript لشركة مقاولات في السعودية. يستخدم مشاهد Three.js في الواجهة وحركات تمرير GSAP لعرض مشروعات الهندسة المدنية والبنية التحتية، بالعربية والإنجليزية مع دعم كامل للاتجاه من اليمين إلى اليسار، بينما يحافظ التحميل المؤجل وتحسين الملفات على سرعته.",
    },
    evidence: [
      {
        label: {
          en: "Medad Al Qemam case study",
          ar: "دراسة حالة مداد القمم",
        },
        href: "/work/medad-alqemam",
      },
    ],
    visual: "operations-board",
    icon: LineChart,
    detailSections: ["the-client", "immersive-visuals", "bilingual-saudi", "fast-delivery"],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Market", value: "Saudi Arabia" },
      { label: "Visuals", value: "Three.js and GSAP" },
      { label: "Language", value: "Arabic and English" },
    ],
  },
  {
    slug: "web-ar-3d-menu-viewer-dsm-ar",
    title: "Augmented reality menus in the browser: building the AR Dish & 3D Model Visualizer",
    deck: "A web app that shows dishes, furniture, and anatomy as interactive 3D models and places them in the real world with AR on iPhone and Android, with no app to install.",
    topic: "Projects",
    readTime: "5 min read",
    publishedAt: "December 2026",
    audience: "Restaurants, furniture retailers, and brands exploring AR",
    operatingQuestion:
      "Can customers see a dish or product in 3D and AR without downloading an app?",
    directAnswer: {
      en: "The AR Dish & 3D Model Visualizer runs in the browser: customers rotate and zoom 3D models of dishes, furniture, or anatomy, then place them in their space with Apple AR Quick Look on iPhone or Google Scene Viewer on Android. Built with React 18 and TypeScript, it scores 100 in Google Lighthouse.",
      ar: "يعمل عارض الأطباق والنماذج ثلاثية الأبعاد في المتصفح: يدير العميل نماذج الأطباق أو الأثاث أو التشريح ويكبرها، ثم يضعها في مكانه عبر AR Quick Look على آيفون أو Scene Viewer على أندرويد. بني بـ React 18 و TypeScript ويحقق 100 في Google Lighthouse.",
    },
    evidence: [
      {
        label: {
          en: "AR Dish Visualizer case study",
          ar: "دراسة حالة عارض الأطباق بالواقع المعزز",
        },
        href: "/work/ar-dish-visuals",
      },
    ],
    visual: "inventory-exceptions",
    icon: Boxes,
    detailSections: ["the-idea", "how-it-works", "catalog", "performance"],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Platform", value: "Web, no install" },
      { label: "AR", value: "iOS and Android" },
      { label: "Score", value: "Lighthouse 100" },
    ],
  },
  {
    slug: "real-estate-platform-legacy-refactor-kemedar",
    title: "Modernizing a global real estate platform's legacy backend: our work on Kemedar",
    deck: "How our backend work helped Kemedar move years of entangled Laravel code toward clean microservice boundaries, with MongoDB, an API gateway, and a 40% faster response time.",
    topic: "Projects",
    readTime: "5 min read",
    publishedAt: "December 2026",
    audience: "CTOs and engineering leads with aging codebases",
    operatingQuestion:
      "How do you modernize a large legacy codebase without breaking the product people use?",
    directAnswer: {
      en: "Kemedar is a global real estate platform for buying and renting property securely across borders. Working inside its large engineering team on the Laravel side, we refactored entangled legacy code into microservice-oriented boundaries and optimized data flow between Laravel and MongoDB, as part of a platform-wide effort that improved response times by 40%.",
      ar: "كيميدار منصة عقارات عالمية لشراء العقارات واستئجارها بأمان عبر الحدود. وبالعمل داخل فريقها الهندسي الكبير على جانب Laravel، أعدنا هيكلة الكود القديم المتشابك إلى حدود قائمة على الخدمات المصغرة وحسنا تدفق البيانات بين Laravel و MongoDB، ضمن جهد على مستوى المنصة حسن زمن الاستجابة بنسبة 40%.",
    },
    evidence: [
      {
        label: {
          en: "Kemedar case study",
          ar: "دراسة حالة كيميدار",
        },
        href: "/work/kemedar-real-estate-platform",
      },
    ],
    visual: "operations-board",
    icon: LineChart,
    detailSections: ["the-platform", "our-role", "the-refactor", "the-architecture"],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Platform", value: "Global real estate" },
      { label: "Work", value: "Legacy refactor" },
      { label: "Result", value: "40% faster responses" },
    ],
  },
  {
    slug: "sports-fan-community-platform-fanzvar",
    title: "A community platform for football fans: competitions, reels, and live chat on Fanzvar",
    deck: "How we built Fanzvar's competitions module, reels, real-time chat, secure APIs, and a full Filament admin panel for a multilingual sports fan platform.",
    topic: "Projects",
    readTime: "5 min read",
    publishedAt: "December 2026",
    audience: "Community and media founders, sports organizations",
    operatingQuestion:
      "What does a fan platform need to keep a multilingual community active in real time?",
    directAnswer: {
      en: "Fanzvar brings social, entertainment, and services together for sports fans, especially football supporters of clubs and nations worldwide. We built its competitions module, reels for media sharing, and real-time chat on Laravel Reverb, secured its APIs with JWT, and built the full admin panel in Filament, with Arabic, Hebrew, and English content.",
      ar: "تجمع فانزفار التواصل الاجتماعي والترفيه والخدمات لمشجعي الرياضة، وخاصة مشجعي أندية ومنتخبات كرة القدم حول العالم. بنينا وحدة المسابقات والمقاطع القصيرة لمشاركة الوسائط والمحادثة اللحظية على Laravel Reverb، وأمنا الواجهات البرمجية بـ JWT، وبنينا لوحة الإدارة كاملة في Filament، بمحتوى بالعربية والعبرية والإنجليزية.",
    },
    evidence: [
      {
        label: {
          en: "Fanzvar case study",
          ar: "دراسة حالة فانزفار",
        },
        href: "/work/fanzvar",
      },
    ],
    visual: "operations-board",
    icon: LineChart,
    detailSections: ["the-platform", "what-we-built", "admin-and-security", "multilingual"],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Audience", value: "Football fans" },
      { label: "Real time", value: "Laravel Reverb" },
      { label: "Admin", value: "Filament" },
    ],
  },
  {
    slug: "contractor-consultant-management-system-kenz",
    title: "A management system for contractors and consultants: how we built Kenz",
    deck: "Teams, projects, real-time chat, tickets, GPS attendance, and debt tracking in one multilingual Laravel and Filament system for contracting operations.",
    topic: "Projects",
    readTime: "5 min read",
    publishedAt: "December 2026",
    audience: "Contractors, consultants, and project managers",
    operatingQuestion:
      "How do contracting teams keep people, projects, attendance, and money in one place?",
    directAnswer: {
      en: "Kenz is a multi-role management system for contractors and consultants. Built on Laravel, Filament, and Livewire, it brings employee and project assignments, real-time project chat, ticketing, GPS-based attendance with shifts, debt and payment tracking, and user approval into one dashboard in Arabic, Hebrew, and English.",
      ar: "كنز نظام إدارة متعدد الأدوار للمقاولين والاستشاريين. بني على Laravel و Filament و Livewire، ويجمع إسناد الموظفين للمشروعات والمحادثة اللحظية لكل مشروع والتذاكر والحضور بالموقع الجغرافي مع الورديات وتتبع المديونيات والمدفوعات والموافقة على المستخدمين في لوحة واحدة بالعربية والعبرية والإنجليزية.",
    },
    evidence: [
      {
        label: {
          en: "Kenz case study",
          ar: "دراسة حالة كنز",
        },
        href: "/work/kenz",
      },
    ],
    visual: "operations-board",
    icon: LineChart,
    detailSections: [
      "the-problem",
      "people-and-projects",
      "attendance-and-money",
      "built-for-scale",
    ],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Users", value: "Multi-role" },
      { label: "Field", value: "GPS attendance" },
      { label: "Language", value: "Arabic, Hebrew, English" },
    ],
  },
  {
    slug: "elearning-platform-zoom-integration-edu-chain",
    title: "An eLearning platform with live Zoom classes: building Edu Chain",
    deck: "Roles for admins, organizers, teachers, and students, a teacher panel for courses and grading, Zoom live sessions, and financial reporting in one Laravel platform.",
    topic: "Projects",
    readTime: "5 min read",
    publishedAt: "December 2026",
    audience: "Education businesses, training providers, and academies",
    operatingQuestion:
      "What does an academy need to run courses, live classes, and payments in one place?",
    directAnswer: {
      en: "Edu Chain is a Laravel eLearning platform with roles for admins, organizers, teachers, and students. Teachers create courses, track assignments, and grade work; live classes run through Zoom integration or recorded uploads; and admins get reports, support tickets, and financial charts.",
      ar: "إديو تشين منصة تعليم إلكتروني مبنية على Laravel بأدوار للإدارة والمنظمين والمعلمين والطلاب. ينشئ المعلمون الدورات ويتابعون الواجبات ويقيمون الأعمال، وتعمل الحصص المباشرة عبر تكامل Zoom أو الفيديوهات المسجلة، وتحصل الإدارة على التقارير وتذاكر الدعم والرسوم المالية.",
    },
    evidence: [
      {
        label: {
          en: "Edu Chain case study",
          ar: "دراسة حالة إديو تشين",
        },
        href: "/work/edu-chain",
      },
    ],
    visual: "finance-close",
    icon: Calculator,
    detailSections: ["the-platform", "teaching-tools", "live-sessions", "admin-and-finance"],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Roles", value: "4 with permissions" },
      { label: "Classes", value: "Zoom live and recorded" },
      { label: "Admin", value: "Financial reports" },
    ],
  },
  {
    slug: "saudi-logistics-website-forsa",
    title: "A bilingual website for a Saudi road freight company: Forsa Logistics",
    deck: "How we positioned Forsa as a clear transport partner for Saudi businesses, with a request-to-delivery journey, Arabic and English, and content for every industry it serves.",
    topic: "Projects",
    readTime: "5 min read",
    publishedAt: "December 2026",
    audience: "Logistics and transport companies in Saudi Arabia and the Gulf",
    operatingQuestion: "How does a freight company turn a website visit into a transport request?",
    directAnswer: {
      en: "Forsa Logistics' website is a bilingual Next.js and TypeScript site for a Saudi company that connects businesses with drivers and transport companies. It is organized around one journey, describe the move, connect with the right carrier, and coordinate delivery, in Arabic and English with light and dark themes.",
      ar: "موقع فرصة للخدمات اللوجستية مبني بـ Next.js و TypeScript بالعربية والإنجليزية لشركة سعودية تربط الشركات بالسائقين وشركات النقل. وينظم حول رحلة واحدة: وصف الشحنة، ثم الربط بالناقل المناسب، ثم تنسيق التوصيل، مع وضعين فاتح وداكن.",
    },
    evidence: [
      {
        label: {
          en: "Forsa Logistics case study",
          ar: "دراسة حالة فرصة للخدمات اللوجستية",
        },
        href: "/work/forsa-logistics-website",
      },
    ],
    visual: "warehouse-flow",
    icon: Truck,
    detailSections: ["positioning", "the-journey", "bilingual-theme", "industries"],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Market", value: "Saudi Arabia" },
      { label: "Journey", value: "Request to delivery" },
      { label: "Language", value: "Arabic and English" },
    ],
  },
  {
    slug: "multi-business-group-website-inomhub",
    title: "One website for a group of companies: how we built Inomhub",
    deck: "A responsive, multilingual corporate site for a parent company that unites several businesses, designed, built, deployed, and hosted end to end, including email.",
    topic: "Projects",
    readTime: "5 min read",
    publishedAt: "December 2026",
    audience: "Holding companies and business groups",
    operatingQuestion: "How does a group of companies present one clear brand online?",
    directAnswer: {
      en: "Inomhub is the corporate website for a parent company that connects several businesses under one brand. We handled it end to end: UI and UX design, a lightweight PHP and Bootstrap build, multilingual support and routing, email server setup, and deployment.",
      ar: "إينوم هب الموقع المؤسسي لشركة أم تربط عدة أنشطة تحت علامة واحدة. تولينا المشروع بالكامل: تصميم الواجهة وتجربة المستخدم، والبناء الخفيف بـ PHP و Bootstrap، ودعم تعدد اللغات ومساراتها، وإعداد خادم البريد، والنشر.",
    },
    evidence: [
      {
        label: {
          en: "Inomhub case study",
          ar: "دراسة حالة إينوم هب",
        },
        href: "/work/inomhub",
      },
    ],
    visual: "operations-board",
    icon: LineChart,
    detailSections: ["the-brief", "end-to-end", "lightweight-build", "multilingual"],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Client", value: "Business group" },
      { label: "Scope", value: "Design to hosting" },
      { label: "Language", value: "Multilingual" },
    ],
  },
  {
    slug: "ecommerce-website-design-egypt",
    title: "E-commerce website design in Egypt: plan the operation before the pages",
    deck: "What to decide before designing an online store in Egypt: catalog, payments and cash on delivery, delivery partners, Arabic and English content, and the back office that fulfils every order.",
    topic: "ERP",
    readTime: "8 min read",
    publishedAt: "December 2026",
    audience: "Founders, e-commerce and marketing leads",
    operatingQuestion: "Can every order the website accepts be fulfilled, paid, and reconciled?",
    directAnswer: {
      en: "Design an e-commerce website in Egypt around the order, not the homepage. Decide how the catalog, stock, payment methods including cash on delivery, delivery partners, returns, and Arabic and English content will work first, then design pages that make that flow fast on mobile.",
      ar: "صمم موقع التجارة الإلكترونية في مصر حول الطلب لا حول الصفحة الرئيسية. حدد أولا كيف يعمل الكتالوج والمخزون ووسائل الدفع ومنها الدفع عند الاستلام وشركات الشحن والمرتجعات والمحتوى بالعربية والإنجليزية، ثم صمم صفحات تجعل هذا التدفق سريعا على الموبايل.",
    },
    evidence: [
      {
        label: {
          en: "Al Nasser e-commerce case study",
          ar: "دراسة حالة متجر النصر الإلكتروني",
        },
        href: "/work/alnasser-ecommerce",
      },
      {
        label: {
          en: "WikiFood commerce and delivery backend",
          ar: "خلفية التجارة والتوصيل لويكي فود",
        },
        href: "/work/wikifood-commerce-delivery-backend",
      },
      {
        label: {
          en: "Guide: who can build your online store in Egypt",
          ar: "دليل: من ينشئ متجرك الإلكتروني في مصر",
        },
        href: "/blog/ecommerce-software-egypt",
      },
    ],
    visual: "operations-board",
    icon: ShoppingCart,
    detailSections: [
      "start-with-order",
      "mobile-arabic",
      "payments-cod",
      "delivery-returns",
      "back-office",
      "launch-measure",
    ],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Channel", value: "Mobile first" },
      { label: "Payment", value: "Card and COD" },
      { label: "Outcome", value: "Fulfilled orders" },
    ],
  },
  {
    slug: "ip-pbx-voip-phone-system-egypt",
    title: "IP-PBX and VoIP phone systems for businesses in Egypt: a practical guide",
    deck: "How to plan a business phone system on an IP-PBX: extensions, branches, call routing, recording, and the link to your CRM and the rest of the operation.",
    topic: "Telephony",
    readTime: "7 min read",
    publishedAt: "December 2026",
    audience: "IT managers, operations, founders",
    operatingQuestion:
      "Does every call reach the right person, and is there a record of what happened?",
    directAnswer: {
      en: "An IP-PBX runs your company's extensions, call routing, queues, and recording over your network instead of separate phone lines. Plan it around how calls should flow between branches and teams, confirm your SIP trunk comes from a licensed provider, and decide early which calls must be logged in your CRM.",
      ar: "يدير سنترال IP-PBX التحويلات الداخلية وتوجيه المكالمات وقوائم الانتظار والتسجيل على شبكة الشركة بدلا من خطوط هاتف منفصلة. خطط له حول طريقة انتقال المكالمات بين الفروع والفرق، وتأكد أن خط SIP من مزود مرخص، وحدد مبكرا أي المكالمات يجب تسجيلها في نظام CRM.",
    },
    visual: "operations-board",
    icon: PhoneCall,
    detailSections: [
      "what-it-is",
      "map-call-flows",
      "branches-remote",
      "trunks-compliance",
      "recording-reporting",
      "connect-crm",
    ],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Scope", value: "Extensions and queues" },
      { label: "Link", value: "CRM" },
      { label: "Outcome", value: "Answered calls" },
    ],
  },
  {
    slug: "call-center-software-egypt",
    title: "Call center software in Egypt: what to check before you choose",
    deck: "The features that matter for inbound and outbound teams: queues and IVR, agent screens with customer history, recording, supervisor reporting, and integration with your CRM and orders.",
    topic: "Telephony",
    readTime: "7 min read",
    publishedAt: "December 2026",
    audience: "Customer service, sales and operations leads",
    operatingQuestion:
      "When a customer calls, does the agent already know who they are and what they need?",
    directAnswer: {
      en: "Choose call center software by testing a real call end to end: the IVR and queue, the agent screen with customer and order history, the wrap-up and follow-up task, and the supervisor's live and daily reports. Integration with your CRM and order system matters more than a long feature list.",
      ar: "اختر نظام الكول سنتر باختبار مكالمة حقيقية من البداية إلى النهاية: الرد الآلي وقائمة الانتظار، وشاشة الموظف بسجل العميل وطلباته، وإنهاء المكالمة ومهمة المتابعة، وتقارير المشرف المباشرة واليومية. الربط مع CRM ونظام الطلبات أهم من قائمة طويلة من الخصائص.",
    },
    visual: "inventory-exceptions",
    icon: Headset,
    detailSections: [
      "inbound-outbound",
      "ivr-queues",
      "agent-screen",
      "supervision",
      "channels",
      "pilot",
    ],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Queue", value: "IVR routing" },
      { label: "Agent", value: "Customer context" },
      { label: "Outcome", value: "Resolved calls" },
    ],
  },
  {
    slug: "crm-telephony-integration",
    title: "CRM integrated with telephony: what should happen on every call",
    deck: "How connecting your phone system to your CRM gives agents caller context, logs every call automatically, and turns conversations into follow-up work the team can track.",
    topic: "Telephony",
    readTime: "6 min read",
    publishedAt: "December 2026",
    audience: "Sales, support and operations",
    operatingQuestion: "Is every customer conversation recorded where the team will look for it?",
    directAnswer: {
      en: "A telephony-integrated CRM identifies the caller from their number, opens their record for the agent, logs the call with its recording and outcome automatically, and creates follow-up tasks. Start by defining which call outcomes need a next action and who owns it.",
      ar: "يتعرف نظام CRM المرتبط بالسنترال على المتصل من رقمه، ويفتح ملفه للموظف، ويسجل المكالمة بتسجيلها ونتيجتها تلقائيا، وينشئ مهام المتابعة. ابدأ بتحديد نتائج المكالمات التي تحتاج إلى إجراء تال ومن المسؤول عنه.",
    },
    visual: "finance-close",
    icon: PhoneCall,
    detailSections: [
      "screen-pop",
      "auto-logging",
      "click-to-call",
      "outcomes",
      "reporting",
      "rollout",
    ],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Trigger", value: "Incoming call" },
      { label: "Record", value: "Customer file" },
      { label: "Outcome", value: "Owned follow-up" },
    ],
  },
  {
    slug: "pos-inventory-system-egypt",
    title: "POS and inventory in one system: why retailers in Egypt connect them",
    deck: "What a connected point of sale and inventory system should handle across branches: live stock, transfers, returns, cashier controls, and Egyptian e-invoice and e-receipt requirements.",
    topic: "POS",
    readTime: "7 min read",
    publishedAt: "December 2026",
    audience: "Retail owners, branch and finance managers",
    operatingQuestion:
      "Does every sale update the same stock record the warehouse and finance team use?",
    directAnswer: {
      en: "Connect POS and inventory so every sale, return, and transfer updates one stock record across branches and the online store. Check cashier permissions, offline operation, end-of-day reconciliation, and whether the business must issue Egyptian Tax Authority e-invoices or e-receipts before choosing a system.",
      ar: "اربط نقاط البيع بالمخزون بحيث تحدث كل عملية بيع ومرتجع وتحويل سجل مخزون واحدا عبر الفروع والمتجر الإلكتروني. تحقق من صلاحيات الكاشير والعمل دون إنترنت ومطابقة نهاية اليوم، ومن التزام الشركة بإصدار الفاتورة أو الإيصال الإلكتروني عبر منظومة مصلحة الضرائب المصرية قبل اختيار النظام.",
    },
    evidence: [
      {
        label: {
          en: "Elnasser backend and logistics case study",
          ar: "دراسة حالة نظام الناصر الخلفي واللوجستي",
        },
        href: "/work/elnasser-backend-dashboard",
      },
    ],
    visual: "inventory-exceptions",
    icon: ScanBarcode,
    detailSections: [
      "one-stock-record",
      "offline-speed",
      "returns-exchanges",
      "transfers-reorder",
      "tax-reconciliation",
      "online-channel",
    ],
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    signals: [
      { label: "Scope", value: "Multi-branch" },
      { label: "Record", value: "One stock ledger" },
      { label: "Outcome", value: "Reconciled days" },
    ],
  },
  {
    slug: "warehouse-management-software-egypt",
    title: "Warehouse software in Egypt: how to choose a system operators will use",
    deck: "A practical buying guide for teams comparing warehouse software, inventory accuracy, barcode workflows, receiving, picking, and delivery operations in Egypt.",
    topic: "Warehouse",
    readTime: "8 min read",
    publishedAt: "September 2026",
    audience: "Warehouse, logistics, commerce",
    operatingQuestion: "Can the system show the next action before the order reaches the floor?",
    directAnswer: {
      en: "Choose warehouse software by testing the real receiving, picking, returns, and stock-adjustment flows with your operators. Require one traceable stock record across sales and dispatch, then validate barcode and integration needs before buying or building.",
      ar: "اختر برنامج المستودعات بعد تجربة الاستلام والالتقاط والمرتجعات وتسويات المخزون مع فريق التشغيل نفسه. اطلب سجلا واضحا لحركة المخزون بين البيع والشحن، ثم تحقق من احتياج الباركود والتكاملات قبل قرار الشراء أو البناء.",
    },
    evidence: [
      {
        label: {
          en: "Elnasser backend and logistics case study",
          ar: "دراسة حالة نظام الناصر الخلفي واللوجستي",
        },
        href: "/work/elnasser-backend-dashboard",
      },
    ],
    visual: "warehouse-flow",
    icon: Truck,
    detailSections: ["operating-question", "buying-criteria", "egypt-context", "decision"],
    datePublished: "2026-09-23",
    dateModified: "2026-09-26",
    signals: [
      { label: "Priority", value: "Traceability" },
      { label: "Control", value: "Stock truth" },
      { label: "Output", value: "Faster dispatch" },
    ],
  },
  {
    slug: "digital-storefront-egypt",
    title: "Digital storefronts in Egypt need an operating system behind them",
    deck: "A digital storefront is only the front door. The useful work happens when catalog, inventory, payments, delivery, and customer data stay connected.",
    topic: "ERP",
    readTime: "6 min read",
    publishedAt: "September 2026",
    audience: "Commerce, founders, operations",
    operatingQuestion: "What should update automatically when a customer places an order?",
    directAnswer: {
      en: "A storefront should create an order in the system that owns stock, payment state, fulfillment, and customer history. When these records are separate, the website can accept an order that the operation cannot reliably fulfill.",
      ar: "يجب أن ينشئ المتجر طلبا في النظام الذي يدير المخزون وحالة الدفع والتنفيذ وسجل العميل. عندما تبقى هذه البيانات منفصلة، قد يقبل الموقع طلبا لا تستطيع العملية تشغيله بثقة.",
    },
    evidence: [
      {
        label: {
          en: "WikiFood commerce backend case study",
          ar: "دراسة حالة النظام التجاري الخلفي لـ WikiFood",
        },
        href: "/work/wikifood-commerce-delivery-backend",
      },
    ],
    visual: "operations-board",
    icon: ScanBarcode,
    detailSections: ["front-door", "source-of-truth", "operating-loop", "decision"],
    datePublished: "2026-09-23",
    dateModified: "2026-09-26",
    signals: [
      { label: "Front door", value: "Storefront" },
      { label: "Source", value: "Live inventory" },
      { label: "Outcome", value: "Joined-up orders" },
    ],
  },
  {
    slug: "ecommerce-software-egypt",
    title:
      "E-commerce software in Egypt: who can build your online store, and what it should include",
    deck: "How to choose between a ready-made platform, a freelancer, and a software company for an online store in Egypt, what the build should cover, and what to ask before you sign.",
    topic: "ERP",
    readTime: "5 min read",
    publishedAt: "September 2026",
    audience: "Commerce, founders, operations",
    operatingQuestion:
      "Who will be responsible when an order goes wrong: the store, the courier, or the software company?",
    directAnswer: {
      en: "A ready-made store platform suits a simple catalog with standard checkout. A freelancer or small studio can set up or customise one. Choose a software company when the store must connect to branch stock, cash on delivery, couriers, accounting, or mobile apps. Whoever builds it, agree in writing on the order flow, the integrations, who owns the code and data, and who supports the store after launch.",
      ar: "تناسب المنصة الجاهزة متجرا بكتالوج بسيط وخطوات شراء قياسية. ويمكن لمطور مستقل أو استوديو صغير إعدادها أو تعديلها. اختر شركة برمجيات عندما يجب ربط المتجر بمخزون الفروع أو الدفع عند الاستلام أو شركات الشحن أو الحسابات أو تطبيقات الموبايل. وأيا كان المنفذ، اتفق كتابة على مسار الطلب والتكاملات وملكية الكود والبيانات ومن يدعم المتجر بعد الإطلاق.",
    },
    evidence: [
      {
        label: {
          en: "WikiFood commerce and delivery implementation",
          ar: "تنفيذ WikiFood للتجارة والتوصيل",
        },
        href: "/work/wikifood-commerce-delivery-backend",
      },
      {
        label: {
          en: "Elnasser e-commerce and logistics backend",
          ar: "النظام الخلفي للتجارة الإلكترونية واللوجستيات للناصر",
        },
        href: "/work/elnasser-backend-dashboard",
      },
      {
        label: {
          en: "Guide: e-commerce website design in Egypt",
          ar: "دليل: تصميم مواقع التجارة الإلكترونية في مصر",
        },
        href: "/blog/ecommerce-website-design-egypt",
      },
    ],
    visual: "operations-board",
    icon: ScanBarcode,
    detailSections: [
      "who-can-build",
      "build-scope",
      "egypt-order-path",
      "cost-timeline",
      "choose-company",
      "after-launch",
    ],
    datePublished: "2026-09-24",
    dateModified: "2026-12-30",
    signals: [
      { label: "Build", value: "Platform or custom" },
      { label: "Payment", value: "COD + card" },
      { label: "Ownership", value: "Code and data" },
    ],
  },
  {
    slug: "laravel-rest-api-business-systems",
    title: "Laravel REST APIs for business systems: what to connect first",
    deck: "A practical guide to designing Laravel REST APIs for inventory, orders, payments, and mobile apps without turning every integration into a fragile handoff.",
    topic: "Automation",
    readTime: "7 min read",
    publishedAt: "September 2026",
    audience: "Product, engineering, operations",
    operatingQuestion: "Can every important business event be replayed, traced, and owned?",
    directAnswer: {
      en: "Start a Laravel business API with the records and events that other systems must trust: orders, stock changes, payments, and user permissions. Give each integration a clear owner, validation rules, and a safe way to retry failed events.",
      ar: "ابدأ واجهة Laravel للأعمال بالسجلات والأحداث التي تعتمد عليها الأنظمة الأخرى: الطلبات وتغيرات المخزون والمدفوعات والصلاحيات. حدد مالك كل تكامل وقواعد التحقق وطريقة آمنة لإعادة محاولة الأحداث الفاشلة.",
    },
    evidence: [
      {
        label: {
          en: "Printout Laravel REST API case study",
          ar: "دراسة حالة واجهة Laravel REST لمشروع Printout",
        },
        href: "/work/printout-laravel-rest-api",
      },
    ],
    visual: "operations-board",
    icon: PackageCheck,
    detailSections: [
      "start-with-events",
      "resource-boundaries",
      "mobile-and-partners",
      "production-readiness",
    ],
    datePublished: "2026-09-24",
    dateModified: "2026-09-26",
    signals: [
      { label: "Contract", value: "Clear resources" },
      { label: "Reliability", value: "Idempotent events" },
      { label: "Output", value: "Safer integrations" },
    ],
  },
  {
    slug: "custom-business-software-egypt",
    title: "Custom business software in Egypt: when the workflow is the product",
    deck: "How to decide whether custom business software is justified when spreadsheets, SaaS tools, and manual approvals no longer agree.",
    topic: "ERP",
    readTime: "6 min read",
    publishedAt: "September 2026",
    audience: "Founders, COOs, operations",
    operatingQuestion: "Is the bottleneck a missing feature, or a missing operating model?",
    directAnswer: {
      en: "Custom software is justified when a repeated business workflow cannot be handled reliably by existing tools and the cost of workarounds is clear. Map users, decisions, exceptions, integrations, and ownership before defining the first release.",
      ar: "يصبح بناء برنامج مخصص مبررا عندما تعجز الأدوات الحالية عن تشغيل تدفق عمل متكرر بثبات وتكون تكلفة الحلول الالتفافية واضحة. ارسم المستخدمين والقرارات والاستثناءات والتكاملات والمسؤولية قبل تحديد الإصدار الأول.",
    },
    visual: "operations-board",
    icon: LineChart,
    detailSections: ["signal-to-build", "map-before-code", "buy-and-build", "first-release"],
    datePublished: "2026-09-24",
    dateModified: "2026-09-26",
    signals: [
      { label: "Trigger", value: "Repeated exceptions" },
      { label: "Scope", value: "First release" },
      { label: "Outcome", value: "Owned workflow" },
    ],
  },
  {
    slug: "custom-software-vs-off-the-shelf-egypt",
    title: "Custom software vs off-the-shelf in Egypt: a practical decision guide",
    deck: "The honest way to compare ready-made software with a system built around your workflow, budget, team, and long-term ownership.",
    topic: "ERP",
    readTime: "7 min read",
    publishedAt: "September 2026",
    audience: "Founders, COOs, operations",
    operatingQuestion: "Where does the generic tool stop helping and start taxing the operation?",
    directAnswer: {
      en: "Buy an existing product when its standard workflow fits and ongoing configuration is manageable. Build when the business depends on a distinctive process, integrations, or ownership requirements that create persistent workarounds in off-the-shelf tools.",
      ar: "اشتر منتجا جاهزا عندما يناسب تدفقه المعتاد عملك ويمكن إدارة تهيئته مع الوقت. وابن نظاما مخصصا عندما تعتمد الشركة على عملية مميزة أو تكاملات أو متطلبات ملكية تفرض حلولا التفافية دائمة في الأدوات الجاهزة.",
    },
    visual: "operations-board",
    icon: LineChart,
    detailSections: ["start-with-ceiling", "total-cost", "ownership", "decision"],
    datePublished: "2026-09-24",
    dateModified: "2026-09-26",
    signals: [
      { label: "Question", value: "Buy or build" },
      { label: "Risk", value: "Workarounds" },
      { label: "Outcome", value: "Fit over features" },
    ],
  },
  {
    slug: "software-project-timeline-3-15-weeks",
    title: "Why custom software projects take 3 to 15 weeks",
    deck: "A clear way to think about software delivery timelines: what can ship in three weeks, what needs a longer runway, and what protects the first release.",
    topic: "Automation",
    readTime: "6 min read",
    publishedAt: "September 2026",
    audience: "Founders, product, operations",
    operatingQuestion: "What is the smallest release that changes the operation for the better?",
    directAnswer: {
      en: "A small, bounded workflow can reach a usable first release in a few weeks, while multi-role systems and external integrations need more time. Estimate after mapping decisions, data migration, approvals, testing, and launch responsibilities; do not treat 3–15 weeks as a guarantee.",
      ar: "قد يصل تدفق عمل صغير ومحدد إلى إصدار أول قابل للاستخدام خلال أسابيع قليلة، بينما تحتاج الأنظمة متعددة الأدوار والتكاملات الخارجية وقتا أطول. ضع التقدير بعد فهم القرارات وترحيل البيانات والموافقات والاختبار ومسؤوليات الإطلاق؛ ولا تتعامل مع نطاق 3 إلى 15 أسبوعا كضمان.",
    },
    visual: "operations-board",
    icon: PackageCheck,
    detailSections: ["scope-first", "three-week", "fifteen-week", "protect-the-timeline"],
    datePublished: "2026-09-24",
    dateModified: "2026-09-26",
    signals: [
      { label: "Range", value: "3–15 weeks" },
      { label: "Control", value: "Release boundary" },
      { label: "Output", value: "Working software" },
    ],
  },
  {
    slug: "post-launch-software-support-ownership",
    title: "Post-launch software support: who owns the system after release?",
    deck: "Why ownership, support, monitoring, and small improvements should be designed before custom software goes live.",
    topic: "Automation",
    readTime: "6 min read",
    publishedAt: "September 2026",
    audience: "Founders, operations, technology",
    operatingQuestion: "Who can explain the system when the business changes or something breaks?",
    directAnswer: {
      en: "Before launch, name who owns the code, hosting, credentials, monitoring, incident response, and next changes. A useful handover includes documentation, access, known limitations, and a support path the operating team can actually use.",
      ar: "قبل الإطلاق، حدد من يملك الشيفرة والاستضافة والصلاحيات والمراقبة والاستجابة للأعطال والتغييرات التالية. يشمل التسليم المفيد التوثيق والوصول والقيود المعروفة ومسار دعم يستطيع فريق التشغيل استخدامه فعلا.",
    },
    visual: "operations-board",
    icon: PackageCheck,
    detailSections: ["ownership-after-launch", "support-model", "handover", "measure-improvement"],
    datePublished: "2026-09-24",
    dateModified: "2026-09-26",
    signals: [
      { label: "After launch", value: "Named owner" },
      { label: "Response", value: "Clear support" },
      { label: "Outcome", value: "Durable system" },
    ],
  },
  {
    slug: "egypt-gulf-software-integrations",
    title: "Software integrations for Egypt and the Gulf: design for the real handoffs",
    deck: "Local payment, delivery, language, and operational requirements matter when a business software system needs to work across Egypt, the Gulf, and international teams.",
    topic: "ERP",
    readTime: "7 min read",
    publishedAt: "September 2026",
    audience: "Commerce, logistics, operations",
    operatingQuestion: "Which local rule or partner can change the state of the business?",
    directAnswer: {
      en: "Design Egypt and GCC integrations country by country. Map payment, delivery, language, and tax-document handoffs first; then verify the applicable e-invoicing interfaces against each authority's current guidance before committing to an implementation.",
      ar: "صمم تكاملات مصر والخليج لكل دولة على حدة. ارسم انتقالات الدفع والتوصيل واللغة والمستندات الضريبية أولا، ثم تحقق من واجهات الفوترة الإلكترونية المطلوبة عبر الإرشادات الحالية لكل جهة رسمية قبل الالتزام بالتنفيذ.",
    },
    evidence: [
      {
        label: {
          en: "Egyptian Tax Authority integration APIs",
          ar: "واجهات التكامل لدى مصلحة الضرائب المصرية",
        },
        href: "https://sdk.invoicing.eta.gov.eg/api/",
      },
      {
        label: {
          en: "Saudi ZATCA e-invoicing guidance",
          ar: "إرشادات الفوترة الإلكترونية لدى هيئة الزكاة والضريبة والجمارك",
        },
        href: "https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Pages/default.aspx",
      },
      {
        label: {
          en: "UAE Ministry of Finance e-invoicing guidance",
          ar: "إرشادات الفوترة الإلكترونية لدى وزارة المالية الإماراتية",
        },
        href: "https://mof.gov.ae/en/about-us/initiatives/einvoicing/",
      },
    ],
    visual: "warehouse-flow",
    icon: Truck,
    detailSections: [
      "local-reality",
      "integration-boundaries",
      "regional-readiness",
      "international-without-generic",
    ],
    datePublished: "2026-09-24",
    dateModified: "2026-09-26",
    signals: [
      { label: "Reach", value: "Egypt + Gulf" },
      { label: "Control", value: "Owned integrations" },
      { label: "Output", value: "Fewer surprises" },
    ],
  },
  {
    slug: "before-another-dashboard",
    title: "What operators need before another dashboard",
    deck: "A practical look at approvals, stock events, and finance rules that should be mapped before interface design starts.",
    topic: "ERP",
    readTime: "7 min read",
    publishedAt: "June 2026",
    audience: "COO, finance, product",
    operatingQuestion: "Which handoffs should the system make impossible to miss?",
    visual: "operations-board",
    icon: LineChart,
    signals: [
      { label: "Handoffs", value: "Approvals" },
      { label: "Risk", value: "Exceptions" },
      { label: "Output", value: "Release map" },
    ],
  },
  {
    slug: "inventory-exceptions-are-requirements",
    title: "Inventory exceptions are product requirements",
    deck: "Variance, damaged stock, and partial receipts reveal the workflows generic inventory tools usually hide.",
    topic: "Inventory",
    readTime: "5 min read",
    publishedAt: "June 2026",
    audience: "Inventory, warehouse, finance",
    operatingQuestion: "What should happen when the count, receipt, and invoice disagree?",
    visual: "inventory-exceptions",
    icon: Boxes,
    signals: [
      { label: "Trigger", value: "Mismatch" },
      { label: "Owner", value: "Ops lead" },
      { label: "Output", value: "Audit trail" },
    ],
  },
  {
    slug: "finance-close-handoffs",
    title: "Designing finance closes around real handoffs",
    deck: "Month-end software works best when reconciliation, approvals, and audit trails are treated as one operating system.",
    topic: "Accounting",
    readTime: "6 min read",
    publishedAt: "May 2026",
    audience: "CFO, accounting, founders",
    operatingQuestion: "Which close tasks need evidence before the next team starts?",
    visual: "finance-close",
    icon: Calculator,
    signals: [
      { label: "Trigger", value: "Close task" },
      { label: "Owner", value: "Finance" },
      { label: "Output", value: "Evidence" },
    ],
  },
  {
    slug: "warehouse-speed-order-model",
    title: "Warehouse speed starts in the order model",
    deck: "Pick paths, wave planning, and dispatch accuracy all depend on decisions made before the floor sees the order.",
    topic: "Warehouse",
    readTime: "4 min read",
    publishedAt: "May 2026",
    audience: "Warehouse, logistics, commerce",
    operatingQuestion: "What does the floor need to know before a pick list exists?",
    visual: "warehouse-flow",
    icon: Truck,
    signals: [
      { label: "Trigger", value: "Order state" },
      { label: "Owner", value: "Warehouse" },
      { label: "Output", value: "Wave plan" },
    ],
  },
  {
    slug: "pos-data-is-operations-data",
    title: "POS data is operations data",
    deck: "Retail systems become useful when receipts, returns, stock, and settlement all update the same operating model.",
    topic: "POS",
    readTime: "5 min read",
    publishedAt: "April 2026",
    audience: "Retail, accounting, commerce",
    operatingQuestion: "Which store events should update stock and finance at the same time?",
    visual: "operations-board",
    icon: ScanBarcode,
    signals: [
      { label: "Trigger", value: "Store event" },
      { label: "Owner", value: "Retail ops" },
      { label: "Output", value: "Shared ledger" },
    ],
  },
  {
    slug: "automation-needs-operators",
    title: "Automation still needs an operator model",
    deck: "Good automation knows who owns an exception, when to stop, and what evidence the business needs later.",
    topic: "Automation",
    readTime: "6 min read",
    publishedAt: "April 2026",
    audience: "Ops, product, technology",
    operatingQuestion: "Where should automation pause instead of guessing?",
    visual: "inventory-exceptions",
    icon: PackageCheck,
    signals: [
      { label: "Trigger", value: "Rule break" },
      { label: "Owner", value: "Decision maker" },
      { label: "Output", value: "Controlled flow" },
    ],
  },
];

export const blogTopics: BlogTopic[] = [
  "ERP",
  "Inventory",
  "Warehouse",
  "Accounting",
  "POS",
  "Automation",
  "Telephony",
  "Projects",
  "Development",
];

export function getBlogArticle(slug: string) {
  return blogArticles.find((article) => article.slug === slug);
}
