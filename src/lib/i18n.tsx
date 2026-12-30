import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export const SUPPORTED_LOCALES = ["en", "ar"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
const localeStorageKey = "traffodata:locale";

export function localeFromPathname(pathname: string): Locale {
  return /^\/ar(?:\/|$)/.test(pathname) ? "ar" : "en";
}

export function localizedPath(path = "/", locale: Locale = DEFAULT_LOCALE) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const withoutLocale = normalized.replace(/^\/ar(?=[/?#]|$)/, "");
  const englishPath = withoutLocale.startsWith("/") ? withoutLocale : `/${withoutLocale}`;

  if (locale === "en") return englishPath;
  // The host redirects /ar/ to /ar, so the Arabic home page has no trailing slash.
  return `/ar${englishPath.replace(/^\/(?=[?#]|$)/, "")}`;
}

export const localeLabels: Record<Locale, string> = {
  en: "English",
  ar: "العربية",
};

const localeDirections: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr",
  ar: "rtl",
};

const workItemFallbackTranslations: Record<string, string> = {
  "Mobile product": "منتج موبايل",
  "Backend platform": "منصة خلفية",
  "Commerce system": "نظام تجارة",
  "Digital product": "منتج رقمي",
  "Web experience": "تجربة ويب",
  "Figma Design": "تصميم Figma",
  "Live project": "مشروع مباشر",
  "Private build": "بناء خاص",
  "Design case study": "دراسة حالة تصميم",
  Portfolio: "أعمال مختارة",
  Live: "مباشر",
  Private: "خاص",
  Design: "تصميم",
  "Product, engineering, delivery": "المنتج والهندسة والتوصيل",
  "UI/UX design": "تصميم UI/UX",
  "External project link": "رابط مشروع خارجي",
  "Project Overview": "نظرة عامة على المشروع",
  "Backend & API Scope": "نطاق الخلفية وواجهات API",
  "Commerce Operations": "عمليات التجارة",
  "Imports, Payments & Promotions": "الاستيراد والمدفوعات والعروض",
  "Operational Tooling": "أدوات التشغيل",
  Backend: "الخلفية",
  "Commerce Operation": "عمليات التجارة",
  "Authentication & App APIs": "المصادقة وواجهات التطبيقات",
  "Print Ordering & Pricing": "طلبات الطباعة والتسعير",
  "Payments, Files & Order Lifecycle": "المدفوعات والملفات ودورة الطلب",
  "Operations, Delivery & Reporting": "العمليات والتوصيل والتقارير",
  "Backend Tooling": "أدوات الخلفية",
};

const workItemGeneratedTitles = [
  "نظرة عامة على المشروع",
  "نطاق العمل",
  "التنفيذ",
  "التكاملات والتدفقات",
  "الأثر التشغيلي",
  "أدوات التشغيل",
];

function workItemGeneratedTitle(key: string) {
  const index = Number(key.match(/\.(?:detailSections|timeline)\.(\d+)\./)?.[1] ?? 0);
  return workItemGeneratedTitles[index] ?? "تفاصيل المشروع";
}

function workItemGeneratedText(key: string) {
  if (key.includes(".timeline.")) {
    return "توضح هذه المرحلة كيف انتقل العمل من فهم المتطلبات إلى تنفيذ تجربة رقمية قابلة للاستخدام، مع ترتيب التدفقات والواجهات حول احتياج المستخدم وسياق التشغيل.";
  }

  if (key.includes(".detailSections.")) {
    return "يغطي هذا القسم جانباً من بناء المشروع، من تنظيم المتطلبات وتدفقات الاستخدام إلى تنفيذ الواجهة والربط والتجربة المتجاوبة التي تجعل المنتج واضحاً وقابلاً للاستخدام.";
  }

  return "تمت صياغة هذا الجزء من المشروع حول تجربة رقمية واضحة، مع الحفاظ على الأداء والاستجابة وربط التفاصيل التي يحتاجها المستخدمون والفرق.";
}

function translateWorkItemFallback(locale: Locale, key: string, fallback: string) {
  if (locale !== "ar" || !key.startsWith("work.item.")) return fallback;

  const direct = workItemFallbackTranslations[fallback];
  if (direct) return direct;

  if (key.endsWith(".title") && !key.includes(".detailSections.") && !key.includes(".timeline.")) {
    return fallback;
  }

  if (key.endsWith(".title") || key.endsWith(".label")) {
    return workItemGeneratedTitle(key);
  }

  if (key.endsWith(".text")) {
    return workItemGeneratedText(key);
  }

  if (
    key.endsWith(".description") ||
    key.endsWith(".summary") ||
    key.endsWith(".detailIntro") ||
    key.endsWith(".challenge") ||
    key.endsWith(".build") ||
    key.endsWith(".impact")
  ) {
    return workItemGeneratedText(key);
  }

  return fallback;
}

export const translations: Record<Locale, Record<string, string>> = {
  en: {
    "brand.name": "TRAFFODATA",
    "brand.segment": "Software",
    "brand.home": "TRAFFODATA home",
    "nav.primary": "Primary",
    "nav.work": "Work",
    "nav.blog": "Blog",
    "nav.contact": "Contact",
    "nav.start": "Start",
    "nav.startProject": "Start a project",
    "nav.openMenu": "Open menu",
    "nav.closeMenu": "Close menu",
    "language.label": "Language",
    "language.switchTo": "Switch language",
    "theme.label": "Theme",
    "theme.light": "Light",
    "theme.dark": "Dark",
    "theme.system": "System",
    "theme.switchTo": "Switch theme",
    "root.notFound.code": "404",
    "root.notFound.title": "Page not found",
    "root.notFound.description": "The page you're looking for doesn't exist or has been moved.",
    "root.error.title": "This page didn't load",
    "root.error.description": "Something went wrong on our end.",
    "root.error.tryAgain": "Try again",
    "root.goHome": "Go home",
    "seo.defaultTitle": "TRAFFODATA - Operational Software for Serious Operators",
    "seo.defaultDescription":
      "TRAFFODATA builds custom operational software, ERP, e-commerce and telephony systems for businesses in Egypt and the Gulf that have outgrown spreadsheets.",
    "seo.imageAlt.logo": "TRAFFODATA Software Solutions logo",
    "seo.imageAlt.home": "TRAFFODATA enterprise operations software preview",
    "seo.organization.description":
      "TRAFFODATA builds and supports custom operational software for businesses in Egypt, the Gulf, and international markets that have outgrown spreadsheets and disconnected tools.",
    "seo.navigation.name": "TRAFFODATA site navigation",
    "seo.navigation.work": "Case Studies",
    "seo.navigation.blog": "Blog",
    "seo.navigation.contact": "Contact",
    "seo.work.collectionName": "TRAFFODATA case studies",
    "seo.work.collectionDescription":
      "Case studies for custom operational software across inventory, warehouse, POS, accounting, CRM, ecommerce, dashboards, backend platforms, mobile apps, and internal tools.",
    "seo.work.title": "Case Studies - Operational Software and Backend Systems | TRAFFODATA",
    "seo.work.description":
      "Explore TRAFFODATA case studies for businesses with real workflows, real teams, and real money moving through backend platforms, dashboards, mobile apps, commerce engines, and internal tools.",
    "seo.blog.title": "Blog - TRAFFODATA Software",
    "seo.blog.description":
      "Practical answers about custom business software, ERP, inventory, warehouse management, ecommerce, Laravel APIs, integrations, project timelines, and post-launch support across Egypt, the Gulf, and international markets.",
    "seo.contact.title": "Contact Us - TRAFFODATA Software",
    "seo.contact.description":
      "Talk to TRAFFODATA about the workflow, system gap, or disconnected toolchain slowing your business down.",
    "seo.project.title": "Project - TRAFFODATA Software",
    "seo.project.description":
      "Project details for selected operational software work by TRAFFODATA.",
    "seo.project.imageAltSuffix": "project preview",
    "seo.project.caseStudy": "case study",
    "home.hero.eyebrow": "TRAFFODATA Enterprise OS",
    "home.hero.title": "Operational software for businesses that have outgrown disconnected tools.",
    "home.hero.titleLine1": "Operational software",
    "home.hero.titleLine2": "for serious operators.",
    "home.hero.lead":
      "Operational software for businesses that have outgrown disconnected tools. We turn messy workflows across inventory, POS, delivery, payments, finance, CRM and AI into integrated systems teams can run the business on.",
    "home.hero.primaryCta": "Start a project",
    "home.hero.secondaryCta": "View selected work",
    "home.hero.note":
      "Custom systems for companies outgrowing spreadsheets, disconnected SaaS and fragile internal tools.",
    "home.hero.continue": "Continue to about section",
    "home.trust.label": "Selected systems\nshipped for operators",
    "home.trust.proof.commerce.title": "Backend depth",
    "home.trust.proof.commerce.text": "Vendor, checkout, wallet, payment, and delivery operations",
    "home.trust.proof.platforms.title": "Workflow complexity",
    "home.trust.proof.platforms.text": "Inventory, warehouse, logistics, finance, and approvals",
    "home.trust.proof.ai.title": "Product surfaces",
    "home.trust.proof.ai.text": "Dashboards, mobile apps, AI tools, and team-facing controls",
    "home.about.eyebrow": "Who we are",
    "home.about.title1": "Software",
    "home.about.title2": "engineered for",
    "home.about.title3": "operators.",
    "home.about.copy1":
      "We turn messy business operations into serious integrated systems. TRAFFODATA maps the handoffs, exceptions, permissions and data flows behind the business, then ships the backend, dashboards, mobile apps and automations that make the work run cleanly.",
    "home.about.copy2":
      "Our strongest fit is with commerce, logistics, retail, service and growth companies that need custom software built around how their teams actually operate.",
    "home.services.eyebrow": "What we build",
    "home.services.title1": "Sixteen disciplines.",
    "home.services.title2": "One operating system.",
    "home.services.copy":
      "Every module is engineered to stand alone and compose seamlessly, so you adopt only what you need, when you need it.",
    "home.services.operational.title": "Operational Platforms",
    "home.services.operational.text":
      "Custom backbones for inventory, finance, teams, approvals and source-of-truth data.",
    "home.services.inventory.title": "Inventory Management",
    "home.services.inventory.text":
      "Real-time stock, multi-location, batch & serial, accurate to the SKU.",
    "home.services.warehouse.title": "Warehouse Management",
    "home.services.warehouse.text":
      "Pick, pack, putaway and wave planning for high-velocity fulfillment.",
    "home.services.pos.title": "Point of Sale",
    "home.services.pos.text": "Offline-first retail POS with omnichannel inventory sync.",
    "home.services.accounting.title": "Accounting Systems",
    "home.services.accounting.text":
      "Multi-entity ledgers, tax engines, statutory compliance built in.",
    "home.services.crm.title": "CRM",
    "home.services.crm.text":
      "Pipeline, service and account intelligence connected to live operations.",
    "home.services.ai.title": "AI Automation",
    "home.services.ai.text":
      "Operational copilots, workflow intelligence and automation across your business systems.",
    "home.services.integration.title": "System Integration",
    "home.services.integration.text":
      "Bespoke modules and integrations for companies outgrowing disconnected tools.",
    "home.services.telephony.title": "IP-PBX & VoIP Systems",
    "home.services.telephony.text":
      "Cisco and Asterisk phone systems designed and deployed for small businesses through enterprises, with landlines and branches unified on one platform.",
    "home.services.callCenter.title": "Call Center Solutions",
    "home.services.callCenter.text":
      "Queues, smart call distribution, IVR, call recording, live wallboards and per-agent reports.",
    "home.services.webCalling.title": "Web Calling & QR",
    "home.services.webCalling.text":
      "A branded link or QR code lets customers call free from their phone, no credit needed, straight into your call center.",
    "home.services.liveChat.title": "Live Chat",
    "home.services.liveChat.text":
      "Live chat on the same link, distributed to your team in turn, with after-hours messages, a supervisor dashboard and reports.",
    "home.services.telephonyCrm.title": "CRM Integrated with Telephony",
    "home.services.telephonyCrm.text":
      "Customer details appear on the agent's screen the moment a call arrives, with full interaction history and follow-up.",
    "home.services.apps.title": "Mobile & Desktop Apps",
    "home.services.apps.text":
      "Custom software and apps built around each client's needs and usable from anywhere.",
    "home.services.connectivity.title": "Secure Remote Connectivity",
    "home.services.connectivity.text":
      "Fully encrypted connectivity between branches and remote staff, with no extra servers.",
    "home.services.meetingRooms.title": "Meeting Rooms & Video Conferencing",
    "home.services.meetingRooms.text":
      "Meeting rooms and video conferencing systems designed, installed and commissioned with your team.",
    "home.platform.eyebrow": "TRAFFODATA Operating Systems",
    "home.platform.title1": "One platform.",
    "home.platform.title2": "Every workflow.",
    "home.platform.copy":
      "A single source of truth for inventory, finance, sales, people and operations, engineered for businesses that have outgrown spreadsheets, disconnected SaaS, and fragile internal tools.",
    "home.platform.connectedWorkflow": "Connected workflow",
    "home.platform.sharedRecord": "One shared record",
    "home.platform.currentFocus": "Current focus",
    "home.platform.tab.inventory": "Inventory",
    "home.platform.tab.accounting": "Accounting",
    "home.platform.tab.crm": "CRM",
    "home.platform.tab.ai": "AI",
    "home.platform.tab.warehouse": "Warehouse",
    "home.platform.tab.pos": "POS",
    "home.platform.tab.reports": "Reports",
    "home.platform.handoff.0.label": "Source event",
    "home.platform.handoff.0.value": "Captured",
    "home.platform.handoff.1.label": "Shared record",
    "home.platform.handoff.1.value": "Validated against workflow rules",
    "home.platform.handoff.2.label": "Operator action",
    "home.platform.handoff.2.value": "Assigned to owner",
    "home.platform.scene.inventory.title": "Inventory control room",
    "home.platform.scene.inventory.subtitle":
      "Stock, warehouses, suppliers, and exceptions in one operating view.",
    "home.platform.scene.inventory.operator": "Inventory manager",
    "home.platform.scene.inventory.focus": "Replenishment and exception handling",
    "home.platform.scene.inventory.queue.0.label": "Reorder queue",
    "home.platform.scene.inventory.queue.0.value": "Supplier review",
    "home.platform.scene.inventory.queue.1.label": "Location health",
    "home.platform.scene.inventory.queue.1.value": "Receiving today",
    "home.platform.scene.inventory.queue.2.label": "Exception lane",
    "home.platform.scene.inventory.queue.2.value": "Low stock watched",
    "home.platform.scene.inventory.lanes.0.label": "Stock movement",
    "home.platform.scene.inventory.lanes.0.items.0": "Purchase order received",
    "home.platform.scene.inventory.lanes.0.items.1": "Transfer reserved",
    "home.platform.scene.inventory.lanes.0.items.2": "Return inspected",
    "home.platform.scene.inventory.lanes.1.label": "Rules",
    "home.platform.scene.inventory.lanes.1.items.0": "Minimum quantity",
    "home.platform.scene.inventory.lanes.1.items.1": "Always-in-stock items",
    "home.platform.scene.inventory.lanes.1.items.2": "Warehouse priority",
    "home.platform.scene.inventory.lanes.2.label": "Operator actions",
    "home.platform.scene.inventory.lanes.2.items.0": "Approve transfer",
    "home.platform.scene.inventory.lanes.2.items.1": "Update supplier",
    "home.platform.scene.inventory.lanes.2.items.2": "Resolve mismatch",
    "home.platform.scene.inventory.footer.0": "SKU history",
    "home.platform.scene.inventory.footer.1": "Warehouse stock",
    "home.platform.scene.inventory.footer.2": "Bulk import",
    "home.platform.scene.inventory.footer.3": "Supplier terms",
    "home.platform.scene.accounting.title": "Finance close board",
    "home.platform.scene.accounting.subtitle":
      "Receivables, payouts, taxes, and approvals tied back to operational events.",
    "home.platform.scene.accounting.operator": "Finance lead",
    "home.platform.scene.accounting.focus": "Month-end without spreadsheet drift",
    "home.platform.scene.accounting.queue.0.label": "Close checklist",
    "home.platform.scene.accounting.queue.0.value": "Entity review",
    "home.platform.scene.accounting.queue.1.label": "Receivables",
    "home.platform.scene.accounting.queue.1.value": "Aging watched",
    "home.platform.scene.accounting.queue.2.label": "Audit trail",
    "home.platform.scene.accounting.queue.2.value": "Ready for export",
    "home.platform.scene.accounting.lanes.0.label": "Revenue",
    "home.platform.scene.accounting.lanes.0.items.0": "POS receipts",
    "home.platform.scene.accounting.lanes.0.items.1": "Online payments",
    "home.platform.scene.accounting.lanes.0.items.2": "Wallet adjustments",
    "home.platform.scene.accounting.lanes.1.label": "Controls",
    "home.platform.scene.accounting.lanes.1.items.0": "Tax review",
    "home.platform.scene.accounting.lanes.1.items.1": "Refund approval",
    "home.platform.scene.accounting.lanes.1.items.2": "Disbursement lock",
    "home.platform.scene.accounting.lanes.2.label": "Outputs",
    "home.platform.scene.accounting.lanes.2.items.0": "Ledger export",
    "home.platform.scene.accounting.lanes.2.items.1": "VAT report",
    "home.platform.scene.accounting.lanes.2.items.2": "Management pack",
    "home.platform.scene.accounting.footer.0": "Invoice states",
    "home.platform.scene.accounting.footer.1": "Tax rules",
    "home.platform.scene.accounting.footer.2": "Payment gateways",
    "home.platform.scene.accounting.footer.3": "Export logs",
    "home.platform.scene.crm.title": "CRM handoff desk",
    "home.platform.scene.crm.subtitle":
      "Sales activity, account context, and delivery follow-up without losing the thread.",
    "home.platform.scene.crm.operator": "Account owner",
    "home.platform.scene.crm.focus": "From lead to operational handoff",
    "home.platform.scene.crm.queue.0.label": "Next action",
    "home.platform.scene.crm.queue.0.value": "Demo follow-up",
    "home.platform.scene.crm.queue.1.label": "Account stage",
    "home.platform.scene.crm.queue.1.value": "Ops review",
    "home.platform.scene.crm.queue.2.label": "Handoff notes",
    "home.platform.scene.crm.queue.2.value": "Delivery ready",
    "home.platform.scene.crm.lanes.0.label": "Pipeline",
    "home.platform.scene.crm.lanes.0.items.0": "Qualified lead",
    "home.platform.scene.crm.lanes.0.items.1": "Proposal shared",
    "home.platform.scene.crm.lanes.0.items.2": "Procurement review",
    "home.platform.scene.crm.lanes.1.label": "Context",
    "home.platform.scene.crm.lanes.1.items.0": "Sites",
    "home.platform.scene.crm.lanes.1.items.1": "Users",
    "home.platform.scene.crm.lanes.1.items.2": "Systems connected",
    "home.platform.scene.crm.lanes.2.label": "Follow-up",
    "home.platform.scene.crm.lanes.2.items.0": "Schedule call",
    "home.platform.scene.crm.lanes.2.items.1": "Assign owner",
    "home.platform.scene.crm.lanes.2.items.2": "Create project brief",
    "home.platform.scene.crm.footer.0": "Contacts",
    "home.platform.scene.crm.footer.1": "Tasks",
    "home.platform.scene.crm.footer.2": "Company profile",
    "home.platform.scene.crm.footer.3": "Deal history",
    "home.platform.scene.ai.title": "Automation review queue",
    "home.platform.scene.ai.subtitle":
      "AI assists repetitive work while operators keep control over decisions.",
    "home.platform.scene.ai.operator": "Operations analyst",
    "home.platform.scene.ai.focus": "Suggested actions with human approval",
    "home.platform.scene.ai.queue.0.label": "Suggested fixes",
    "home.platform.scene.ai.queue.0.value": "Awaiting approval",
    "home.platform.scene.ai.queue.1.label": "Recipe status",
    "home.platform.scene.ai.queue.1.value": "Running safely",
    "home.platform.scene.ai.queue.2.label": "Guardrails",
    "home.platform.scene.ai.queue.2.value": "Human review on",
    "home.platform.scene.ai.lanes.0.label": "Inputs",
    "home.platform.scene.ai.lanes.0.items.0": "Low stock alert",
    "home.platform.scene.ai.lanes.0.items.1": "Late payout",
    "home.platform.scene.ai.lanes.0.items.2": "Duplicate customer",
    "home.platform.scene.ai.lanes.1.label": "Assistant",
    "home.platform.scene.ai.lanes.1.items.0": "Draft action",
    "home.platform.scene.ai.lanes.1.items.1": "Explain reason",
    "home.platform.scene.ai.lanes.1.items.2": "Check policy",
    "home.platform.scene.ai.lanes.2.label": "Operator",
    "home.platform.scene.ai.lanes.2.items.0": "Approve",
    "home.platform.scene.ai.lanes.2.items.1": "Edit",
    "home.platform.scene.ai.lanes.2.items.2": "Dismiss",
    "home.platform.scene.ai.footer.0": "Rules",
    "home.platform.scene.ai.footer.1": "Approvals",
    "home.platform.scene.ai.footer.2": "Audit log",
    "home.platform.scene.ai.footer.3": "Prompt history",
    "home.platform.scene.warehouse.title": "Warehouse execution board",
    "home.platform.scene.warehouse.subtitle":
      "Receiving, picking, packing, shipping, and returns coordinated from one queue.",
    "home.platform.scene.warehouse.operator": "Warehouse supervisor",
    "home.platform.scene.warehouse.focus": "Wave planning and dock visibility",
    "home.platform.scene.warehouse.queue.0.label": "Wave plan",
    "home.platform.scene.warehouse.queue.0.value": "Picking now",
    "home.platform.scene.warehouse.queue.1.label": "Dock status",
    "home.platform.scene.warehouse.queue.1.value": "Inbound review",
    "home.platform.scene.warehouse.queue.2.label": "Returns",
    "home.platform.scene.warehouse.queue.2.value": "Inspection lane",
    "home.platform.scene.warehouse.lanes.0.label": "Inbound",
    "home.platform.scene.warehouse.lanes.0.items.0": "ASN received",
    "home.platform.scene.warehouse.lanes.0.items.1": "Quality checked",
    "home.platform.scene.warehouse.lanes.0.items.2": "Putaway assigned",
    "home.platform.scene.warehouse.lanes.1.label": "Outbound",
    "home.platform.scene.warehouse.lanes.1.items.0": "Pick wave",
    "home.platform.scene.warehouse.lanes.1.items.1": "Pack station",
    "home.platform.scene.warehouse.lanes.1.items.2": "Carrier handoff",
    "home.platform.scene.warehouse.lanes.2.label": "Exceptions",
    "home.platform.scene.warehouse.lanes.2.items.0": "Short pick",
    "home.platform.scene.warehouse.lanes.2.items.1": "Damaged item",
    "home.platform.scene.warehouse.lanes.2.items.2": "Address hold",
    "home.platform.scene.warehouse.footer.0": "Bins",
    "home.platform.scene.warehouse.footer.1": "Pick lists",
    "home.platform.scene.warehouse.footer.2": "Packing slips",
    "home.platform.scene.warehouse.footer.3": "Carrier labels",
    "home.platform.scene.pos.title": "Retail counter cockpit",
    "home.platform.scene.pos.subtitle":
      "Counter sales, offline sync, refunds, loyalty, and inventory connected at checkout.",
    "home.platform.scene.pos.operator": "Store operator",
    "home.platform.scene.pos.focus": "Fast counter work with clean back-office data",
    "home.platform.scene.pos.queue.0.label": "Counter state",
    "home.platform.scene.pos.queue.0.value": "Selling now",
    "home.platform.scene.pos.queue.1.label": "Offline sync",
    "home.platform.scene.pos.queue.1.value": "Protected queue",
    "home.platform.scene.pos.queue.2.label": "Returns",
    "home.platform.scene.pos.queue.2.value": "Manager review",
    "home.platform.scene.pos.lanes.0.label": "Sale",
    "home.platform.scene.pos.lanes.0.items.0": "Scan item",
    "home.platform.scene.pos.lanes.0.items.1": "Apply offer",
    "home.platform.scene.pos.lanes.0.items.2": "Take payment",
    "home.platform.scene.pos.lanes.1.label": "Customer",
    "home.platform.scene.pos.lanes.1.items.0": "Loyalty lookup",
    "home.platform.scene.pos.lanes.1.items.1": "Wallet balance",
    "home.platform.scene.pos.lanes.1.items.2": "Receipt delivery",
    "home.platform.scene.pos.lanes.2.label": "Back office",
    "home.platform.scene.pos.lanes.2.items.0": "Stock decrement",
    "home.platform.scene.pos.lanes.2.items.1": "Tax record",
    "home.platform.scene.pos.lanes.2.items.2": "Shift close",
    "home.platform.scene.pos.footer.0": "Cash drawer",
    "home.platform.scene.pos.footer.1": "Coupons",
    "home.platform.scene.pos.footer.2": "Receipts",
    "home.platform.scene.pos.footer.3": "Shift reports",
    "home.platform.scene.reports.title": "Reporting command surface",
    "home.platform.scene.reports.subtitle":
      "Dashboards built from source systems, with freshness and ownership visible.",
    "home.platform.scene.reports.operator": "Leadership team",
    "home.platform.scene.reports.focus": "Decision views without data archaeology",
    "home.platform.scene.reports.queue.0.label": "Source health",
    "home.platform.scene.reports.queue.0.value": "Feeds connected",
    "home.platform.scene.reports.queue.1.label": "Board pack",
    "home.platform.scene.reports.queue.1.value": "Owner review",
    "home.platform.scene.reports.queue.2.label": "Exports",
    "home.platform.scene.reports.queue.2.value": "Scheduled",
    "home.platform.scene.reports.lanes.0.label": "Inputs",
    "home.platform.scene.reports.lanes.0.items.0": "Inventory",
    "home.platform.scene.reports.lanes.0.items.1": "Finance",
    "home.platform.scene.reports.lanes.0.items.2": "Sales",
    "home.platform.scene.reports.lanes.1.label": "Views",
    "home.platform.scene.reports.lanes.1.items.0": "Executive summary",
    "home.platform.scene.reports.lanes.1.items.1": "Operations detail",
    "home.platform.scene.reports.lanes.1.items.2": "Exception list",
    "home.platform.scene.reports.lanes.2.label": "Distribution",
    "home.platform.scene.reports.lanes.2.items.0": "PDF pack",
    "home.platform.scene.reports.lanes.2.items.1": "CSV export",
    "home.platform.scene.reports.lanes.2.items.2": "Email schedule",
    "home.platform.scene.reports.footer.0": "Dashboards",
    "home.platform.scene.reports.footer.1": "Sources",
    "home.platform.scene.reports.footer.2": "Permissions",
    "home.platform.scene.reports.footer.3": "Snapshots",
    "home.why.eyebrow": "Why TRAFFODATA ERP",
    "home.why.title1": "The compounding",
    "home.why.title2": "return of clarity.",
    "home.why.efficiency": "Operational efficiency",
    "home.why.inventory": "Faster inventory control",
    "home.why.manual": "Reduced manual work",
    "home.why.productivity": "Higher team productivity",
    "home.comparison.title": "TRAFFODATA vs traditional service providers",
    "home.comparison.goods": "TRAFFODATA Software",
    "home.comparison.traditional": "Traditional service providers",
    "home.comparison.traditionalMobile": "Traditional providers",
    "home.comparison.paidDiscovery": "Paid discovery call",
    "home.comparison.row.0.label": "Approach",
    "home.comparison.row.0.goods": "Workflow mapping before screens",
    "home.comparison.row.0.traditional": "Generic app scoping",
    "home.comparison.row.1.label": "Process",
    "home.comparison.row.1.goods": "Systems, roles and exceptions made visible",
    "home.comparison.row.1.traditional": "Requirements hidden in meetings",
    "home.comparison.row.2.label": "Design Philosophy",
    "home.comparison.row.2.goods": "Polished product surfaces backed by real logic",
    "home.comparison.row.2.traditional": "Pretty screens with fragile operations",
    "home.comparison.row.3.label": "Development Stack",
    "home.comparison.row.3.goods": "Backend, APIs, dashboards and mobile flows together",
    "home.comparison.row.3.traditional": "One-off pieces that do not connect",
    "home.comparison.row.4.label": "Communication",
    "home.comparison.row.4.goods": "Clear updates",
    "home.comparison.row.4.traditional": "Multiple middlemen",
    "home.comparison.row.5.label": "Deliverables",
    "home.comparison.row.5.goods": "Production-ready operational systems",
    "home.comparison.row.5.traditional": "Static mockups",
    "home.comparison.row.6.label": "Support",
    "home.comparison.row.6.goods": "Long-term partnership mindset",
    "home.comparison.row.6.traditional": "One-and-done projects",
    "home.comparison.row.7.label": "First conversation",
    "home.comparison.row.7.goods": "Start with a project-fit call",
    "home.comparison.row.7.traditional": "Paid discovery before clarity",
    "home.projects.eyebrow": "Selected work",
    "home.projects.title": "Featured projects.",
    "home.projects.viewAll": "View all case studies",
    "home.projects.liveWorkflow": "Live workflow",
    "home.projects.item.wikifood-commerce-delivery-backend.t":
      "WikiFood Multi-Vendor Commerce Backend",
    "home.projects.item.wikifood-commerce-delivery-backend.c": "WikiFood",
    "home.projects.item.wikifood-commerce-delivery-backend.tag": "Mobile product",
    "home.projects.item.wikifood-commerce-delivery-backend.headline": "Multi-vendor order engine",
    "home.projects.item.wikifood-commerce-delivery-backend.modules.0": "Vendor POS",
    "home.projects.item.wikifood-commerce-delivery-backend.modules.1": "Customer app",
    "home.projects.item.wikifood-commerce-delivery-backend.modules.2": "Delivery app",
    "home.projects.item.wikifood-commerce-delivery-backend.states.0": "Orders split by store",
    "home.projects.item.wikifood-commerce-delivery-backend.states.1": "Wallets and disbursements",
    "home.projects.item.wikifood-commerce-delivery-backend.states.2": "Stock-safe checkout",
    "home.projects.item.wikifood-commerce-delivery-backend.action": "Laravel API platform",
    "home.projects.item.printout-laravel-rest-api.t": "Printout Backend",
    "home.projects.item.printout-laravel-rest-api.c": "Printout",
    "home.projects.item.printout-laravel-rest-api.tag": "Backend platform",
    "home.projects.item.printout-laravel-rest-api.headline": "Print workflow API",
    "home.projects.item.printout-laravel-rest-api.modules.0": "REST endpoints",
    "home.projects.item.printout-laravel-rest-api.modules.1": "Admin roles",
    "home.projects.item.printout-laravel-rest-api.modules.2": "Order states",
    "home.projects.item.printout-laravel-rest-api.states.0": "Quote received",
    "home.projects.item.printout-laravel-rest-api.states.1": "Files attached",
    "home.projects.item.printout-laravel-rest-api.states.2": "Production queued",
    "home.projects.item.printout-laravel-rest-api.action": "Operational backend",
    "home.projects.item.taggz-ai-event-photography-platform.t":
      "Taggz AI Event Photography Platform",
    "home.projects.item.taggz-ai-event-photography-platform.c": "Taggz",
    "home.projects.item.taggz-ai-event-photography-platform.tag": "AI platform",
    "home.projects.item.taggz-ai-event-photography-platform.headline": "Event photo matching",
    "home.projects.item.taggz-ai-event-photography-platform.modules.0": "Upload queue",
    "home.projects.item.taggz-ai-event-photography-platform.modules.1": "Face match",
    "home.projects.item.taggz-ai-event-photography-platform.modules.2": "Gallery delivery",
    "home.projects.item.taggz-ai-event-photography-platform.states.0": "Event imported",
    "home.projects.item.taggz-ai-event-photography-platform.states.1": "Guests indexed",
    "home.projects.item.taggz-ai-event-photography-platform.states.2": "Albums ready",
    "home.projects.item.taggz-ai-event-photography-platform.action": "AI delivery flow",
    "home.projects.item.jawad-horse-riding-booking-platform.t":
      "JAWAD Horse Riding Booking Platform",
    "home.projects.item.jawad-horse-riding-booking-platform.c": "JAWAD",
    "home.projects.item.jawad-horse-riding-booking-platform.tag": "Mobile product",
    "home.projects.item.jawad-horse-riding-booking-platform.headline": "Stable booking system",
    "home.projects.item.jawad-horse-riding-booking-platform.modules.0": "Rider app",
    "home.projects.item.jawad-horse-riding-booking-platform.modules.1": "Trainer slots",
    "home.projects.item.jawad-horse-riding-booking-platform.modules.2": "Payments",
    "home.projects.item.jawad-horse-riding-booking-platform.states.0": "Choose horse",
    "home.projects.item.jawad-horse-riding-booking-platform.states.1": "Reserve lesson",
    "home.projects.item.jawad-horse-riding-booking-platform.states.2": "Confirm arrival",
    "home.projects.item.jawad-horse-riding-booking-platform.action": "Mobile booking flow",
    "home.projects.item.elnasser-backend-dashboard.t": "Elnasser Backend & Logistics Engine",
    "home.projects.item.elnasser-backend-dashboard.c": "Al Nasser",
    "home.projects.item.elnasser-backend-dashboard.tag": "Logistics system",
    "home.projects.item.elnasser-backend-dashboard.headline": "Fulfillment control desk",
    "home.projects.item.elnasser-backend-dashboard.modules.0": "Warehouse",
    "home.projects.item.elnasser-backend-dashboard.modules.1": "Routes",
    "home.projects.item.elnasser-backend-dashboard.modules.2": "Returns",
    "home.projects.item.elnasser-backend-dashboard.states.0": "Stock reserved",
    "home.projects.item.elnasser-backend-dashboard.states.1": "Driver assigned",
    "home.projects.item.elnasser-backend-dashboard.states.2": "Delivery tracked",
    "home.projects.item.elnasser-backend-dashboard.action": "Logistics operations",
    "home.projects.item.alnasser-ecommerce.t": "Al Nasser E-Commerce Landing Page",
    "home.projects.item.alnasser-ecommerce.c": "Al Nasser",
    "home.projects.item.alnasser-ecommerce.tag": "Commerce system",
    "home.projects.item.alnasser-ecommerce.headline": "Commerce launch surface",
    "home.projects.item.alnasser-ecommerce.modules.0": "Catalog hero",
    "home.projects.item.alnasser-ecommerce.modules.1": "Campaign blocks",
    "home.projects.item.alnasser-ecommerce.modules.2": "Checkout CTA",
    "home.projects.item.alnasser-ecommerce.states.0": "Browse offer",
    "home.projects.item.alnasser-ecommerce.states.1": "Compare products",
    "home.projects.item.alnasser-ecommerce.states.2": "Start order",
    "home.projects.item.alnasser-ecommerce.action": "Frontend conversion path",
    "home.tech.eyebrow": "Engineering stack",
    "home.tech.title1": "Built on a foundation",
    "home.tech.title2": "we trust for a decade.",
    "home.process.eyebrow": "How we work",
    "home.process.title1": "A process, not",
    "home.process.title2": "a pitch deck.",
    "home.process.discovery.title": "Discovery",
    "home.process.discovery.text":
      "We embed with your team to map operations, constraints and the unsolved problems worth solving.",
    "home.process.strategy.title": "Strategy",
    "home.process.strategy.text":
      "We define modules, data model and the rollout path, sequenced for fast, measurable wins.",
    "home.process.design.title": "Design",
    "home.process.design.text":
      "Interfaces designed around how your people actually work: calm, fast, and easy to learn.",
    "home.process.development.title": "Development",
    "home.process.development.text":
      "Engineered in agile cycles with weekly demos and full transparency on quality and progress.",
    "home.process.deployment.title": "Deployment",
    "home.process.deployment.text":
      "Migration, training and a long-term partnership. We stay with you as the business evolves.",
    "home.testimonials.eyebrow": "Operators speak",
    "home.testimonials.label": "Testimonials",
    "home.testimonials.show": "Show testimonial",
    "home.testimonials.quote.0.q":
      "TRAFFODATA quietly replaced four legacy systems. Our finance close went from twelve days to three.",
    "home.testimonials.quote.0.a": "Layla Othman",
    "home.testimonials.quote.0.r": "CFO, Aurora Industries",
    "home.testimonials.quote.1.q":
      "It's the most considered enterprise product I've used. Every screen feels designed for the person who actually does the job.",
    "home.testimonials.quote.1.a": "Marcus Reilly",
    "home.testimonials.quote.1.r": "COO, Halcyon Logistics",
    "home.testimonials.quote.2.q":
      "We rolled it out across 38 stores in a quarter. The team adopted it without a single training session.",
    "home.testimonials.quote.2.a": "Nadia Park",
    "home.testimonials.quote.2.r": "Head of Retail, Vertex",
    "home.cta.eyebrow": "Start the conversation",
    "home.cta.title1": "Ready to transform",
    "home.cta.title2": "your business?",
    "home.cta.copy":
      "A 30-minute call with our team. We'll show you the platform, mapped to your operations.",
    "home.cta.emailPrefix": "or email",
    "home.cta.badge.domain": "Verified email domain",
    "home.cta.badge.scope": "ERP, POS, inventory, warehouse",
    "home.cta.badge.review": "Fast technical review",
    "home.cta.badge.next": "Clear next step",
    "home.faq.eyebrow": "FAQ",
    "home.faq.title1": "Questions,",
    "home.faq.title2": "answered.",
    "home.faq.copy": "What teams usually ask before the first call.",
    "home.faq.build.q": "What does TRAFFODATA build?",
    "home.faq.build.a":
      "Custom operational software: the backend, dashboards, mobile apps and automations that run a business. That covers inventory, warehouse, point of sale, accounting, CRM and AI automation, plus business telephony such as IP-PBX, call center and live chat.",
    "home.faq.fit.q": "Which businesses are the best fit?",
    "home.faq.fit.a":
      "Commerce, logistics, retail, service and growth companies that have outgrown spreadsheets and disconnected tools, and need software built around how their teams actually operate.",
    "home.faq.process.q": "How does a project run?",
    "home.faq.process.a":
      "In five stages: discovery, strategy, design, development and deployment. We map your operations first, define the modules and rollout path, then build in agile cycles with weekly demos. Deployment includes migration and training, and we stay with you as the business evolves.",
    "home.faq.integration.q": "Can you work with the systems we already use?",
    "home.faq.integration.a":
      "Yes. System integration is one of our core services: we build bespoke modules and integrations for companies outgrowing disconnected tools, so a new system connects to what you already run.",
    "home.faq.markets.q": "Do you work with companies outside Egypt?",
    "home.faq.markets.a":
      "Yes. TRAFFODATA builds and supports software for businesses in Egypt, the Gulf and international markets.",
    "home.faq.stack.q": "What technology do you build with?",
    "home.faq.stack.a":
      "Laravel, PHP and Node.js on the backend; React, Next.js and Flutter for web and mobile; MySQL, PostgreSQL and Redis for data; Docker and AWS for infrastructure.",
    "home.faq.start.q": "How do we get started?",
    "home.faq.start.a":
      "Book a 30-minute call with our team and we will show you the platform mapped to your operations. You can also email info@traffodata.com.",
    "home.footer.pages": "Pages",
    "home.footer.products": "Products",
    "home.footer.company": "Company",
    "home.footer.start": "Start",
    "home.footer.productsLink": "Products",
    "home.footer.egyptSolutions": "Egypt software solutions",
    "home.footer.gccSolutions": "GCC software solutions",
    "home.footer.erp": "ERP Systems",
    "home.footer.inventory": "Inventory",
    "home.footer.warehouse": "Warehouse",
    "home.footer.pos": "POS",
    "home.footer.accounting": "Accounting",
    "home.footer.selectedWork": "Selected work",
    "home.footer.howWeWork": "How we work",
    "home.footer.email": "Email info@traffodata.com",
    "home.footer.description":
      "Premium ERP, inventory, warehouse, POS, accounting, CRM and AI software for operators building serious businesses.",
    "home.footer.legalName": "TRAFFODATA Technologies.",
    "home.footer.rights": "All rights reserved.",
    "home.footer.backToTop": "Back to top",
    "work.filters.label": "Work filters",
    "work.filter.all": "All",
    "work.filter.operations": "Operations",
    "work.filter.commerce": "Commerce",
    "work.filter.dashboards": "Dashboards",
    "work.filter.mobile": "Mobile",
    "work.filter.web": "Web",
    "work.hero.eyebrow": "Selected systems",
    "work.hero.title": "Proof for serious operators.",
    "work.hero.copy":
      "Proof from businesses with real workflows, real teams, and real money moving through the system. Explore backend platforms, dashboards, mobile products, commerce engines, inventory systems, and internal tools built around operational pressure.",
    "work.hero.backdrop": "Projects",
    "work.project.view": "View project",
    "work.empty": "No case studies match this filter yet. View all work to scan the full archive.",
    "work.cta.eyebrow": "Have a workflow like this?",
    "work.cta.title": "Bring us the operating problem. We will map the system hiding inside it.",
    "work.process.title": "Built around operating pressure.",
    "work.process.copy":
      "The work starts where the business is already moving: counters, docks, uploads, payments, approvals, exceptions, and month-end.",
    "work.process.map.title": "Map the floor",
    "work.process.map.text":
      "We start with the handoffs, queues, exceptions, and approval paths operators already live with.",
    "work.process.prototype.title": "Prototype the pressure",
    "work.process.prototype.text":
      "Weekly reviews use realistic orders, inventory states, and finance rules instead of polished demo data.",
    "work.process.rollout.title": "Sequence the rollout",
    "work.process.rollout.text":
      "Launch plans are cut around risk, training windows, and measurable operational lift.",
    "work.visual.retail": "Retail",
    "work.visual.live": "Live",
    "work.visual.wavePlan": "Wave plan",
    "work.visual.depot": "Depot",
    "work.visual.picksHour": "picks / hour",
    "work.visual.closeBoard": "Close board",
    "work.visual.days": "days",
    "work.visual.entitiesReconciled": "entities reconciled",
    "work.visual.routeDesk": "Route desk",
    "work.visual.skuReservations": "SKU reservations",
    "work.visual.preview": "preview",
    "project.backToWork": "Back to work",
    "project.work": "Work",
    "project.notFound.title": "Project not found.",
    "project.notFound.copy":
      "This case study is not available. The work index has the current project list.",
    "project.open": "Open project",
    "project.stat.system": "System",
    "project.stat.timeline": "Timeline",
    "project.stat.launch": "Launch",
    "project.stat.year": "Year",
    "project.deliveryScope": "Delivery scope",
    "project.stack.title": "Stack and capabilities.",
    "project.stack.copy":
      "The technical footprint stays visible without turning the case study into a sparse list.",
    "project.capabilities": "capabilities",
    "project.notes.title": "Build notes and proof.",
    "project.related.title": "More systems under pressure.",
    "project.allWork": "All work",
    "project.media.banner": "Project banner",
    "project.media.generated": "Generated system banner",
    "project.media.image": "Project image",
    "project.media.liveModel": "Live model",
    "project.media.signal": "Signal",
    "project.media.alt": "project media",
    "blog.hero.eyebrow": "Operations journal",
    "blog.hero.title": "Writing for operating systems.",
    "blog.hero.copy":
      "Practical essays on ERP, inventory, finance, warehouse, POS, CRM, and durable business software decisions.",
    "blog.hero.backdrop": "Notes",
    "blog.featured": "Featured briefing",
    "blog.readFeatured": "Read the article",
    "blog.readingList": "Reading list.",
    "blog.discuss": "Discuss",
    "blog.article.topic.operations": "Operations",
    "blog.article.topic.erp": "ERP",
    "blog.article.topic.inventory": "Inventory",
    "blog.article.topic.warehouse": "Warehouse",
    "blog.article.topic.accounting": "Accounting",
    "blog.article.topic.pos": "POS",
    "blog.article.topic.automation": "Automation",
    "blog.article.topic.telephony": "Telephony",
    "blog.article.topic.projects": "Project stories",
    "blog.article.topic.development": "Web and mobile",
    "blog.article.mobile-app-development-egypt.title":
      "Mobile app development in Egypt: how to plan, build and launch an app that works",
    "blog.article.mobile-app-development-egypt.deck":
      "Planning an iOS and Android app in Egypt: native or cross-platform, the backend, Arabic, payments, App Store and Google Play review, and choosing a team.",
    "blog.article.mobile-app-development-egypt.topic": "Web and mobile",
    "blog.article.mobile-app-development-egypt.readTime": "9 min read",
    "blog.article.mobile-app-development-egypt.publishedAt": "December 2026",
    "blog.article.mobile-app-development-egypt.audience":
      "Founders, product and marketing leads in Egypt",
    "blog.article.mobile-app-development-egypt.question":
      "What does an Egyptian business need to plan before building a mobile app, and how should it choose who builds it?",
    "blog.article.mobile-app-development-egypt.signal.0.label": "Platforms",
    "blog.article.mobile-app-development-egypt.signal.0.value": "iOS and Android",
    "blog.article.mobile-app-development-egypt.signal.1.label": "Plan first",
    "blog.article.mobile-app-development-egypt.signal.1.value": "Backend and roles",
    "blog.article.mobile-app-development-egypt.signal.2.label": "Must have",
    "blog.article.mobile-app-development-egypt.signal.2.value": "Arabic, payments, ownership",
    "blog.article.mobile-app-development-egypt.section.start-with-the-job.title":
      "Start with the job the app does",
    "blog.article.mobile-app-development-egypt.section.start-with-the-job.text":
      "An app earns its place on a phone when it does a repeated job faster than a website or a phone call: booking, ordering, tracking a delivery, checking in at an event, or reporting from the field. Write down who uses it, what they do in it every week, and what has to happen in your business when they do. That list decides the screens, the backend and the first release, and keeps the project from becoming a brochure in an app store.",
    "blog.article.mobile-app-development-egypt.section.native-or-cross-platform.title":
      "Native or cross-platform",
    "blog.article.mobile-app-development-egypt.section.native-or-cross-platform.text":
      "For most business apps in Egypt, one cross-platform codebase with React Native or Flutter covers iOS and Android with native performance and one team. Fully native apps make sense when the app depends heavily on device features such as advanced camera processing, Bluetooth hardware or demanding graphics. Either way, plan the native work that cross-platform still needs: push notifications, deep links, sign-in with Apple and Google, and the store build and signing setup.",
    "blog.article.mobile-app-development-egypt.section.the-backend.title":
      "The backend is most of the project",
    "blog.article.mobile-app-development-egypt.section.the-backend.text":
      "Behind every useful app is a backend: accounts and roles, the orders or bookings themselves, payments, notifications, an admin dashboard, and reports. Many apps also have more than one audience, such as a customer app, a vendor or business app, and a delivery or staff app, all working from the same records. Design that backend and its API first; it decides whether the app stays reliable when real orders, refunds and edge cases arrive.",
    "blog.article.mobile-app-development-egypt.section.egypt-requirements.title":
      "Egypt-specific requirements",
    "blog.article.mobile-app-development-egypt.section.egypt-requirements.text":
      "Make Arabic and English complete from the first release, with right-to-left layouts and switching language inside the app. Plan payment methods your customers use, such as cards through local gateways like Paymob, wallets, and cash on delivery, and how refunds work. Expect phone-number sign-in with OTP, a wide range of Android devices and network conditions, and customers who will use the app in Arabic on a mid-range phone.",
    "blog.article.mobile-app-development-egypt.section.store-launch.title":
      "App Store and Google Play launch",
    "blog.article.mobile-app-development-egypt.section.store-launch.text":
      "Both stores review apps against their own policies, so plan for account setup, privacy details, screenshots, test accounts for reviewers, and time for review feedback. On iOS, apps that offer sign-in with Google or Facebook usually also need an equivalent privacy-focused option, such as Sign in with Apple. After launch, each update goes through the same review, so keep the release process, version numbers and crash reporting in place from the start.",
    "blog.article.mobile-app-development-egypt.section.timeline-and-releases.title":
      "Timeline and releases",
    "blog.article.mobile-app-development-egypt.section.timeline-and-releases.text":
      "A focused first version with one main flow can reach the stores in a few weeks; multi-role apps with payments and an admin dashboard take longer. Estimate after the flows, roles, integrations and data are mapped, then ship a first version that does one job well and improve it from real usage rather than building every feature before launch.",
    "blog.article.mobile-app-development-egypt.section.choosing-a-team.title":
      "Questions to ask a mobile app developer in Egypt",
    "blog.article.mobile-app-development-egypt.section.choosing-a-team.text":
      "Ask to see apps they shipped to both stores and what they built in each: the app, the backend, or both. Ask how they handle Arabic and right-to-left, payments and refunds, push notifications, store review, and crash monitoring. Ask who owns the source code, the developer accounts and the backend hosting, what support looks like after launch, and how updates are released.",
    "blog.article.mobile-app-development-egypt.section.how-we-work.title":
      "How TRAFFODATA builds mobile apps",
    "blog.article.mobile-app-development-egypt.section.how-we-work.text":
      "We design the backend, roles and payments first, then build the iOS and Android app, the admin dashboard and the API together, in Arabic and English. Our work includes JAWAD, a React Native booking marketplace for horse riding in Egypt with four user roles, coupons and online payment; Taggz, an AI event photography platform with an App Store app, resumable uploads and subscriptions; and WikiFood, whose backend powers separate vendor, customer and delivery apps. We typically build with React Native or Flutter on the front and Laravel or Node.js behind it.",
    "blog.article.website-development-egypt.title":
      "Website development in Egypt: building a fast, bilingual site that brings in business",
    "blog.article.website-development-egypt.deck":
      "What to plan before building a website in Egypt: its main job, Arabic and English, mobile speed, search and AI visibility, ownership, and choosing a team.",
    "blog.article.website-development-egypt.topic": "Web and mobile",
    "blog.article.website-development-egypt.readTime": "8 min read",
    "blog.article.website-development-egypt.publishedAt": "December 2026",
    "blog.article.website-development-egypt.audience":
      "Business owners, marketing and sales leads in Egypt",
    "blog.article.website-development-egypt.question":
      "What should an Egyptian company plan before building a website, and how should it choose who builds it?",
    "blog.article.website-development-egypt.signal.0.label": "Goal",
    "blog.article.website-development-egypt.signal.0.value": "Leads, sales or trust",
    "blog.article.website-development-egypt.signal.1.label": "Must have",
    "blog.article.website-development-egypt.signal.1.value": "Arabic and English",
    "blog.article.website-development-egypt.signal.2.label": "Measure",
    "blog.article.website-development-egypt.signal.2.value": "Speed and enquiries",
    "blog.article.website-development-egypt.section.one-job.title": "Give the website one main job",
    "blog.article.website-development-egypt.section.one-job.text":
      "Most company websites try to say everything and convert no one. Decide what the site is for: enquiries from businesses, online sales, recruiting, or credibility with large clients and partners. Every page should move a visitor toward that action, and the contact or order path should be one tap away on a phone. A clear job also tells you what to measure after launch.",
    "blog.article.website-development-egypt.section.arabic-and-english.title":
      "Arabic and English as equals",
    "blog.article.website-development-egypt.section.arabic-and-english.text":
      "In Egypt and the Gulf, the Arabic site should be as complete as the English one, with right-to-left layouts, Arabic typography that reads well, and separate addresses for each language so search engines index both. Translation added at the end usually breaks layouts and misses pages; plan both languages from the first design.",
    "blog.article.website-development-egypt.section.speed-on-mobile.title":
      "Fast on a mid-range phone",
    "blog.article.website-development-egypt.section.speed-on-mobile.text":
      "Most visitors arrive on a phone, often on a mobile network. Keep pages light, load heavy visuals after the main content, and optimize images. Google measures loading, responsiveness and layout stability as Core Web Vitals, and slow pages lose visitors before they read anything. Rich visuals such as 3D or animation are possible, but only if they are loaded carefully.",
    "blog.article.website-development-egypt.section.search-and-ai.title":
      "Built to be found in search and AI answers",
    "blog.article.website-development-egypt.section.search-and-ai.text":
      "People now ask Google, ChatGPT, Copilot and other AI tools which company to hire. Those tools cite pages that answer the exact question clearly: what you do, for whom, where, and with what proof. Give each main service its own page, answer common buyer questions in plain language, show real projects, and use correct page titles, descriptions, structured data and a sitemap so search engines can read it all.",
    "blog.article.website-development-egypt.section.content-and-ownership.title":
      "Content you control and own",
    "blog.article.website-development-egypt.section.content-and-ownership.text":
      "Make sure your team can update services, projects and articles without a developer for every change, and that you own the domain, hosting account, code and analytics. Agree who handles security updates, backups and fixes after launch, and how new pages get added as the business grows.",
    "blog.article.website-development-egypt.section.timeline.title": "How long a website takes",
    "blog.article.website-development-egypt.section.timeline.text":
      "A focused company site can be designed and launched in a few weeks once content is ready; content, not code, is usually what delays a website. Bilingual sites, online stores, and sites connected to other systems take longer. Start gathering text, project photos and client approvals early.",
    "blog.article.website-development-egypt.section.choosing-a-team.title":
      "Questions to ask a web developer in Egypt",
    "blog.article.website-development-egypt.section.choosing-a-team.text":
      "Ask to see live sites they built and test them on your own phone, in Arabic and English. Ask how they handle speed, search visibility and right-to-left layouts, who writes and updates content, who owns the code and accounts, and what support looks like after launch.",
    "blog.article.website-development-egypt.section.how-we-work.title":
      "How TRAFFODATA builds websites",
    "blog.article.website-development-egypt.section.how-we-work.text":
      "We start from the site's main job and the questions your buyers ask, then design and build in Arabic and English with speed and search in mind. Our work includes Al Nasser's storefront for a retail brand with more than 52 branches in Egypt and Kuwait, which scores 100 for performance and SEO in Google Lighthouse; Medad Al Qemam's interactive corporate site for a Saudi contracting company; and Forsa Logistics' bilingual site for a Saudi freight company. We typically build with React, Next.js and TypeScript.",
    "blog.article.custom-erp-development-egypt.title":
      "Custom ERP development in Egypt: when to build, what to include, and how to choose a partner",
    "blog.article.custom-erp-development-egypt.deck":
      "How Egyptian companies choose between Odoo and a custom ERP: first modules, e-invoicing, Arabic and English, code ownership, timelines and partner questions.",
    "blog.article.custom-erp-development-egypt.topic": "ERP",
    "blog.article.custom-erp-development-egypt.readTime": "9 min read",
    "blog.article.custom-erp-development-egypt.publishedAt": "December 2026",
    "blog.article.custom-erp-development-egypt.audience":
      "Owners, CEOs, finance and operations leads in Egypt",
    "blog.article.custom-erp-development-egypt.question":
      "Should an Egyptian company build a custom ERP, and how should it choose who builds it?",
    "blog.article.custom-erp-development-egypt.signal.0.label": "Decision",
    "blog.article.custom-erp-development-egypt.signal.0.value": "Packaged vs custom",
    "blog.article.custom-erp-development-egypt.signal.1.label": "First release",
    "blog.article.custom-erp-development-egypt.signal.1.value": "1–2 core workflows",
    "blog.article.custom-erp-development-egypt.signal.2.label": "Must have",
    "blog.article.custom-erp-development-egypt.signal.2.value": "E-invoicing, Arabic, ownership",
    "blog.article.custom-erp-development-egypt.section.what-is-custom-erp.title":
      "What a custom ERP actually is",
    "blog.article.custom-erp-development-egypt.section.what-is-custom-erp.text":
      "An ERP is the system where a company's orders, stock, purchasing, finance, people, and approvals share one set of records. A custom ERP is built around how your company already works rather than around a vendor's standard modules. In practice, most Egyptian companies do not need every ERP module on day one; they need the few workflows that drive revenue and cost to stop living in Excel sheets, WhatsApp groups, and separate tools that never agree.",
    "blog.article.custom-erp-development-egypt.section.packaged-or-custom.title":
      "Packaged ERP or custom ERP: an honest comparison",
    "blog.article.custom-erp-development-egypt.section.packaged-or-custom.text":
      "A packaged ERP such as Odoo is often the faster and cheaper choice when your processes are close to standard accounting, inventory, and sales flows, and you are willing to adapt to the software. A custom ERP is worth it when your operation is the product: multi-vendor orders, delivery fees and driver payroll, field inspections, multi-company approvals, or industry rules a package cannot express without heavy customization that becomes hard to upgrade. Check first whether configuration and a few custom modules cover most of your needs; if they do, start there.",
    "blog.article.custom-erp-development-egypt.section.first-modules.title":
      "Which modules to build first",
    "blog.article.custom-erp-development-egypt.section.first-modules.text":
      "Start with the workflow where errors cost you most, then connect the next one to it. For retail and e-commerce that is usually orders, stock, and delivery; for distribution it is purchasing, warehouse movements, and invoicing; for contracting it is projects, approvals, inspections, and payment claims. Each module should have clear roles, an activity log, and reports for the managers who rely on it. Adding modules in this order keeps every release usable and avoids a long project that only works on the final day.",
    "blog.article.custom-erp-development-egypt.section.egypt-requirements.title":
      "Egypt-specific requirements to plan from the start",
    "blog.article.custom-erp-development-egypt.section.egypt-requirements.text":
      "Many businesses in Egypt must issue e-invoices or e-receipts through the Egyptian Tax Authority's systems, so confirm with your advisors which applies to you and design the invoice and receipt flow to submit them. Arabic and English should both be complete, with right-to-left layouts, not a translation added later. Plan for cash on delivery and local payment gateways such as Paymob, branch and warehouse structures, and staff who work from a phone on site or on the road.",
    "blog.article.custom-erp-development-egypt.section.ownership.title":
      "Data, source code, and support ownership",
    "blog.article.custom-erp-development-egypt.section.ownership.text":
      "Agree before you start who owns the source code, the hosting, the credentials, and the data. You should be able to export your data at any time and continue development with another team if needed. A good handover includes documentation, access, known limitations, and a support path your operations team can actually use. Ask how changes are requested and prioritized after launch, because an ERP keeps changing as the business does.",
    "blog.article.custom-erp-development-egypt.section.timeline.title":
      "How long a custom ERP takes",
    "blog.article.custom-erp-development-egypt.section.timeline.text":
      "A small, bounded workflow can reach a usable first release in a few weeks, while multi-role systems with external integrations need more time. Realistic estimates come after mapping decisions, data migration, approvals, testing, and launch responsibilities. Treat any fixed number of weeks quoted before that mapping as a guess, and prefer a plan that releases one working module first.",
    "blog.article.custom-erp-development-egypt.section.choosing-partner.title":
      "Questions to ask any ERP developer in Egypt",
    "blog.article.custom-erp-development-egypt.section.choosing-partner.text":
      "Ask to see systems they built that are similar in complexity to yours, and what they owned in each. Ask how they will map your workflows before quoting, who will be on the team, how they handle Arabic and right-to-left, how they will approach e-invoicing, and how data migration and staff training work. Ask who owns the code and data, what support looks like after launch, and what happens if the original developers leave. Compare partners by having each scope the same set of requirements.",
    "blog.article.custom-erp-development-egypt.section.how-we-work.title":
      "How TRAFFODATA approaches ERP projects",
    "blog.article.custom-erp-development-egypt.section.how-we-work.text":
      "We map your operations first, define the modules and rollout path, then build in cycles with regular demos, followed by migration, training, and support. Our work includes operational backends similar to ERP modules: Elnasser's e-commerce and logistics engine with delivery fees, driver payroll, and loyalty tiers; WikiFood's multi-vendor orders, stock, POS, wallets, and payouts; Kenz's contractor and consultant management with GPS attendance and debt tracking; and Blueprint Authority's construction platform from design approval to payment certificates. We typically build with Laravel, React, Next.js, and MySQL, in Arabic and English.",
    "blog.article.construction-project-management-platform-blueprint-authority.title":
      "One record from drawing to payment: building Blueprint Authority for construction projects",
    "blog.article.construction-project-management-platform-blueprint-authority.deck":
      "How owners, design consultants and contractors in Egypt run design review, sealed tenders, contracts, site inspections and payment certificates on one shared record, in Arabic and English.",
    "blog.article.construction-project-management-platform-blueprint-authority.topic":
      "Project stories",
    "blog.article.construction-project-management-platform-blueprint-authority.readTime":
      "5 min read",
    "blog.article.construction-project-management-platform-blueprint-authority.publishedAt":
      "December 2026",
    "blog.article.construction-project-management-platform-blueprint-authority.audience":
      "Construction owners, consultants and contractors in Egypt",
    "blog.article.construction-project-management-platform-blueprint-authority.question":
      "How do three companies on one construction project share one truth without seeing each other's private data?",
    "blog.article.construction-project-management-platform-blueprint-authority.signal.0.label":
      "Stages",
    "blog.article.construction-project-management-platform-blueprint-authority.signal.0.value":
      "Design to payment",
    "blog.article.construction-project-management-platform-blueprint-authority.signal.1.label":
      "Users",
    "blog.article.construction-project-management-platform-blueprint-authority.signal.1.value":
      "3 companies",
    "blog.article.construction-project-management-platform-blueprint-authority.signal.2.label":
      "Language",
    "blog.article.construction-project-management-platform-blueprint-authority.signal.2.value":
      "Arabic and English",
    "blog.article.construction-project-management-platform-blueprint-authority.section.the-problem.title":
      "A project scattered across WhatsApp, Excel and paper",
    "blog.article.construction-project-management-platform-blueprint-authority.section.the-problem.text":
      "On most construction projects, drawings, approvals, inspections and payment claims travel between the owner, the consultant and the contractor as files, letters and chat messages. Nobody is sure which drawing is current or who approved what, and every payment dispute starts with a search for evidence. Blueprint Authority puts the whole project on one record that all three companies work from.",
    "blog.article.construction-project-management-platform-blueprint-authority.section.design-and-tender.title":
      "Design approved, tenders sealed",
    "blog.article.construction-project-management-platform-blueprint-authority.section.design-and-tender.text":
      "Drawings are registered with their discipline and revision, reviewed with comments that stay attached, issued by transmittal, and approved by the owner, so site only builds from the approved revision. Tenders are issued from that approved design. Contractors register interest, pass prequalification and submit bids whose prices are encrypted on submit; nobody, not even the owner, can read them until the committee opens them together after the deadline. The award is recorded with a written reason and a Letter of Award.",
    "blog.article.construction-project-management-platform-blueprint-authority.section.contract-and-site.title":
      "Contract signed on the exact version, site recorded from the slab",
    "blog.article.construction-project-management-platform-blueprint-authority.section.contract-and-site.text":
      "The accepted award becomes the contract and the priced BOQ becomes its list of work. Each party signs the same version in the app, the contractor's Primavera P6 programme is imported for weekly progress, and all three parties sign off the site handover. On site, engineers use a phone to raise inspection requests with photos and voice notes, close non-conformance reports, and file daily reports, which the office sees the moment they are sent.",
    "blog.article.construction-project-management-platform-blueprint-authority.section.payment-and-trust.title":
      "Paid against approved work, with a record nobody can rewrite",
    "blog.article.construction-project-management-platform-blueprint-authority.section.payment-and-trust.text":
      "A payment claim can only draw on quantities from approved inspections. The quantity surveyor and resident engineer certify or reduce each line with a reason, the owner approves the net amount and due date, and the contractor confirms receipt. Every action lands in an activity log that nobody can edit or delete, and roles keep the owner's budget and other bidders' prices private, so trust comes from the record instead of from chasing paper.",
    "blog.article.multi-vendor-delivery-platform-wikifood.title":
      "Building a multi-vendor commerce and delivery backend: the WikiFood story",
    "blog.article.multi-vendor-delivery-platform-wikifood.deck":
      "How one Laravel backend runs a multi-vendor web store and three mobile apps for vendors, customers, and delivery teams across food, grocery, pharmacy, and parcels.",
    "blog.article.multi-vendor-delivery-platform-wikifood.topic": "Project stories",
    "blog.article.multi-vendor-delivery-platform-wikifood.readTime": "5 min read",
    "blog.article.multi-vendor-delivery-platform-wikifood.publishedAt": "December 2026",
    "blog.article.multi-vendor-delivery-platform-wikifood.audience":
      "Marketplace founders, operations and product teams",
    "blog.article.multi-vendor-delivery-platform-wikifood.question":
      "How do you keep orders, stock, vendors, and drivers consistent across four apps?",
    "blog.article.multi-vendor-delivery-platform-wikifood.signal.0.label": "Apps",
    "blog.article.multi-vendor-delivery-platform-wikifood.signal.0.value": "Web and 3 mobile",
    "blog.article.multi-vendor-delivery-platform-wikifood.signal.1.label": "Core",
    "blog.article.multi-vendor-delivery-platform-wikifood.signal.1.value": "Laravel 10 API",
    "blog.article.multi-vendor-delivery-platform-wikifood.signal.2.label": "Scope",
    "blog.article.multi-vendor-delivery-platform-wikifood.signal.2.value": "Orders to payouts",
    "blog.article.multi-vendor-delivery-platform-wikifood.section.the-platform.title":
      "One platform for many kinds of orders",
    "blog.article.multi-vendor-delivery-platform-wikifood.section.the-platform.text":
      "WikiFood is a multi-vendor commerce and delivery platform for food, grocery, pharmacy, e-commerce, and parcel operations. Customers order from a web store or the customer app, vendors manage their catalog and orders in a vendor app, and drivers handle deliveries in a delivery app. All of it depends on one backend that keeps the records consistent.",
    "blog.article.multi-vendor-delivery-platform-wikifood.section.orders-and-stock.title":
      "Orders, sub-orders, and stock that stay in step",
    "blog.article.multi-vendor-delivery-platform-wikifood.section.orders-and-stock.text":
      "A single customer order can involve several vendors, so we built parent and sub-order tracking with accurate parent totals, cancellation APIs that restore stock, and stock-safe order placement. Admin and vendor POS flows support item-level discounts, purchase-price validation, and tax recalculation, so in-store and online sales follow the same rules.",
    "blog.article.multi-vendor-delivery-platform-wikifood.section.catalog-and-imports.title":
      "Catalog tools that handle real volume",
    "blog.article.multi-vendor-delivery-platform-wikifood.section.catalog-and-imports.text":
      "Vendors bring large catalogs, so we built Excel and partner import tools with column mapping, editable previews, create-or-update detection, stock unit conversion, and warehouse-aware validation. Catalog management covers variations, add-ons, suppliers, units, brands, galleries, bulk actions, and product approval before items go live.",
    "blog.article.multi-vendor-delivery-platform-wikifood.section.payments-and-growth.title":
      "Payments, promotions, and payouts",
    "blog.article.multi-vendor-delivery-platform-wikifood.section.payments-and-growth.text":
      "The platform integrates a wide set of payment gateways, including Stripe, PayPal, Paymob, and Paytabs, alongside wallets, loyalty points, and vendor disbursements. Promotion tools cover campaigns, flash sales, cashback, coupons, banners, and paid placement for stores, categories, and items. Role and module permissions, activity logs, and tax reports keep the operation controlled as it grows.",
    "blog.article.online-printing-delivery-platform-printout.title":
      "An online printing and delivery platform: how we built the Printout backend",
    "blog.article.online-printing-delivery-platform-printout.deck":
      "Custom print ordering with live pricing, PDF validation, Paymob payments, vendor production, and delivery tracking, all served by one Laravel REST API.",
    "blog.article.online-printing-delivery-platform-printout.topic": "Project stories",
    "blog.article.online-printing-delivery-platform-printout.readTime": "5 min read",
    "blog.article.online-printing-delivery-platform-printout.publishedAt": "December 2026",
    "blog.article.online-printing-delivery-platform-printout.audience":
      "Founders of on-demand service platforms, product and engineering leads",
    "blog.article.online-printing-delivery-platform-printout.question":
      "How do you price and produce a custom print order that a customer uploads from their phone?",
    "blog.article.online-printing-delivery-platform-printout.signal.0.label": "Users",
    "blog.article.online-printing-delivery-platform-printout.signal.0.value": "4 app modules",
    "blog.article.online-printing-delivery-platform-printout.signal.1.label": "Pricing",
    "blog.article.online-printing-delivery-platform-printout.signal.1.value": "Dynamic per job",
    "blog.article.online-printing-delivery-platform-printout.signal.2.label": "Outcome",
    "blog.article.online-printing-delivery-platform-printout.signal.2.value": "Tracked delivery",
    "blog.article.online-printing-delivery-platform-printout.section.the-platform.title":
      "Four users, one order",
    "blog.article.online-printing-delivery-platform-printout.section.the-platform.text":
      "Printout is an online printing and delivery platform. A customer uploads a document or design, a vendor prints it, and a driver delivers it, while admins watch the whole operation. We built the REST APIs for the client app, admin dashboard, vendor portal, and delivery app, with separate authentication for each role, OTP verification, social login, and push notification tokens.",
    "blog.article.online-printing-delivery-platform-printout.section.pricing-and-files.title":
      "Pricing custom jobs and handling uploaded files",
    "blog.article.online-printing-delivery-platform-printout.section.pricing-and-files.text":
      "Print orders are rarely standard. The backend prices documents, banners, PDFs, and images by paper type, size, quantity, page count, selected page ranges, banner dimensions, and materials. Uploaded PDFs are validated with page-count and file-size limits and converted to previews in a memory-safe way, and files can also come from Google Drive links. Guests can check out without an account.",
    "blog.article.online-printing-delivery-platform-printout.section.payments-and-lifecycle.title":
      "Payments and the order lifecycle",
    "blog.article.online-printing-delivery-platform-printout.section.payments-and-lifecycle.text":
      "Payments run through Paymob payment intentions, with cash and deposit options, coupons, and accurate totals. Each order moves through creation, vendor assignment, production updates, delivery assignment, and customer review, so everyone can see where a job is and who owns the next step.",
    "blog.article.online-printing-delivery-platform-printout.section.delivery-and-reporting.title":
      "Delivery operations and reporting",
    "blog.article.online-printing-delivery-platform-printout.section.delivery-and-reporting.text":
      "Drivers accept orders, update their location, confirm arrival, and report unreachable customers, and the system calculates their wallet balances. Real-time chat, Firebase notifications, loyalty points, referrals, and vouchers support customers, while admin reports cover production, revenue, cost, profit margin, and delivery timing. Unit tests cover the PDF validation and upload limits that the business depends on.",
    "blog.article.ai-event-photography-platform-taggz.title":
      "AI face matching for event photos: building the Taggz platform",
    "blog.article.ai-event-photography-platform-taggz.deck":
      "A Laravel API, a Next.js dashboard, and an App Store app that let attendees find every event photo they appear in, with large-scale uploads, subscriptions, and moderation.",
    "blog.article.ai-event-photography-platform-taggz.topic": "Project stories",
    "blog.article.ai-event-photography-platform-taggz.readTime": "5 min read",
    "blog.article.ai-event-photography-platform-taggz.publishedAt": "December 2026",
    "blog.article.ai-event-photography-platform-taggz.audience":
      "Product founders, event and photography businesses",
    "blog.article.ai-event-photography-platform-taggz.question":
      "How do thousands of event photos reach the right attendees automatically?",
    "blog.article.ai-event-photography-platform-taggz.signal.0.label": "Core",
    "blog.article.ai-event-photography-platform-taggz.signal.0.value": "AI face matching",
    "blog.article.ai-event-photography-platform-taggz.signal.1.label": "Uploads",
    "blog.article.ai-event-photography-platform-taggz.signal.1.value": "Resumable, at scale",
    "blog.article.ai-event-photography-platform-taggz.signal.2.label": "Apps",
    "blog.article.ai-event-photography-platform-taggz.signal.2.value": "API, dashboard, iOS",
    "blog.article.ai-event-photography-platform-taggz.section.the-product.title": "What Taggz does",
    "blog.article.ai-event-photography-platform-taggz.section.the-product.text":
      "Taggz is an AI-powered event photography and photo-sharing platform. Hosts create public or private events, invite co-hosts and moderators, and let attendees join by QR code or event code. Attendees enroll their face once, and the platform matches them to the photos they appear in, including photos uploaded before they joined.",
    "blog.article.ai-event-photography-platform-taggz.section.uploads-at-scale.title":
      "Uploads built for event volume",
    "blog.article.ai-event-photography-platform-taggz.section.uploads-at-scale.text":
      "An event can produce thousands of photos at once, so the backend supports direct, batch, multipart, ZIP, and resumable tus uploads to S3-compatible storage, with folders, favorites, share links, reports, and download tracking. The dashboard shows upload progress, retries failed files, and gives moderators approval and rejection queues.",
    "blog.article.ai-event-photography-platform-taggz.section.roles-and-billing.title":
      "Roles, packages, and billing",
    "blog.article.ai-event-photography-platform-taggz.section.roles-and-billing.text":
      "Event ownership, hosts, co-hosts, moderators, invitations, ownership transfer, and attendee check-in are all modeled as roles with permissions. Monetization covers event packages, subscription tiers, upgrade requests, recurring billing, download entitlements, Stripe and Paymob payments with webhooks, receipts, refunds, and billing history.",
    "blog.article.ai-event-photography-platform-taggz.section.dashboard-and-ops.title":
      "A dashboard for hosts and admins",
    "blog.article.ai-event-photography-platform-taggz.section.dashboard-and-ops.text":
      "The Next.js dashboard, protected by NextAuth and role guards, covers event creation through completion, photo management with a lightbox, member management, pricing rules, revenue and event analytics, audit logs, and payment transactions. Admins can ban users, flag and archive events, and receive Telegram notifications, and the backend ships with Docker deployment files and automated feature tests.",
    "blog.article.horse-riding-booking-app-egypt-jawad.title":
      "A booking marketplace app for horse riding in Egypt: the JAWAD story",
    "blog.article.horse-riding-booking-app-egypt-jawad.deck":
      "A bilingual React Native app for iOS and Android that connects riders with stables, horses, events, riding schools, and photographers, with role-based tools for each business.",
    "blog.article.horse-riding-booking-app-egypt-jawad.topic": "Project stories",
    "blog.article.horse-riding-booking-app-egypt-jawad.readTime": "5 min read",
    "blog.article.horse-riding-booking-app-egypt-jawad.publishedAt": "December 2026",
    "blog.article.horse-riding-booking-app-egypt-jawad.audience":
      "Marketplace founders, tourism and leisure businesses",
    "blog.article.horse-riding-booking-app-egypt-jawad.question":
      "How do you let riders book stables, events, and photographers in one checkout?",
    "blog.article.horse-riding-booking-app-egypt-jawad.signal.0.label": "Platforms",
    "blog.article.horse-riding-booking-app-egypt-jawad.signal.0.value": "iOS and Android",
    "blog.article.horse-riding-booking-app-egypt-jawad.signal.1.label": "Roles",
    "blog.article.horse-riding-booking-app-egypt-jawad.signal.1.value": "4 user types",
    "blog.article.horse-riding-booking-app-egypt-jawad.signal.2.label": "Language",
    "blog.article.horse-riding-booking-app-egypt-jawad.signal.2.value": "Arabic and English",
    "blog.article.horse-riding-booking-app-egypt-jawad.section.the-marketplace.title":
      "A marketplace for the whole riding experience",
    "blog.article.horse-riding-booking-app-egypt-jawad.section.the-marketplace.text":
      "JAWAD brings the pieces of a horse riding outing into one app: stables and their horses, events, riding schools, and photographers who capture the session. Riders can browse as guests, save favorite horses, and book any of these through the same flow, then find everything again in their booking history.",
    "blog.article.horse-riding-booking-app-egypt-jawad.section.booking-and-checkout.title":
      "Booking and checkout",
    "blog.article.horse-riding-booking-app-egypt-jawad.section.booking-and-checkout.text":
      "Bookings for horses, events, and photo sessions share a cart, coupons, a step-by-step checkout, and online payment through a payment page inside the app. Riders can check a booking's status and request refunds, and deep links take them straight to a booking or a horse's details from a notification or message.",
    "blog.article.horse-riding-booking-app-egypt-jawad.section.business-tools.title":
      "Tools for stables, schools, and photographers",
    "blog.article.horse-riding-booking-app-egypt-jawad.section.business-tools.text":
      "The app supports four roles, clients, stable owners, photographers, and schools, each with its own navigation and dashboard. Businesses complete their profiles, add and edit horses and services, upload images, manage bookings, and control their visibility, so the marketplace stays current without manual work from an admin team.",
    "blog.article.horse-riding-booking-app-egypt-jawad.section.bilingual-native.title":
      "Bilingual and ready for the stores",
    "blog.article.horse-riding-booking-app-egypt-jawad.section.bilingual-native.text":
      "The app is fully bilingual in Arabic and English with right-to-left layouts and switching languages inside the app. Sign-in includes OTP, Apple, and Google options, and Firebase handles push notifications. We prepared native builds for both stores, including deep links, URL schemes, and the App Store review journey.",
    "blog.article.ecommerce-logistics-backend-elnasser.title":
      "An e-commerce and logistics backend for a retail group: the Elnasser engine",
    "blog.article.ecommerce-logistics-backend-elnasser.deck":
      "How a Laravel backend serves a storefront and three mobile apps with unlimited category depth, a delivery fee engine, driver payroll, loyalty tiers, and phone OTP sign-in.",
    "blog.article.ecommerce-logistics-backend-elnasser.topic": "Project stories",
    "blog.article.ecommerce-logistics-backend-elnasser.readTime": "5 min read",
    "blog.article.ecommerce-logistics-backend-elnasser.publishedAt": "December 2026",
    "blog.article.ecommerce-logistics-backend-elnasser.audience":
      "Retail and logistics leaders, CTOs",
    "blog.article.ecommerce-logistics-backend-elnasser.question":
      "What does a retail backend need when delivery, loyalty, and a deep catalog all run together?",
    "blog.article.ecommerce-logistics-backend-elnasser.signal.0.label": "Apps",
    "blog.article.ecommerce-logistics-backend-elnasser.signal.0.value": "Web and 3 mobile",
    "blog.article.ecommerce-logistics-backend-elnasser.signal.1.label": "Logistics",
    "blog.article.ecommerce-logistics-backend-elnasser.signal.1.value": "Fees and payroll",
    "blog.article.ecommerce-logistics-backend-elnasser.signal.2.label": "Catalog",
    "blog.article.ecommerce-logistics-backend-elnasser.signal.2.value": "Unlimited depth",
    "blog.article.ecommerce-logistics-backend-elnasser.section.the-system.title":
      "One backend behind four storefronts",
    "blog.article.ecommerce-logistics-backend-elnasser.section.the-system.text":
      "Elnasser's backend powers an e-commerce website and three distinct mobile apps for users, vendors, and delivery. The API layer separates clients through strict headers, uses bearer tokens with OTP, and exports Postman collections automatically through custom commands, so every app team works against a documented contract.",
    "blog.article.ecommerce-logistics-backend-elnasser.section.catalog-depth.title":
      "A catalog with no depth limit",
    "blog.article.ecommerce-logistics-backend-elnasser.section.catalog-depth.text":
      "Retail catalogs outgrow two levels of categories quickly. We replaced fixed nested loops with infinite-depth traversal using recursive SQL queries, cached the tree with version-based invalidation, and returned nested JSON to the apps at controlled depths. Admin-defined category groups drive storefront carousels, and bulk deletes of whole category trees run safely in background queues.",
    "blog.article.ecommerce-logistics-backend-elnasser.section.delivery-engine.title":
      "Delivery fees and driver payroll",
    "blog.article.ecommerce-logistics-backend-elnasser.section.delivery-engine.text":
      "The delivery fee API estimates cost from distance, volumetric weight, and vehicle type before checkout. Internal drivers earn a monthly salary plus task commissions while freelancers earn dynamic commissions, and dedicated reports show delivery and payment performance. We also fixed order visibility for deliveries that do not need a vehicle.",
    "blog.article.ecommerce-logistics-backend-elnasser.section.loyalty-and-ops.title":
      "Loyalty, checkout, and operations",
    "blog.article.ecommerce-logistics-backend-elnasser.section.loyalty-and-ops.text":
      "Customers move through Bronze, Silver, and Gold tiers, and a checkout summary engine previews coupons and loyalty points live, validated by PHPUnit tests. Phone sign-in uses a three-state OTP flow that never issues tokens early. On the operations side, we tuned Nginx for large uploads and built a streaming deployment method to move 1.2 GB of product images to the servers reliably.",
    "blog.article.retail-brand-storefront-alnasser.title":
      "A fast bilingual storefront for a retail brand with 52 branches: Al Nasser",
    "blog.article.retail-brand-storefront-alnasser.deck":
      "How we built Al Nasser's React storefront for Egypt and Kuwait with Arabic and English, WebGL visuals, and a perfect Lighthouse performance and SEO score.",
    "blog.article.retail-brand-storefront-alnasser.topic": "Project stories",
    "blog.article.retail-brand-storefront-alnasser.readTime": "5 min read",
    "blog.article.retail-brand-storefront-alnasser.publishedAt": "December 2026",
    "blog.article.retail-brand-storefront-alnasser.audience":
      "Retail and marketing leaders, brand owners",
    "blog.article.retail-brand-storefront-alnasser.question":
      "Can a brand site be visually rich and still load instantly on a phone?",
    "blog.article.retail-brand-storefront-alnasser.signal.0.label": "Reach",
    "blog.article.retail-brand-storefront-alnasser.signal.0.value": "52+ branches",
    "blog.article.retail-brand-storefront-alnasser.signal.1.label": "Score",
    "blog.article.retail-brand-storefront-alnasser.signal.1.value": "Lighthouse 100",
    "blog.article.retail-brand-storefront-alnasser.signal.2.label": "Language",
    "blog.article.retail-brand-storefront-alnasser.signal.2.value": "Arabic and English",
    "blog.article.retail-brand-storefront-alnasser.section.the-brand.title":
      "A storefront for a large regional brand",
    "blog.article.retail-brand-storefront-alnasser.section.the-brand.text":
      "Al Nasser is a retail brand with more than 52 branches in Egypt and Kuwait and over two million followers across platforms. Its new site had to tell the brand story and convert visitors, and it is the first phase of a larger ecosystem that will add a full e-commerce module, a management dashboard, and mobile apps.",
    "blog.article.retail-brand-storefront-alnasser.section.performance-first.title":
      "Performance as a requirement",
    "blog.article.retail-brand-storefront-alnasser.section.performance-first.text":
      "We built the front end from scratch with React 18, TypeScript, and Vite, and treated speed as a feature. Below-the-fold sections load through code splitting and Suspense, components avoid unnecessary re-rendering, and assets are optimized. We chose the lightweight AOS library for scroll animations instead of a heavier animation framework to protect the bundle size and frame rate.",
    "blog.article.retail-brand-storefront-alnasser.section.visuals-without-cost.title":
      "Rich visuals without slowing the page",
    "blog.article.retail-brand-storefront-alnasser.section.visuals-without-cost.text":
      "A custom Three.js background gives the site depth, but its WebGL context loads only after the main content, so the largest content paints quickly. A small theme hook follows the visitor's system light or dark preference, and the result scores 100 for performance and SEO in Google Lighthouse.",
    "blog.article.retail-brand-storefront-alnasser.section.bilingual-gcc.title":
      "Built for Arabic and English audiences",
    "blog.article.retail-brand-storefront-alnasser.section.bilingual-gcc.text":
      "The site is fully localized in Arabic and English with right-to-left layouts, which matters for a brand serving both Egypt and Kuwait. This foundation means the coming e-commerce and app phases can reuse the same design system, content, and language support.",
    "blog.article.ugc-influencer-marketplace-igc.title":
      "A two-sided marketplace for brands and UGC creators: building IGC",
    "blog.article.ugc-influencer-marketplace-igc.deck":
      "How IGC connects brands with influencers and UGC creators through dual onboarding, a searchable marketplace, real-time messaging, secure checkout, and ROI analytics.",
    "blog.article.ugc-influencer-marketplace-igc.topic": "Project stories",
    "blog.article.ugc-influencer-marketplace-igc.readTime": "5 min read",
    "blog.article.ugc-influencer-marketplace-igc.publishedAt": "December 2026",
    "blog.article.ugc-influencer-marketplace-igc.audience":
      "Marketing leaders, marketplace and agency founders",
    "blog.article.ugc-influencer-marketplace-igc.question":
      "How do brands find the right creators and measure what a campaign returned?",
    "blog.article.ugc-influencer-marketplace-igc.signal.0.label": "Sides",
    "blog.article.ugc-influencer-marketplace-igc.signal.0.value": "Brands and creators",
    "blog.article.ugc-influencer-marketplace-igc.signal.1.label": "Measure",
    "blog.article.ugc-influencer-marketplace-igc.signal.1.value": "ROI analytics",
    "blog.article.ugc-influencer-marketplace-igc.signal.2.label": "Stack",
    "blog.article.ugc-influencer-marketplace-igc.signal.2.value": "React Router v7",
    "blog.article.ugc-influencer-marketplace-igc.section.the-marketplace.title":
      "Two audiences, one marketplace",
    "blog.article.ugc-influencer-marketplace-igc.section.the-marketplace.text":
      "IGC bridges brands that need content and the creators and influencers who make it. Each side has its own onboarding flow with OTP verification, so brands and creators see the tools that fit their role from the first screen. We transformed the Figma designs into a responsive, type-safe front end and integrated every API endpoint.",
    "blog.article.ugc-influencer-marketplace-igc.section.discovery-and-messaging.title":
      "Discovery and conversation",
    "blog.article.ugc-influencer-marketplace-igc.section.discovery-and-messaging.text":
      "Brands search the creator marketplace with detailed filters and message creators in real time inside the platform. Keeping discovery and conversation in one place means a brief, its negotiation, and the agreed work stay connected rather than scattered across email and chat apps.",
    "blog.article.ugc-influencer-marketplace-igc.section.orders-and-roi.title":
      "Orders, payments, and return on investment",
    "blog.article.ugc-influencer-marketplace-igc.section.orders-and-roi.text":
      "Once a brand and creator agree, a secure checkout and order management flow tracks the work. Custom ROI calculators and performance charts help brands judge whether a campaign paid off, which is the question marketing teams have to answer to keep investing in creator content.",
    "blog.article.ugc-influencer-marketplace-igc.section.architecture.title":
      "Architecture for speed and search",
    "blog.article.ugc-influencer-marketplace-igc.section.architecture.text":
      "We built IGC on React Router v7, formerly Remix, for server rendering that improves search visibility and first paint. Zustand and React contexts handle complex workflows without heavy state libraries, Formik and Yup validate the long onboarding forms, and Framer Motion adds micro-animations without hurting responsiveness.",
    "blog.article.contracting-company-website-saudi-medad-alqemam.title":
      "A corporate website for a Saudi contracting company: Medad Al Qemam",
    "blog.article.contracting-company-website-saudi-medad-alqemam.deck":
      "How we built an interactive, bilingual corporate platform with Three.js and GSAP for a contracting company presenting civil engineering and infrastructure work in Saudi Arabia.",
    "blog.article.contracting-company-website-saudi-medad-alqemam.topic": "Project stories",
    "blog.article.contracting-company-website-saudi-medad-alqemam.readTime": "5 min read",
    "blog.article.contracting-company-website-saudi-medad-alqemam.publishedAt": "December 2026",
    "blog.article.contracting-company-website-saudi-medad-alqemam.audience":
      "Construction and contracting companies, marketing leads in Saudi Arabia",
    "blog.article.contracting-company-website-saudi-medad-alqemam.question":
      "How does a contracting company show the scale of its work online without a slow site?",
    "blog.article.contracting-company-website-saudi-medad-alqemam.signal.0.label": "Market",
    "blog.article.contracting-company-website-saudi-medad-alqemam.signal.0.value": "Saudi Arabia",
    "blog.article.contracting-company-website-saudi-medad-alqemam.signal.1.label": "Visuals",
    "blog.article.contracting-company-website-saudi-medad-alqemam.signal.1.value":
      "Three.js and GSAP",
    "blog.article.contracting-company-website-saudi-medad-alqemam.signal.2.label": "Language",
    "blog.article.contracting-company-website-saudi-medad-alqemam.signal.2.value":
      "Arabic and English",
    "blog.article.contracting-company-website-saudi-medad-alqemam.section.the-client.title":
      "Presenting large-scale engineering work",
    "blog.article.contracting-company-website-saudi-medad-alqemam.section.the-client.text":
      "Medad Al Qemam is a contracting company in Saudi Arabia that delivers civil engineering and large infrastructure projects. Its audience is clients and partners evaluating who can take on major work, and the site reflects the company's alignment with Saudi Vision 2030. The website needed to feel as substantial as the projects it presents.",
    "blog.article.contracting-company-website-saudi-medad-alqemam.section.immersive-visuals.title":
      "Immersive visuals with purpose",
    "blog.article.contracting-company-website-saudi-medad-alqemam.section.immersive-visuals.text":
      "We built custom WebGL hero sections with Three.js for a strong first impression, and used GSAP for scroll-based reveals that guide visitors through capabilities and projects. The animations support the content rather than compete with it, so visitors still find services and contact details quickly.",
    "blog.article.contracting-company-website-saudi-medad-alqemam.section.bilingual-saudi.title":
      "Arabic first for the Saudi market",
    "blog.article.contracting-company-website-saudi-medad-alqemam.section.bilingual-saudi.text":
      "Language switching is built in with i18next, with full right-to-left layouts for Arabic. For a Saudi business, the Arabic experience cannot be an afterthought, so layouts, typography, and animations were designed to work in both directions.",
    "blog.article.contracting-company-website-saudi-medad-alqemam.section.fast-delivery.title":
      "Fast despite the 3D",
    "blog.article.contracting-company-website-saudi-medad-alqemam.section.fast-delivery.text":
      "Vite bundling, lazy loading, and asset optimization keep production builds small and pages responsive. Supabase supports the site's data needs. The result is a premium corporate presence that stays quick on mobile networks, which is where many decision makers first see it.",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.title":
      "Augmented reality menus in the browser: building the AR Dish & 3D Model Visualizer",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.deck":
      "A web app that shows dishes, furniture, and anatomy as interactive 3D models and places them in the real world with AR on iPhone and Android, with no app to install.",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.topic": "Project stories",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.readTime": "5 min read",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.publishedAt": "December 2026",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.audience":
      "Restaurants, furniture retailers, and brands exploring AR",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.question":
      "Can customers see a dish or product in 3D and AR without downloading an app?",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.signal.0.label": "Platform",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.signal.0.value": "Web, no install",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.signal.1.label": "AR",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.signal.1.value": "iOS and Android",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.signal.2.label": "Score",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.signal.2.value": "Lighthouse 100",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.section.the-idea.title": "3D and AR without an app",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.section.the-idea.text":
      "Restaurants and retailers want customers to see a dish or product before they order, but few customers will install an app to do it. This project delivers interactive 3D models and augmented reality directly from a web page, so a QR code on a table or a link in a message is enough.",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.section.how-it-works.title": "How the viewer works",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.section.how-it-works.text":
      "Google's model-viewer component lets visitors rotate, zoom, and pan each model and play its animations. For AR, the app hands iPhones a USDZ file for AR Quick Look and Android phones a GLB file for Scene Viewer. Lighting exposure and shadows were tuned so models blend realistically into real rooms and tables.",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.section.catalog.title":
      "A catalog that is easy to update",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.section.catalog.text":
      "Products, descriptions, and nutritional facts come from a typed catalog, so adding a dish or item means adding data rather than building a new page. The same viewer serves food, furniture, and anatomy models, which shows how one build can support several industries.",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.section.performance.title": "Fast enough for a menu",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.section.performance.text":
      "3D assets are heavy by nature, so we optimized the GLB, USDZ, and image files and bridged the web component cleanly into React. The site reaches a perfect 100 score in Google Lighthouse, which matters when a customer opens it on a phone at the table.",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.title":
      "Modernizing a global real estate platform's legacy backend: our work on Kemedar",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.deck":
      "How our backend work helped Kemedar move years of entangled Laravel code toward clean microservice boundaries, with MongoDB, an API gateway, and a 40% faster response time.",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.topic": "Project stories",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.readTime": "5 min read",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.publishedAt": "December 2026",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.audience":
      "CTOs and engineering leads with aging codebases",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.question":
      "How do you modernize a large legacy codebase without breaking the product people use?",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.signal.0.label": "Platform",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.signal.0.value":
      "Global real estate",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.signal.1.label": "Work",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.signal.1.value": "Legacy refactor",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.signal.2.label": "Result",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.signal.2.value":
      "40% faster responses",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.section.the-platform.title":
      "A real estate platform built on trust",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.section.the-platform.text":
      "Kemedar was created to make buying and renting property safer after its founder's experience with a fraudulent agent, and grew into a global platform that removes borders and language barriers from real estate. Its ecosystem includes Kemetro, Kemmeta, and Kemedar Academy, built over more than five years.",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.section.our-role.title":
      "Our role in a large team",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.section.our-role.text":
      "We worked as backend developers inside Kemedar's large engineering team, focused on the Laravel side. The mission was modernization: take code that had grown over five years, separate the tangled parts, and leave the team with a codebase it could change safely.",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.section.the-refactor.title":
      "Refactoring without stopping the product",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.section.the-refactor.text":
      "Heavily entangled sections made the system hard to edit or scale without breaking features. We dissected the critical bottlenecks, moved logic behind clear microservice-oriented boundaries, and optimized how data moves between the Laravel core and MongoDB. This reduced technical debt and made the architecture more stable and maintainable for everyone working on it.",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.section.the-architecture.title":
      "The resulting architecture",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.section.the-architecture.text":
      "The platform runs on microservices for scalability, MongoDB for large and complex property data, an API gateway with JWT authentication, and containerized deployment with Docker and Nginx. Together these changes delivered a 40% improvement in overall response times.",
    "blog.article.sports-fan-community-platform-fanzvar.title":
      "A community platform for football fans: competitions, reels, and live chat on Fanzvar",
    "blog.article.sports-fan-community-platform-fanzvar.deck":
      "How we built Fanzvar's competitions module, reels, real-time chat, secure APIs, and a full Filament admin panel for a multilingual sports fan platform.",
    "blog.article.sports-fan-community-platform-fanzvar.topic": "Project stories",
    "blog.article.sports-fan-community-platform-fanzvar.readTime": "5 min read",
    "blog.article.sports-fan-community-platform-fanzvar.publishedAt": "December 2026",
    "blog.article.sports-fan-community-platform-fanzvar.audience":
      "Community and media founders, sports organizations",
    "blog.article.sports-fan-community-platform-fanzvar.question":
      "What does a fan platform need to keep a multilingual community active in real time?",
    "blog.article.sports-fan-community-platform-fanzvar.signal.0.label": "Audience",
    "blog.article.sports-fan-community-platform-fanzvar.signal.0.value": "Football fans",
    "blog.article.sports-fan-community-platform-fanzvar.signal.1.label": "Real time",
    "blog.article.sports-fan-community-platform-fanzvar.signal.1.value": "Laravel Reverb",
    "blog.article.sports-fan-community-platform-fanzvar.signal.2.label": "Admin",
    "blog.article.sports-fan-community-platform-fanzvar.signal.2.value": "Filament",
    "blog.article.sports-fan-community-platform-fanzvar.section.the-platform.title":
      "A home for fans",
    "blog.article.sports-fan-community-platform-fanzvar.section.the-platform.text":
      "Fanzvar is a platform for local, regional, and global sports fans, with a particular focus on football supporters from different clubs and nations. It combines social features, entertainment, and services in one place, with a Flutter app on top of a Laravel backend.",
    "blog.article.sports-fan-community-platform-fanzvar.section.what-we-built.title":
      "Competitions, reels, and chat",
    "blog.article.sports-fan-community-platform-fanzvar.section.what-we-built.text":
      "We developed the core features that keep fans returning: a competitions module, reels for sharing short media, and a real-time chat system. Chat and notifications run on Laravel Reverb and WebSockets so messages arrive instantly across regions, and both users and admins receive notifications for the events that matter to them.",
    "blog.article.sports-fan-community-platform-fanzvar.section.admin-and-security.title":
      "Admin control and secure APIs",
    "blog.article.sports-fan-community-platform-fanzvar.section.admin-and-security.text":
      "We built the complete admin panel in Filament so the team can manage content, users, and features without developer help, and secured API access with JWT authentication for the mobile app.",
    "blog.article.sports-fan-community-platform-fanzvar.section.multilingual.title":
      "Multilingual without confusion",
    "blog.article.sports-fan-community-platform-fanzvar.section.multilingual.text":
      "Fanzvar's content is available in Arabic, Hebrew, and English. Keeping that intuitive was a major challenge, so we built dynamic language switching with localization across both the user-facing app and the admin panel, and standardized time handling based on user location and server time.",
    "blog.article.contractor-consultant-management-system-kenz.title":
      "A management system for contractors and consultants: how we built Kenz",
    "blog.article.contractor-consultant-management-system-kenz.deck":
      "Teams, projects, real-time chat, tickets, GPS attendance, and debt tracking in one multilingual Laravel and Filament system for contracting operations.",
    "blog.article.contractor-consultant-management-system-kenz.topic": "Project stories",
    "blog.article.contractor-consultant-management-system-kenz.readTime": "5 min read",
    "blog.article.contractor-consultant-management-system-kenz.publishedAt": "December 2026",
    "blog.article.contractor-consultant-management-system-kenz.audience":
      "Contractors, consultants, and project managers",
    "blog.article.contractor-consultant-management-system-kenz.question":
      "How do contracting teams keep people, projects, attendance, and money in one place?",
    "blog.article.contractor-consultant-management-system-kenz.signal.0.label": "Users",
    "blog.article.contractor-consultant-management-system-kenz.signal.0.value": "Multi-role",
    "blog.article.contractor-consultant-management-system-kenz.signal.1.label": "Field",
    "blog.article.contractor-consultant-management-system-kenz.signal.1.value": "GPS attendance",
    "blog.article.contractor-consultant-management-system-kenz.signal.2.label": "Language",
    "blog.article.contractor-consultant-management-system-kenz.signal.2.value":
      "Arabic, Hebrew, English",
    "blog.article.contractor-consultant-management-system-kenz.section.the-problem.title":
      "Operations spread across too many tools",
    "blog.article.contractor-consultant-management-system-kenz.section.the-problem.text":
      "Contracting and consulting firms manage people on many sites, project conversations, field attendance, and money owed between parties. When those live in separate spreadsheets and chat groups, managers lose track of who is where and what is outstanding. Kenz brings them into one system built for large-scale operational control.",
    "blog.article.contractor-consultant-management-system-kenz.section.people-and-projects.title":
      "People, projects, and conversation",
    "blog.article.contractor-consultant-management-system-kenz.section.people-and-projects.text":
      "Employees are assigned roles and projects, and new users must be approved before they can log in. Each project has real-time chat built on Laravel Reverb and WebSockets, and a ticketing system captures project inquiries and issues so they are tracked to resolution instead of lost in messages.",
    "blog.article.contractor-consultant-management-system-kenz.section.attendance-and-money.title":
      "Attendance in the field and money owed",
    "blog.article.contractor-consultant-management-system-kenz.section.attendance-and-money.text":
      "Field staff check in with GPS, and shifts are managed in the system, with time handling standardized so attendance stays accurate across regions. A debt module tracks payments and balances across users and projects, giving managers a current picture of what is owed.",
    "blog.article.contractor-consultant-management-system-kenz.section.built-for-scale.title":
      "One architecture, three languages",
    "blog.article.contractor-consultant-management-system-kenz.section.built-for-scale.text":
      "We designed the complete architecture, from the database structure and user roles to the multilingual and real-time features. The admin dashboard is built with Filament and Livewire, and content and interfaces switch between Arabic, Hebrew, and English across both user and admin sections.",
    "blog.article.elearning-platform-zoom-integration-edu-chain.title":
      "An eLearning platform with live Zoom classes: building Edu Chain",
    "blog.article.elearning-platform-zoom-integration-edu-chain.deck":
      "Roles for admins, organizers, teachers, and students, a teacher panel for courses and grading, Zoom live sessions, and financial reporting in one Laravel platform.",
    "blog.article.elearning-platform-zoom-integration-edu-chain.topic": "Project stories",
    "blog.article.elearning-platform-zoom-integration-edu-chain.readTime": "5 min read",
    "blog.article.elearning-platform-zoom-integration-edu-chain.publishedAt": "December 2026",
    "blog.article.elearning-platform-zoom-integration-edu-chain.audience":
      "Education businesses, training providers, and academies",
    "blog.article.elearning-platform-zoom-integration-edu-chain.question":
      "What does an academy need to run courses, live classes, and payments in one place?",
    "blog.article.elearning-platform-zoom-integration-edu-chain.signal.0.label": "Roles",
    "blog.article.elearning-platform-zoom-integration-edu-chain.signal.0.value":
      "4 with permissions",
    "blog.article.elearning-platform-zoom-integration-edu-chain.signal.1.label": "Classes",
    "blog.article.elearning-platform-zoom-integration-edu-chain.signal.1.value":
      "Zoom live and recorded",
    "blog.article.elearning-platform-zoom-integration-edu-chain.signal.2.label": "Admin",
    "blog.article.elearning-platform-zoom-integration-edu-chain.signal.2.value":
      "Financial reports",
    "blog.article.elearning-platform-zoom-integration-edu-chain.section.the-platform.title":
      "One platform for the whole academy",
    "blog.article.elearning-platform-zoom-integration-edu-chain.section.the-platform.text":
      "Edu Chain supports the people who run and use an online academy: admins, organizers, teachers, and students, each with customizable permissions. Students get a focused experience with a dashboard, course catalog, assignments, grades, and settings, while staff work in their own panels.",
    "blog.article.elearning-platform-zoom-integration-edu-chain.section.teaching-tools.title":
      "Tools teachers actually use",
    "blog.article.elearning-platform-zoom-integration-edu-chain.section.teaching-tools.text":
      "The teacher panel lets teachers create and manage courses, track assignments, and grade submissions in one place. Keeping these tasks together reduces the spreadsheets and messaging that usually surround online teaching.",
    "blog.article.elearning-platform-zoom-integration-edu-chain.section.live-sessions.title":
      "Live classes and recorded sessions",
    "blog.article.elearning-platform-zoom-integration-edu-chain.section.live-sessions.text":
      "We integrated the Zoom API so teachers can run live sessions from the platform, and built support for uploading large recorded videos for students who learn on their own schedule.",
    "blog.article.elearning-platform-zoom-integration-edu-chain.section.admin-and-finance.title":
      "Reporting and finance for the operator",
    "blog.article.elearning-platform-zoom-integration-edu-chain.section.admin-and-finance.text":
      "Admins see reports, manage support tickets, and follow financial graphs, with performance optimized for real-time updates. The result is a platform that covers teaching, delivery, and the business side of running courses.",
    "blog.article.saudi-logistics-website-forsa.title":
      "A bilingual website for a Saudi road freight company: Forsa Logistics",
    "blog.article.saudi-logistics-website-forsa.deck":
      "How we positioned Forsa as a clear transport partner for Saudi businesses, with a request-to-delivery journey, Arabic and English, and content for every industry it serves.",
    "blog.article.saudi-logistics-website-forsa.topic": "Project stories",
    "blog.article.saudi-logistics-website-forsa.readTime": "5 min read",
    "blog.article.saudi-logistics-website-forsa.publishedAt": "December 2026",
    "blog.article.saudi-logistics-website-forsa.audience":
      "Logistics and transport companies in Saudi Arabia and the Gulf",
    "blog.article.saudi-logistics-website-forsa.question":
      "How does a freight company turn a website visit into a transport request?",
    "blog.article.saudi-logistics-website-forsa.signal.0.label": "Market",
    "blog.article.saudi-logistics-website-forsa.signal.0.value": "Saudi Arabia",
    "blog.article.saudi-logistics-website-forsa.signal.1.label": "Journey",
    "blog.article.saudi-logistics-website-forsa.signal.1.value": "Request to delivery",
    "blog.article.saudi-logistics-website-forsa.signal.2.label": "Language",
    "blog.article.saudi-logistics-website-forsa.signal.2.value": "Arabic and English",
    "blog.article.saudi-logistics-website-forsa.section.positioning.title":
      "A clear message for Saudi businesses",
    "blog.article.saudi-logistics-website-forsa.section.positioning.text":
      "Forsa connects businesses that need reliable road freight with drivers and transport companies. The site positions Forsa as a clear transport partner, with a direct message that moves visitors from understanding the service to making a request.",
    "blog.article.saudi-logistics-website-forsa.section.the-journey.title":
      "Built around the request",
    "blog.article.saudi-logistics-website-forsa.section.the-journey.text":
      "Instead of a generic company profile, the site follows the customer's real sequence: describe the move, get connected with the right driver or transport company, and coordinate delivery with less friction. Each section points to that next step.",
    "blog.article.saudi-logistics-website-forsa.section.bilingual-theme.title":
      "Arabic, English, light, and dark",
    "blog.article.saudi-logistics-website-forsa.section.bilingual-theme.text":
      "The experience is designed for Arabic and English audiences, and a theme system supports light and dark presentation while keeping Forsa's orange and navy identity consistent in both.",
    "blog.article.saudi-logistics-website-forsa.section.industries.title":
      "Content for every industry served",
    "blog.article.saudi-logistics-website-forsa.section.industries.text":
      "A flexible content system covers construction, manufacturing, retail, distribution, industrial operations, commercial teams, and suppliers, so Forsa can speak to each audience's needs and add new sectors without redesigning the site.",
    "blog.article.multi-business-group-website-inomhub.title":
      "One website for a group of companies: how we built Inomhub",
    "blog.article.multi-business-group-website-inomhub.deck":
      "A responsive, multilingual corporate site for a parent company that unites several businesses, designed, built, deployed, and hosted end to end, including email.",
    "blog.article.multi-business-group-website-inomhub.topic": "Project stories",
    "blog.article.multi-business-group-website-inomhub.readTime": "5 min read",
    "blog.article.multi-business-group-website-inomhub.publishedAt": "December 2026",
    "blog.article.multi-business-group-website-inomhub.audience":
      "Holding companies and business groups",
    "blog.article.multi-business-group-website-inomhub.question":
      "How does a group of companies present one clear brand online?",
    "blog.article.multi-business-group-website-inomhub.signal.0.label": "Client",
    "blog.article.multi-business-group-website-inomhub.signal.0.value": "Business group",
    "blog.article.multi-business-group-website-inomhub.signal.1.label": "Scope",
    "blog.article.multi-business-group-website-inomhub.signal.1.value": "Design to hosting",
    "blog.article.multi-business-group-website-inomhub.signal.2.label": "Language",
    "blog.article.multi-business-group-website-inomhub.signal.2.value": "Multilingual",
    "blog.article.multi-business-group-website-inomhub.section.the-brief.title":
      "Many businesses, one brand",
    "blog.article.multi-business-group-website-inomhub.section.the-brief.text":
      "Inomhub brings several businesses together under one unified structure. Its website had to explain the group's vision and services clearly to stakeholders, partners, and clients, and give each business a place within the larger brand.",
    "blog.article.multi-business-group-website-inomhub.section.end-to-end.title":
      "Responsible from design to deployment",
    "blog.article.multi-business-group-website-inomhub.section.end-to-end.text":
      "We owned the full project: the UI and UX design, development, deployment, and infrastructure setup, including configuring the email server. One team handling every layer meant fewer handoffs and a site that went live without gaps between design and hosting.",
    "blog.article.multi-business-group-website-inomhub.section.lightweight-build.title":
      "A lightweight, responsive build",
    "blog.article.multi-business-group-website-inomhub.section.lightweight-build.text":
      "We chose plain PHP and Bootstrap with AOS animations, which keeps the site fast, easy to host, and simple to maintain. The layout is responsive across phones, tablets, and desktops.",
    "blog.article.multi-business-group-website-inomhub.section.multilingual.title":
      "Multilingual routing done properly",
    "blog.article.multi-business-group-website-inomhub.section.multilingual.text":
      "Multiple languages were essential, so we implemented localization with proper multilingual routing on the server, alongside the email configuration, to keep the architecture clean and the deployment smooth.",
    "blog.article.ecommerce-website-design-egypt.title":
      "E-commerce website design in Egypt: plan the operation before the pages",
    "blog.article.ecommerce-website-design-egypt.deck":
      "What to decide before designing an online store in Egypt: catalog, payments and cash on delivery, delivery partners, Arabic and English content, and the back office that fulfils every order.",
    "blog.article.ecommerce-website-design-egypt.topic": "ERP",
    "blog.article.ecommerce-website-design-egypt.readTime": "8 min read",
    "blog.article.ecommerce-website-design-egypt.publishedAt": "December 2026",
    "blog.article.ecommerce-website-design-egypt.audience":
      "Founders, e-commerce and marketing leads",
    "blog.article.ecommerce-website-design-egypt.question":
      "Can every order the website accepts be fulfilled, paid, and reconciled?",
    "blog.article.ecommerce-website-design-egypt.signal.0.label": "Channel",
    "blog.article.ecommerce-website-design-egypt.signal.0.value": "Mobile first",
    "blog.article.ecommerce-website-design-egypt.signal.1.label": "Payment",
    "blog.article.ecommerce-website-design-egypt.signal.1.value": "Card and COD",
    "blog.article.ecommerce-website-design-egypt.signal.2.label": "Outcome",
    "blog.article.ecommerce-website-design-egypt.signal.2.value": "Fulfilled orders",
    "blog.article.ecommerce-website-design-egypt.section.start-with-order.title":
      "Start with the order, not the homepage",
    "blog.article.ecommerce-website-design-egypt.section.start-with-order.text":
      "A beautiful storefront that accepts orders the business cannot fulfil creates refunds, angry calls, and lost trust. Before any page is designed, write down what happens to one order: where the stock is reserved, how payment is confirmed, who packs it, which courier collects it, and when finance counts it as revenue. Every page of the website should serve that flow, from the product page that shows real availability to the confirmation message that sets an honest delivery date.",
    "blog.article.ecommerce-website-design-egypt.section.mobile-arabic.title":
      "Design for mobile and for two languages",
    "blog.article.ecommerce-website-design-egypt.section.mobile-arabic.text":
      "Most shoppers in Egypt browse and buy on their phones, so the checkout must be quick on a small screen and a slow connection. Plan Arabic and English from the start rather than translating at the end: right-to-left layouts, product names, sizes, and search all behave differently in Arabic. Keep forms short, remember returning customers, and make address entry forgiving, because delivery addresses in Egypt often rely on landmarks as much as street names.",
    "blog.article.ecommerce-website-design-egypt.section.payments-cod.title":
      "Plan payments and cash on delivery together",
    "blog.article.ecommerce-website-design-egypt.section.payments-cod.text":
      "Cards, wallets, instalment providers, and cash on delivery each confirm payment at a different moment. Cash on delivery is still a major share of orders for many Egyptian stores, so the system must track an order as unpaid until the courier settles the cash, and reconcile courier remittances against delivered orders. Decide which payment methods you will offer, how failed and partial payments are handled, and who reviews the reconciliation each day.",
    "blog.article.ecommerce-website-design-egypt.section.delivery-returns.title":
      "Connect delivery and returns before launch",
    "blog.article.ecommerce-website-design-egypt.section.delivery-returns.text":
      "Delivery is where most e-commerce promises are kept or broken. Integrate with your courier partners so shipments are created from the order, tracking flows back to the customer, and failed deliveries return to a clear status instead of disappearing. Define the returns policy in the system too: who approves a return, whether stock goes back to sale, and how the refund is paid when the original payment was cash.",
    "blog.article.ecommerce-website-design-egypt.section.back-office.title":
      "Give the team a back office, not just a storefront",
    "blog.article.ecommerce-website-design-egypt.section.back-office.text":
      "The people who run the store need screens built for their work: an order queue with clear statuses, stock adjustments with reasons, customer history, and reports finance can trust. Many stores in Egypt launch with a storefront template and then manage operations in spreadsheets and chat groups. A connected back office is what lets the business grow without adding a person for every hundred orders.",
    "blog.article.ecommerce-website-design-egypt.section.launch-measure.title":
      "Launch with measurement in place",
    "blog.article.ecommerce-website-design-egypt.section.launch-measure.text":
      "Set up analytics, search console, and order reporting before launch so you can see where shoppers drop off and which products and channels make money. Track delivery success, return rate, and cash collection alongside conversion rate, because a sale that is returned or never paid is not a sale. Then improve the site in small releases based on what the numbers and the operations team tell you.",
    "blog.article.ip-pbx-voip-phone-system-egypt.title":
      "IP-PBX and VoIP phone systems for businesses in Egypt: a practical guide",
    "blog.article.ip-pbx-voip-phone-system-egypt.deck":
      "How to plan a business phone system on an IP-PBX: extensions, branches, call routing, recording, and the link to your CRM and the rest of the operation.",
    "blog.article.ip-pbx-voip-phone-system-egypt.topic": "Telephony",
    "blog.article.ip-pbx-voip-phone-system-egypt.readTime": "7 min read",
    "blog.article.ip-pbx-voip-phone-system-egypt.publishedAt": "December 2026",
    "blog.article.ip-pbx-voip-phone-system-egypt.audience": "IT managers, operations, founders",
    "blog.article.ip-pbx-voip-phone-system-egypt.question":
      "Does every call reach the right person, and is there a record of what happened?",
    "blog.article.ip-pbx-voip-phone-system-egypt.signal.0.label": "Scope",
    "blog.article.ip-pbx-voip-phone-system-egypt.signal.0.value": "Extensions and queues",
    "blog.article.ip-pbx-voip-phone-system-egypt.signal.1.label": "Link",
    "blog.article.ip-pbx-voip-phone-system-egypt.signal.1.value": "CRM",
    "blog.article.ip-pbx-voip-phone-system-egypt.signal.2.label": "Outcome",
    "blog.article.ip-pbx-voip-phone-system-egypt.signal.2.value": "Answered calls",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.what-it-is.title":
      "What an IP-PBX actually replaces",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.what-it-is.text":
      "A traditional office switchboard ties every extension to a physical line and a box in a cupboard. An IP-PBX does the same job in software: extensions, transfers, ring groups, voicemail, call queues, an automated attendant, and recording, all running over the company network. Staff can use desk phones, softphones on their computers, or mobile apps with the same extension, and adding a new employee becomes a configuration change rather than a cabling job.",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.map-call-flows.title":
      "Map call flows before choosing hardware",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.map-call-flows.text":
      "Start with how calls should move, not with phone models. List the numbers customers call, what they should hear first, which team answers which request, what happens after hours, and when a call is escalated. A simple diagram of these flows makes it clear how many queues, ring groups, and menu options you need, and it prevents the most common complaint about new phone systems: callers bouncing between departments.",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.branches-remote.title":
      "Branches and remote staff",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.branches-remote.text":
      "One of the strongest reasons to move to an IP-PBX is connecting branches and people outside the office. Calls between branches become free internal extensions, a receptionist in one office can transfer to a specialist in another, and remote staff keep their extension on a laptop or phone. Plan the network carefully: voice needs stable bandwidth and quality-of-service settings, and branch links should be secured rather than exposed directly to the internet.",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.trunks-compliance.title":
      "Lines, trunks, and licensed providers",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.trunks-compliance.text":
      "The IP-PBX still needs a way to reach the public phone network. That is usually a SIP trunk or gateway lines from a telecom operator. In Egypt, take outside lines from a licensed provider and confirm what number types, call volumes, and international calling the contract allows. Keep your existing published numbers where possible, so customers do not have to learn a new one.",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.recording-reporting.title":
      "Recording, reporting, and quality",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.recording-reporting.text":
      "Call recording, missed-call reports, and queue statistics turn the phone system into a management tool. Decide which calls are recorded, who can listen to them, and how long recordings are kept, and tell callers when calls are recorded. Daily reports on missed calls and waiting times are often the first time a business sees how many customers could not reach it.",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.connect-crm.title":
      "Connect it to the rest of the business",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.connect-crm.text":
      "The full value appears when the phone system talks to your other systems. With CRM integration, the caller's record opens when the phone rings and the call is logged automatically. With your order or support system, agents can see open orders or tickets while they speak. Plan these integrations from the start, even if they are delivered in a second phase.",
    "blog.article.call-center-software-egypt.title":
      "Call center software in Egypt: what to check before you choose",
    "blog.article.call-center-software-egypt.deck":
      "The features that matter for inbound and outbound teams: queues and IVR, agent screens with customer history, recording, supervisor reporting, and integration with your CRM and orders.",
    "blog.article.call-center-software-egypt.topic": "Telephony",
    "blog.article.call-center-software-egypt.readTime": "7 min read",
    "blog.article.call-center-software-egypt.publishedAt": "December 2026",
    "blog.article.call-center-software-egypt.audience":
      "Customer service, sales and operations leads",
    "blog.article.call-center-software-egypt.question":
      "When a customer calls, does the agent already know who they are and what they need?",
    "blog.article.call-center-software-egypt.signal.0.label": "Queue",
    "blog.article.call-center-software-egypt.signal.0.value": "IVR routing",
    "blog.article.call-center-software-egypt.signal.1.label": "Agent",
    "blog.article.call-center-software-egypt.signal.1.value": "Customer context",
    "blog.article.call-center-software-egypt.signal.2.label": "Outcome",
    "blog.article.call-center-software-egypt.signal.2.value": "Resolved calls",
    "blog.article.call-center-software-egypt.section.inbound-outbound.title":
      "Inbound, outbound, or both",
    "blog.article.call-center-software-egypt.section.inbound-outbound.text":
      "Inbound teams answer customers who call in: support, orders, complaints, bookings. Outbound teams call customers: sales, collections, delivery confirmation, follow-up. The software needs are different. Inbound depends on queues, routing, and waiting-time control; outbound depends on call lists, dialing modes, and outcome tracking. Be clear about which work your team does today and expects to do next year before comparing products.",
    "blog.article.call-center-software-egypt.section.ivr-queues.title":
      "IVR and queues customers can get through",
    "blog.article.call-center-software-egypt.section.ivr-queues.text":
      "An IVR menu should get the caller to the right team in as few steps as possible, in Arabic and English where needed. Keep menus short, offer a way to reach a person, and route known customers directly when their number is recognized. Queue settings such as music, position announcements, callbacks, and overflow to another team decide how many callers give up before anyone answers.",
    "blog.article.call-center-software-egypt.section.agent-screen.title":
      "The agent screen is the product",
    "blog.article.call-center-software-egypt.section.agent-screen.text":
      "Agents spend their whole shift in one screen, so it decides speed and quality more than any other feature. When a call arrives, the agent should see who is calling, their recent orders or tickets, and previous conversations, without searching. After the call, a short wrap-up with an outcome and any follow-up task should be quick to complete, so records stay accurate even on a busy day.",
    "blog.article.call-center-software-egypt.section.supervision.title": "Supervision and quality",
    "blog.article.call-center-software-egypt.section.supervision.text":
      "Supervisors need a live view of waiting calls, available agents, and long calls, plus daily and weekly reports on answer rate, waiting time, and outcomes. Call recording and listening or whispering to calls support training and quality review. Agree on a few measures that reflect good service for your business, rather than tracking every number the software can produce.",
    "blog.article.call-center-software-egypt.section.channels.title":
      "Calls are one channel among several",
    "blog.article.call-center-software-egypt.section.channels.text":
      "Customers also reach businesses through live chat on the website, WhatsApp, and web calling from a page or QR code. If each channel lives in a separate tool, the same customer's story is split across them. Look for software, or an integration plan, that brings these conversations into one customer history the team can see.",
    "blog.article.call-center-software-egypt.section.pilot.title": "Pilot with one team first",
    "blog.article.call-center-software-egypt.section.pilot.text":
      "Roll out with a single team and a defined set of call types, measure the results against the old way of working for a few weeks, then expand. A pilot exposes routing mistakes, missing integrations, and training needs while they are cheap to fix, and it gives the rest of the organization a working example rather than a promise.",
    "blog.article.crm-telephony-integration.title":
      "CRM integrated with telephony: what should happen on every call",
    "blog.article.crm-telephony-integration.deck":
      "How connecting your phone system to your CRM gives agents caller context, logs every call automatically, and turns conversations into follow-up work the team can track.",
    "blog.article.crm-telephony-integration.topic": "Telephony",
    "blog.article.crm-telephony-integration.readTime": "6 min read",
    "blog.article.crm-telephony-integration.publishedAt": "December 2026",
    "blog.article.crm-telephony-integration.audience": "Sales, support and operations",
    "blog.article.crm-telephony-integration.question":
      "Is every customer conversation recorded where the team will look for it?",
    "blog.article.crm-telephony-integration.signal.0.label": "Trigger",
    "blog.article.crm-telephony-integration.signal.0.value": "Incoming call",
    "blog.article.crm-telephony-integration.signal.1.label": "Record",
    "blog.article.crm-telephony-integration.signal.1.value": "Customer file",
    "blog.article.crm-telephony-integration.signal.2.label": "Outcome",
    "blog.article.crm-telephony-integration.signal.2.value": "Owned follow-up",
    "blog.article.crm-telephony-integration.section.screen-pop.title":
      "Know who is calling before you answer",
    "blog.article.crm-telephony-integration.section.screen-pop.text":
      "When the phone system and CRM are connected, an incoming number is matched to a customer record and that record opens on the agent's screen as the phone rings. The agent can greet the customer by name and see their open orders, previous complaints, or the salesperson who owns the account. For unknown numbers, the agent can create a new lead in one step instead of writing details on paper.",
    "blog.article.crm-telephony-integration.section.auto-logging.title":
      "Log every call without asking agents to",
    "blog.article.crm-telephony-integration.section.auto-logging.text":
      "Manual call logging is the first thing to slip on a busy day. With integration, every inbound and outbound call is attached to the customer automatically, with the time, duration, agent, and recording link. Managers get a complete history, and anyone who picks up the account later can see what was said and promised.",
    "blog.article.crm-telephony-integration.section.click-to-call.title":
      "Click-to-call and outbound campaigns",
    "blog.article.crm-telephony-integration.section.click-to-call.text":
      "Click-to-call lets sales and support staff dial a customer directly from the CRM, which removes misdialed numbers and records the call against the right record. For outbound work such as renewals, collections, or delivery confirmation, the CRM can hold the call list and the phone system can work through it, with each outcome saved as the agent finishes.",
    "blog.article.crm-telephony-integration.section.outcomes.title":
      "Turn call outcomes into owned work",
    "blog.article.crm-telephony-integration.section.outcomes.text":
      "A conversation often ends with a promise: send a quotation, check a delivery, call back tomorrow. Define a short list of call outcomes and the follow-up each one creates, with an owner and a due date. This is what turns a phone system from a cost into a pipeline the team can manage, because nothing agreed on a call depends on someone's memory.",
    "blog.article.crm-telephony-integration.section.reporting.title":
      "Report on conversations, not just call counts",
    "blog.article.crm-telephony-integration.section.reporting.text":
      "Call counts and durations show activity, but combined with CRM data they show results: which campaigns lead to sales, which customers call repeatedly about the same problem, and how quickly follow-ups are completed. These reports help managers decide where to add staff, which processes cause repeat calls, and which accounts need attention.",
    "blog.article.crm-telephony-integration.section.rollout.title":
      "Roll out by team and by workflow",
    "blog.article.crm-telephony-integration.section.rollout.text":
      "Integrate one team and one or two workflows first, for example inbound support calls or outbound sales follow-ups. Confirm that numbers match records correctly, that call outcomes are being used, and that reports reflect reality, then extend to other teams. Clean customer phone numbers in the CRM before launch, since matching depends on them.",
    "blog.article.pos-inventory-system-egypt.title":
      "POS and inventory in one system: why retailers in Egypt connect them",
    "blog.article.pos-inventory-system-egypt.deck":
      "What a connected point of sale and inventory system should handle across branches: live stock, transfers, returns, cashier controls, and Egyptian e-invoice and e-receipt requirements.",
    "blog.article.pos-inventory-system-egypt.topic": "POS",
    "blog.article.pos-inventory-system-egypt.readTime": "7 min read",
    "blog.article.pos-inventory-system-egypt.publishedAt": "December 2026",
    "blog.article.pos-inventory-system-egypt.audience":
      "Retail owners, branch and finance managers",
    "blog.article.pos-inventory-system-egypt.question":
      "Does every sale update the same stock record the warehouse and finance team use?",
    "blog.article.pos-inventory-system-egypt.signal.0.label": "Scope",
    "blog.article.pos-inventory-system-egypt.signal.0.value": "Multi-branch",
    "blog.article.pos-inventory-system-egypt.signal.1.label": "Record",
    "blog.article.pos-inventory-system-egypt.signal.1.value": "One stock ledger",
    "blog.article.pos-inventory-system-egypt.signal.2.label": "Outcome",
    "blog.article.pos-inventory-system-egypt.signal.2.value": "Reconciled days",
    "blog.article.pos-inventory-system-egypt.section.one-stock-record.title":
      "One stock record across every branch",
    "blog.article.pos-inventory-system-egypt.section.one-stock-record.text":
      "When the point of sale and inventory are separate, each branch keeps its own version of the truth and the head office learns about shortages late. A connected system updates stock the moment an item is sold, returned, received, or transferred, so managers can see what is available in every branch and the online store from one screen. That single record is the base for reordering, transfers, and honest availability for customers.",
    "blog.article.pos-inventory-system-egypt.section.offline-speed.title":
      "Speed and offline operation at the counter",
    "blog.article.pos-inventory-system-egypt.section.offline-speed.text":
      "Cashiers need a screen that is fast with a barcode scanner and keyboard, handles busy hours, and keeps selling if the internet connection drops. Check how the system queues sales while offline and how it syncs them later without creating duplicate or missing stock movements. Test it at a real counter with real products before deciding.",
    "blog.article.pos-inventory-system-egypt.section.returns-exchanges.title":
      "Returns, exchanges and discounts with controls",
    "blog.article.pos-inventory-system-egypt.section.returns-exchanges.text":
      "Returns, exchanges, and manual discounts are where retail losses hide. Give each a clear rule in the system: who can approve it, whether a receipt is required, and where the returned item goes. Cashier permissions, shift opening and closing, and reports on voids and discounts by cashier protect the business without slowing honest staff down.",
    "blog.article.pos-inventory-system-egypt.section.transfers-reorder.title":
      "Transfers and reordering",
    "blog.article.pos-inventory-system-egypt.section.transfers-reorder.text":
      "With live stock across branches, the system can suggest transfers from a branch with surplus to one that is running out, and create purchase orders when total stock falls below a reorder point. Track transfers as a sent and received pair, so items in transit are never counted twice or lost between locations.",
    "blog.article.pos-inventory-system-egypt.section.tax-reconciliation.title":
      "Tax documents and end-of-day reconciliation",
    "blog.article.pos-inventory-system-egypt.section.tax-reconciliation.text":
      "Many businesses in Egypt must issue e-invoices or e-receipts through the Egyptian Tax Authority's systems, so check which applies to you and that the POS can issue and submit them. At the end of each day, the system should reconcile cash, card, and wallet payments against sales for every till and branch, and make differences visible to finance rather than hiding them in a spreadsheet.",
    "blog.article.pos-inventory-system-egypt.section.online-channel.title":
      "Bring the online store into the same system",
    "blog.article.pos-inventory-system-egypt.section.online-channel.text":
      "Retailers who also sell online need the website to draw from the same stock as the branches, or they will sell items they no longer have. Treat the online store as another branch in the system, with its own orders and fulfilment flow but the same products, prices, and stock record, so the business can offer click-and-collect and branch delivery with confidence.",
    "blog.article.back": "Back to the journal",
    "blog.article.operatingQuestion": "The operating question",
    "blog.article.signals": "Signals to watch",
    "blog.article.related": "Keep reading.",
    "blog.article.cta": "Bring the workflow to the table.",
    "blog.preferredSource": "Follow TRAFFODATA in Google",
    "blog.article.quickAnswer": "Short answer",
    "blog.article.evidence": "Sources and relevant work",
    "blog.article.warehouse-management-software-egypt.title":
      "Warehouse software in Egypt: how to choose a system operators will use",
    "blog.article.warehouse-management-software-egypt.deck":
      "A practical buying guide for teams comparing warehouse software, inventory accuracy, barcode workflows, receiving, picking, and delivery operations in Egypt.",
    "blog.article.warehouse-management-software-egypt.topic": "Warehouse",
    "blog.article.warehouse-management-software-egypt.readTime": "8 min read",
    "blog.article.warehouse-management-software-egypt.publishedAt": "September 2026",
    "blog.article.warehouse-management-software-egypt.audience": "Warehouse, logistics, commerce",
    "blog.article.warehouse-management-software-egypt.question":
      "Can the system show the next action before the order reaches the floor?",
    "blog.article.warehouse-management-software-egypt.signal.0.label": "Priority",
    "blog.article.warehouse-management-software-egypt.signal.0.value": "Traceability",
    "blog.article.warehouse-management-software-egypt.signal.1.label": "Control",
    "blog.article.warehouse-management-software-egypt.signal.1.value": "Stock truth",
    "blog.article.warehouse-management-software-egypt.signal.2.label": "Output",
    "blog.article.warehouse-management-software-egypt.signal.2.value": "Faster dispatch",
    "blog.article.warehouse-management-software-egypt.section.operating-question.title":
      "Start with the floor, not the feature list",
    "blog.article.warehouse-management-software-egypt.section.operating-question.text":
      "Warehouse management software should make the next operational decision visible: what was received, where it is stored, what is reserved, what can be picked, and what is ready to leave. Begin by mapping the moments where a supervisor currently checks a spreadsheet, calls another team, or corrects a status by hand.",
    "blog.article.warehouse-management-software-egypt.section.buying-criteria.title":
      "The buying criteria that matter",
    "blog.article.warehouse-management-software-egypt.section.buying-criteria.text":
      "Look for one traceable record from receiving through putaway, picking, packing, dispatch, returns, and adjustment. Test barcode workflows, multi-location stock, reservations, role permissions, audit history, and integrations with ecommerce, POS, accounting, and delivery before you compare dashboards or screenshots.",
    "blog.article.warehouse-management-software-egypt.section.egypt-context.title":
      "What to validate for an Egyptian operation",
    "blog.article.warehouse-management-software-egypt.section.egypt-context.text":
      "A system used in Egypt needs to fit the actual handoffs around the warehouse: Arabic and English teams, local delivery partners, cash and electronic payment reconciliation, branch transfers, tax documentation, and the realities of intermittent connectivity. These are workflow requirements, not optional polish to add after launch.",
    "blog.article.warehouse-management-software-egypt.section.decision.title":
      "A practical decision rule",
    "blog.article.warehouse-management-software-egypt.section.decision.text":
      "Choose the platform that can explain every stock movement to the person responsible for the next action. If the answer depends on exporting data, reconciling multiple systems, or trusting an unowned exception queue, the operation has outgrown the tool even if the interface looks modern.",
    "blog.article.digital-storefront-egypt.title":
      "Digital storefronts in Egypt need an operating system behind them",
    "blog.article.digital-storefront-egypt.deck":
      "A digital storefront is only the front door. The useful work happens when catalog, inventory, payments, delivery, and customer data stay connected.",
    "blog.article.digital-storefront-egypt.topic": "ERP",
    "blog.article.digital-storefront-egypt.readTime": "6 min read",
    "blog.article.digital-storefront-egypt.publishedAt": "September 2026",
    "blog.article.digital-storefront-egypt.audience": "Commerce, founders, operations",
    "blog.article.digital-storefront-egypt.question":
      "What should update automatically when a customer places an order?",
    "blog.article.digital-storefront-egypt.signal.0.label": "Front door",
    "blog.article.digital-storefront-egypt.signal.0.value": "Storefront",
    "blog.article.digital-storefront-egypt.signal.1.label": "Source",
    "blog.article.digital-storefront-egypt.signal.1.value": "Live inventory",
    "blog.article.digital-storefront-egypt.signal.2.label": "Outcome",
    "blog.article.digital-storefront-egypt.signal.2.value": "Joined-up orders",
    "blog.article.digital-storefront-egypt.section.front-door.title":
      "The storefront is the front door",
    "blog.article.digital-storefront-egypt.section.front-door.text":
      "A digital storefront helps a customer browse and buy, but it does not decide whether the item is truly available, who should fulfill it, how the payment is reconciled, or what the customer hears next. Those decisions belong to the operating system behind the storefront.",
    "blog.article.digital-storefront-egypt.section.source-of-truth.title":
      "Connect the source of truth",
    "blog.article.digital-storefront-egypt.section.source-of-truth.text":
      "Catalog, prices, stock, customer records, payment state, and delivery status should share an explicit model. When every channel writes its own version of the order, teams spend their time explaining mismatches instead of serving customers. A connected platform makes the state and its owner visible.",
    "blog.article.digital-storefront-egypt.section.operating-loop.title":
      "Design the complete order loop",
    "blog.article.digital-storefront-egypt.section.operating-loop.text":
      "Map what happens after checkout: reservation, picking, substitution, payment confirmation, dispatch, delivery attempt, return, refund, and support. For Egyptian commerce teams, include the handoffs between online orders, branches, local delivery operations, and the finance team from the beginning.",
    "blog.article.digital-storefront-egypt.section.decision.title": "The useful test",
    "blog.article.digital-storefront-egypt.section.decision.text":
      "Ask whether one person can answer three questions without opening five tools: what did the customer order, where is it now, and what must happen next? If not, the next investment is probably not another storefront feature. It is the connected operational layer underneath it.",
    "blog.article.ecommerce-software-egypt.title":
      "E-commerce software in Egypt: who can build your online store, and what it should include",
    "blog.article.ecommerce-software-egypt.deck":
      "How to choose between a ready-made platform, a freelancer, and a software company for an online store in Egypt, what the build should cover, and what to ask before you sign.",
    "blog.article.ecommerce-software-egypt.topic": "ERP",
    "blog.article.ecommerce-software-egypt.readTime": "5 min read",
    "blog.article.ecommerce-software-egypt.publishedAt": "September 2026",
    "blog.article.ecommerce-software-egypt.audience": "Commerce, founders, operations",
    "blog.article.ecommerce-software-egypt.question":
      "Who will be responsible when an order goes wrong: the store, the courier, or the software company?",
    "blog.article.ecommerce-software-egypt.signal.0.label": "Build",
    "blog.article.ecommerce-software-egypt.signal.0.value": "Platform or custom",
    "blog.article.ecommerce-software-egypt.signal.1.label": "Payment",
    "blog.article.ecommerce-software-egypt.signal.1.value": "COD + card",
    "blog.article.ecommerce-software-egypt.signal.2.label": "Ownership",
    "blog.article.ecommerce-software-egypt.signal.2.value": "Code and data",
    "blog.article.ecommerce-software-egypt.section.who-can-build.title":
      "Who can build an online store in Egypt?",
    "blog.article.ecommerce-software-egypt.section.who-can-build.text":
      "There are three realistic routes. A ready-made platform lets you open quickly with a standard catalog and checkout, and you accept its rules and running fees. A freelancer or small studio can set up that platform, adjust the design, and add a few features, which works while the business is simple and one person can hold all the knowledge. A software company makes sense when the store is part of a larger operation: several branches, shared stock, special pricing, courier and accounting links, or apps for customers and drivers. Start with the simplest route that can handle the orders you expect next year, not only the ones you have today.",
    "blog.article.ecommerce-software-egypt.section.build-scope.title":
      "What should the build include?",
    "blog.article.ecommerce-software-egypt.section.build-scope.text":
      "Ask for more than pages. A working store needs products with variations and prices, live stock, a cart and checkout, card payment and cash on delivery, delivery zones and fees, order statuses, returns and refunds, customer accounts, discount rules, and Arabic and English content. Behind it, the team needs an order queue, stock adjustments, staff permissions, and reports finance can use. If a proposal describes only the design and the number of pages, the part that runs the business is missing.",
    "blog.article.ecommerce-software-egypt.section.egypt-order-path.title":
      "Map the order path before you ask for a price",
    "blog.article.ecommerce-software-egypt.section.egypt-order-path.text":
      "Write down what happens to one order from the moment it is placed. Who confirms it, by phone or WhatsApp? Which branch reserves the stock? When does a cash on delivery order count as paid? What happens when the customer is not at home, or returns one item out of three? These answers decide most of the work. Two companies can only give you comparable quotes if both are pricing the same path.",
    "blog.article.ecommerce-software-egypt.section.cost-timeline.title":
      "What affects the cost and the timeline?",
    "blog.article.ecommerce-software-egypt.section.cost-timeline.text":
      "The main drivers are the number of integrations, user roles, and apps, not the number of pages. A store on a ready-made platform is the smallest job. Connecting payment, couriers, stock, and accounting adds work for each system, and mobile apps for customers or drivers add more. Moving products and customers from an old system also takes time. Ask each company to split its quote into a first release and later phases, and to list running costs separately: hosting, payment fees, messages, and support.",
    "blog.article.ecommerce-software-egypt.section.choose-company.title":
      "Which company should you contact?",
    "blog.article.ecommerce-software-egypt.section.choose-company.text":
      "Contact two or three and give them all the same written order path. Ask to see a store or commerce system they built, and which part of it was their work. Ask who will be on your project, how they handle cash on delivery and failed deliveries, and what happens when a payment succeeds but the order does not save. Confirm that you will own the code, the data, and the domain and hosting accounts. Be careful with a company that quotes a fixed price before asking how your orders work. A good one will question your process first.",
    "blog.article.ecommerce-software-egypt.section.after-launch.title":
      "Agree on what happens after launch",
    "blog.article.ecommerce-software-egypt.section.after-launch.text":
      "A store needs attention every week: payment errors, courier changes, new products, busy seasons, and security updates. Before signing, agree who monitors the store, how quickly problems are answered, what support costs, and how small improvements are requested. Ask for access to the hosting, the code, and a backup of the data from the first day, so you can change supplier later without starting again.",
    "blog.article.laravel-rest-api-business-systems.title":
      "Laravel REST APIs for business systems: what to connect first",
    "blog.article.laravel-rest-api-business-systems.deck":
      "A practical guide to designing Laravel REST APIs for inventory, orders, payments, and mobile apps without turning every integration into a fragile handoff.",
    "blog.article.laravel-rest-api-business-systems.topic": "Automation",
    "blog.article.laravel-rest-api-business-systems.readTime": "7 min read",
    "blog.article.laravel-rest-api-business-systems.publishedAt": "September 2026",
    "blog.article.laravel-rest-api-business-systems.audience": "Product, engineering, operations",
    "blog.article.laravel-rest-api-business-systems.question":
      "Can every important business event be replayed, traced, and owned?",
    "blog.article.laravel-rest-api-business-systems.signal.0.label": "Contract",
    "blog.article.laravel-rest-api-business-systems.signal.0.value": "Clear resources",
    "blog.article.laravel-rest-api-business-systems.signal.1.label": "Reliability",
    "blog.article.laravel-rest-api-business-systems.signal.1.value": "Idempotent events",
    "blog.article.laravel-rest-api-business-systems.signal.2.label": "Output",
    "blog.article.laravel-rest-api-business-systems.signal.2.value": "Safer integrations",
    "blog.article.laravel-rest-api-business-systems.section.start-with-events.title":
      "Start with business events",
    "blog.article.laravel-rest-api-business-systems.section.start-with-events.text":
      "A Laravel REST API should represent work the business understands: an order placed, a stock movement recorded, a payment captured, or a delivery attempt made. Start with those events and their owners before choosing controller names or generating endpoints.",
    "blog.article.laravel-rest-api-business-systems.section.resource-boundaries.title":
      "Make resource boundaries explicit",
    "blog.article.laravel-rest-api-business-systems.section.resource-boundaries.text":
      "Define which system owns customers, products, inventory, orders, payments, and delivery states. Use stable identifiers, validation, authorization, pagination, and versioned contracts so a mobile app or partner integration is not coupled to a private database shape.",
    "blog.article.laravel-rest-api-business-systems.section.mobile-and-partners.title":
      "Design for mobile and partners",
    "blog.article.laravel-rest-api-business-systems.section.mobile-and-partners.text":
      "Mobile apps and external services need predictable responses, useful errors, retry-safe writes, and clear webhook behavior. Treat slow networks, duplicate requests, expired tokens, and partial failures as normal operating conditions rather than edge cases.",
    "blog.article.laravel-rest-api-business-systems.section.production-readiness.title":
      "Production readiness is part of the API",
    "blog.article.laravel-rest-api-business-systems.section.production-readiness.text":
      "Before launch, add request logs, correlation IDs, rate limits, queue visibility, health checks, backups, and a way to replay or reconcile failed work. The API is not finished when the endpoint returns 200; it is finished when the team can explain what happened next.",
    "blog.article.custom-business-software-egypt.title":
      "Custom business software in Egypt: when the workflow is the product",
    "blog.article.custom-business-software-egypt.deck":
      "How to decide whether custom business software is justified when spreadsheets, SaaS tools, and manual approvals no longer agree.",
    "blog.article.custom-business-software-egypt.topic": "ERP",
    "blog.article.custom-business-software-egypt.readTime": "6 min read",
    "blog.article.custom-business-software-egypt.publishedAt": "September 2026",
    "blog.article.custom-business-software-egypt.audience": "Founders, COOs, operations",
    "blog.article.custom-business-software-egypt.question":
      "Is the bottleneck a missing feature, or a missing operating model?",
    "blog.article.custom-business-software-egypt.signal.0.label": "Trigger",
    "blog.article.custom-business-software-egypt.signal.0.value": "Repeated exceptions",
    "blog.article.custom-business-software-egypt.signal.1.label": "Scope",
    "blog.article.custom-business-software-egypt.signal.1.value": "First release",
    "blog.article.custom-business-software-egypt.signal.2.label": "Outcome",
    "blog.article.custom-business-software-egypt.signal.2.value": "Owned workflow",
    "blog.article.custom-business-software-egypt.section.signal-to-build.title":
      "The signal that it is time to build",
    "blog.article.custom-business-software-egypt.section.signal-to-build.text":
      "Custom software is worth considering when the same exceptions repeat, the rules are important to the business, and no existing tool can show who owns the next action. The problem is not that the team lacks another dashboard. The problem is that the operating model is being reconstructed by hand.",
    "blog.article.custom-business-software-egypt.section.map-before-code.title":
      "Map the work before the code",
    "blog.article.custom-business-software-egypt.section.map-before-code.text":
      "Document roles, approvals, records, states, handoffs, and failure paths. Include the real constraints around branches, Arabic and English teams, payment reconciliation, local delivery, and reporting. A short process map is more valuable than a long feature list.",
    "blog.article.custom-business-software-egypt.section.buy-and-build.title":
      "Know what to buy and what to build",
    "blog.article.custom-business-software-egypt.section.buy-and-build.text":
      "Keep commodity capabilities where a stable product already does the job, and build the workflow that differentiates the operation. Accounting, authentication, messaging, payments, and analytics may integrate well; the rules that join them may be the part you own.",
    "blog.article.custom-business-software-egypt.section.first-release.title":
      "Shape a first release people can trust",
    "blog.article.custom-business-software-egypt.section.first-release.text":
      "Choose one valuable operating loop and make it observable from request to outcome. Give the team clear permissions, evidence, notifications, and an exception path. The first release should reduce a real handoff, not simply recreate every screen from the old tools.",
    "blog.article.custom-software-vs-off-the-shelf-egypt.title":
      "Custom software vs off-the-shelf in Egypt: a practical decision guide",
    "blog.article.custom-software-vs-off-the-shelf-egypt.deck":
      "The honest way to compare ready-made software with a system built around your workflow, budget, team, and long-term ownership.",
    "blog.article.custom-software-vs-off-the-shelf-egypt.topic": "ERP",
    "blog.article.custom-software-vs-off-the-shelf-egypt.readTime": "7 min read",
    "blog.article.custom-software-vs-off-the-shelf-egypt.publishedAt": "September 2026",
    "blog.article.custom-software-vs-off-the-shelf-egypt.audience": "Founders, COOs, operations",
    "blog.article.custom-software-vs-off-the-shelf-egypt.question":
      "Where does the generic tool stop helping and start taxing the operation?",
    "blog.article.custom-software-vs-off-the-shelf-egypt.signal.0.label": "Question",
    "blog.article.custom-software-vs-off-the-shelf-egypt.signal.0.value": "Buy or build",
    "blog.article.custom-software-vs-off-the-shelf-egypt.signal.1.label": "Risk",
    "blog.article.custom-software-vs-off-the-shelf-egypt.signal.1.value": "Workarounds",
    "blog.article.custom-software-vs-off-the-shelf-egypt.signal.2.label": "Outcome",
    "blog.article.custom-software-vs-off-the-shelf-egypt.signal.2.value": "Fit over features",
    "blog.article.custom-software-vs-off-the-shelf-egypt.section.start-with-ceiling.title":
      "Start with the ceiling, not the excitement",
    "blog.article.custom-software-vs-off-the-shelf-egypt.section.start-with-ceiling.text":
      "Ready-made software is often the right first move. It becomes a problem when the team is spending more time working around the product than using it, or when the most important business rules live in spreadsheets, messages, and personal memory. Find the ceiling before you compare technology.",
    "blog.article.custom-software-vs-off-the-shelf-egypt.section.total-cost.title":
      "Compare the full cost of the decision",
    "blog.article.custom-software-vs-off-the-shelf-egypt.section.total-cost.text":
      "The price is not only a subscription or a development estimate. Count implementation, migration, training, integrations, manual reconciliation, support, change requests, and the cost of errors. A cheaper tool can become expensive when every exception requires a human workaround.",
    "blog.article.custom-software-vs-off-the-shelf-egypt.section.ownership.title":
      "Ask who owns the workflow",
    "blog.article.custom-software-vs-off-the-shelf-egypt.section.ownership.text":
      "Custom software should come with a clear ownership model: source code, hosting, credentials, documentation, monitoring, support, and a path for future improvements. Buying a product can reduce maintenance, but it may also mean accepting someone else's workflow and release priorities.",
    "blog.article.custom-software-vs-off-the-shelf-egypt.section.decision.title":
      "A useful decision rule",
    "blog.article.custom-software-vs-off-the-shelf-egypt.section.decision.text":
      "Buy the stable commodity. Build the workflow that is genuinely specific to the business. For a growing Egyptian, Gulf, or international operation, the best answer is often a connected system that keeps reliable products where they work and customizes the handoffs that create the advantage.",
    "blog.article.software-project-timeline-3-15-weeks.title":
      "Why custom software projects take 3 to 15 weeks",
    "blog.article.software-project-timeline-3-15-weeks.deck":
      "A clear way to think about software delivery timelines: what can ship in three weeks, what needs a longer runway, and what protects the first release.",
    "blog.article.software-project-timeline-3-15-weeks.topic": "Automation",
    "blog.article.software-project-timeline-3-15-weeks.readTime": "6 min read",
    "blog.article.software-project-timeline-3-15-weeks.publishedAt": "September 2026",
    "blog.article.software-project-timeline-3-15-weeks.audience": "Founders, product, operations",
    "blog.article.software-project-timeline-3-15-weeks.question":
      "What is the smallest release that changes the operation for the better?",
    "blog.article.software-project-timeline-3-15-weeks.signal.0.label": "Range",
    "blog.article.software-project-timeline-3-15-weeks.signal.0.value": "3–15 weeks",
    "blog.article.software-project-timeline-3-15-weeks.signal.1.label": "Control",
    "blog.article.software-project-timeline-3-15-weeks.signal.1.value": "Release boundary",
    "blog.article.software-project-timeline-3-15-weeks.signal.2.label": "Output",
    "blog.article.software-project-timeline-3-15-weeks.signal.2.value": "Working software",
    "blog.article.software-project-timeline-3-15-weeks.section.scope-first.title":
      "Scope decides the calendar",
    "blog.article.software-project-timeline-3-15-weeks.section.scope-first.text":
      "A useful estimate starts with one operating loop, not a wish list. Define the users, decisions, records, integrations, permissions, and proof of success. The clearer the boundary, the more honest the timeline and the easier it is to make a trade-off.",
    "blog.article.software-project-timeline-3-15-weeks.section.three-week.title":
      "What a three-week release can do",
    "blog.article.software-project-timeline-3-15-weeks.section.three-week.text":
      "Three weeks can be enough for a focused release: one workflow, a small number of roles, a defined data model, and the screens needed to use it. It is a good shape for a pilot, an internal tool, a narrow portal, or the first slice of a larger platform.",
    "blog.article.software-project-timeline-3-15-weeks.section.fifteen-week.title":
      "What needs closer to fifteen weeks",
    "blog.article.software-project-timeline-3-15-weeks.section.fifteen-week.text":
      "A longer delivery window makes room for multiple roles, mobile or partner applications, deeper integrations, migration, reporting, permissions, testing, training, and a more complete operational surface. The point is not to fill fifteen weeks; it is to protect the quality of a system people will depend on.",
    "blog.article.software-project-timeline-3-15-weeks.section.protect-the-timeline.title":
      "Protect the first release",
    "blog.article.software-project-timeline-3-15-weeks.section.protect-the-timeline.text":
      "Keep decisions visible, review working software early, prepare access to external systems, and assign one person who can answer scope questions. Delays usually come from unclear ownership, late integration details, and expanding the first release before its core loop works.",
    "blog.article.post-launch-software-support-ownership.title":
      "Post-launch software support: who owns the system after release?",
    "blog.article.post-launch-software-support-ownership.deck":
      "Why ownership, support, monitoring, and small improvements should be designed before custom software goes live.",
    "blog.article.post-launch-software-support-ownership.topic": "Automation",
    "blog.article.post-launch-software-support-ownership.readTime": "6 min read",
    "blog.article.post-launch-software-support-ownership.publishedAt": "September 2026",
    "blog.article.post-launch-software-support-ownership.audience":
      "Founders, operations, technology",
    "blog.article.post-launch-software-support-ownership.question":
      "Who can explain the system when the business changes or something breaks?",
    "blog.article.post-launch-software-support-ownership.signal.0.label": "After launch",
    "blog.article.post-launch-software-support-ownership.signal.0.value": "Named owner",
    "blog.article.post-launch-software-support-ownership.signal.1.label": "Response",
    "blog.article.post-launch-software-support-ownership.signal.1.value": "Clear support",
    "blog.article.post-launch-software-support-ownership.signal.2.label": "Outcome",
    "blog.article.post-launch-software-support-ownership.signal.2.value": "Durable system",
    "blog.article.post-launch-software-support-ownership.section.ownership-after-launch.title":
      "Ownership does not end at launch",
    "blog.article.post-launch-software-support-ownership.section.ownership-after-launch.text":
      "A production system needs someone who understands its decisions, dependencies, credentials, data, and failure modes. Make ownership explicit across the client and delivery team before the first real user depends on it.",
    "blog.article.post-launch-software-support-ownership.section.support-model.title":
      "Define the support model",
    "blog.article.post-launch-software-support-ownership.section.support-model.text":
      "Agree on how incidents are reported, what counts as urgent, how response works, and where routine improvements are planned. Support is more useful when it includes monitoring, backups, release notes, and a short path from a repeated issue to a product improvement.",
    "blog.article.post-launch-software-support-ownership.section.handover.title":
      "Make handover part of delivery",
    "blog.article.post-launch-software-support-ownership.section.handover.text":
      "A real handover includes the source code, environments, deployment access, integrations, data model, runbook, user roles, and known limitations. Ownership means the client can keep operating and make informed decisions even when the original project team is not in the room.",
    "blog.article.post-launch-software-support-ownership.section.measure-improvement.title":
      "Measure the work after release",
    "blog.article.post-launch-software-support-ownership.section.measure-improvement.text":
      "Watch the signals that matter to the operation: failed jobs, unresolved exceptions, response time, adoption, manual work removed, and the time it takes to complete the core workflow. Post-launch support should make the system more dependable, not just keep the lights on.",
    "blog.article.egypt-gulf-software-integrations.title":
      "Software integrations for Egypt and the Gulf: design for the real handoffs",
    "blog.article.egypt-gulf-software-integrations.deck":
      "Local payment, delivery, language, and operational requirements matter when a business software system needs to work across Egypt, the Gulf, and international teams.",
    "blog.article.egypt-gulf-software-integrations.topic": "ERP",
    "blog.article.egypt-gulf-software-integrations.readTime": "7 min read",
    "blog.article.egypt-gulf-software-integrations.publishedAt": "September 2026",
    "blog.article.egypt-gulf-software-integrations.audience": "Commerce, logistics, operations",
    "blog.article.egypt-gulf-software-integrations.question":
      "Which local rule or partner can change the state of the business?",
    "blog.article.egypt-gulf-software-integrations.signal.0.label": "Reach",
    "blog.article.egypt-gulf-software-integrations.signal.0.value": "Egypt + Gulf",
    "blog.article.egypt-gulf-software-integrations.signal.1.label": "Control",
    "blog.article.egypt-gulf-software-integrations.signal.1.value": "Owned integrations",
    "blog.article.egypt-gulf-software-integrations.signal.2.label": "Output",
    "blog.article.egypt-gulf-software-integrations.signal.2.value": "Fewer surprises",
    "blog.article.egypt-gulf-software-integrations.section.local-reality.title":
      "Start with local reality",
    "blog.article.egypt-gulf-software-integrations.section.local-reality.text":
      "Regional software has to account for the way teams actually work: Arabic and English interfaces, local payment methods, cash on delivery, delivery partners, branch operations, tax documents, and different approval habits. These details change the workflow, not just the translation file.",
    "blog.article.egypt-gulf-software-integrations.section.integration-boundaries.title":
      "Give every integration a boundary",
    "blog.article.egypt-gulf-software-integrations.section.integration-boundaries.text":
      "Decide which system owns each state and what happens when a partner is late, unavailable, or returns an unexpected response. Stable contracts, retries, reconciliation, and an audit trail keep a local integration from becoming a hidden manual process.",
    "blog.article.egypt-gulf-software-integrations.section.regional-readiness.title":
      "Design for regional change",
    "blog.article.egypt-gulf-software-integrations.section.regional-readiness.text":
      "Keep currencies, taxes, languages, branches, permissions, and delivery rules configurable where they genuinely vary. Avoid hard-coding every country into the first release, but do not pretend that one generic workflow fits every market either.",
    "blog.article.egypt-gulf-software-integrations.section.international-without-generic.title":
      "Go international without becoming generic",
    "blog.article.egypt-gulf-software-integrations.section.international-without-generic.text":
      "A strong platform keeps a clear core model and lets local operations plug into it. That is how a system can support Egyptian and Gulf teams, then grow to international operations without losing the specific handoffs that made it useful in the first place.",
    "blog.article.before-another-dashboard.title": "What operators need before another dashboard",
    "blog.article.before-another-dashboard.deck":
      "A practical look at approvals, stock events, and finance rules that should be mapped before interface design starts.",
    "blog.article.before-another-dashboard.topic": "ERP",
    "blog.article.before-another-dashboard.readTime": "7 min read",
    "blog.article.before-another-dashboard.publishedAt": "June 2026",
    "blog.article.before-another-dashboard.audience": "COO, finance, product",
    "blog.article.before-another-dashboard.question":
      "Which handoffs should the system make impossible to miss?",
    "blog.article.before-another-dashboard.signal.0.label": "Handoffs",
    "blog.article.before-another-dashboard.signal.0.value": "Approvals",
    "blog.article.before-another-dashboard.signal.1.label": "Risk",
    "blog.article.before-another-dashboard.signal.1.value": "Exceptions",
    "blog.article.before-another-dashboard.signal.2.label": "Output",
    "blog.article.before-another-dashboard.signal.2.value": "Release map",
    "blog.article.inventory-exceptions-are-requirements.title":
      "Inventory exceptions are product requirements",
    "blog.article.inventory-exceptions-are-requirements.deck":
      "Variance, damaged stock, and partial receipts reveal the workflows generic inventory tools usually hide.",
    "blog.article.inventory-exceptions-are-requirements.topic": "Inventory",
    "blog.article.inventory-exceptions-are-requirements.readTime": "5 min read",
    "blog.article.inventory-exceptions-are-requirements.publishedAt": "June 2026",
    "blog.article.inventory-exceptions-are-requirements.audience": "Inventory, warehouse, finance",
    "blog.article.inventory-exceptions-are-requirements.question":
      "What should happen when the count, receipt, and invoice disagree?",
    "blog.article.inventory-exceptions-are-requirements.signal.0.label": "Trigger",
    "blog.article.inventory-exceptions-are-requirements.signal.0.value": "Mismatch",
    "blog.article.inventory-exceptions-are-requirements.signal.1.label": "Owner",
    "blog.article.inventory-exceptions-are-requirements.signal.1.value": "Ops lead",
    "blog.article.inventory-exceptions-are-requirements.signal.2.label": "Output",
    "blog.article.inventory-exceptions-are-requirements.signal.2.value": "Audit trail",
    "blog.article.finance-close-handoffs.title": "Designing finance closes around real handoffs",
    "blog.article.finance-close-handoffs.deck":
      "Month-end software works best when reconciliation, approvals, and audit trails are treated as one operating system.",
    "blog.article.finance-close-handoffs.topic": "Accounting",
    "blog.article.finance-close-handoffs.readTime": "6 min read",
    "blog.article.finance-close-handoffs.publishedAt": "May 2026",
    "blog.article.finance-close-handoffs.audience": "CFO, accounting, founders",
    "blog.article.finance-close-handoffs.question":
      "Which close tasks need evidence before the next team starts?",
    "blog.article.finance-close-handoffs.signal.0.label": "Trigger",
    "blog.article.finance-close-handoffs.signal.0.value": "Close task",
    "blog.article.finance-close-handoffs.signal.1.label": "Owner",
    "blog.article.finance-close-handoffs.signal.1.value": "Finance",
    "blog.article.finance-close-handoffs.signal.2.label": "Output",
    "blog.article.finance-close-handoffs.signal.2.value": "Evidence",
    "blog.article.warehouse-speed-order-model.title": "Warehouse speed starts in the order model",
    "blog.article.warehouse-speed-order-model.deck":
      "Pick paths, wave planning, and dispatch accuracy all depend on decisions made before the floor sees the order.",
    "blog.article.warehouse-speed-order-model.topic": "Warehouse",
    "blog.article.warehouse-speed-order-model.readTime": "4 min read",
    "blog.article.warehouse-speed-order-model.publishedAt": "May 2026",
    "blog.article.warehouse-speed-order-model.audience": "Warehouse, logistics, commerce",
    "blog.article.warehouse-speed-order-model.question":
      "What does the floor need to know before a pick list exists?",
    "blog.article.warehouse-speed-order-model.signal.0.label": "Trigger",
    "blog.article.warehouse-speed-order-model.signal.0.value": "Order state",
    "blog.article.warehouse-speed-order-model.signal.1.label": "Owner",
    "blog.article.warehouse-speed-order-model.signal.1.value": "Warehouse",
    "blog.article.warehouse-speed-order-model.signal.2.label": "Output",
    "blog.article.warehouse-speed-order-model.signal.2.value": "Wave plan",
    "blog.article.pos-data-is-operations-data.title": "POS data is operations data",
    "blog.article.pos-data-is-operations-data.deck":
      "Retail systems become useful when receipts, returns, stock, and settlement all update the same operating model.",
    "blog.article.pos-data-is-operations-data.topic": "POS",
    "blog.article.pos-data-is-operations-data.readTime": "5 min read",
    "blog.article.pos-data-is-operations-data.publishedAt": "April 2026",
    "blog.article.pos-data-is-operations-data.audience": "Retail, accounting, commerce",
    "blog.article.pos-data-is-operations-data.question":
      "Which store events should update stock and finance at the same time?",
    "blog.article.pos-data-is-operations-data.signal.0.label": "Trigger",
    "blog.article.pos-data-is-operations-data.signal.0.value": "Store event",
    "blog.article.pos-data-is-operations-data.signal.1.label": "Owner",
    "blog.article.pos-data-is-operations-data.signal.1.value": "Retail ops",
    "blog.article.pos-data-is-operations-data.signal.2.label": "Output",
    "blog.article.pos-data-is-operations-data.signal.2.value": "Shared ledger",
    "blog.article.automation-needs-operators.title": "Automation still needs an operator model",
    "blog.article.automation-needs-operators.deck":
      "Good automation knows who owns an exception, when to stop, and what evidence the business needs later.",
    "blog.article.automation-needs-operators.topic": "Automation",
    "blog.article.automation-needs-operators.readTime": "6 min read",
    "blog.article.automation-needs-operators.publishedAt": "April 2026",
    "blog.article.automation-needs-operators.audience": "Ops, product, technology",
    "blog.article.automation-needs-operators.question":
      "Where should automation pause instead of guessing?",
    "blog.article.automation-needs-operators.signal.0.label": "Trigger",
    "blog.article.automation-needs-operators.signal.0.value": "Rule break",
    "blog.article.automation-needs-operators.signal.1.label": "Owner",
    "blog.article.automation-needs-operators.signal.1.value": "Decision maker",
    "blog.article.automation-needs-operators.signal.2.label": "Output",
    "blog.article.automation-needs-operators.signal.2.value": "Controlled flow",
    "blog.cta.title": "Bring the workflow to the table.",
    "blog.cta.copy":
      "If an article sounds like your operating problem, send us the workflow and the systems around it.",
    "contact.hero.eyebrow": "Contact us",
    "contact.hero.title":
      "Bring us the workflow, system gap, or disconnected toolchain slowing the business down.",
    "contact.hero.copy":
      "Tell us what is breaking, what is growing, and what has to connect. We will map the first useful conversation around the real operating system your team needs.",
    "contact.method.email": "Email",
    "contact.method.phone": "Phone",
    "contact.method.region": "Region",
    "contact.method.emailValue": "info@traffodata.com",
    "contact.method.phoneValue": "Schedule by email",
    "contact.method.regionValue": "Dubai operations",
    "contact.form.website": "Website",
    "contact.form.name": "Name",
    "contact.form.email": "Work email",
    "contact.form.company": "Company",
    "contact.form.services": "What do you need help with?",
    "contact.form.servicesHelp": "Choose one or more. We will route the conversation.",
    "contact.form.message": "What should we understand first?",
    "contact.form.messageHelp":
      "Share the workflow, disconnected tools, deadline, systems involved, and what a useful first call should answer.",
    "contact.form.send": "Send inquiry",
    "contact.form.sending": "Sending inquiry",
    "contact.form.sent":
      "Inquiry sent. We will review the workflow and reply with the right next step.",
    "contact.form.manual": "Email sending is not configured yet.",
    "contact.form.error": "The message could not be sent.",
    "contact.form.emailInstead": "Send it by email instead.",
    "contact.mailto.subject": "TRAFFODATA inquiry",
    "contact.mailto.name": "Name",
    "contact.mailto.email": "Email",
    "contact.mailto.company": "Company",
    "contact.mailto.services": "Services",
    "contact.inquiry.title": "New TRAFFODATA inquiry",
    "contact.inquiry.name": "Name",
    "contact.inquiry.email": "Email",
    "contact.inquiry.company": "Company",
    "contact.inquiry.companyMissing": "Not provided",
    "contact.inquiry.services": "Services",
    "contact.inquiry.message": "Message",
    "contact.inquiry.subject": "TRAFFODATA inquiry",
    "contact.validation.name": "Add your name so we know who to reply to.",
    "contact.validation.email": "Use a valid work email address.",
    "contact.validation.services": "Choose at least one area.",
    "contact.validation.message": "Write at least 20 characters about the work.",
    "contact.service.erp": "ERP platform",
    "contact.service.inventory": "Inventory and warehouse",
    "contact.service.pos": "POS and commerce",
    "contact.service.accounting": "Accounting workflows",
    "contact.service.crm": "CRM and AI",
    "contact.service.custom": "Custom software",
    "contact.service.unsure": "Not sure yet",
    "contact.next.title": "What happens next.",
    "contact.next.one": "We review the operational context and reply with the right next step.",
    "contact.next.two":
      "If there is fit, we map systems, users, risks, and the first release boundary.",
    "contact.next.three":
      "You leave the first conversation with a clearer path, not a generic proposal.",
  },
  ar: {
    "brand.name": "TRAFFODATA",
    "brand.segment": "برمجيات",
    "brand.home": "العودة إلى الرئيسية",
    "nav.primary": "التنقل الرئيسي",
    "nav.work": "الأعمال",
    "nav.blog": "المدونة",
    "nav.contact": "تواصل",
    "nav.start": "ابدأ",
    "nav.startProject": "ابدأ مشروعك",
    "nav.openMenu": "فتح القائمة",
    "nav.closeMenu": "إغلاق القائمة",
    "language.label": "اللغة",
    "language.switchTo": "تغيير اللغة",
    "theme.label": "المظهر",
    "theme.light": "فاتح",
    "theme.dark": "داكن",
    "theme.system": "النظام",
    "theme.switchTo": "تغيير المظهر",
    "root.notFound.code": "404",
    "root.notFound.title": "الصفحة غير موجودة",
    "root.notFound.description": "الصفحة التي تبحث عنها غير موجودة أو تم نقلها.",
    "root.error.title": "تعذر تحميل الصفحة",
    "root.error.description": "حدث خطأ من جانبنا.",
    "root.error.tryAgain": "حاول مرة أخرى",
    "root.goHome": "العودة للرئيسية",
    "seo.defaultTitle": "TRAFFODATA - برمجيات تشغيلية لمشغلين جادين",
    "seo.defaultDescription":
      "تبني TRAFFODATA وتدعم برمجيات تشغيلية مخصصة للشركات في مصر والخليج والأسواق الدولية التي تجاوزت الجداول والأدوات المنفصلة.",
    "seo.imageAlt.logo": "شعار حلول برمجيات TRAFFODATA",
    "seo.imageAlt.home": "معاينة برمجيات تشغيل المؤسسات من TRAFFODATA",
    "seo.organization.description":
      "تبني TRAFFODATA وتدعم برمجيات تشغيلية مخصصة للشركات في مصر والخليج والأسواق الدولية التي تجاوزت الجداول والأدوات المنفصلة.",
    "seo.navigation.name": "تنقل موقع TRAFFODATA",
    "seo.navigation.work": "دراسات الحالة",
    "seo.navigation.blog": "المدونة",
    "seo.navigation.contact": "التواصل",
    "seo.work.collectionName": "دراسات حالة TRAFFODATA",
    "seo.work.collectionDescription":
      "دراسات حالة لبرمجيات تشغيلية مخصصة عبر المخزون والمستودعات ونقاط البيع والمحاسبة وCRM والتجارة ولوحات البيانات والمنصات الخلفية وتطبيقات الموبايل والأدوات الداخلية.",
    "seo.work.title": "دراسات الحالة - برمجيات تشغيلية وأنظمة خلفية | TRAFFODATA",
    "seo.work.description":
      "استكشف دراسات حالة TRAFFODATA لشركات لديها تدفقات عمل حقيقية وفرق حقيقية وأموال حقيقية تتحرك عبر المنصات الخلفية ولوحات البيانات ومنتجات الموبايل ومحركات التجارة والأدوات الداخلية.",
    "seo.blog.title": "المدونة - برمجيات TRAFFODATA",
    "seo.blog.description":
      "إجابات عملية عن برامج الأعمال المخصصة وERP والمخزون وإدارة المستودعات والتجارة الإلكترونية وواجهات Laravel والتكاملات وجداول التسليم والدعم بعد الإطلاق في مصر والخليج والأسواق الدولية.",
    "seo.contact.title": "تواصل معنا - برمجيات TRAFFODATA",
    "seo.contact.description":
      "تحدث مع TRAFFODATA عن تدفق العمل أو فجوة النظام أو سلسلة الأدوات المنفصلة التي تبطئ شركتك.",
    "seo.project.title": "مشروع - برمجيات TRAFFODATA",
    "seo.project.description": "تفاصيل مشروع مختار من أعمال TRAFFODATA التشغيلية.",
    "seo.project.imageAltSuffix": "معاينة المشروع",
    "seo.project.caseStudy": "دراسة حالة",
    "home.hero.eyebrow": "نظام تشغيل المؤسسات من TRAFFODATA",
    "home.hero.title": "برمجيات تشغيلية للشركات التي تجاوزت الأدوات المنفصلة.",
    "home.hero.titleLine1": "برمجيات تشغيلية",
    "home.hero.titleLine2": "لمشغلين جادين.",
    "home.hero.lead":
      "برمجيات تشغيلية للشركات التي تجاوزت الأدوات المنفصلة. نحوّل تدفقات العمل المعقدة عبر المخزون ونقاط البيع والتوصيل والمدفوعات والمالية وCRM والذكاء الاصطناعي إلى أنظمة متكاملة تدير عليها الفرق أعمالها.",
    "home.hero.primaryCta": "ابدأ مشروعك",
    "home.hero.secondaryCta": "شاهد الأعمال المختارة",
    "home.hero.note":
      "أنظمة مخصصة للشركات التي تجاوزت الجداول، وتطبيقات SaaS المنفصلة، والأدوات الداخلية الهشة.",
    "home.hero.continue": "الانتقال إلى قسم التعريف",
    "home.trust.label": "أنظمة مختارة\nأطلقناها للمشغلين",
    "home.trust.proof.commerce.title": "منصات تجارة خلفية",
    "home.trust.proof.commerce.text": "عمليات الموردين والدفع والمحافظ والتوصيل",
    "home.trust.proof.platforms.title": "منصات تشغيلية",
    "home.trust.proof.platforms.text": "تدفقات المخزون والمستودعات واللوجستيات والمالية",
    "home.trust.proof.ai.title": "منتجات ذكاء اصطناعي وموبايل",
    "home.trust.proof.ai.text": "تجارب فعاليات وحجوزات وتجزئة وفرق ميدانية",
    "home.about.eyebrow": "من نحن",
    "home.about.title1": "برمجيات",
    "home.about.title2": "مصممة من أجل",
    "home.about.title3": "المشغلين.",
    "home.about.copy1":
      "نحوّل العمليات التجارية المعقدة إلى أنظمة متكاملة جادة. ترسم TRAFFODATA نقاط التسليم والاستثناءات والصلاحيات وتدفقات البيانات خلف العمل، ثم تطلق الخلفيات ولوحات التحكم وتطبيقات الموبايل والأتمتة التي تجعل العمل أنظف.",
    "home.about.copy2":
      "أفضل توافق لنا مع شركات التجارة واللوجستيات والتجزئة والخدمات والنمو التي تحتاج برمجيات مخصصة مبنية حول طريقة عمل فرقها فعلا.",
    "home.services.eyebrow": "ما نبنيه",
    "home.services.title1": "ستة عشر تخصصا.",
    "home.services.title2": "نظام تشغيل واحد.",
    "home.services.copy":
      "كل وحدة مصممة لتعمل وحدها وتتصل بسلاسة، لتتبنى ما تحتاجه فقط وفي الوقت المناسب.",
    "home.services.operational.title": "منصات تشغيلية",
    "home.services.operational.text":
      "عمود مخصص للمخزون والمالية والفرق والموافقات وبيانات المصدر الواحد.",
    "home.services.inventory.title": "إدارة المخزون",
    "home.services.inventory.text": "مخزون لحظي متعدد المواقع مع دفعات وأرقام تسلسلية بدقة SKU.",
    "home.services.warehouse.title": "إدارة المستودعات",
    "home.services.warehouse.text": "استلام وتجهيز وتخزين وتخطيط موجات لتلبية طلبات عالية السرعة.",
    "home.services.pos.title": "نقاط البيع",
    "home.services.pos.text": "نقاط بيع تعمل دون اتصال مع مزامنة مخزون متعددة القنوات.",
    "home.services.accounting.title": "أنظمة المحاسبة",
    "home.services.accounting.text": "دفاتر متعددة الكيانات ومحركات ضرائب وامتثال مدمج.",
    "home.services.crm.title": "CRM",
    "home.services.crm.text": "مبيعات وخدمة وذكاء حسابات متصل بالعمليات الحية.",
    "home.services.ai.title": "أتمتة بالذكاء الاصطناعي",
    "home.services.ai.text": "مساعدون تشغيليون وذكاء تدفقات عمل وأتمتة عبر أنظمة الأعمال.",
    "home.services.integration.title": "تكامل الأنظمة",
    "home.services.integration.text": "وحدات وتكاملات مخصصة للشركات التي تجاوزت الأدوات المنفصلة.",
    "home.services.telephony.title": "سنترالات IP-PBX و VoIP",
    "home.services.telephony.text":
      "تصميم وتركيب سنترالات Cisco و Asterisk للشركات الصغيرة والمؤسسات، مع ربط الخطوط الأرضية والفروع على نظام واحد.",
    "home.services.callCenter.title": "أنظمة الكول سنتر",
    "home.services.callCenter.text":
      "طوابير انتظار وتوزيع ذكي للمكالمات و IVR وتسجيل للمكالمات وشاشات متابعة مباشرة وتقارير لكل موظف.",
    "home.services.webCalling.title": "الاتصال من الويب و QR",
    "home.services.webCalling.text":
      "رابط أو رمز QR باسم شركتك يتيح للعميل الاتصال مجانا من هاتفه دون رصيد، وتدخل المكالمة مباشرة إلى الكول سنتر.",
    "home.services.liveChat.title": "الشات المباشر",
    "home.services.liveChat.text":
      "محادثة مباشرة على الرابط نفسه توزع على فريقك بالدور، مع رسائل خارج أوقات العمل ولوحة للمشرف وتقارير.",
    "home.services.telephonyCrm.title": "CRM مرتبط بالسنترال",
    "home.services.telephonyCrm.text":
      "تظهر بيانات العميل للموظف فور وصول المكالمة، مع سجل التعاملات والمتابعة.",
    "home.services.apps.title": "تطبيقات الموبايل والكمبيوتر",
    "home.services.apps.text": "برامج وتطبيقات مخصصة لاحتياج كل عميل وتعمل من أي مكان.",
    "home.services.connectivity.title": "ربط الفروع والعمل عن بعد",
    "home.services.connectivity.text":
      "اتصال مشفر بالكامل بين الفروع والموظفين عن بعد، دون خوادم إضافية.",
    "home.services.meetingRooms.title": "غرف الاجتماعات والفيديو كونفرنس",
    "home.services.meetingRooms.text":
      "تجهيز وتركيب غرف الاجتماعات وأنظمة الفيديو كونفرنس وتشغيلها مع فريقك.",
    "home.platform.eyebrow": "أنظمة تشغيل TRAFFODATA",
    "home.platform.title1": "منصة واحدة.",
    "home.platform.title2": "كل تدفق عمل.",
    "home.platform.copy":
      "مصدر حقيقة واحد للمخزون والمالية والمبيعات والأفراد والعمليات، مصمم للشركات التي تجاوزت الجداول وتطبيقات SaaS المنفصلة والأدوات الداخلية الهشة.",
    "home.platform.connectedWorkflow": "تدفق عمل متصل",
    "home.platform.sharedRecord": "سجل مشترك واحد",
    "home.platform.currentFocus": "التركيز الحالي",
    "home.platform.tab.inventory": "المخزون",
    "home.platform.tab.accounting": "المحاسبة",
    "home.platform.tab.crm": "CRM",
    "home.platform.tab.ai": "الذكاء الاصطناعي",
    "home.platform.tab.warehouse": "المستودع",
    "home.platform.tab.pos": "نقاط البيع",
    "home.platform.tab.reports": "التقارير",
    "home.platform.handoff.0.label": "حدث المصدر",
    "home.platform.handoff.0.value": "تم التقاطه",
    "home.platform.handoff.1.label": "سجل مشترك",
    "home.platform.handoff.1.value": "تم التحقق منه وفق قواعد العمل",
    "home.platform.handoff.2.label": "إجراء المشغل",
    "home.platform.handoff.2.value": "تم إسناده إلى المالك",
    "home.platform.scene.inventory.title": "غرفة تحكم المخزون",
    "home.platform.scene.inventory.subtitle":
      "المخزون والمستودعات والموردون والاستثناءات في عرض تشغيلي واحد.",
    "home.platform.scene.inventory.operator": "مدير المخزون",
    "home.platform.scene.inventory.focus": "إعادة التوريد ومعالجة الاستثناءات",
    "home.platform.scene.inventory.queue.0.label": "قائمة إعادة الطلب",
    "home.platform.scene.inventory.queue.0.value": "مراجعة المورد",
    "home.platform.scene.inventory.queue.1.label": "صحة المواقع",
    "home.platform.scene.inventory.queue.1.value": "استلام اليوم",
    "home.platform.scene.inventory.queue.2.label": "مسار الاستثناءات",
    "home.platform.scene.inventory.queue.2.value": "مراقبة انخفاض المخزون",
    "home.platform.scene.inventory.lanes.0.label": "حركة المخزون",
    "home.platform.scene.inventory.lanes.0.items.0": "تم استلام أمر شراء",
    "home.platform.scene.inventory.lanes.0.items.1": "تم حجز تحويل",
    "home.platform.scene.inventory.lanes.0.items.2": "تم فحص مرتجع",
    "home.platform.scene.inventory.lanes.1.label": "القواعد",
    "home.platform.scene.inventory.lanes.1.items.0": "الحد الأدنى للكمية",
    "home.platform.scene.inventory.lanes.1.items.1": "عناصر متاحة دائما",
    "home.platform.scene.inventory.lanes.1.items.2": "أولوية المستودع",
    "home.platform.scene.inventory.lanes.2.label": "إجراءات المشغل",
    "home.platform.scene.inventory.lanes.2.items.0": "اعتماد التحويل",
    "home.platform.scene.inventory.lanes.2.items.1": "تحديث المورد",
    "home.platform.scene.inventory.lanes.2.items.2": "حل عدم التطابق",
    "home.platform.scene.inventory.footer.0": "تاريخ SKU",
    "home.platform.scene.inventory.footer.1": "مخزون المستودع",
    "home.platform.scene.inventory.footer.2": "استيراد جماعي",
    "home.platform.scene.inventory.footer.3": "شروط المورد",
    "home.platform.scene.accounting.title": "لوحة إقفال المالية",
    "home.platform.scene.accounting.subtitle":
      "الذمم والمدفوعات والضرائب والموافقات مرتبطة بالأحداث التشغيلية.",
    "home.platform.scene.accounting.operator": "قائد المالية",
    "home.platform.scene.accounting.focus": "إقفال شهري دون انحراف الجداول",
    "home.platform.scene.accounting.queue.0.label": "قائمة الإقفال",
    "home.platform.scene.accounting.queue.0.value": "مراجعة الكيان",
    "home.platform.scene.accounting.queue.1.label": "الذمم",
    "home.platform.scene.accounting.queue.1.value": "مراقبة الأعمار",
    "home.platform.scene.accounting.queue.2.label": "أثر التدقيق",
    "home.platform.scene.accounting.queue.2.value": "جاهز للتصدير",
    "home.platform.scene.accounting.lanes.0.label": "الإيراد",
    "home.platform.scene.accounting.lanes.0.items.0": "إيصالات نقاط البيع",
    "home.platform.scene.accounting.lanes.0.items.1": "مدفوعات أونلاين",
    "home.platform.scene.accounting.lanes.0.items.2": "تسويات المحفظة",
    "home.platform.scene.accounting.lanes.1.label": "الضوابط",
    "home.platform.scene.accounting.lanes.1.items.0": "مراجعة الضريبة",
    "home.platform.scene.accounting.lanes.1.items.1": "اعتماد الاسترداد",
    "home.platform.scene.accounting.lanes.1.items.2": "قفل الصرف",
    "home.platform.scene.accounting.lanes.2.label": "المخرجات",
    "home.platform.scene.accounting.lanes.2.items.0": "تصدير الدفتر",
    "home.platform.scene.accounting.lanes.2.items.1": "تقرير VAT",
    "home.platform.scene.accounting.lanes.2.items.2": "حزمة الإدارة",
    "home.platform.scene.accounting.footer.0": "حالات الفواتير",
    "home.platform.scene.accounting.footer.1": "قواعد الضرائب",
    "home.platform.scene.accounting.footer.2": "بوابات الدفع",
    "home.platform.scene.accounting.footer.3": "سجلات التصدير",
    "home.platform.scene.crm.title": "مكتب تسليم CRM",
    "home.platform.scene.crm.subtitle":
      "نشاط المبيعات وسياق الحساب ومتابعة التسليم دون فقدان الخيط.",
    "home.platform.scene.crm.operator": "مالك الحساب",
    "home.platform.scene.crm.focus": "من العميل المحتمل إلى التسليم التشغيلي",
    "home.platform.scene.crm.queue.0.label": "الإجراء التالي",
    "home.platform.scene.crm.queue.0.value": "متابعة العرض",
    "home.platform.scene.crm.queue.1.label": "مرحلة الحساب",
    "home.platform.scene.crm.queue.1.value": "مراجعة العمليات",
    "home.platform.scene.crm.queue.2.label": "ملاحظات التسليم",
    "home.platform.scene.crm.queue.2.value": "جاهز للتسليم",
    "home.platform.scene.crm.lanes.0.label": "خط المبيعات",
    "home.platform.scene.crm.lanes.0.items.0": "عميل مؤهل",
    "home.platform.scene.crm.lanes.0.items.1": "تمت مشاركة العرض",
    "home.platform.scene.crm.lanes.0.items.2": "مراجعة المشتريات",
    "home.platform.scene.crm.lanes.1.label": "السياق",
    "home.platform.scene.crm.lanes.1.items.0": "المواقع",
    "home.platform.scene.crm.lanes.1.items.1": "المستخدمون",
    "home.platform.scene.crm.lanes.1.items.2": "أنظمة متصلة",
    "home.platform.scene.crm.lanes.2.label": "المتابعة",
    "home.platform.scene.crm.lanes.2.items.0": "جدولة مكالمة",
    "home.platform.scene.crm.lanes.2.items.1": "تعيين مالك",
    "home.platform.scene.crm.lanes.2.items.2": "إنشاء موجز مشروع",
    "home.platform.scene.crm.footer.0": "جهات الاتصال",
    "home.platform.scene.crm.footer.1": "المهام",
    "home.platform.scene.crm.footer.2": "ملف الشركة",
    "home.platform.scene.crm.footer.3": "تاريخ الصفقة",
    "home.platform.scene.ai.title": "قائمة مراجعة الأتمتة",
    "home.platform.scene.ai.subtitle":
      "يساعد الذكاء الاصطناعي في العمل المتكرر بينما يحتفظ المشغلون بالتحكم في القرارات.",
    "home.platform.scene.ai.operator": "محلل عمليات",
    "home.platform.scene.ai.focus": "إجراءات مقترحة بموافقة بشرية",
    "home.platform.scene.ai.queue.0.label": "إصلاحات مقترحة",
    "home.platform.scene.ai.queue.0.value": "بانتظار الموافقة",
    "home.platform.scene.ai.queue.1.label": "حالة الوصفة",
    "home.platform.scene.ai.queue.1.value": "تعمل بأمان",
    "home.platform.scene.ai.queue.2.label": "الضوابط",
    "home.platform.scene.ai.queue.2.value": "مراجعة بشرية مفعلة",
    "home.platform.scene.ai.lanes.0.label": "المدخلات",
    "home.platform.scene.ai.lanes.0.items.0": "تنبيه انخفاض المخزون",
    "home.platform.scene.ai.lanes.0.items.1": "دفعة متأخرة",
    "home.platform.scene.ai.lanes.0.items.2": "عميل مكرر",
    "home.platform.scene.ai.lanes.1.label": "المساعد",
    "home.platform.scene.ai.lanes.1.items.0": "صياغة إجراء",
    "home.platform.scene.ai.lanes.1.items.1": "شرح السبب",
    "home.platform.scene.ai.lanes.1.items.2": "فحص السياسة",
    "home.platform.scene.ai.lanes.2.label": "المشغل",
    "home.platform.scene.ai.lanes.2.items.0": "اعتماد",
    "home.platform.scene.ai.lanes.2.items.1": "تعديل",
    "home.platform.scene.ai.lanes.2.items.2": "تجاهل",
    "home.platform.scene.ai.footer.0": "القواعد",
    "home.platform.scene.ai.footer.1": "الموافقات",
    "home.platform.scene.ai.footer.2": "سجل التدقيق",
    "home.platform.scene.ai.footer.3": "تاريخ الأوامر",
    "home.platform.scene.warehouse.title": "لوحة تنفيذ المستودع",
    "home.platform.scene.warehouse.subtitle":
      "الاستلام والالتقاط والتغليف والشحن والمرتجعات منسقة من قائمة واحدة.",
    "home.platform.scene.warehouse.operator": "مشرف المستودع",
    "home.platform.scene.warehouse.focus": "تخطيط الموجات ووضوح الأرصفة",
    "home.platform.scene.warehouse.queue.0.label": "خطة الموجة",
    "home.platform.scene.warehouse.queue.0.value": "الالتقاط الآن",
    "home.platform.scene.warehouse.queue.1.label": "حالة الرصيف",
    "home.platform.scene.warehouse.queue.1.value": "مراجعة الوارد",
    "home.platform.scene.warehouse.queue.2.label": "المرتجعات",
    "home.platform.scene.warehouse.queue.2.value": "مسار الفحص",
    "home.platform.scene.warehouse.lanes.0.label": "الوارد",
    "home.platform.scene.warehouse.lanes.0.items.0": "تم استلام ASN",
    "home.platform.scene.warehouse.lanes.0.items.1": "تم فحص الجودة",
    "home.platform.scene.warehouse.lanes.0.items.2": "تم تعيين التخزين",
    "home.platform.scene.warehouse.lanes.1.label": "الصادر",
    "home.platform.scene.warehouse.lanes.1.items.0": "موجة التقاط",
    "home.platform.scene.warehouse.lanes.1.items.1": "محطة التغليف",
    "home.platform.scene.warehouse.lanes.1.items.2": "تسليم الناقل",
    "home.platform.scene.warehouse.lanes.2.label": "الاستثناءات",
    "home.platform.scene.warehouse.lanes.2.items.0": "نقص في الالتقاط",
    "home.platform.scene.warehouse.lanes.2.items.1": "عنصر تالف",
    "home.platform.scene.warehouse.lanes.2.items.2": "تعليق العنوان",
    "home.platform.scene.warehouse.footer.0": "المواقع",
    "home.platform.scene.warehouse.footer.1": "قوائم الالتقاط",
    "home.platform.scene.warehouse.footer.2": "إيصالات التغليف",
    "home.platform.scene.warehouse.footer.3": "ملصقات الناقل",
    "home.platform.scene.pos.title": "قمرة عداد التجزئة",
    "home.platform.scene.pos.subtitle":
      "مبيعات العداد والمزامنة دون اتصال والاسترداد والولاء والمخزون متصلة عند الدفع.",
    "home.platform.scene.pos.operator": "مشغل المتجر",
    "home.platform.scene.pos.focus": "عمل عداد سريع مع بيانات خلفية نظيفة",
    "home.platform.scene.pos.queue.0.label": "حالة العداد",
    "home.platform.scene.pos.queue.0.value": "بيع الآن",
    "home.platform.scene.pos.queue.1.label": "مزامنة دون اتصال",
    "home.platform.scene.pos.queue.1.value": "قائمة محمية",
    "home.platform.scene.pos.queue.2.label": "المرتجعات",
    "home.platform.scene.pos.queue.2.value": "مراجعة المدير",
    "home.platform.scene.pos.lanes.0.label": "البيع",
    "home.platform.scene.pos.lanes.0.items.0": "مسح العنصر",
    "home.platform.scene.pos.lanes.0.items.1": "تطبيق العرض",
    "home.platform.scene.pos.lanes.0.items.2": "استلام الدفع",
    "home.platform.scene.pos.lanes.1.label": "العميل",
    "home.platform.scene.pos.lanes.1.items.0": "بحث الولاء",
    "home.platform.scene.pos.lanes.1.items.1": "رصيد المحفظة",
    "home.platform.scene.pos.lanes.1.items.2": "إرسال الإيصال",
    "home.platform.scene.pos.lanes.2.label": "المكتب الخلفي",
    "home.platform.scene.pos.lanes.2.items.0": "خصم المخزون",
    "home.platform.scene.pos.lanes.2.items.1": "سجل الضريبة",
    "home.platform.scene.pos.lanes.2.items.2": "إقفال الوردية",
    "home.platform.scene.pos.footer.0": "درج النقد",
    "home.platform.scene.pos.footer.1": "القسائم",
    "home.platform.scene.pos.footer.2": "الإيصالات",
    "home.platform.scene.pos.footer.3": "تقارير الوردية",
    "home.platform.scene.reports.title": "سطح قيادة التقارير",
    "home.platform.scene.reports.subtitle":
      "لوحات بيانات مبنية من أنظمة المصدر مع ظهور حداثة البيانات والملكية.",
    "home.platform.scene.reports.operator": "فريق القيادة",
    "home.platform.scene.reports.focus": "عروض قرار دون تنقيب عن البيانات",
    "home.platform.scene.reports.queue.0.label": "صحة المصادر",
    "home.platform.scene.reports.queue.0.value": "تغذيات متصلة",
    "home.platform.scene.reports.queue.1.label": "حزمة المجلس",
    "home.platform.scene.reports.queue.1.value": "مراجعة المالك",
    "home.platform.scene.reports.queue.2.label": "التصديرات",
    "home.platform.scene.reports.queue.2.value": "مجدولة",
    "home.platform.scene.reports.lanes.0.label": "المدخلات",
    "home.platform.scene.reports.lanes.0.items.0": "المخزون",
    "home.platform.scene.reports.lanes.0.items.1": "المالية",
    "home.platform.scene.reports.lanes.0.items.2": "المبيعات",
    "home.platform.scene.reports.lanes.1.label": "العروض",
    "home.platform.scene.reports.lanes.1.items.0": "ملخص تنفيذي",
    "home.platform.scene.reports.lanes.1.items.1": "تفاصيل العمليات",
    "home.platform.scene.reports.lanes.1.items.2": "قائمة الاستثناءات",
    "home.platform.scene.reports.lanes.2.label": "التوزيع",
    "home.platform.scene.reports.lanes.2.items.0": "حزمة PDF",
    "home.platform.scene.reports.lanes.2.items.1": "تصدير CSV",
    "home.platform.scene.reports.lanes.2.items.2": "جدولة البريد",
    "home.platform.scene.reports.footer.0": "لوحات البيانات",
    "home.platform.scene.reports.footer.1": "المصادر",
    "home.platform.scene.reports.footer.2": "الصلاحيات",
    "home.platform.scene.reports.footer.3": "اللقطات",
    "home.why.eyebrow": "لماذا TRAFFODATA ERP",
    "home.why.title1": "العائد المركب",
    "home.why.title2": "للوضوح.",
    "home.why.efficiency": "كفاءة تشغيلية",
    "home.why.inventory": "تحكم أسرع بالمخزون",
    "home.why.manual": "عمل يدوي أقل",
    "home.why.productivity": "إنتاجية أعلى للفريق",
    "home.comparison.title": "TRAFFODATA مقابل مزودي الخدمات التقليديين",
    "home.comparison.goods": "برمجيات TRAFFODATA",
    "home.comparison.traditional": "مزودو الخدمات التقليديون",
    "home.comparison.traditionalMobile": "المزودون التقليديون",
    "home.comparison.paidDiscovery": "مكالمة اكتشاف مدفوعة",
    "home.comparison.row.0.label": "النهج",
    "home.comparison.row.0.goods": "رسم تدفق العمل قبل الشاشات",
    "home.comparison.row.0.traditional": "تحديد تطبيق عام",
    "home.comparison.row.1.label": "العملية",
    "home.comparison.row.1.goods": "إظهار الأنظمة والأدوار والاستثناءات",
    "home.comparison.row.1.traditional": "متطلبات مخفية داخل الاجتماعات",
    "home.comparison.row.2.label": "فلسفة التصميم",
    "home.comparison.row.2.goods": "واجهات مصقولة مدعومة بمنطق حقيقي",
    "home.comparison.row.2.traditional": "شاشات جميلة بعمليات هشة",
    "home.comparison.row.3.label": "بنية التطوير",
    "home.comparison.row.3.goods": "خلفيات وواجهات API ولوحات وموبايل معا",
    "home.comparison.row.3.traditional": "قطع منفصلة لا تتصل",
    "home.comparison.row.4.label": "التواصل",
    "home.comparison.row.4.goods": "تحديثات واضحة",
    "home.comparison.row.4.traditional": "وسطاء متعددون",
    "home.comparison.row.5.label": "المخرجات",
    "home.comparison.row.5.goods": "أنظمة تشغيلية جاهزة للإنتاج",
    "home.comparison.row.5.traditional": "نماذج ثابتة",
    "home.comparison.row.6.label": "الدعم",
    "home.comparison.row.6.goods": "عقلية شراكة طويلة المدى",
    "home.comparison.row.6.traditional": "مشاريع لمرة واحدة",
    "home.comparison.row.7.label": "أول محادثة",
    "home.comparison.row.7.goods": "نبدأ بمكالمة ملاءمة للمشروع",
    "home.comparison.row.7.traditional": "اكتشاف مدفوع قبل الوضوح",
    "home.projects.eyebrow": "أعمال مختارة",
    "home.projects.title": "مشاريع مميزة.",
    "home.projects.viewAll": "عرض كل دراسات الحالة",
    "home.projects.liveWorkflow": "تدفق عمل حي",
    "home.projects.item.wikifood-commerce-delivery-backend.t":
      "خلفية تجارة متعددة الموردين لـ WikiFood",
    "home.projects.item.wikifood-commerce-delivery-backend.c": "WikiFood",
    "home.projects.item.wikifood-commerce-delivery-backend.tag": "منتج موبايل",
    "home.projects.item.wikifood-commerce-delivery-backend.headline": "محرك طلبات متعدد الموردين",
    "home.projects.item.wikifood-commerce-delivery-backend.modules.0": "نقاط بيع الموردين",
    "home.projects.item.wikifood-commerce-delivery-backend.modules.1": "تطبيق العميل",
    "home.projects.item.wikifood-commerce-delivery-backend.modules.2": "تطبيق التوصيل",
    "home.projects.item.wikifood-commerce-delivery-backend.states.0": "طلبات مقسمة حسب المتجر",
    "home.projects.item.wikifood-commerce-delivery-backend.states.1": "محافظ وصرف",
    "home.projects.item.wikifood-commerce-delivery-backend.states.2": "دفع آمن على المخزون",
    "home.projects.item.wikifood-commerce-delivery-backend.action": "منصة Laravel API",
    "home.projects.item.printout-laravel-rest-api.t": "خلفية Printout",
    "home.projects.item.printout-laravel-rest-api.c": "Printout",
    "home.projects.item.printout-laravel-rest-api.tag": "منصة خلفية",
    "home.projects.item.printout-laravel-rest-api.headline": "واجهة API لتدفق الطباعة",
    "home.projects.item.printout-laravel-rest-api.modules.0": "نقاط REST",
    "home.projects.item.printout-laravel-rest-api.modules.1": "أدوار الإدارة",
    "home.projects.item.printout-laravel-rest-api.modules.2": "حالات الطلب",
    "home.projects.item.printout-laravel-rest-api.states.0": "تم استلام عرض السعر",
    "home.projects.item.printout-laravel-rest-api.states.1": "تم إرفاق الملفات",
    "home.projects.item.printout-laravel-rest-api.states.2": "أدرج في الإنتاج",
    "home.projects.item.printout-laravel-rest-api.action": "خلفية تشغيلية",
    "home.projects.item.taggz-ai-event-photography-platform.t":
      "منصة تصوير فعاليات بالذكاء الاصطناعي لـ Taggz",
    "home.projects.item.taggz-ai-event-photography-platform.c": "Taggz",
    "home.projects.item.taggz-ai-event-photography-platform.tag": "منصة ذكاء اصطناعي",
    "home.projects.item.taggz-ai-event-photography-platform.headline": "مطابقة صور الفعاليات",
    "home.projects.item.taggz-ai-event-photography-platform.modules.0": "قائمة الرفع",
    "home.projects.item.taggz-ai-event-photography-platform.modules.1": "مطابقة الوجه",
    "home.projects.item.taggz-ai-event-photography-platform.modules.2": "تسليم المعرض",
    "home.projects.item.taggz-ai-event-photography-platform.states.0": "تم استيراد الفعالية",
    "home.projects.item.taggz-ai-event-photography-platform.states.1": "تمت فهرسة الضيوف",
    "home.projects.item.taggz-ai-event-photography-platform.states.2": "الألبومات جاهزة",
    "home.projects.item.taggz-ai-event-photography-platform.action": "تدفق تسليم بالذكاء الاصطناعي",
    "home.projects.item.jawad-horse-riding-booking-platform.t": "منصة حجز ركوب الخيل JAWAD",
    "home.projects.item.jawad-horse-riding-booking-platform.c": "JAWAD",
    "home.projects.item.jawad-horse-riding-booking-platform.tag": "منتج موبايل",
    "home.projects.item.jawad-horse-riding-booking-platform.headline": "نظام حجز الإسطبل",
    "home.projects.item.jawad-horse-riding-booking-platform.modules.0": "تطبيق الراكب",
    "home.projects.item.jawad-horse-riding-booking-platform.modules.1": "مواعيد المدرب",
    "home.projects.item.jawad-horse-riding-booking-platform.modules.2": "المدفوعات",
    "home.projects.item.jawad-horse-riding-booking-platform.states.0": "اختيار الحصان",
    "home.projects.item.jawad-horse-riding-booking-platform.states.1": "حجز الدرس",
    "home.projects.item.jawad-horse-riding-booking-platform.states.2": "تأكيد الوصول",
    "home.projects.item.jawad-horse-riding-booking-platform.action": "تدفق حجز موبايل",
    "home.projects.item.elnasser-backend-dashboard.t": "خلفية ومحرك لوجستيات النصر",
    "home.projects.item.elnasser-backend-dashboard.c": "النصر",
    "home.projects.item.elnasser-backend-dashboard.tag": "نظام لوجستي",
    "home.projects.item.elnasser-backend-dashboard.headline": "مكتب تحكم التلبية",
    "home.projects.item.elnasser-backend-dashboard.modules.0": "المستودع",
    "home.projects.item.elnasser-backend-dashboard.modules.1": "المسارات",
    "home.projects.item.elnasser-backend-dashboard.modules.2": "المرتجعات",
    "home.projects.item.elnasser-backend-dashboard.states.0": "تم حجز المخزون",
    "home.projects.item.elnasser-backend-dashboard.states.1": "تم تعيين السائق",
    "home.projects.item.elnasser-backend-dashboard.states.2": "تم تتبع التوصيل",
    "home.projects.item.elnasser-backend-dashboard.action": "عمليات لوجستية",
    "home.projects.item.alnasser-ecommerce.t": "صفحة إطلاق تجارة إلكترونية للنصر",
    "home.projects.item.alnasser-ecommerce.c": "النصر",
    "home.projects.item.alnasser-ecommerce.tag": "نظام تجارة",
    "home.projects.item.alnasser-ecommerce.headline": "واجهة إطلاق التجارة",
    "home.projects.item.alnasser-ecommerce.modules.0": "بطل الكتالوج",
    "home.projects.item.alnasser-ecommerce.modules.1": "كتل الحملات",
    "home.projects.item.alnasser-ecommerce.modules.2": "دعوة الدفع",
    "home.projects.item.alnasser-ecommerce.states.0": "تصفح العرض",
    "home.projects.item.alnasser-ecommerce.states.1": "مقارنة المنتجات",
    "home.projects.item.alnasser-ecommerce.states.2": "بدء الطلب",
    "home.projects.item.alnasser-ecommerce.action": "مسار تحويل الواجهة",
    "home.tech.eyebrow": "البنية التقنية",
    "home.tech.title1": "مبني على أساس",
    "home.tech.title2": "نثق به لعقد.",
    "home.process.eyebrow": "كيف نعمل",
    "home.process.title1": "عملية واضحة، لا",
    "home.process.title2": "عرضا تسويقيا.",
    "home.process.discovery.title": "الاكتشاف",
    "home.process.discovery.text":
      "ندخل مع فريقك لرسم العمليات والقيود والمشكلات غير المحلولة التي تستحق الحل.",
    "home.process.strategy.title": "الاستراتيجية",
    "home.process.strategy.text":
      "نحدد الوحدات ونموذج البيانات ومسار الإطلاق بتسلسل يحقق مكاسب سريعة وقابلة للقياس.",
    "home.process.design.title": "التصميم",
    "home.process.design.text": "واجهات مصممة حول طريقة عمل فريقك فعلا: هادئة وسريعة وسهلة التعلم.",
    "home.process.development.title": "التطوير",
    "home.process.development.text":
      "هندسة بدورات مرنة مع عروض أسبوعية وشفافية كاملة حول الجودة والتقدم.",
    "home.process.deployment.title": "الإطلاق",
    "home.process.deployment.text":
      "نقل بيانات وتدريب وشراكة طويلة المدى. نبقى معك بينما يتطور العمل.",
    "home.testimonials.eyebrow": "المشغلون يتحدثون",
    "home.testimonials.label": "آراء العملاء",
    "home.testimonials.show": "عرض الرأي",
    "home.testimonials.quote.0.q":
      "استبدلت TRAFFODATA بهدوء أربعة أنظمة قديمة. انتقل إقفالنا المالي من اثني عشر يوما إلى ثلاثة.",
    "home.testimonials.quote.0.a": "ليلى عثمان",
    "home.testimonials.quote.0.r": "المديرة المالية، Aurora Industries",
    "home.testimonials.quote.1.q":
      "إنه أكثر منتج مؤسسي مدروس استخدمته. كل شاشة تبدو مصممة للشخص الذي ينجز العمل فعلا.",
    "home.testimonials.quote.1.a": "ماركوس رايلي",
    "home.testimonials.quote.1.r": "مدير العمليات، Halcyon Logistics",
    "home.testimonials.quote.2.q":
      "أطلقناه عبر 38 متجرا خلال ربع سنة. تبناه الفريق دون جلسة تدريب واحدة.",
    "home.testimonials.quote.2.a": "ناديا بارك",
    "home.testimonials.quote.2.r": "رئيسة التجزئة، Vertex",
    "home.cta.eyebrow": "ابدأ المحادثة",
    "home.cta.title1": "جاهز لتحويل",
    "home.cta.title2": "عملك؟",
    "home.cta.copy": "مكالمة 30 دقيقة مع فريقنا. سنريك المنصة بعد ربطها بعملياتك.",
    "home.cta.emailPrefix": "أو راسل",
    "home.cta.badge.domain": "نطاق بريد موثق",
    "home.cta.badge.scope": "ERP، نقاط بيع، مخزون، مستودعات",
    "home.cta.badge.review": "مراجعة تقنية سريعة",
    "home.cta.badge.next": "خطوة تالية واضحة",
    "home.faq.eyebrow": "الأسئلة الشائعة",
    "home.faq.title1": "أسئلة،",
    "home.faq.title2": "وإجاباتها.",
    "home.faq.copy": "ما تسأله الفرق عادة قبل المكالمة الأولى.",
    "home.faq.build.q": "ماذا تبني TRAFFODATA؟",
    "home.faq.build.a":
      "برمجيات تشغيلية مخصصة: الخلفيات ولوحات التحكم وتطبيقات الموبايل والأتمتة التي يعمل بها النشاط. يشمل ذلك المخزون والمستودعات ونقاط البيع والمحاسبة و CRM والأتمتة بالذكاء الاصطناعي، إضافة إلى أنظمة الاتصالات مثل سنترالات IP-PBX والكول سنتر والشات المباشر.",
    "home.faq.fit.q": "ما الشركات الأنسب للعمل معنا؟",
    "home.faq.fit.a":
      "شركات التجارة واللوجستيات والتجزئة والخدمات والنمو التي تجاوزت الجداول والأدوات المنفصلة، وتحتاج برمجيات مبنية حول طريقة عمل فرقها فعلا.",
    "home.faq.process.q": "كيف يسير المشروع؟",
    "home.faq.process.a":
      "على خمس مراحل: الاكتشاف والاستراتيجية والتصميم والتطوير والإطلاق. نرسم عملياتك أولا، ثم نحدد الوحدات ومسار الإطلاق، ثم نبني بدورات مرنة مع عروض أسبوعية. يشمل الإطلاق نقل البيانات والتدريب، ونبقى معك بينما يتطور العمل.",
    "home.faq.integration.q": "هل يمكنكم العمل مع الأنظمة التي نستخدمها حاليا؟",
    "home.faq.integration.a":
      "نعم. تكامل الأنظمة من خدماتنا الأساسية: نبني وحدات وتكاملات مخصصة للشركات التي تجاوزت الأدوات المنفصلة، ليرتبط النظام الجديد بما تعمل به بالفعل.",
    "home.faq.markets.q": "هل تعملون مع شركات خارج مصر؟",
    "home.faq.markets.a":
      "نعم. تبني TRAFFODATA وتدعم برمجيات للشركات في مصر والخليج والأسواق الدولية.",
    "home.faq.stack.q": "ما التقنيات التي تبنون بها؟",
    "home.faq.stack.a":
      "Laravel و PHP و Node.js للخلفية، و React و Next.js و Flutter للويب والموبايل، و MySQL و PostgreSQL و Redis للبيانات، و Docker و AWS للبنية التحتية.",
    "home.faq.start.q": "كيف نبدأ؟",
    "home.faq.start.a":
      "احجز مكالمة 30 دقيقة مع فريقنا وسنريك المنصة بعد ربطها بعملياتك. يمكنك أيضا مراسلتنا على info@traffodata.com.",
    "home.footer.pages": "الصفحات",
    "home.footer.products": "المنتجات",
    "home.footer.company": "الشركة",
    "home.footer.start": "ابدأ",
    "home.footer.productsLink": "المنتجات",
    "home.footer.egyptSolutions": "حلول برمجية في مصر",
    "home.footer.gccSolutions": "حلول برمجية للخليج",
    "home.footer.erp": "أنظمة ERP",
    "home.footer.inventory": "المخزون",
    "home.footer.warehouse": "المستودعات",
    "home.footer.pos": "نقاط البيع",
    "home.footer.accounting": "المحاسبة",
    "home.footer.selectedWork": "أعمال مختارة",
    "home.footer.howWeWork": "كيف نعمل",
    "home.footer.email": "راسل info@traffodata.com",
    "home.footer.description":
      "برمجيات ERP ومخزون ومستودعات ونقاط بيع ومحاسبة وCRM وذكاء اصطناعي للمشغلين الذين يبنون أعمالا جادة.",
    "home.footer.legalName": "TRAFFODATA Technologies.",
    "home.footer.rights": "جميع الحقوق محفوظة.",
    "home.footer.backToTop": "العودة للأعلى",
    "work.filters.label": "مرشحات الأعمال",
    "work.filter.all": "الكل",
    "work.filter.operations": "العمليات",
    "work.filter.commerce": "التجارة",
    "work.filter.dashboards": "لوحات البيانات",
    "work.filter.mobile": "موبايل",
    "work.filter.web": "ويب",
    "work.hero.eyebrow": "أنظمة مختارة",
    "work.hero.title": "إثبات لمشغلين جادين.",
    "work.hero.copy":
      "إثبات من شركات لديها تدفقات عمل حقيقية وفرق حقيقية وأموال حقيقية تتحرك عبر النظام. استكشف المنصات الخلفية ولوحات البيانات ومنتجات الموبايل ومحركات التجارة وأنظمة المخزون والأدوات الداخلية المبنية حول ضغط التشغيل.",
    "work.hero.backdrop": "المشاريع",
    "work.project.view": "عرض المشروع",
    "work.empty": "لا توجد دراسات حالة تطابق هذا المرشح بعد. اعرض كل الأعمال لتصفح الأرشيف.",
    "work.cta.eyebrow": "لديك تدفق عمل مشابه؟",
    "work.cta.title": "أحضر لنا مشكلة التشغيل وسنرسم النظام المختبئ داخلها.",
    "work.process.title": "مبني حول ضغط التشغيل.",
    "work.process.copy":
      "يبدأ العمل حيث تتحرك الشركة فعلا: الكاونترات، الأرصفة، الرفع، المدفوعات، الموافقات، الاستثناءات، ونهاية الشهر.",
    "work.process.map.title": "ارسم أرضية العمل",
    "work.process.map.text":
      "نبدأ من نقاط التسليم والطوابير والاستثناءات ومسارات الموافقة التي يعيشها المشغلون فعلا.",
    "work.process.prototype.title": "اختبر الضغط",
    "work.process.prototype.text":
      "تستخدم المراجعات الأسبوعية طلبات وحالات مخزون وقواعد مالية واقعية بدلا من بيانات عرض مصقولة.",
    "work.process.rollout.title": "رتب الإطلاق",
    "work.process.rollout.text":
      "تقطع خطط الإطلاق حول المخاطر ونوافذ التدريب ورفع تشغيلي قابل للقياس.",
    "work.visual.retail": "التجزئة",
    "work.visual.live": "مباشر",
    "work.visual.wavePlan": "خطة الموجة",
    "work.visual.depot": "المستودع",
    "work.visual.picksHour": "عمليات اختيار / ساعة",
    "work.visual.closeBoard": "لوحة الإغلاق",
    "work.visual.days": "أيام",
    "work.visual.entitiesReconciled": "كيانات تمت مطابقتها",
    "work.visual.routeDesk": "مكتب المسارات",
    "work.visual.skuReservations": "حجوزات SKU",
    "work.visual.preview": "معاينة",
    "project.backToWork": "العودة إلى الأعمال",
    "project.work": "الأعمال",
    "project.notFound.title": "المشروع غير موجود.",
    "project.notFound.copy":
      "دراسة الحالة هذه غير متاحة. فهرس الأعمال يحتوي قائمة المشاريع الحالية.",
    "project.open": "فتح المشروع",
    "project.stat.system": "النظام",
    "project.stat.timeline": "الجدول الزمني",
    "project.stat.launch": "الإطلاق",
    "project.stat.year": "السنة",
    "project.deliveryScope": "نطاق التسليم",
    "project.stack.title": "البنية والقدرات.",
    "project.stack.copy": "تبقى البصمة التقنية واضحة دون تحويل دراسة الحالة إلى قائمة جافة.",
    "project.capabilities": "قدرات",
    "project.notes.title": "ملاحظات البناء والإثبات.",
    "project.related.title": "أنظمة أخرى تحت الضغط.",
    "project.allWork": "كل الأعمال",
    "project.media.banner": "لافتة المشروع",
    "project.media.generated": "لافتة نظام مولدة",
    "project.media.image": "صورة المشروع",
    "project.media.liveModel": "نموذج حي",
    "project.media.signal": "إشارة",
    "project.media.alt": "وسائط المشروع",
    "work.item.forsa-logistics-website.type": "موقع لوجستي",
    "work.item.forsa-logistics-website.summary":
      "موقع لوجستي ثنائي اللغة في السعودية يربط الشركات بالسائقين وشركات النقل من أول طلب حتى تنسيق التسليم.",
    "work.item.forsa-logistics-website.scope": "Next.js وTypeScript",
    "work.item.forsa-logistics-website.outcome": "مشروع مباشر",
    "work.item.forsa-logistics-website.year": "أعمال مختارة",
    "work.item.forsa-logistics-website.duration": "مباشر",
    "work.item.forsa-logistics-website.team": "المنتج والتصميم والهندسة",
    "work.item.wikifood-commerce-delivery-backend.type": "منتج موبايل",
    "work.item.wikifood-commerce-delivery-backend.summary":
      "منصة Laravel 10 خلفية وواجهات API كاملة لتطبيق تجارة متعدد البائعين على الويب وثلاثة تطبيقات موبايل للبائعين والعملاء وعمليات التوصيل.",
    "work.item.wikifood-commerce-delivery-backend.scope": "Laravel 10 وPHP 8.2",
    "work.item.wikifood-commerce-delivery-backend.outcome": "مشروع مباشر",
    "work.item.wikifood-commerce-delivery-backend.year": "أعمال مختارة",
    "work.item.wikifood-commerce-delivery-backend.duration": "مباشر",
    "work.item.wikifood-commerce-delivery-backend.team": "المنتج والهندسة والتوصيل",
    "work.item.wikifood-commerce-delivery-backend.description":
      "منصة Laravel 10 خلفية وواجهات API كاملة لتطبيق تجارة متعدد البائعين على الويب وثلاثة تطبيقات موبايل للبائعين والعملاء وعمليات التوصيل.",
    "work.item.wikifood-commerce-delivery-backend.headline":
      "منصة WikiFood الخلفية للتجارة متعددة البائعين",
    "work.item.wikifood-commerce-delivery-backend.detailIntro":
      "منصة Laravel 10 خلفية وواجهات API كاملة لتطبيق تجارة متعدد البائعين على الويب وثلاثة تطبيقات موبايل للبائعين والعملاء وعمليات التوصيل.",
    "work.item.wikifood-commerce-delivery-backend.challenge":
      "بنيت وصنت وحدات للطلبات والطلبات الفرعية وتدفقات نقاط البيع والمنتجات والبائعين والعملاء ومندوبي التوصيل والمستودعات والمخزون والقسائم والحملات واللافتات والإعلانات والاشتراكات والمحافظ والصرف والتقارير والضرائب وضريبة القيمة المضافة. تدعم طبقة API المصادقة والسلة والدفع وتتبع الطلبات والمحافظ ونقاط الولاء والإشعارات والدردشة والمراجعات وتتبع الموقع وتحديثات حالة التوصيل عبر الويب والموبايل.",
    "work.item.wikifood-commerce-delivery-backend.build":
      "نفذت تدفقات نقاط بيع للإدارة والبائعين مع خصومات نسبية على مستوى الصنف، والتحقق من سعر الشراء، وإعادة حساب الضرائب، وتعديل الطلبات، ووضع الطلبات بأمان على المخزون. حسنت إدارة الطلبات بتتبع الطلب الرئيسي والفرعي، وواجهات إلغاء، واسترجاع المخزون، وفلاتر مباشرة، وترقيم صفحات، وحفظ موضع التمرير، وتحديث تجزئة الإيصال، وإجماليات دقيقة للطلب الرئيسي.",
    "work.item.wikifood-commerce-delivery-backend.impact":
      "أضفت أنظمة ترويج للمتاجر والفئات وإعلانات الأصناف وبيانات إعادة التوجيه والحملات والبيع الخاطف والكاش باك والقسائم واللافتات ودعم العلامات العامة. حسنت إدارة الكتالوج عبر إجراءات جماعية ومعارض منتجات وتصفية علامات ومخزون مستودعات ومنطق توفر دائم وتنوعات وإضافات وموردين ووحدات وسمات وتدفقات اعتماد المنتجات. كما بنيت سجلات نشاط وصلاحيات أدوار ووحدات وتحكم وصول وتصديرات ومعاملات محافظ وطرق سحب وأرباح مندوبي توصيل وتقارير ضريبية.",
    "work.item.wikifood-commerce-delivery-backend.detailSections.0.title": "نظرة عامة على المشروع",
    "work.item.wikifood-commerce-delivery-backend.detailSections.0.text":
      "WikiFood منصة تجارة وإدارة توصيل متعددة البائعين على نطاق واسع، مبنية لعمليات الطعام والبقالة والصيدليات والتجارة والطرود. طورت وخصصت خلفية Laravel التي تشغل تطبيق الويب التجاري وثلاثة تطبيقات موبايل متصلة: تطبيق البائع، وتطبيق العميل للتجارة، وتطبيق التوصيل.",
    "work.item.wikifood-commerce-delivery-backend.detailSections.1.title":
      "نطاق الخلفية وواجهات API",
    "work.item.wikifood-commerce-delivery-backend.detailSections.1.text":
      "بنيت وصنت وحدات للطلبات والطلبات الفرعية وتدفقات نقاط البيع والمنتجات والبائعين والعملاء ومندوبي التوصيل والمستودعات والمخزون والقسائم والحملات واللافتات والإعلانات والاشتراكات والمحافظ والصرف والتقارير والضرائب وضريبة القيمة المضافة. تدعم طبقة API المصادقة والسلة والدفع وتتبع الطلبات والمحافظ ونقاط الولاء والإشعارات والدردشة والمراجعات وتتبع الموقع وتحديثات حالة التوصيل عبر المنظومة.",
    "work.item.wikifood-commerce-delivery-backend.detailSections.2.title": "عمليات التجارة",
    "work.item.wikifood-commerce-delivery-backend.detailSections.2.text":
      "نفذت تدفقات نقاط بيع للإدارة والبائعين مع خصومات نسبية على مستوى الصنف، والتحقق من سعر الشراء، وإعادة حساب الضرائب، وتعديل الطلبات، ووضع الطلبات بأمان على المخزون. حسنت إدارة الطلبات بتتبع الطلب الرئيسي والفرعي، وواجهات إلغاء، واسترجاع المخزون، وفلاتر مباشرة، وترقيم صفحات، وحفظ موضع التمرير، وتحديث تجزئة الإيصال، وإجماليات دقيقة للطلب الرئيسي.",
    "work.item.wikifood-commerce-delivery-backend.detailSections.3.title":
      "الاستيراد والمدفوعات والعروض",
    "work.item.wikifood-commerce-delivery-backend.detailSections.3.text":
      "بنيت أدوات استيراد متقدمة من Excel وFodex وWiki مع ربط أعمدة ديناميكي، ومعاينات قابلة للتعديل، واكتشاف إنشاء أو تحديث، ومنطق تحويل مخزون، والتحقق حسب المستودع، واستيراد جماعي أكثر أمانا للمنتجات والطلبات. دمجت وصنت بوابات دفع مثل Stripe وPayPal وRazorpay وPaystack وFlutterwave وPaymob وPaytabs وMercadoPago وSSLCommerz وBkash وLiqPay وSenangPay وPaytm وPhonePe وXendit.",
    "work.item.wikifood-commerce-delivery-backend.detailSections.4.title": "أدوات التشغيل",
    "work.item.wikifood-commerce-delivery-backend.detailSections.4.text":
      "أضفت أنظمة ترويج للمتاجر والفئات وإعلانات الأصناف وبيانات إعادة التوجيه والحملات والبيع الخاطف والكاش باك والقسائم واللافتات ودعم العلامات العامة. حسنت إدارة الكتالوج عبر إجراءات جماعية ومعارض منتجات وتصفية علامات ومخزون مستودعات ومنطق توفر دائم وتنوعات وإضافات وموردين ووحدات وسمات وتدفقات اعتماد المنتجات. كما بنيت سجلات نشاط وصلاحيات أدوار ووحدات وتحكم وصول وتصديرات ومعاملات محافظ وطرق سحب وأرباح مندوبي توصيل وتقارير ضريبية.",
    "work.item.wikifood-commerce-delivery-backend.stats.0": "منتج موبايل",
    "work.item.wikifood-commerce-delivery-backend.stats.1": "Laravel 10",
    "work.item.wikifood-commerce-delivery-backend.outcomes.0": "منتج موبايل",
    "work.item.wikifood-commerce-delivery-backend.outcomes.1": "Laravel 10",
    "work.item.wikifood-commerce-delivery-backend.outcomes.2": "PHP 8.2",
    "work.item.wikifood-commerce-delivery-backend.outcomes.3": "رابط مشروع خارجي",
    "work.item.wikifood-commerce-delivery-backend.timeline.0.label": "نظرة عامة على المشروع",
    "work.item.wikifood-commerce-delivery-backend.timeline.0.text":
      "WikiFood منصة تجارة وإدارة توصيل متعددة البائعين على نطاق واسع، مبنية لعمليات الطعام والبقالة والصيدليات والتجارة والطرود. طورت وخصصت خلفية Laravel التي تشغل تطبيق الويب التجاري وثلاثة تطبيقات موبايل متصلة: تطبيق البائع، وتطبيق العميل للتجارة، وتطبيق التوصيل.",
    "work.item.wikifood-commerce-delivery-backend.timeline.1.label": "الخلفية",
    "work.item.wikifood-commerce-delivery-backend.timeline.1.text":
      "بنيت وصنت وحدات للطلبات والطلبات الفرعية وتدفقات نقاط البيع والمنتجات والبائعين والعملاء ومندوبي التوصيل والمستودعات والمخزون والقسائم والحملات واللافتات والإعلانات والاشتراكات والمحافظ والصرف والتقارير والضرائب وضريبة القيمة المضافة. تدعم طبقة API المصادقة والسلة والدفع وتتبع الطلبات والمحافظ ونقاط الولاء والإشعارات والدردشة والمراجعات وتتبع الموقع وتحديثات حالة التوصيل عبر المنظومة.",
    "work.item.wikifood-commerce-delivery-backend.timeline.2.label": "عمليات التجارة",
    "work.item.wikifood-commerce-delivery-backend.timeline.2.text":
      "نفذت تدفقات نقاط بيع للإدارة والبائعين مع خصومات نسبية على مستوى الصنف، والتحقق من سعر الشراء، وإعادة حساب الضرائب، وتعديل الطلبات، ووضع الطلبات بأمان على المخزون. حسنت إدارة الطلبات بتتبع الطلب الرئيسي والفرعي، وواجهات إلغاء، واسترجاع المخزون، وفلاتر مباشرة، وترقيم صفحات، وحفظ موضع التمرير، وتحديث تجزئة الإيصال، وإجماليات دقيقة للطلب الرئيسي.",
    "work.item.printout-laravel-rest-api.type": "منصة خلفية",
    "work.item.printout-laravel-rest-api.summary":
      "خلفية Laravel 10 REST API لمنصة طباعة وتوصيل أونلاين تربط العملاء والإدارة والبائعين ومندوبي التوصيل عبر وحدات تطبيق منفصلة.",
    "work.item.printout-laravel-rest-api.scope": "Laravel 10 وPHP",
    "work.item.printout-laravel-rest-api.outcome": "مشروع مباشر",
    "work.item.printout-laravel-rest-api.year": "أعمال مختارة",
    "work.item.printout-laravel-rest-api.duration": "مباشر",
    "work.item.printout-laravel-rest-api.team": "المنتج والهندسة والتوصيل",
    "work.item.taggz-ai-event-photography-platform.type": "منتج موبايل",
    "work.item.taggz-ai-event-photography-platform.summary":
      "منصة تصوير فعاليات بالذكاء الاصطناعي مع خلفية Laravel API ولوحة إدارة Next.js للفعاليات وتدفقات الوسائط والمدفوعات والتحليلات والمراجعة والصلاحيات.",
    "work.item.taggz-ai-event-photography-platform.scope": "Laravel 13 وPHP 8.3",
    "work.item.taggz-ai-event-photography-platform.outcome": "مشروع مباشر",
    "work.item.taggz-ai-event-photography-platform.year": "أعمال مختارة",
    "work.item.taggz-ai-event-photography-platform.duration": "مباشر",
    "work.item.taggz-ai-event-photography-platform.team": "المنتج والهندسة والتوصيل",
    "work.item.taggz-event-photography-website.type": "موقع منتج",
    "work.item.taggz-event-photography-website.summary":
      "موقع منتج يشرح تجربة صور الفعاليات في Taggz للضيوف والمضيفين والمصورين ضمن تجربة واحدة متصلة.",
    "work.item.taggz-event-photography-website.scope": "Next.js وReact وTypeScript",
    "work.item.taggz-event-photography-website.outcome": "مشروع مباشر",
    "work.item.taggz-event-photography-website.year": "أعمال مختارة",
    "work.item.taggz-event-photography-website.duration": "مباشر",
    "work.item.taggz-event-photography-website.team": "المنتج والتصميم والهندسة",
    "work.item.jawad-horse-riding-booking-platform.type": "منتج موبايل",
    "work.item.jawad-horse-riding-booking-platform.summary":
      "سوق حجوزات React Native متعدد المنصات لتجارب ركوب الخيل في مصر، يربط الفرسان بالإسطبلات والخيول والفعاليات والمدارس والمصورين.",
    "work.item.jawad-horse-riding-booking-platform.scope": "React Native وTypeScript",
    "work.item.jawad-horse-riding-booking-platform.outcome": "مشروع مباشر",
    "work.item.jawad-horse-riding-booking-platform.year": "أعمال مختارة",
    "work.item.jawad-horse-riding-booking-platform.duration": "مباشر",
    "work.item.jawad-horse-riding-booking-platform.team": "المنتج والهندسة والتوصيل",
    "work.item.elnasser-backend-dashboard.type": "منصة خلفية",
    "work.item.elnasser-backend-dashboard.summary":
      "خلفية تجارة ولوجستيات مؤسسية متقدمة مبنية على Laravel، تدير تصنيفات منتجات متعددة المستويات ولوجستيات معقدة وواجهات API قابلة للتوسع ومعالجة بيانات لحظية.",
    "work.item.elnasser-backend-dashboard.scope": "Laravel وPHP",
    "work.item.elnasser-backend-dashboard.outcome": "بناء خاص",
    "work.item.elnasser-backend-dashboard.year": "أعمال مختارة",
    "work.item.elnasser-backend-dashboard.duration": "خاص",
    "work.item.elnasser-backend-dashboard.team": "المنتج والهندسة والتوصيل",
    "work.item.blueprint-authority-construction-platform.title":
      "منصة Blueprint Authority لإدارة مشاريع البناء",
    "work.item.blueprint-authority-construction-platform.client": "Blueprint Authority",
    "work.item.blueprint-authority-construction-platform.type": "منصة إنشاءات",
    "work.item.blueprint-authority-construction-platform.description":
      "منصة ثنائية اللغة لمشاريع البناء يدير فيها المالك والاستشاري والمقاول التصميم والمناقصة والعقد وأعمال الموقع والدفع على سجل واحد مشترك وقابل للتدقيق.",
    "work.item.blueprint-authority-construction-platform.summary":
      "منصة ثنائية اللغة لمشاريع البناء يدير فيها المالك والاستشاري والمقاول التصميم والمناقصة والعقد وأعمال الموقع والدفع على سجل واحد مشترك وقابل للتدقيق.",
    "work.item.blueprint-authority-construction-platform.scope": "Laravel 13 وNext.js 16",
    "work.item.blueprint-authority-construction-platform.outcome": "مشروع مباشر",
    "work.item.blueprint-authority-construction-platform.year": "أعمال مختارة",
    "work.item.blueprint-authority-construction-platform.duration": "مباشر",
    "work.item.blueprint-authority-construction-platform.team": "المنتج والهندسة والتوصيل",
    "work.item.blueprint-authority-construction-platform.headline":
      "مشروع واحد، سجل واحد: من التصميم إلى الدفع في مشاريع البناء",
    "work.item.blueprint-authority-construction-platform.detailIntro":
      "تدير Blueprint Authority مشروع البناء من أول رسم حتى آخر دفعة في مكان واحد. تعمل شركة المالك والاستشاري والمقاول على السجل نفسه بدلا من تبادل الملفات والخطابات ورسائل واتساب، ويرى كل شخص ما يسمح به دوره في المشروع فقط. والمنصة مبنية للسوق المصري بالعربية والإنجليزية بالكامل.",
    "work.item.blueprint-authority-construction-platform.challenge":
      "في أغلب المشروعات يتوزع السجل بين مجموعات واتساب وجداول Excel وملفات ورقية، فلا يتأكد أحد من الرسم الحالي أو من اعتمد ماذا. وعلى ثلاث شركات بمصالح مختلفة أن تتشارك حقيقة واحدة دون أن ترى بيانات بعضها الخاصة: ميزانية المالك أو سعر عطاء مقاول آخر.",
    "work.item.blueprint-authority-construction-platform.build":
      "بنينا واجهة Laravel برمجية مع MySQL و Redis ولوحة تحكم Next.js تنقل المشروع عبر خمس مراحل: مراجعة التصميم، والمناقصة المغلقة، وتوقيع العقد وتسليم الموقع، وطلبات الاستلام وتقارير الموقع، وشهادات الدفع. وتسلم كل مرحلة نتيجتها المعتمدة للمرحلة التالية، فلا يعاد إدخال شيء بين الشركات.",
    "work.item.blueprint-authority-construction-platform.impact":
      "لكل رسم وطلب استلام وقرار ودفعة سجل واحد مشترك وقابل للتدقيق لا يستطيع أحد تعديله أو حذفه، ويفتح كل شخص التطبيق ليرى ما ينتظره اليوم. ويعمل مهندسو الموقع من الهاتف، ويحصل مستخدمو المكتب على سجلات قابلة للطباعة وتنزيلات بصيغة جداول.",
    "work.item.blueprint-authority-construction-platform.stats.0": "منصة إنشاءات",
    "work.item.blueprint-authority-construction-platform.stats.1": "من التصميم إلى الدفع",
    "work.item.blueprint-authority-construction-platform.modules.0": "سجل الرسومات والمراجعات",
    "work.item.blueprint-authority-construction-platform.modules.1": "مناقصات مغلقة ومشفرة",
    "work.item.blueprint-authority-construction-platform.modules.2": "تقرير الترسية وخطاب الترسية",
    "work.item.blueprint-authority-construction-platform.modules.3": "توقيع العقد داخل التطبيق",
    "work.item.blueprint-authority-construction-platform.modules.4": "اعتماد تسليم الموقع",
    "work.item.blueprint-authority-construction-platform.modules.5":
      "طلبات الاستلام وتقارير عدم المطابقة",
    "work.item.blueprint-authority-construction-platform.modules.6": "تقارير الموقع اليومية",
    "work.item.blueprint-authority-construction-platform.modules.7":
      "استيراد البرنامج الزمني من Primavera P6",
    "work.item.blueprint-authority-construction-platform.modules.8": "المستخلصات وشهادات الدفع",
    "work.item.blueprint-authority-construction-platform.modules.9":
      "سجل النشاط والصلاحيات حسب الدور",
    "work.item.blueprint-authority-construction-platform.outcomes.0": "خمس مراحل للمشروع",
    "work.item.blueprint-authority-construction-platform.outcomes.1": "ثلاث شركات وسجل واحد",
    "work.item.blueprint-authority-construction-platform.outcomes.2": "عربي وإنجليزي",
    "work.item.blueprint-authority-construction-platform.outcomes.3": "رابط المشروع",
    "work.item.blueprint-authority-construction-platform.timeline.0.label": "التصميم",
    "work.item.blueprint-authority-construction-platform.timeline.0.text":
      "تراجع الرسومات ومراجعاتها وتعتمد في مكان واحد، ولا يبني الموقع إلا من المراجعة المعتمدة.",
    "work.item.blueprint-authority-construction-platform.timeline.1.label": "المناقصة",
    "work.item.blueprint-authority-construction-platform.timeline.1.text":
      "تشفر أسعار العطاء عند التقديم وتبقى مغلقة حتى تفتحها اللجنة معا، وتسجل الترسية مع سببها.",
    "work.item.blueprint-authority-construction-platform.timeline.2.label": "العقد",
    "work.item.blueprint-authority-construction-platform.timeline.2.text":
      "يصبح جدول الكميات المسعر هو العقد، ويوقع كل طرف النسخة نفسها داخل التطبيق، ثم يسلم الموقع.",
    "work.item.blueprint-authority-construction-platform.timeline.3.label": "الموقع",
    "work.item.blueprint-authority-construction-platform.timeline.3.text":
      "تنتقل طلبات الاستلام وتقارير عدم المطابقة والتقارير اليومية والصور والملاحظات الصوتية من الموقع مباشرة إلى السجل.",
    "work.item.blueprint-authority-construction-platform.timeline.4.label": "الدفع",
    "work.item.blueprint-authority-construction-platform.timeline.4.text":
      "يراجع كل مستخلص مقابل أعمال تم استلامها واعتمادها، ويعتمده الاستشاري ثم يوافق عليه المالك.",
    "work.item.blueprint-authority-construction-platform.detailSections.0.title":
      "التصميم: معتمد لا مفترض",
    "work.item.blueprint-authority-construction-platform.detailSections.0.text":
      "يعرض سجل الرسومات كل رسم برقمه وتخصصه ومراجعته الحالية، وتبقى كل مراجعة (P01 و P02 و C01…) في السجل مع من أصدرها ومتى. وتبقى التعليقات والردود مع الرسم حتى إغلاقها، ويثبت مهندس التصميم ملاحظات للموقع على المكان المحدد في الرسم، وتصدر الرسومات رسميا عبر خطابات إرسال يسجل استلامها مسؤول الوثائق لدى المالك. ويوقع المراجع ثم يعتمد المالك، مع تقارير لمدد المراجعة وحمل عمل الفريق للمديرين.",
    "work.item.blueprint-authority-construction-platform.detailSections.1.title":
      "المناقصة: مغلقة حتى الفتح",
    "work.item.blueprint-authority-construction-platform.detailSections.1.text":
      "تجهز المناقصة من التصميم المعتمد بالنطاق والمستندات والمواعيد وقواعد التقييم. ويجد المقاولون المسجلون المناقصات المنشورة ويسجلون اهتمامهم ويمرون بالتأهيل المسبق ويتلقون الاستفسارات والملاحق في الوقت نفسه. وتشفر أسعار العطاء عند التقديم فلا يقرؤها أحد قبل الفتح، حتى المالك. ولا تفتح اللجنة العطاءات إلا بعد الموعد النهائي وبحضور النصاب، ويقيم المقيمون كل عطاء مقابل درجة نجاح، ويرسي الرئيس التنفيذي المناقصة بسبب مكتوب في تقرير ترسية من صفحة واحدة وخطاب ترسية.",
    "work.item.blueprint-authority-construction-platform.detailSections.2.title":
      "العقد: موقع على النسخة نفسها",
    "work.item.blueprint-authority-construction-platform.detailSections.2.text":
      "تتحول الترسية المقبولة إلى مسودة عقد دون إعادة إدخال، ويصبح جدول الكميات الذي سعره المقاول قائمة أعمال العقد. ويوقع كل طرف النسخة نفسها داخل التطبيق، ويظهر السجل من وقع أي نسخة ومتى. ويعين المالك الاستشاري المشرف، ويحدد مدد الرد على طلبات الاستلام، ويستورد البرنامج الزمني للمقاول من Primavera P6 بصيغة ‎.xer‎ أو P6 XML لمتابعة التقدم أسبوعيا. ثم يعتمد المالك والاستشاري والمقاول تسليم الموقع.",
    "work.item.blueprint-authority-construction-platform.detailSections.3.title":
      "الموقع: يبنى ويسجل",
    "work.item.blueprint-authority-construction-platform.detailSections.3.text":
      "مصمم لمن يقف في الموقع وفي يده هاتف. يرفع المقاول طلبات الاستلام بالصور وحتى ثلاث ملاحظات صوتية بالعربية أو الإنجليزية، ويستلمها الاستشاري ويقيمها. وتتحول طلبات الاستلام المرفوضة إلى تقارير عدم مطابقة تتابع حتى الإغلاق، وتراجع رسومات الورشة مقابل التصميم المعتمد، ويسجل التقرير اليومي الطقس والعمالة والمعدات والتقدم. ويثبت التطبيق على الشاشة الرئيسية للهاتف دون متجر تطبيقات.",
    "work.item.blueprint-authority-construction-platform.detailSections.4.title":
      "الدفع: مقابل أعمال معتمدة",
    "work.item.blueprint-authority-construction-platform.detailSections.4.text":
      "لا يشمل المستخلص إلا كميات من طلبات استلام معتمدة. ويعتمد مهندس الكميات والمهندس المقيم كل بند أو يخفضه بسبب مكتوب، ويرى الرئيس التنفيذي للمالك الإجمالي والمحتجز والصافي قبل الموافقة مع تاريخ الاستحقاق، وتسجل الإدارة المالية الدفع ويؤكد المقاول الاستلام. وتوجد نزاعات الكميات وأوامر التغيير والإنجاز والعيوب وسجل كامل للمدفوعات في السجل نفسه.",
    "work.item.blueprint-authority-construction-platform.detailSections.5.title":
      "عبر المشروع: سجل واحد للجميع",
    "work.item.blueprint-authority-construction-platform.detailSections.5.text":
      "تحدد الأدوار ما يراه كل شخص وما يفعله، ولا تغادر ميزانية المالك شركته. ويسجل سجل النشاط كل إجراء ومن قام به ومتى، ولا يستطيع أحد تعديل سطر أو حذفه. ولكل عقد محادثة لفريقه المعين، ومربع بحث واحد يجد أي رسم أو طلب أو مستخلص، ويمكن تنزيل أي قائمة أو طباعتها مع تسجيل التنزيل. وتعمل كل شاشة بالعربية والإنجليزية مع الاتجاه من اليمين إلى اليسار، وسمات ألوان تحفظ في حساب كل شخص.",
    "work.item.blueprint-authority-construction-platform.imageLabels.0":
      "الرسومات: التخصصات الخمسة معتمدة ومجمدة",
    "work.item.blueprint-authority-construction-platform.imageLabels.1":
      "تقرير الترسية: ثلاثة عطاءات مغلقة فتحت ورتبت",
    "work.item.blueprint-authority-construction-platform.imageLabels.2":
      "العقد: موقع من الطرفين والموقع مسلم",
    "work.item.blueprint-authority-construction-platform.imageLabels.3":
      "طلبات الاستلام: مدد الرد والدرجات",
    "work.item.blueprint-authority-construction-platform.imageLabels.4":
      "المدفوعات: من المستخلص إلى الدفع الموثق",
    "work.item.blueprint-authority-construction-platform.imageLabels.5":
      "سجل النشاط: من فعل ماذا ومتى",
    "work.item.blueprint-authority-construction-platform.imageLabels.6":
      "البرنامج الزمني: خط الأساس المعتمد من Primavera P6",
    "work.item.alnasser-ecommerce.type": "نظام تجارة",
    "work.item.alnasser-ecommerce.summary":
      "صفحة هبوط حديثة عالية الأداء كواجهة رقمية رئيسية لعلامة النصر، مصممة للموازنة بين سرد العلامة والتحويل لعلامة تجزئة كبيرة في مصر والكويت.",
    "work.item.alnasser-ecommerce.scope": "React 18 وTypeScript",
    "work.item.alnasser-ecommerce.outcome": "مشروع مباشر",
    "work.item.alnasser-ecommerce.year": "أعمال مختارة",
    "work.item.alnasser-ecommerce.duration": "مباشر",
    "work.item.alnasser-ecommerce.team": "المنتج والهندسة والتوصيل",
    "work.item.igc-influencer-ugc-platform.type": "منتج رقمي",
    "work.item.igc-influencer-ugc-platform.summary":
      "سوق حديث عالي الأداء يربط العلامات التجارية بصناع محتوى UGC والمؤثرين، مع تدفقات انضمام متعددة الأطراف وتحليلات عائد الاستثمار.",
    "work.item.igc-influencer-ugc-platform.scope": "React Router v7 وTypeScript",
    "work.item.igc-influencer-ugc-platform.outcome": "مشروع مباشر",
    "work.item.igc-influencer-ugc-platform.year": "أعمال مختارة",
    "work.item.igc-influencer-ugc-platform.duration": "مباشر",
    "work.item.igc-influencer-ugc-platform.team": "المنتج والهندسة والتوصيل",
    "work.item.medad-alqemam.type": "تجربة ويب",
    "work.item.medad-alqemam.summary":
      "منصة ويب مؤسسية تفاعلية لشركة مقاولات رائدة في السعودية، تعرض قدرات الهندسة المدنية ومشاريع البنية التحتية عبر تجارب 3D/WebGL غامرة.",
    "work.item.medad-alqemam.scope": "React 18 وTypeScript",
    "work.item.medad-alqemam.outcome": "مشروع مباشر",
    "work.item.medad-alqemam.year": "أعمال مختارة",
    "work.item.medad-alqemam.duration": "مباشر",
    "work.item.medad-alqemam.team": "المنتج والهندسة والتوصيل",
    "work.item.ar-dish-visuals.type": "منتج رقمي",
    "work.item.ar-dish-visuals.summary":
      "تجربة واقع معزز متعددة المنصات تتيح عرض نماذج ثلاثية الأبعاد عالية الجودة للأطباق والأثاث والتشريح مباشرة من المتصفح مع تركيز على أداء العرض.",
    "work.item.ar-dish-visuals.scope": "React 18 وTypeScript",
    "work.item.ar-dish-visuals.outcome": "مشروع مباشر",
    "work.item.ar-dish-visuals.year": "أعمال مختارة",
    "work.item.ar-dish-visuals.duration": "مباشر",
    "work.item.ar-dish-visuals.team": "المنتج والهندسة والتوصيل",
    "work.item.kemedar-real-estate-platform.type": "منصة خلفية",
    "work.item.kemedar-real-estate-platform.summary":
      "منصة عقارات عالمية وآمنة تنظم شراء واستئجار العقارات عبر العالم، وتقلل مخاطر الوسطاء المزيفين والحواجز المحلية واللغوية والأمنية.",
    "work.item.kemedar-real-estate-platform.scope": "Laravel وقوالب Blade",
    "work.item.kemedar-real-estate-platform.outcome": "مشروع مباشر",
    "work.item.kemedar-real-estate-platform.year": "أعمال مختارة",
    "work.item.kemedar-real-estate-platform.duration": "مباشر",
    "work.item.kemedar-real-estate-platform.team": "المنتج والهندسة والتوصيل",
    "work.item.dental-osrais.type": "تجربة ويب",
    "work.item.dental-osrais.summary":
      "موقع أسنان متعدد اللغات بالإنجليزية والفرنسية والإسبانية، نفذت بناءه وتحريكه واستجابته عبر الأجهزة انطلاقا من تصميم واجهة جاهز.",
    "work.item.dental-osrais.scope": "React وTailwind CSS",
    "work.item.dental-osrais.outcome": "مشروع مباشر",
    "work.item.dental-osrais.year": "أعمال مختارة",
    "work.item.dental-osrais.duration": "مباشر",
    "work.item.dental-osrais.team": "المنتج والهندسة والتوصيل",
    "work.item.polrais-marine.type": "تجربة ويب",
    "work.item.polrais-marine.summary":
      "موقع شركة بحرية متخصصة في بناء السفن محليا وتصديرها عالميا، مع تركيز قوي على الأداء وSEO وإمكانية الوصول وتحقيق نتيجة مثالية في Google Insights.",
    "work.item.polrais-marine.scope": "React وTailwind CSS",
    "work.item.polrais-marine.outcome": "مشروع مباشر",
    "work.item.polrais-marine.year": "أعمال مختارة",
    "work.item.polrais-marine.duration": "مباشر",
    "work.item.polrais-marine.team": "المنتج والهندسة والتوصيل",
    "work.item.nourtha-tech-v2.type": "تجربة ويب",
    "work.item.nourtha-tech-v2.summary":
      "موقع بورتفوليو احترافي لشركة تقنية سعودية يضم ثماني صفحات تعرض الخدمات والحلول والرؤية، مع استجابة كاملة ودعم للعربية والإنجليزية.",
    "work.item.nourtha-tech-v2.scope": "React وTailwind CSS",
    "work.item.nourtha-tech-v2.outcome": "مشروع مباشر",
    "work.item.nourtha-tech-v2.year": "أعمال مختارة",
    "work.item.nourtha-tech-v2.duration": "مباشر",
    "work.item.nourtha-tech-v2.team": "المنتج والهندسة والتوصيل",
    "work.item.nourtha-tech.type": "تجربة ويب",
    "work.item.nourtha-tech.summary":
      "صفحة هبوط حديثة لشركة تقنية رائدة في السعودية، تعرض الحلول والخدمات والرؤية مع تصميم متجاوب ودعم كامل للعربية والإنجليزية وتجربة سلسة.",
    "work.item.nourtha-tech.scope": "React وAOS",
    "work.item.nourtha-tech.outcome": "مشروع مباشر",
    "work.item.nourtha-tech.year": "أعمال مختارة",
    "work.item.nourtha-tech.duration": "مباشر",
    "work.item.nourtha-tech.team": "المنتج والهندسة والتوصيل",
    "work.item.fanzvar.type": "منصة خلفية",
    "work.item.fanzvar.summary":
      "منصة شاملة تجمع الخدمات الاجتماعية والترفيهية والتجارية والتطويرية لمشجعي الرياضة محليا وإقليميا وعالميا، مع تركيز خاص على جمهور كرة القدم.",
    "work.item.fanzvar.scope": "PHP وLaravel",
    "work.item.fanzvar.outcome": "مشروع مباشر",
    "work.item.fanzvar.year": "أعمال مختارة",
    "work.item.fanzvar.duration": "مباشر",
    "work.item.fanzvar.team": "المنتج والهندسة والتوصيل",
    "work.item.inomhub.type": "تجربة ويب",
    "work.item.inomhub.summary":
      "صفحة هبوط رسمية لشركة أم تجمع عدة أعمال تحت علامة موحدة، مبنية بواجهة احترافية ومتجاوبة مع دعم كامل للترجمة ونظام بريد مدمج.",
    "work.item.inomhub.scope": "PHP وAOS",
    "work.item.inomhub.outcome": "مشروع مباشر",
    "work.item.inomhub.year": "أعمال مختارة",
    "work.item.inomhub.duration": "مباشر",
    "work.item.inomhub.team": "المنتج والهندسة والتوصيل",
    "work.item.kenz.type": "منصة خلفية",
    "work.item.kenz.summary":
      "نظام قوي متعدد الأدوار لإدارة المقاولين والاستشاريين، يدعم التحكم التشغيلي واسع النطاق والدردشة اللحظية وتعدد اللغات وإدارة الموظفين والمحتوى والتذاكر والحضور والديون.",
    "work.item.kenz.scope": "PHP وFilament",
    "work.item.kenz.outcome": "مشروع مباشر",
    "work.item.kenz.year": "أعمال مختارة",
    "work.item.kenz.duration": "مباشر",
    "work.item.kenz.team": "المنتج والهندسة والتوصيل",
    "work.item.cslf.type": "تجربة ويب",
    "work.item.cslf.summary":
      "موقع بورتفوليو احترافي لشركة قانونية يضم ثماني صفحات تعرض خدمات المكتب وخبراته مع تجربة تصفح متجاوبة عبر الأجهزة.",
    "work.item.cslf.scope": "ReactJs وAOS",
    "work.item.cslf.outcome": "مشروع مباشر",
    "work.item.cslf.year": "أعمال مختارة",
    "work.item.cslf.duration": "مباشر",
    "work.item.cslf.team": "المنتج والهندسة والتوصيل",
    "work.item.inovent.type": "تجربة ويب",
    "work.item.inovent.summary":
      "موقع لمنصة فعاليات افتراضية تستخدم الواقع الافتراضي وUnity لتمكين التنقل بلوحة المفاتيح أو النظارة وإنشاء بيئات غامرة للحضور.",
    "work.item.inovent.scope": "ReactJs Vite وAOS",
    "work.item.inovent.outcome": "مشروع مباشر",
    "work.item.inovent.year": "أعمال مختارة",
    "work.item.inovent.duration": "مباشر",
    "work.item.inovent.team": "المنتج والهندسة والتوصيل",
    "work.item.out-seller-landing-page.type": "نظام تجارة",
    "work.item.out-seller-landing-page.summary":
      "صفحة هبوط حديثة ومتجاوبة لعرض علامة Outsellers، بتخطيط نظيف لأقسام البطل والخدمات والتعريف والتواصل وحضور احترافي على الويب.",
    "work.item.out-seller-landing-page.scope": "Next وTypeScript",
    "work.item.out-seller-landing-page.outcome": "مشروع مباشر",
    "work.item.out-seller-landing-page.year": "أعمال مختارة",
    "work.item.out-seller-landing-page.duration": "مباشر",
    "work.item.out-seller-landing-page.team": "المنتج والهندسة والتوصيل",
    "work.item.inom-techs.type": "تجربة ويب",
    "work.item.inom-techs.summary":
      "موقع ملف شركة حديث لشركة برمجة وتسويق، مع حركات ديناميكية وترجمة عبر الكوكيز ودعم الوضع الداكن لتحسين تجربة المستخدم.",
    "work.item.inom-techs.scope": "Next.js وTailwind CSS",
    "work.item.inom-techs.outcome": "مشروع مباشر",
    "work.item.inom-techs.year": "أعمال مختارة",
    "work.item.inom-techs.duration": "مباشر",
    "work.item.inom-techs.team": "المنتج والهندسة والتوصيل",
    "work.item.out-seller.type": "نظام تجارة",
    "work.item.out-seller.summary":
      "موقع بورتفوليو احترافي يعرض الخدمات والخبرة عبر صفحات متعددة، مبني باستجابة كاملة لتجربة تصفح سلسة عبر الأجهزة.",
    "work.item.out-seller.scope": "Next وTypeScript",
    "work.item.out-seller.outcome": "مشروع مباشر",
    "work.item.out-seller.year": "أعمال مختارة",
    "work.item.out-seller.duration": "مباشر",
    "work.item.out-seller.team": "المنتج والهندسة والتوصيل",
    "work.item.edu-chain.type": "منصة خلفية",
    "work.item.edu-chain.summary":
      "منصة تعليم إلكتروني بأدوار متعددة للمدير والمعلم والمستخدم، يدير فيها المعلمون الدورات والدرجات بينما يدعم تكامل Zoom الجلسات المباشرة.",
    "work.item.edu-chain.scope": "Laravel وTailwind CSS",
    "work.item.edu-chain.outcome": "مشروع مباشر",
    "work.item.edu-chain.year": "أعمال مختارة",
    "work.item.edu-chain.duration": "مباشر",
    "work.item.edu-chain.team": "المنتج والهندسة والتوصيل",
    "work.item.out-seller-2.type": "منصة خلفية",
    "work.item.out-seller-2.summary":
      "منصة تجارة إلكترونية غنية بالميزات مبنية بـLaravel وTailwind CSS، تقدم إدارة منتجات متقدمة ومصادقة مستخدمين وتصميما متجاوبا لتجربة تسوق مثالية.",
    "work.item.out-seller-2.scope": "Laravel وTailwind CSS",
    "work.item.out-seller-2.outcome": "مشروع مباشر",
    "work.item.out-seller-2.year": "أعمال مختارة",
    "work.item.out-seller-2.duration": "مباشر",
    "work.item.out-seller-2.team": "المنتج والهندسة والتوصيل",
    "work.item.hunter.type": "تجربة ويب",
    "work.item.hunter.summary": "صفحة هبوط أنيقة وحديثة لتسهيل شراء وبيع المنازل.",
    "work.item.hunter.scope": "ReactJs وTailwind CSS",
    "work.item.hunter.outcome": "مشروع مباشر",
    "work.item.hunter.year": "أعمال مختارة",
    "work.item.hunter.duration": "مباشر",
    "work.item.hunter.team": "المنتج والهندسة والتوصيل",
    "work.item.gameing.type": "منصة خلفية",
    "work.item.gameing.summary":
      "منصة مركزية تتيح للاعبين استكشاف وتحميل آلاف الألعاب من أكثر من 100 موقع في مكان واحد، مع جلب بيانات ديناميكي عبر واجهات API.",
    "work.item.gameing.scope": "JavaScript وREST API",
    "work.item.gameing.outcome": "مشروع مباشر",
    "work.item.gameing.year": "أعمال مختارة",
    "work.item.gameing.duration": "مباشر",
    "work.item.gameing.team": "المنتج والهندسة والتوصيل",
    "work.item.spiro.type": "تجربة ويب",
    "work.item.spiro.summary":
      "موقع بورتفوليو حيوي لشركة مشروبات غازية محلية، يعرض منتجات العلامة وقيمها بتصميم حديث وتفاعلات جذابة.",
    "work.item.spiro.scope": "JavaScript وCSS",
    "work.item.spiro.outcome": "مشروع مباشر",
    "work.item.spiro.year": "أعمال مختارة",
    "work.item.spiro.duration": "مباشر",
    "work.item.spiro.team": "المنتج والهندسة والتوصيل",
    "work.item.halaa-bazaar.type": "منصة خلفية",
    "work.item.halaa-bazaar.summary":
      "منصة تجارة إلكترونية أنيقة وعملية بتصميم متجاوب ومصادقة مستخدمين وتجربة تسوق سلسة مع تكامل API لحظي.",
    "work.item.halaa-bazaar.scope": "ReactJs وTailwind CSS",
    "work.item.halaa-bazaar.outcome": "مشروع مباشر",
    "work.item.halaa-bazaar.year": "أعمال مختارة",
    "work.item.halaa-bazaar.duration": "مباشر",
    "work.item.halaa-bazaar.team": "المنتج والهندسة والتوصيل",
    "work.item.shopwise.type": "نظام تجارة",
    "work.item.shopwise.summary":
      "منصة تجارة إلكترونية ديناميكية مع مصادقة مستخدمين وإضافة إلى السلة وتصميم متجاوب لتجربة تسوق سلسة.",
    "work.item.shopwise.scope": "React وCSS",
    "work.item.shopwise.outcome": "مشروع مباشر",
    "work.item.shopwise.year": "أعمال مختارة",
    "work.item.shopwise.duration": "مباشر",
    "work.item.shopwise.team": "المنتج والهندسة والتوصيل",
    "work.item.e-commerce-gamel.type": "منصة خلفية",
    "work.item.e-commerce-gamel.summary":
      "لوحة إدارة تجارة إلكترونية مبنية بـLaravel وTailwind CSS، مع علاقات تصنيف ومنتجات وتصدير API لإدارة بيانات فعالة باستخدام MySQL.",
    "work.item.e-commerce-gamel.scope": "Laravel وTailwind CSS",
    "work.item.e-commerce-gamel.outcome": "مشروع مباشر",
    "work.item.e-commerce-gamel.year": "أعمال مختارة",
    "work.item.e-commerce-gamel.duration": "مباشر",
    "work.item.e-commerce-gamel.team": "المنتج والهندسة والتوصيل",
    "work.item.kids.type": "تجربة ويب",
    "work.item.kids.summary": "مكتبة مكونات Tailwind CSS جميلة وشاملة لبناء مواقع وتطبيقات حديثة.",
    "work.item.kids.scope": "Next.js وTailwind CSS",
    "work.item.kids.outcome": "مشروع مباشر",
    "work.item.kids.year": "أعمال مختارة",
    "work.item.kids.duration": "مباشر",
    "work.item.kids.team": "المنتج والهندسة والتوصيل",
    "work.item.behance-sync-gym-app.type": "تصميم Figma",
    "work.item.behance-sync-gym-app.summary":
      "دراسة حالة UI/UX لتطبيق Sync Gym مستوردة من Behance، منشورة في 18 مايو 2026، وتركز على Figma وتصميم الواجهات وتجربة المستخدم والذكاء الاصطناعي.",
    "work.item.behance-sync-gym-app.scope": "Figma وتصميم الواجهات",
    "work.item.behance-sync-gym-app.outcome": "دراسة حالة تصميم",
    "work.item.behance-sync-gym-app.year": "Behance",
    "work.item.behance-sync-gym-app.duration": "تصميم",
    "work.item.behance-sync-gym-app.team": "تصميم UI/UX",
    "work.item.behance-i-grill.type": "تصميم Figma",
    "work.item.behance-i-grill.summary":
      "دراسة حالة UI/UX لمشروع I Grill مستوردة من Behance، منشورة في 12 ديسمبر 2025، وتركز على Figma وتصميم الواجهات وتجربة المستخدم والطعام.",
    "work.item.behance-i-grill.scope": "Figma وتصميم الواجهات",
    "work.item.behance-i-grill.outcome": "دراسة حالة تصميم",
    "work.item.behance-i-grill.year": "Behance",
    "work.item.behance-i-grill.duration": "تصميم",
    "work.item.behance-i-grill.team": "تصميم UI/UX",
    "work.item.behance-baqa-app.type": "تصميم Figma",
    "work.item.behance-baqa-app.summary":
      "دراسة حالة UI/UX لتطبيق BAQA مستوردة من Behance، منشورة في 10 ديسمبر 2025، وتركز على Figma وتصميم الواجهات وتجربة المستخدم والهدايا.",
    "work.item.behance-baqa-app.scope": "Figma وتصميم الواجهات",
    "work.item.behance-baqa-app.outcome": "دراسة حالة تصميم",
    "work.item.behance-baqa-app.year": "Behance",
    "work.item.behance-baqa-app.duration": "تصميم",
    "work.item.behance-baqa-app.team": "تصميم UI/UX",
    "work.item.behance-max-hub-e-commerce.type": "تصميم Figma",
    "work.item.behance-max-hub-e-commerce.summary":
      "دراسة حالة UI/UX لمشروع Max Hub E-Commerce مستوردة من Behance، منشورة في 27 سبتمبر 2025، وتركز على Figma وتصميم الواجهات وتجربة المستخدم ومواقع التجارة.",
    "work.item.behance-max-hub-e-commerce.scope": "Figma وتصميم الواجهات",
    "work.item.behance-max-hub-e-commerce.outcome": "دراسة حالة تصميم",
    "work.item.behance-max-hub-e-commerce.year": "Behance",
    "work.item.behance-max-hub-e-commerce.duration": "تصميم",
    "work.item.behance-max-hub-e-commerce.team": "تصميم UI/UX",
    "work.item.behance-naqlty-app.type": "تصميم Figma",
    "work.item.behance-naqlty-app.summary":
      "دراسة حالة UI/UX لتطبيق Naqlty مستوردة من Behance، منشورة في 17 أغسطس 2025، وتركز على Figma وتصميم الواجهات وتجربة المستخدم واللوجستيات.",
    "work.item.behance-naqlty-app.scope": "Figma وتصميم الواجهات",
    "work.item.behance-naqlty-app.outcome": "دراسة حالة تصميم",
    "work.item.behance-naqlty-app.year": "Behance",
    "work.item.behance-naqlty-app.duration": "تصميم",
    "work.item.behance-naqlty-app.team": "تصميم UI/UX",
    "work.item.behance-logistic-platform.type": "تصميم Figma",
    "work.item.behance-logistic-platform.summary":
      "دراسة حالة UI/UX لمنصة نقلتي اللوجستية مستوردة من Behance، منشورة في 17 أغسطس 2025، وتركز على Figma وتصميم الواجهات وتجربة المستخدم واللوجستيات.",
    "work.item.behance-logistic-platform.scope": "Figma وتصميم الواجهات",
    "work.item.behance-logistic-platform.outcome": "دراسة حالة تصميم",
    "work.item.behance-logistic-platform.year": "Behance",
    "work.item.behance-logistic-platform.duration": "تصميم",
    "work.item.behance-logistic-platform.team": "تصميم UI/UX",
    "work.item.behance-e-coomerce.type": "تصميم Figma",
    "work.item.behance-e-coomerce.summary":
      "دراسة حالة UI/UX لمشروع E-coomerce مستوردة من Behance، منشورة في 11 مايو 2025، وتركز على Figma وتصميم الواجهات وتجربة المستخدم والتجارة الإلكترونية.",
    "work.item.behance-e-coomerce.scope": "Figma وتصميم الواجهات",
    "work.item.behance-e-coomerce.outcome": "دراسة حالة تصميم",
    "work.item.behance-e-coomerce.year": "Behance",
    "work.item.behance-e-coomerce.duration": "تصميم",
    "work.item.behance-e-coomerce.team": "تصميم UI/UX",
    "work.item.behance-inovent.type": "تصميم Figma",
    "work.item.behance-inovent.summary":
      "دراسة حالة UI/UX لمشروع INOVENT مستوردة من Behance، منشورة في 10 يناير 2025، وتركز على Figma وتصميم الواجهات وتجربة المستخدم وتصميم الويب.",
    "work.item.behance-inovent.scope": "Figma وتصميم الواجهات",
    "work.item.behance-inovent.outcome": "دراسة حالة تصميم",
    "work.item.behance-inovent.year": "Behance",
    "work.item.behance-inovent.duration": "تصميم",
    "work.item.behance-inovent.team": "تصميم UI/UX",
    "work.item.behance-e-commerce.type": "تصميم Figma",
    "work.item.behance-e-commerce.summary":
      "دراسة حالة UI/UX لمشروع أولادنا للتجارة الإلكترونية مستوردة من Behance، منشورة في 3 يناير 2025، وتركز على Figma وتصميم الواجهات وتجربة المستخدم ومواقع التجارة.",
    "work.item.behance-e-commerce.scope": "Figma وتصميم الواجهات",
    "work.item.behance-e-commerce.outcome": "دراسة حالة تصميم",
    "work.item.behance-e-commerce.year": "Behance",
    "work.item.behance-e-commerce.duration": "تصميم",
    "work.item.behance-e-commerce.team": "تصميم UI/UX",
    "work.item.behance-test-system.type": "تصميم Figma",
    "work.item.behance-test-system.summary":
      "دراسة حالة UI/UX لمشروع Test System مستوردة من Behance، منشورة في 13 ديسمبر 2024، وتركز على Figma وتصميم الواجهات وتجربة المستخدم والاختبارات.",
    "work.item.behance-test-system.scope": "Figma وتصميم الواجهات",
    "work.item.behance-test-system.outcome": "دراسة حالة تصميم",
    "work.item.behance-test-system.year": "Behance",
    "work.item.behance-test-system.duration": "تصميم",
    "work.item.behance-test-system.team": "تصميم UI/UX",
    "work.item.behance-tawsila-app.type": "تصميم Figma",
    "work.item.behance-tawsila-app.summary":
      "دراسة حالة UI/UX لتطبيق TAWSILA مستوردة من Behance، منشورة في 13 أكتوبر 2024، وتركز على Figma وتصميم الواجهات وتجربة المستخدم وتطبيق السائق.",
    "work.item.behance-tawsila-app.scope": "Figma وتصميم الواجهات",
    "work.item.behance-tawsila-app.outcome": "دراسة حالة تصميم",
    "work.item.behance-tawsila-app.year": "Behance",
    "work.item.behance-tawsila-app.duration": "تصميم",
    "work.item.behance-tawsila-app.team": "تصميم UI/UX",
    "work.item.behance-financial-dashboard.type": "تصميم Figma",
    "work.item.behance-financial-dashboard.summary":
      "دراسة حالة UI/UX للوحة مالية مستوردة من Behance، منشورة في 27 أغسطس 2024، وتركز على Figma وتصميم الواجهات وتجربة المستخدم ولوحات البيانات.",
    "work.item.behance-financial-dashboard.scope": "Figma وتصميم الواجهات",
    "work.item.behance-financial-dashboard.outcome": "دراسة حالة تصميم",
    "work.item.behance-financial-dashboard.year": "Behance",
    "work.item.behance-financial-dashboard.duration": "تصميم",
    "work.item.behance-financial-dashboard.team": "تصميم UI/UX",
    "blog.hero.eyebrow": "دفتر العمليات",
    "blog.hero.title": "كتابة لأنظمة التشغيل.",
    "blog.hero.copy":
      "مقالات عملية عن ERP والمخزون والمالية والمستودعات ونقاط البيع وCRM وقرارات البرمجيات المتينة.",
    "blog.hero.backdrop": "ملاحظات",
    "blog.featured": "موجز مختار",
    "blog.readFeatured": "اقرأ المقال",
    "blog.readingList": "قائمة القراءة.",
    "blog.discuss": "ناقش",
    "blog.article.topic.operations": "العمليات",
    "blog.article.topic.erp": "ERP",
    "blog.article.topic.inventory": "المخزون",
    "blog.article.topic.warehouse": "المستودع",
    "blog.article.topic.accounting": "المحاسبة",
    "blog.article.topic.pos": "نقاط البيع",
    "blog.article.topic.automation": "الأتمتة",
    "blog.article.topic.telephony": "الاتصالات",
    "blog.article.topic.projects": "قصص المشروعات",
    "blog.article.topic.development": "الويب والموبايل",
    "blog.article.mobile-app-development-egypt.title":
      "تطوير تطبيقات الموبايل في مصر: كيف تخطط وتبني وتطلق تطبيقا يعمل",
    "blog.article.mobile-app-development-egypt.deck":
      "دليل عملي للشركات المصرية التي تبني تطبيقا لـ iOS وأندرويد: أصلي أم متعدد المنصات، والخلفية، والعربية، والمدفوعات، ومراجعة المتاجر، واختيار الفريق.",
    "blog.article.mobile-app-development-egypt.topic": "الويب والموبايل",
    "blog.article.mobile-app-development-egypt.readTime": "قراءة 9 دقائق",
    "blog.article.mobile-app-development-egypt.publishedAt": "ديسمبر 2026",
    "blog.article.mobile-app-development-egypt.audience": "المؤسسون ومسؤولو المنتج والتسويق في مصر",
    "blog.article.mobile-app-development-egypt.question":
      "ماذا تحتاج الشركة المصرية أن تخطط له قبل بناء تطبيق موبايل، وكيف تختار من يبنيه؟",
    "blog.article.mobile-app-development-egypt.signal.0.label": "المنصات",
    "blog.article.mobile-app-development-egypt.signal.0.value": "iOS وأندرويد",
    "blog.article.mobile-app-development-egypt.signal.1.label": "خطط أولا",
    "blog.article.mobile-app-development-egypt.signal.1.value": "الخلفية والأدوار",
    "blog.article.mobile-app-development-egypt.signal.2.label": "ضروري",
    "blog.article.mobile-app-development-egypt.signal.2.value": "العربية والدفع والملكية",
    "blog.article.mobile-app-development-egypt.section.start-with-the-job.title":
      "ابدأ بالمهمة التي يؤديها التطبيق",
    "blog.article.mobile-app-development-egypt.section.start-with-the-job.text":
      "يستحق التطبيق مكانه على الهاتف عندما يؤدي مهمة متكررة أسرع من الموقع أو المكالمة: الحجز أو الطلب أو تتبع التوصيل أو تسجيل الحضور في فعالية أو الإبلاغ من الميدان. اكتب من يستخدمه، وماذا يفعل فيه كل أسبوع، وماذا يجب أن يحدث في شركتك عندما يفعل ذلك. هذه القائمة تحدد الشاشات والخلفية والإصدار الأول، وتمنع المشروع من أن يصبح كتيبا تعريفيا في متجر التطبيقات.",
    "blog.article.mobile-app-development-egypt.section.native-or-cross-platform.title":
      "أصلي أم متعدد المنصات",
    "blog.article.mobile-app-development-egypt.section.native-or-cross-platform.text":
      "في أغلب تطبيقات الأعمال في مصر يغطي كود واحد متعدد المنصات بـ React Native أو Flutter نظامي iOS وأندرويد بأداء أصلي وفريق واحد. والتطبيقات الأصلية بالكامل منطقية عندما يعتمد التطبيق بشدة على خصائص الجهاز مثل معالجة الكاميرا المتقدمة أو أجهزة البلوتوث أو الرسوميات الثقيلة. وفي الحالتين خطط للعمل الأصلي الذي يحتاجه التطبيق متعدد المنصات: الإشعارات والروابط المباشرة وتسجيل الدخول بحسابات Apple و Google وإعداد البناء والتوقيع للمتاجر.",
    "blog.article.mobile-app-development-egypt.section.the-backend.title":
      "الخلفية هي أغلب المشروع",
    "blog.article.mobile-app-development-egypt.section.the-backend.text":
      "خلف كل تطبيق مفيد خلفية: الحسابات والأدوار، والطلبات أو الحجوزات نفسها، والمدفوعات، والإشعارات، ولوحة إدارة، وتقارير. وكثير من التطبيقات لها أكثر من جمهور، مثل تطبيق العميل وتطبيق التاجر أو النشاط وتطبيق التوصيل أو الموظفين، وكلها تعمل من السجلات نفسها. صمم هذه الخلفية وواجهتها البرمجية أولا، فهي التي تحدد بقاء التطبيق موثوقا عندما تصل الطلبات الحقيقية والمرتجعات والحالات الاستثنائية.",
    "blog.article.mobile-app-development-egypt.section.egypt-requirements.title":
      "متطلبات خاصة بمصر",
    "blog.article.mobile-app-development-egypt.section.egypt-requirements.text":
      "اجعل العربية والإنجليزية كاملتين من الإصدار الأول مع الاتجاه من اليمين إلى اليسار وتبديل اللغة داخل التطبيق. وخطط لوسائل الدفع التي يستخدمها عملاؤك مثل البطاقات عبر بوابات محلية مثل Paymob والمحافظ والدفع عند الاستلام، وكيف يتم الاسترداد. وتوقع تسجيل الدخول برقم الهاتف ورمز OTP، وتنوعا كبيرا في أجهزة أندرويد وظروف الشبكة، وعملاء سيستخدمون التطبيق بالعربية على هاتف متوسط الإمكانات.",
    "blog.article.mobile-app-development-egypt.section.store-launch.title":
      "الإطلاق على App Store و Google Play",
    "blog.article.mobile-app-development-egypt.section.store-launch.text":
      "يراجع كل متجر التطبيقات وفق سياساته، فخطط لإعداد الحسابات وتفاصيل الخصوصية ولقطات الشاشة وحسابات تجريبية للمراجعين ووقت للرد على ملاحظات المراجعة. وعلى iOS تحتاج التطبيقات التي تتيح الدخول بحساب Google أو Facebook عادة إلى خيار مكافئ يحمي الخصوصية مثل الدخول بحساب Apple. وبعد الإطلاق يمر كل تحديث بالمراجعة نفسها، فاجعل مسار الإصدار وأرقام النسخ وتقارير الأعطال جاهزة من البداية.",
    "blog.article.mobile-app-development-egypt.section.timeline-and-releases.title":
      "المدة والإصدارات",
    "blog.article.mobile-app-development-egypt.section.timeline-and-releases.text":
      "يمكن أن يصل إصدار أول مركز بمسار رئيسي واحد إلى المتاجر خلال أسابيع قليلة، بينما تأخذ التطبيقات متعددة الأدوار ذات المدفوعات ولوحة الإدارة وقتا أطول. قدر المدة بعد رسم المسارات والأدوار والتكاملات والبيانات، ثم أطلق إصدارا أول يؤدي مهمة واحدة جيدا وطوره من الاستخدام الحقيقي بدلا من بناء كل الخصائص قبل الإطلاق.",
    "blog.article.mobile-app-development-egypt.section.choosing-a-team.title":
      "أسئلة تسألها لمطور تطبيقات في مصر",
    "blog.article.mobile-app-development-egypt.section.choosing-a-team.text":
      "اطلب رؤية تطبيقات أطلقها على المتجرين وما الذي بناه في كل منها: التطبيق أم الخلفية أم الاثنين. واسأل كيف يتعامل مع العربية والاتجاه من اليمين إلى اليسار والمدفوعات والاسترداد والإشعارات ومراجعة المتاجر ومراقبة الأعطال. واسأل من يملك الكود المصدري وحسابات المطورين واستضافة الخلفية، وكيف يكون الدعم بعد الإطلاق، وكيف تصدر التحديثات.",
    "blog.article.mobile-app-development-egypt.section.how-we-work.title":
      "كيف تبني TRAFFODATA تطبيقات الموبايل",
    "blog.article.mobile-app-development-egypt.section.how-we-work.text":
      "نصمم الخلفية والأدوار والمدفوعات أولا، ثم نبني تطبيق iOS وأندرويد ولوحة الإدارة والواجهة البرمجية معا بالعربية والإنجليزية. ويشمل عملنا جواد، منصة حجز مبنية بـ React Native لركوب الخيل في مصر بأربعة أدوار وكوبونات ودفع إلكتروني، وتاجز، منصة تصوير فعاليات بالذكاء الاصطناعي لها تطبيق على App Store ورفع قابل للاستئناف واشتراكات، وويكي فود التي تشغل خلفيتها تطبيقات منفصلة للتاجر والعميل والتوصيل. ونبني عادة بـ React Native أو Flutter في الواجهة و Laravel أو Node.js في الخلفية.",
    "blog.article.website-development-egypt.title":
      "تطوير المواقع الإلكترونية في مصر: موقع سريع وثنائي اللغة يجلب العملاء",
    "blog.article.website-development-egypt.deck":
      "ما تخطط له قبل بناء موقعك في مصر: مهمته الأساسية، والعربية والإنجليزية، والسرعة على الهاتف، والظهور في البحث والذكاء الاصطناعي، والملكية، واختيار الفريق.",
    "blog.article.website-development-egypt.topic": "الويب والموبايل",
    "blog.article.website-development-egypt.readTime": "قراءة 8 دقائق",
    "blog.article.website-development-egypt.publishedAt": "ديسمبر 2026",
    "blog.article.website-development-egypt.audience":
      "أصحاب الشركات ومسؤولو التسويق والمبيعات في مصر",
    "blog.article.website-development-egypt.question":
      "ما الذي يجب أن تخطط له الشركة المصرية قبل بناء موقعها، وكيف تختار من يبنيه؟",
    "blog.article.website-development-egypt.signal.0.label": "الهدف",
    "blog.article.website-development-egypt.signal.0.value": "عملاء أو مبيعات أو ثقة",
    "blog.article.website-development-egypt.signal.1.label": "ضروري",
    "blog.article.website-development-egypt.signal.1.value": "عربي وإنجليزي",
    "blog.article.website-development-egypt.signal.2.label": "القياس",
    "blog.article.website-development-egypt.signal.2.value": "السرعة والاستفسارات",
    "blog.article.website-development-egypt.section.one-job.title": "أعط الموقع مهمة أساسية واحدة",
    "blog.article.website-development-egypt.section.one-job.text":
      "تحاول أغلب مواقع الشركات قول كل شيء فلا تقنع أحدا. حدد الغرض من الموقع: استفسارات من الشركات أو مبيعات أونلاين أو توظيف أو مصداقية لدى العملاء والشركاء الكبار. ويجب أن تقرب كل صفحة الزائر من هذا الإجراء، وأن يكون مسار التواصل أو الطلب على بعد لمسة واحدة على الهاتف. والمهمة الواضحة تخبرك أيضا بما تقيسه بعد الإطلاق.",
    "blog.article.website-development-egypt.section.arabic-and-english.title":
      "العربية والإنجليزية على قدم المساواة",
    "blog.article.website-development-egypt.section.arabic-and-english.text":
      "في مصر والخليج يجب أن يكون الموقع العربي كاملا مثل الإنجليزي، مع الاتجاه من اليمين إلى اليسار وخطوط عربية سهلة القراءة وعناوين منفصلة لكل لغة لتفهرس محركات البحث اللغتين. والترجمة التي تضاف في النهاية تكسر التخطيطات عادة وتنسى صفحات، فخطط للغتين من التصميم الأول.",
    "blog.article.website-development-egypt.section.speed-on-mobile.title":
      "سريع على هاتف متوسط الإمكانات",
    "blog.article.website-development-egypt.section.speed-on-mobile.text":
      "يصل أغلب الزوار من الهاتف وكثيرا عبر شبكة الموبايل. اجعل الصفحات خفيفة، وحمل المؤثرات الثقيلة بعد المحتوى الأساسي، وحسن الصور. وتقيس Google التحميل وسرعة الاستجابة وثبات التخطيط كمؤشرات أداء الويب الأساسية، والصفحات البطيئة تفقد زوارها قبل أن يقرؤوا شيئا. والمؤثرات الغنية مثل الأبعاد الثلاثية والحركة ممكنة، لكن بشرط تحميلها بعناية.",
    "blog.article.website-development-egypt.section.search-and-ai.title":
      "مبني ليظهر في البحث وإجابات الذكاء الاصطناعي",
    "blog.article.website-development-egypt.section.search-and-ai.text":
      "يسأل الناس اليوم Google و ChatGPT و Copilot وأدوات الذكاء الاصطناعي الأخرى عن الشركة التي يتعاملون معها. وتستشهد هذه الأدوات بالصفحات التي تجيب عن السؤال بوضوح: ماذا تفعل ولمن وأين وبأي دليل. أعط كل خدمة رئيسية صفحتها الخاصة، وأجب عن أسئلة المشترين الشائعة بلغة بسيطة، واعرض مشروعات حقيقية، واستخدم عناوين وأوصاف صفحات وبيانات منظمة وخريطة موقع صحيحة لتقرأ محركات البحث كل ذلك.",
    "blog.article.website-development-egypt.section.content-and-ownership.title":
      "محتوى تتحكم فيه وتملكه",
    "blog.article.website-development-egypt.section.content-and-ownership.text":
      "تأكد أن فريقك يستطيع تحديث الخدمات والمشروعات والمقالات دون مطور لكل تعديل، وأنك تملك النطاق وحساب الاستضافة والكود والتحليلات. واتفق على من يتولى التحديثات الأمنية والنسخ الاحتياطي والإصلاحات بعد الإطلاق، وكيف تضاف صفحات جديدة مع نمو النشاط.",
    "blog.article.website-development-egypt.section.timeline.title": "كم يستغرق بناء الموقع",
    "blog.article.website-development-egypt.section.timeline.text":
      "يمكن تصميم موقع شركة مركز وإطلاقه خلال أسابيع قليلة بعد جاهزية المحتوى؛ فالمحتوى لا الكود هو ما يؤخر المواقع عادة. وتأخذ المواقع ثنائية اللغة والمتاجر الإلكترونية والمواقع المرتبطة بأنظمة أخرى وقتا أطول. ابدأ مبكرا في جمع النصوص وصور المشروعات وموافقات العملاء.",
    "blog.article.website-development-egypt.section.choosing-a-team.title":
      "أسئلة تسألها لمطور مواقع في مصر",
    "blog.article.website-development-egypt.section.choosing-a-team.text":
      "اطلب رؤية مواقع حية بناها وجربها على هاتفك بالعربية والإنجليزية. واسأل كيف يتعامل مع السرعة والظهور في البحث والاتجاه من اليمين إلى اليسار، ومن يكتب المحتوى ويحدثه، ومن يملك الكود والحسابات، وكيف يكون الدعم بعد الإطلاق.",
    "blog.article.website-development-egypt.section.how-we-work.title":
      "كيف تبني TRAFFODATA المواقع",
    "blog.article.website-development-egypt.section.how-we-work.text":
      "نبدأ من المهمة الأساسية للموقع ومن الأسئلة التي يطرحها مشتروك، ثم نصمم ونبني بالعربية والإنجليزية مع مراعاة السرعة والبحث. ويشمل عملنا واجهة متجر النصر لعلامة تجزئة بأكثر من 52 فرعا في مصر والكويت تحقق 100 في الأداء وتحسين محركات البحث في Google Lighthouse، والموقع المؤسسي التفاعلي لمداد القمم لشركة مقاولات سعودية، والموقع ثنائي اللغة لفرصة للخدمات اللوجستية لشركة نقل سعودية. ونبني عادة بـ React و Next.js و TypeScript.",
    "blog.article.custom-erp-development-egypt.title":
      "تطوير نظام ERP مخصص في مصر: متى تبنيه، وماذا يشمل، وكيف تختار الشريك",
    "blog.article.custom-erp-development-egypt.deck":
      "كيف تختار الشركات المصرية بين Odoo ونظام ERP مخصص: الوحدات الأولى والفاتورة الإلكترونية والعربية وملكية الكود والمدة وأسئلة اختيار الشريك.",
    "blog.article.custom-erp-development-egypt.topic": "ERP",
    "blog.article.custom-erp-development-egypt.readTime": "قراءة 9 دقائق",
    "blog.article.custom-erp-development-egypt.publishedAt": "ديسمبر 2026",
    "blog.article.custom-erp-development-egypt.audience":
      "أصحاب الشركات والمديرون التنفيذيون ومسؤولو المالية والعمليات في مصر",
    "blog.article.custom-erp-development-egypt.question":
      "هل تبني الشركة المصرية نظام ERP مخصصا، وكيف تختار من يبنيه؟",
    "blog.article.custom-erp-development-egypt.signal.0.label": "القرار",
    "blog.article.custom-erp-development-egypt.signal.0.value": "جاهز أم مخصص",
    "blog.article.custom-erp-development-egypt.signal.1.label": "الإصدار الأول",
    "blog.article.custom-erp-development-egypt.signal.1.value": "عملية أو عمليتان",
    "blog.article.custom-erp-development-egypt.signal.2.label": "ضروري",
    "blog.article.custom-erp-development-egypt.signal.2.value": "الفاتورة والعربية والملكية",
    "blog.article.custom-erp-development-egypt.section.what-is-custom-erp.title":
      "ما هو نظام ERP المخصص فعلا",
    "blog.article.custom-erp-development-egypt.section.what-is-custom-erp.text":
      "نظام ERP هو المكان الذي تشترك فيه طلبات الشركة ومخزونها ومشترياتها وماليتها وموظفوها وموافقاتها في سجلات واحدة. والنظام المخصص يبنى حول طريقة عمل شركتك الحالية لا حول وحدات المورد القياسية. وفي الواقع لا تحتاج أغلب الشركات المصرية إلى كل وحدات ERP من اليوم الأول، بل تحتاج إلى أن تخرج العمليات القليلة التي تحرك الإيراد والتكلفة من جداول Excel ومجموعات واتساب والأدوات المنفصلة التي لا تتفق أبدا.",
    "blog.article.custom-erp-development-egypt.section.packaged-or-custom.title":
      "نظام جاهز أم مخصص: مقارنة صريحة",
    "blog.article.custom-erp-development-egypt.section.packaged-or-custom.text":
      "النظام الجاهز مثل Odoo غالبا هو الخيار الأسرع والأقل تكلفة عندما تكون عملياتك قريبة من مسارات المحاسبة والمخزون والمبيعات القياسية وتكون مستعدا للتكيف مع البرنامج. أما النظام المخصص فيستحق عندما تكون عملياتك هي المنتج نفسه: طلبات متعددة التجار، ورسوم توصيل ورواتب مندوبين، واستلامات ميدانية، وموافقات بين عدة شركات، أو قواعد صناعة لا يعبر عنها نظام جاهز دون تعديلات كبيرة يصعب تحديثها. تحقق أولا من أن الإعدادات وبعض الوحدات المخصصة تغطي أغلب احتياجاتك؛ فإن غطتها فابدأ بها.",
    "blog.article.custom-erp-development-egypt.section.first-modules.title":
      "الوحدات التي تبدأ ببنائها",
    "blog.article.custom-erp-development-egypt.section.first-modules.text":
      "ابدأ بالعملية التي تكلفك الأخطاء فيها أكثر، ثم اربط بها العملية التالية. في التجزئة والتجارة الإلكترونية تكون عادة الطلبات والمخزون والتوصيل، وفي التوزيع المشتريات وحركة المستودع والفواتير، وفي المقاولات المشروعات والموافقات والاستلامات والمستخلصات. ولكل وحدة أدوار واضحة وسجل نشاط وتقارير للمديرين الذين يعتمدون عليها. وإضافة الوحدات بهذا الترتيب تجعل كل إصدار قابلا للاستخدام وتتجنب مشروعا طويلا لا يعمل إلا في يومه الأخير.",
    "blog.article.custom-erp-development-egypt.section.egypt-requirements.title":
      "متطلبات خاصة بمصر تخطط لها من البداية",
    "blog.article.custom-erp-development-egypt.section.egypt-requirements.text":
      "يجب على كثير من الشركات في مصر إصدار فواتير أو إيصالات إلكترونية عبر منظومات مصلحة الضرائب المصرية، فتأكد مع مستشاريك مما ينطبق عليك وصمم مسار الفاتورة والإيصال ليقدمها. ويجب أن تكون العربية والإنجليزية كاملتين مع الاتجاه من اليمين إلى اليسار، لا ترجمة تضاف لاحقا. وخطط للدفع عند الاستلام وبوابات الدفع المحلية مثل Paymob، وهيكل الفروع والمستودعات، والموظفين الذين يعملون من الهاتف في الموقع أو على الطريق.",
    "blog.article.custom-erp-development-egypt.section.ownership.title":
      "ملكية البيانات والكود والدعم",
    "blog.article.custom-erp-development-egypt.section.ownership.text":
      "اتفق قبل البدء على من يملك الكود المصدري والاستضافة وبيانات الدخول والبيانات. يجب أن تستطيع تصدير بياناتك في أي وقت ومواصلة التطوير مع فريق آخر عند الحاجة. والتسليم الجيد يشمل التوثيق والصلاحيات والقيود المعروفة ومسار دعم يستطيع فريق عملياتك استخدامه فعلا. واسأل كيف تطلب التعديلات وترتب أولوياتها بعد الإطلاق، لأن نظام ERP يستمر في التغير مع تغير النشاط.",
    "blog.article.custom-erp-development-egypt.section.timeline.title": "كم يستغرق نظام ERP المخصص",
    "blog.article.custom-erp-development-egypt.section.timeline.text":
      "يمكن أن تصل عملية صغيرة ومحددة إلى إصدار أول قابل للاستخدام خلال أسابيع قليلة، بينما تحتاج الأنظمة متعددة الأدوار ذات التكاملات الخارجية إلى وقت أطول. وتأتي التقديرات الواقعية بعد رسم القرارات وترحيل البيانات والموافقات والاختبار ومسؤوليات الإطلاق. فتعامل مع أي عدد ثابت من الأسابيع يقال قبل هذا الرسم كتخمين، وفضل خطة تطلق وحدة واحدة تعمل أولا.",
    "blog.article.custom-erp-development-egypt.section.choosing-partner.title":
      "أسئلة تسألها لأي مطور ERP في مصر",
    "blog.article.custom-erp-development-egypt.section.choosing-partner.text":
      "اطلب رؤية أنظمة بناها تشبه نظامك في التعقيد، وما الذي تولاه في كل منها. واسأل كيف سيرسم عملياتك قبل التسعير، ومن سيكون في الفريق، وكيف يتعامل مع العربية والاتجاه من اليمين إلى اليسار، وكيف سيتناول الفاتورة الإلكترونية، وكيف يتم ترحيل البيانات وتدريب الموظفين. واسأل من يملك الكود والبيانات، وكيف يكون الدعم بعد الإطلاق، وماذا يحدث إذا غادر المطورون الأصليون. وقارن بين الشركاء بأن يقدر كل منهم المتطلبات نفسها.",
    "blog.article.custom-erp-development-egypt.section.how-we-work.title":
      "كيف تتعامل TRAFFODATA مع مشروعات ERP",
    "blog.article.custom-erp-development-egypt.section.how-we-work.text":
      "نرسم عملياتك أولا، ونحدد الوحدات ومسار الإطلاق، ثم نبني على دورات مع عروض منتظمة، يتبعها ترحيل البيانات والتدريب والدعم. ويشمل عملنا أنظمة تشغيلية تشبه وحدات ERP: محرك التجارة واللوجستيات للناصر برسوم التوصيل ورواتب المندوبين ومستويات الولاء، وطلبات ويكي فود متعددة التجار ومخزونها ونقاط البيع والمحافظ والمستحقات، ونظام كنز لإدارة المقاولين والاستشاريين بالحضور الجغرافي وتتبع المديونيات، ومنصة Blueprint Authority للإنشاءات من اعتماد التصميم حتى شهادات الدفع. ونبني عادة بـ Laravel و React و Next.js و MySQL بالعربية والإنجليزية.",
    "blog.article.construction-project-management-platform-blueprint-authority.title":
      "سجل واحد من الرسم إلى الدفع: بناء Blueprint Authority لمشاريع البناء",
    "blog.article.construction-project-management-platform-blueprint-authority.deck":
      "كيف يدير المالك والاستشاري والمقاول في مصر مراجعة التصميم والمناقصات المغلقة والعقود وطلبات الاستلام وشهادات الدفع على سجل واحد مشترك بالعربية والإنجليزية.",
    "blog.article.construction-project-management-platform-blueprint-authority.topic":
      "قصص المشروعات",
    "blog.article.construction-project-management-platform-blueprint-authority.readTime":
      "قراءة 5 دقائق",
    "blog.article.construction-project-management-platform-blueprint-authority.publishedAt":
      "ديسمبر 2026",
    "blog.article.construction-project-management-platform-blueprint-authority.audience":
      "الملاك والاستشاريون والمقاولون في مصر",
    "blog.article.construction-project-management-platform-blueprint-authority.question":
      "كيف تتشارك ثلاث شركات في مشروع بناء واحد حقيقة واحدة دون أن ترى بيانات بعضها الخاصة؟",
    "blog.article.construction-project-management-platform-blueprint-authority.signal.0.label":
      "المراحل",
    "blog.article.construction-project-management-platform-blueprint-authority.signal.0.value":
      "من التصميم إلى الدفع",
    "blog.article.construction-project-management-platform-blueprint-authority.signal.1.label":
      "المستخدمون",
    "blog.article.construction-project-management-platform-blueprint-authority.signal.1.value":
      "3 شركات",
    "blog.article.construction-project-management-platform-blueprint-authority.signal.2.label":
      "اللغة",
    "blog.article.construction-project-management-platform-blueprint-authority.signal.2.value":
      "عربي وإنجليزي",
    "blog.article.construction-project-management-platform-blueprint-authority.section.the-problem.title":
      "مشروع موزع بين واتساب و Excel والورق",
    "blog.article.construction-project-management-platform-blueprint-authority.section.the-problem.text":
      "في أغلب مشروعات البناء تنتقل الرسومات والاعتمادات وطلبات الاستلام والمستخلصات بين المالك والاستشاري والمقاول كملفات وخطابات ورسائل. فلا يتأكد أحد من الرسم الحالي أو من اعتمد ماذا، ويبدأ كل خلاف على الدفع بالبحث عن الدليل. وتضع Blueprint Authority المشروع كله على سجل واحد تعمل منه الشركات الثلاث.",
    "blog.article.construction-project-management-platform-blueprint-authority.section.design-and-tender.title":
      "تصميم معتمد ومناقصات مغلقة",
    "blog.article.construction-project-management-platform-blueprint-authority.section.design-and-tender.text":
      "تسجل الرسومات بتخصصها ومراجعتها، وتراجع بتعليقات تبقى مرتبطة بها، وتصدر بخطابات إرسال، ويعتمدها المالك، فلا يبني الموقع إلا من المراجعة المعتمدة. وتطرح المناقصات من هذا التصميم المعتمد. ويسجل المقاولون اهتمامهم ويمرون بالتأهيل المسبق ويقدمون عطاءات تشفر أسعارها عند التقديم، فلا يقرؤها أحد، حتى المالك، حتى تفتحها اللجنة معا بعد الموعد النهائي. وتسجل الترسية بسبب مكتوب وخطاب ترسية.",
    "blog.article.construction-project-management-platform-blueprint-authority.section.contract-and-site.title":
      "عقد موقع على النسخة نفسها وموقع يسجل من أرض العمل",
    "blog.article.construction-project-management-platform-blueprint-authority.section.contract-and-site.text":
      "تتحول الترسية المقبولة إلى عقد ويصبح جدول الكميات المسعر قائمة أعماله. ويوقع كل طرف النسخة نفسها داخل التطبيق، ويستورد البرنامج الزمني للمقاول من Primavera P6 لمتابعة التقدم أسبوعيا، ويعتمد الأطراف الثلاثة تسليم الموقع. وفي الموقع يستخدم المهندسون الهاتف لرفع طلبات الاستلام بالصور والملاحظات الصوتية وإغلاق تقارير عدم المطابقة وتقديم التقارير اليومية، فيراها المكتب لحظة إرسالها.",
    "blog.article.construction-project-management-platform-blueprint-authority.section.payment-and-trust.title":
      "دفع مقابل أعمال معتمدة وسجل لا يعاد كتابته",
    "blog.article.construction-project-management-platform-blueprint-authority.section.payment-and-trust.text":
      "لا يسحب المستخلص إلا من كميات طلبات استلام معتمدة. ويعتمد مهندس الكميات والمهندس المقيم كل بند أو يخفضه بسبب مكتوب، ويوافق المالك على الصافي وتاريخ الاستحقاق، ويؤكد المقاول الاستلام. ويسجل كل إجراء في سجل نشاط لا يستطيع أحد تعديله أو حذفه، وتحافظ الأدوار على خصوصية ميزانية المالك وأسعار المتقدمين الآخرين، فتأتي الثقة من السجل لا من ملاحقة الأوراق.",
    "blog.article.multi-vendor-delivery-platform-wikifood.title":
      "بناء خلفية تجارة وتوصيل متعددة التجار: قصة ويكي فود",
    "blog.article.multi-vendor-delivery-platform-wikifood.deck":
      "كيف تدير خلفية Laravel واحدة متجرا إلكترونيا متعدد التجار وثلاثة تطبيقات موبايل للتجار والعملاء وفرق التوصيل في الطعام والبقالة والصيدليات والطرود.",
    "blog.article.multi-vendor-delivery-platform-wikifood.topic": "قصص المشروعات",
    "blog.article.multi-vendor-delivery-platform-wikifood.readTime": "قراءة 5 دقائق",
    "blog.article.multi-vendor-delivery-platform-wikifood.publishedAt": "ديسمبر 2026",
    "blog.article.multi-vendor-delivery-platform-wikifood.audience":
      "مؤسسو المنصات وفرق العمليات والمنتج",
    "blog.article.multi-vendor-delivery-platform-wikifood.question":
      "كيف تبقى الطلبات والمخزون والتجار والمندوبون متسقين عبر أربعة تطبيقات؟",
    "blog.article.multi-vendor-delivery-platform-wikifood.signal.0.label": "التطبيقات",
    "blog.article.multi-vendor-delivery-platform-wikifood.signal.0.value": "ويب و3 تطبيقات",
    "blog.article.multi-vendor-delivery-platform-wikifood.signal.1.label": "النواة",
    "blog.article.multi-vendor-delivery-platform-wikifood.signal.1.value": "واجهة Laravel 10",
    "blog.article.multi-vendor-delivery-platform-wikifood.signal.2.label": "النطاق",
    "blog.article.multi-vendor-delivery-platform-wikifood.signal.2.value": "من الطلب إلى المستحقات",
    "blog.article.multi-vendor-delivery-platform-wikifood.section.the-platform.title":
      "منصة واحدة لأنواع كثيرة من الطلبات",
    "blog.article.multi-vendor-delivery-platform-wikifood.section.the-platform.text":
      "ويكي فود منصة تجارة وتوصيل متعددة التجار لعمليات الطعام والبقالة والصيدليات والتجارة الإلكترونية والطرود. يطلب العملاء من المتجر الإلكتروني أو تطبيق العميل، ويدير التجار منتجاتهم وطلباتهم من تطبيق التاجر، ويتولى المندوبون التوصيل من تطبيق التوصيل. وكل ذلك يعتمد على خلفية واحدة تحافظ على اتساق السجلات.",
    "blog.article.multi-vendor-delivery-platform-wikifood.section.orders-and-stock.title":
      "طلبات وطلبات فرعية ومخزون متزامنة",
    "blog.article.multi-vendor-delivery-platform-wikifood.section.orders-and-stock.text":
      "قد يشمل طلب العميل الواحد عدة تجار، لذلك بنينا تتبع الطلب الأصلي والطلبات الفرعية مع إجماليات دقيقة، وواجهات إلغاء تعيد المخزون، وإنشاء طلبات يحمي المخزون. وتدعم نقاط البيع للإدارة والتجار خصومات على مستوى الصنف والتحقق من سعر الشراء وإعادة حساب الضريبة، فيتبع البيع في المتجر والبيع الإلكتروني القواعد نفسها.",
    "blog.article.multi-vendor-delivery-platform-wikifood.section.catalog-and-imports.title":
      "أدوات كتالوج تتحمل الأحجام الحقيقية",
    "blog.article.multi-vendor-delivery-platform-wikifood.section.catalog-and-imports.text":
      "يأتي التجار بكتالوجات كبيرة، لذلك بنينا أدوات استيراد من Excel ومن الشركاء مع ربط الأعمدة ومعاينة قابلة للتعديل وكشف الإنشاء أو التحديث وتحويل وحدات المخزون والتحقق حسب المستودع. وتشمل إدارة الكتالوج المتغيرات والإضافات والموردين والوحدات والعلامات التجارية والصور والإجراءات الجماعية والموافقة على المنتج قبل نشره.",
    "blog.article.multi-vendor-delivery-platform-wikifood.section.payments-and-growth.title":
      "المدفوعات والعروض والمستحقات",
    "blog.article.multi-vendor-delivery-platform-wikifood.section.payments-and-growth.text":
      "تتكامل المنصة مع مجموعة واسعة من بوابات الدفع منها Stripe و PayPal و Paymob و Paytabs، إلى جانب المحافظ ونقاط الولاء وصرف مستحقات التجار. وتشمل أدوات العروض الحملات والتخفيضات السريعة والاسترداد النقدي والكوبونات والبانرات والإعلانات المدفوعة للمتاجر والفئات والأصناف. وتحافظ صلاحيات الأدوار والوحدات وسجلات النشاط وتقارير الضرائب على انضباط العمليات مع النمو.",
    "blog.article.online-printing-delivery-platform-printout.title":
      "منصة طباعة وتوصيل أونلاين: كيف بنينا خلفية برينت أوت",
    "blog.article.online-printing-delivery-platform-printout.deck":
      "طلبات طباعة مخصصة بتسعير لحظي، والتحقق من ملفات PDF، والدفع عبر Paymob، وتنفيذ لدى المطابع، وتتبع التوصيل، كلها عبر واجهة Laravel برمجية واحدة.",
    "blog.article.online-printing-delivery-platform-printout.topic": "قصص المشروعات",
    "blog.article.online-printing-delivery-platform-printout.readTime": "قراءة 5 دقائق",
    "blog.article.online-printing-delivery-platform-printout.publishedAt": "ديسمبر 2026",
    "blog.article.online-printing-delivery-platform-printout.audience":
      "مؤسسو منصات الخدمات عند الطلب وقادة المنتج والهندسة",
    "blog.article.online-printing-delivery-platform-printout.question":
      "كيف تسعر وتنفذ طلب طباعة مخصصا يرفعه العميل من هاتفه؟",
    "blog.article.online-printing-delivery-platform-printout.signal.0.label": "المستخدمون",
    "blog.article.online-printing-delivery-platform-printout.signal.0.value": "4 وحدات تطبيق",
    "blog.article.online-printing-delivery-platform-printout.signal.1.label": "التسعير",
    "blog.article.online-printing-delivery-platform-printout.signal.1.value": "لحظي لكل طلب",
    "blog.article.online-printing-delivery-platform-printout.signal.2.label": "النتيجة",
    "blog.article.online-printing-delivery-platform-printout.signal.2.value": "توصيل متتبع",
    "blog.article.online-printing-delivery-platform-printout.section.the-platform.title":
      "أربعة مستخدمين وطلب واحد",
    "blog.article.online-printing-delivery-platform-printout.section.the-platform.text":
      "برينت أوت منصة طباعة وتوصيل أونلاين. يرفع العميل مستندا أو تصميما، وتطبعه المطبعة، ويوصله المندوب، بينما تتابع الإدارة العملية كلها. بنينا الواجهات البرمجية لتطبيق العميل ولوحة الإدارة وبوابة المطابع وتطبيق التوصيل، مع تسجيل دخول منفصل لكل دور والتحقق برمز OTP وتسجيل الدخول بحسابات التواصل ورموز الإشعارات.",
    "blog.article.online-printing-delivery-platform-printout.section.pricing-and-files.title":
      "تسعير الأعمال المخصصة والتعامل مع الملفات المرفوعة",
    "blog.article.online-printing-delivery-platform-printout.section.pricing-and-files.text":
      "نادرا ما تكون طلبات الطباعة قياسية. تسعر الخلفية المستندات والبانرات وملفات PDF والصور حسب نوع الورق والمقاس والكمية وعدد الصفحات ونطاقات الصفحات المختارة وأبعاد البانر والخامات. ويتم التحقق من ملفات PDF المرفوعة بحدود لعدد الصفحات وحجم الملف وتحويلها إلى معاينات بطريقة آمنة على الذاكرة، ويمكن أيضا رفع الملفات من روابط Google Drive. ويستطيع الزائر إتمام الطلب دون حساب.",
    "blog.article.online-printing-delivery-platform-printout.section.payments-and-lifecycle.title":
      "المدفوعات ودورة حياة الطلب",
    "blog.article.online-printing-delivery-platform-printout.section.payments-and-lifecycle.text":
      "تتم المدفوعات عبر Paymob مع خيارات الدفع النقدي والعربون والكوبونات وإجماليات دقيقة. ويمر كل طلب بالإنشاء ثم إسناده للمطبعة ثم تحديثات التنفيذ ثم إسناده للتوصيل ثم تقييم العميل، فيعرف الجميع أين وصل الطلب ومن المسؤول عن الخطوة التالية.",
    "blog.article.online-printing-delivery-platform-printout.section.delivery-and-reporting.title":
      "عمليات التوصيل والتقارير",
    "blog.article.online-printing-delivery-platform-printout.section.delivery-and-reporting.text":
      "يقبل المندوبون الطلبات ويحدثون مواقعهم ويؤكدون الوصول ويبلغون عن العملاء غير المتاحين، ويحسب النظام أرصدة محافظهم. وتدعم المحادثة اللحظية وإشعارات Firebase ونقاط الولاء والإحالات والقسائم العملاء، بينما تغطي تقارير الإدارة الإنتاج والإيرادات والتكلفة وهامش الربح وتوقيت التوصيل. وتغطي اختبارات الوحدة التحقق من ملفات PDF وحدود الرفع التي يعتمد عليها النشاط.",
    "blog.article.ai-event-photography-platform-taggz.title":
      "مطابقة الوجوه بالذكاء الاصطناعي لصور الفعاليات: بناء منصة تاجز",
    "blog.article.ai-event-photography-platform-taggz.deck":
      "واجهة Laravel برمجية ولوحة تحكم Next.js وتطبيق على App Store تتيح للحضور العثور على كل صورة ظهروا فيها في الفعالية، مع رفع ضخم للصور واشتراكات ومراجعة للمحتوى.",
    "blog.article.ai-event-photography-platform-taggz.topic": "قصص المشروعات",
    "blog.article.ai-event-photography-platform-taggz.readTime": "قراءة 5 دقائق",
    "blog.article.ai-event-photography-platform-taggz.publishedAt": "ديسمبر 2026",
    "blog.article.ai-event-photography-platform-taggz.audience":
      "مؤسسو المنتجات وشركات الفعاليات والتصوير",
    "blog.article.ai-event-photography-platform-taggz.question":
      "كيف تصل آلاف صور الفعالية إلى الحضور الصحيحين تلقائيا؟",
    "blog.article.ai-event-photography-platform-taggz.signal.0.label": "النواة",
    "blog.article.ai-event-photography-platform-taggz.signal.0.value": "مطابقة الوجوه",
    "blog.article.ai-event-photography-platform-taggz.signal.1.label": "الرفع",
    "blog.article.ai-event-photography-platform-taggz.signal.1.value": "قابل للاستئناف وبحجم كبير",
    "blog.article.ai-event-photography-platform-taggz.signal.2.label": "التطبيقات",
    "blog.article.ai-event-photography-platform-taggz.signal.2.value": "واجهة ولوحة وiOS",
    "blog.article.ai-event-photography-platform-taggz.section.the-product.title": "ماذا تفعل تاجز",
    "blog.article.ai-event-photography-platform-taggz.section.the-product.text":
      "تاجز منصة تصوير فعاليات ومشاركة صور مدعومة بالذكاء الاصطناعي. ينشئ المنظمون فعاليات عامة أو خاصة، ويدعون منظمين مساعدين ومشرفين، ويسمحون للحضور بالانضمام برمز QR أو رمز الفعالية. يسجل الحاضر وجهه مرة واحدة، فتطابقه المنصة مع الصور التي ظهر فيها، بما فيها الصور المرفوعة قبل انضمامه.",
    "blog.article.ai-event-photography-platform-taggz.section.uploads-at-scale.title":
      "رفع مصمم لأحجام الفعاليات",
    "blog.article.ai-event-photography-platform-taggz.section.uploads-at-scale.text":
      "قد تنتج الفعالية آلاف الصور دفعة واحدة، لذلك تدعم الخلفية الرفع المباشر والجماعي والمجزأ وملفات ZIP والرفع القابل للاستئناف عبر tus إلى تخزين متوافق مع S3، مع مجلدات ومفضلة وروابط مشاركة وبلاغات وتتبع للتنزيلات. وتعرض لوحة التحكم تقدم الرفع وتعيد محاولة الملفات الفاشلة وتمنح المشرفين قوائم للموافقة والرفض.",
    "blog.article.ai-event-photography-platform-taggz.section.roles-and-billing.title":
      "الأدوار والباقات والفوترة",
    "blog.article.ai-event-photography-platform-taggz.section.roles-and-billing.text":
      "ملكية الفعالية والمنظمون والمنظمون المساعدون والمشرفون والدعوات ونقل الملكية وتسجيل حضور المشاركين كلها مصممة كأدوار بصلاحيات. وتشمل تحقيق الدخل باقات الفعاليات ومستويات الاشتراك وطلبات الترقية والفوترة المتكررة وحقوق التنزيل والدفع عبر Stripe و Paymob مع الإشعارات البرمجية والإيصالات والاسترداد وسجل الفواتير.",
    "blog.article.ai-event-photography-platform-taggz.section.dashboard-and-ops.title":
      "لوحة تحكم للمنظمين والإدارة",
    "blog.article.ai-event-photography-platform-taggz.section.dashboard-and-ops.text":
      "تغطي لوحة تحكم Next.js المحمية بـ NextAuth وضوابط الأدوار إنشاء الفعالية حتى إتمامها، وإدارة الصور مع عارض مكبر، وإدارة الأعضاء، وقواعد التسعير، وتحليلات الإيرادات والفعاليات، وسجلات التدقيق، ومعاملات الدفع. وتستطيع الإدارة حظر المستخدمين ووضع علامات على الفعاليات وأرشفتها وتلقي إشعارات Telegram، وتأتي الخلفية بملفات نشر Docker واختبارات آلية للخصائص.",
    "blog.article.horse-riding-booking-app-egypt-jawad.title":
      "تطبيق حجز لركوب الخيل في مصر: قصة جواد",
    "blog.article.horse-riding-booking-app-egypt-jawad.deck":
      "تطبيق React Native ثنائي اللغة لأجهزة iOS وأندرويد يربط محبي ركوب الخيل بالإسطبلات والخيول والفعاليات ومدارس الفروسية والمصورين، مع أدوات حسب الدور لكل نشاط.",
    "blog.article.horse-riding-booking-app-egypt-jawad.topic": "قصص المشروعات",
    "blog.article.horse-riding-booking-app-egypt-jawad.readTime": "قراءة 5 دقائق",
    "blog.article.horse-riding-booking-app-egypt-jawad.publishedAt": "ديسمبر 2026",
    "blog.article.horse-riding-booking-app-egypt-jawad.audience":
      "مؤسسو المنصات وأنشطة السياحة والترفيه",
    "blog.article.horse-riding-booking-app-egypt-jawad.question":
      "كيف تتيح لمحبي الخيل حجز الإسطبلات والفعاليات والمصورين في عملية دفع واحدة؟",
    "blog.article.horse-riding-booking-app-egypt-jawad.signal.0.label": "المنصات",
    "blog.article.horse-riding-booking-app-egypt-jawad.signal.0.value": "iOS وأندرويد",
    "blog.article.horse-riding-booking-app-egypt-jawad.signal.1.label": "الأدوار",
    "blog.article.horse-riding-booking-app-egypt-jawad.signal.1.value": "4 أنواع مستخدمين",
    "blog.article.horse-riding-booking-app-egypt-jawad.signal.2.label": "اللغة",
    "blog.article.horse-riding-booking-app-egypt-jawad.signal.2.value": "عربي وإنجليزي",
    "blog.article.horse-riding-booking-app-egypt-jawad.section.the-marketplace.title":
      "منصة لتجربة الفروسية كاملة",
    "blog.article.horse-riding-booking-app-egypt-jawad.section.the-marketplace.text":
      "يجمع جواد أجزاء رحلة ركوب الخيل في تطبيق واحد: الإسطبلات وخيولها، والفعاليات، ومدارس الفروسية، والمصورين الذين يوثقون الجلسة. يستطيع المستخدم التصفح كزائر وحفظ الخيول المفضلة وحجز أي من ذلك عبر المسار نفسه، ثم يجد كل شيء في سجل حجوزاته.",
    "blog.article.horse-riding-booking-app-egypt-jawad.section.booking-and-checkout.title":
      "الحجز والدفع",
    "blog.article.horse-riding-booking-app-egypt-jawad.section.booking-and-checkout.text":
      "تشترك حجوزات الخيول والفعاليات وجلسات التصوير في سلة واحدة وكوبونات وعملية دفع على خطوات ودفع إلكتروني من صفحة داخل التطبيق. ويستطيع المستخدم متابعة حالة الحجز وطلب الاسترداد، وتنقله الروابط المباشرة إلى الحجز أو تفاصيل الحصان من الإشعار أو الرسالة.",
    "blog.article.horse-riding-booking-app-egypt-jawad.section.business-tools.title":
      "أدوات للإسطبلات والمدارس والمصورين",
    "blog.article.horse-riding-booking-app-egypt-jawad.section.business-tools.text":
      "يدعم التطبيق أربعة أدوار: العملاء وأصحاب الإسطبلات والمصورين والمدارس، ولكل دور تنقله ولوحة تحكمه. تكمل الأنشطة ملفاتها، وتضيف الخيول والخدمات وتعدلها، وترفع الصور، وتدير الحجوزات، وتتحكم في ظهورها، فتبقى المنصة محدثة دون عمل يدوي من فريق الإدارة.",
    "blog.article.horse-riding-booking-app-egypt-jawad.section.bilingual-native.title":
      "ثنائي اللغة وجاهز للمتاجر",
    "blog.article.horse-riding-booking-app-egypt-jawad.section.bilingual-native.text":
      "التطبيق ثنائي اللغة بالكامل بالعربية والإنجليزية مع اتجاه من اليمين إلى اليسار وتبديل اللغة داخل التطبيق. ويشمل تسجيل الدخول رمز OTP وحسابات Apple و Google، وتتولى Firebase الإشعارات. وجهزنا الإصدارات الأصلية للمتجرين، بما فيها الروابط المباشرة ومخططات الروابط ومسار مراجعة App Store.",
    "blog.article.ecommerce-logistics-backend-elnasser.title":
      "خلفية تجارة إلكترونية ولوجستيات لمجموعة تجزئة: محرك الناصر",
    "blog.article.ecommerce-logistics-backend-elnasser.deck":
      "كيف تخدم خلفية Laravel متجرا إلكترونيا وثلاثة تطبيقات موبايل بفئات غير محدودة العمق ومحرك لرسوم التوصيل ورواتب المندوبين ومستويات ولاء وتسجيل دخول برمز الهاتف.",
    "blog.article.ecommerce-logistics-backend-elnasser.topic": "قصص المشروعات",
    "blog.article.ecommerce-logistics-backend-elnasser.readTime": "قراءة 5 دقائق",
    "blog.article.ecommerce-logistics-backend-elnasser.publishedAt": "ديسمبر 2026",
    "blog.article.ecommerce-logistics-backend-elnasser.audience":
      "قادة التجزئة واللوجستيات ومديرو التقنية",
    "blog.article.ecommerce-logistics-backend-elnasser.question":
      "ماذا تحتاج خلفية التجزئة عندما يعمل التوصيل والولاء والكتالوج العميق معا؟",
    "blog.article.ecommerce-logistics-backend-elnasser.signal.0.label": "التطبيقات",
    "blog.article.ecommerce-logistics-backend-elnasser.signal.0.value": "ويب و3 تطبيقات",
    "blog.article.ecommerce-logistics-backend-elnasser.signal.1.label": "اللوجستيات",
    "blog.article.ecommerce-logistics-backend-elnasser.signal.1.value": "رسوم ورواتب",
    "blog.article.ecommerce-logistics-backend-elnasser.signal.2.label": "الكتالوج",
    "blog.article.ecommerce-logistics-backend-elnasser.signal.2.value": "عمق غير محدود",
    "blog.article.ecommerce-logistics-backend-elnasser.section.the-system.title":
      "خلفية واحدة خلف أربع واجهات",
    "blog.article.ecommerce-logistics-backend-elnasser.section.the-system.text":
      "تشغل خلفية الناصر موقع تجارة إلكترونية وثلاثة تطبيقات موبايل مختلفة للمستخدمين والتجار والتوصيل. وتفصل الواجهة البرمجية بين العملاء عبر ترويسات صارمة، وتستخدم رموز Bearer مع OTP، وتصدر مجموعات Postman تلقائيا بأوامر مخصصة، فيعمل كل فريق تطبيق وفق عقد موثق.",
    "blog.article.ecommerce-logistics-backend-elnasser.section.catalog-depth.title":
      "كتالوج بلا حد للعمق",
    "blog.article.ecommerce-logistics-backend-elnasser.section.catalog-depth.text":
      "تتجاوز كتالوجات التجزئة مستويين من الفئات بسرعة. استبدلنا الحلقات المتداخلة الثابتة بتنقل غير محدود العمق باستعلامات SQL متكررة، وخزنا الشجرة مؤقتا مع إبطال يعتمد على رقم الإصدار، وأعدنا JSON متداخلا للتطبيقات بأعماق محددة. وتشغل مجموعات الفئات التي تحددها الإدارة عروض المتجر، ويجري حذف أشجار الفئات كاملة بأمان في قوائم مهام خلفية.",
    "blog.article.ecommerce-logistics-backend-elnasser.section.delivery-engine.title":
      "رسوم التوصيل ورواتب المندوبين",
    "blog.article.ecommerce-logistics-backend-elnasser.section.delivery-engine.text":
      "تقدر واجهة رسوم التوصيل التكلفة من المسافة والوزن الحجمي ونوع المركبة قبل إتمام الطلب. ويحصل المندوبون الداخليون على راتب شهري مع عمولة على المهام بينما يحصل المستقلون على عمولات متغيرة، وتعرض تقارير مخصصة أداء التوصيل والمدفوعات. كما أصلحنا ظهور الطلبات التي لا تحتاج إلى مركبة.",
    "blog.article.ecommerce-logistics-backend-elnasser.section.loyalty-and-ops.title":
      "الولاء والدفع والتشغيل",
    "blog.article.ecommerce-logistics-backend-elnasser.section.loyalty-and-ops.text":
      "ينتقل العملاء بين المستويات البرونزي والفضي والذهبي، ويعرض محرك ملخص الدفع الكوبونات ونقاط الولاء لحظيا مع اختبارات PHPUnit للتحقق من الحسابات. ويستخدم التسجيل بالهاتف مسار OTP بثلاث حالات لا يصدر الرموز مبكرا. وعلى مستوى التشغيل ضبطنا Nginx للملفات الكبيرة وبنينا طريقة نشر متدفقة لنقل 1.2 جيجابايت من صور المنتجات إلى الخوادم بثبات.",
    "blog.article.retail-brand-storefront-alnasser.title":
      "واجهة متجر سريعة وثنائية اللغة لعلامة تجزئة بأكثر من 52 فرعا: النصر",
    "blog.article.retail-brand-storefront-alnasser.deck":
      "كيف بنينا واجهة النصر بـ React لمصر والكويت بالعربية والإنجليزية ومؤثرات WebGL ودرجة كاملة في أداء Lighthouse وتحسين محركات البحث.",
    "blog.article.retail-brand-storefront-alnasser.topic": "قصص المشروعات",
    "blog.article.retail-brand-storefront-alnasser.readTime": "قراءة 5 دقائق",
    "blog.article.retail-brand-storefront-alnasser.publishedAt": "ديسمبر 2026",
    "blog.article.retail-brand-storefront-alnasser.audience":
      "قادة التجزئة والتسويق وأصحاب العلامات التجارية",
    "blog.article.retail-brand-storefront-alnasser.question":
      "هل يمكن أن يكون موقع العلامة غنيا بصريا ويفتح فورا على الهاتف؟",
    "blog.article.retail-brand-storefront-alnasser.signal.0.label": "الانتشار",
    "blog.article.retail-brand-storefront-alnasser.signal.0.value": "أكثر من 52 فرعا",
    "blog.article.retail-brand-storefront-alnasser.signal.1.label": "الدرجة",
    "blog.article.retail-brand-storefront-alnasser.signal.1.value": "Lighthouse 100",
    "blog.article.retail-brand-storefront-alnasser.signal.2.label": "اللغة",
    "blog.article.retail-brand-storefront-alnasser.signal.2.value": "عربي وإنجليزي",
    "blog.article.retail-brand-storefront-alnasser.section.the-brand.title":
      "واجهة لعلامة إقليمية كبيرة",
    "blog.article.retail-brand-storefront-alnasser.section.the-brand.text":
      "النصر علامة تجزئة تضم أكثر من 52 فرعا في مصر والكويت وأكثر من مليوني متابع عبر المنصات. وكان على الموقع الجديد أن يروي قصة العلامة ويحول الزوار إلى عملاء، وهو المرحلة الأولى من منظومة أكبر ستضيف وحدة تجارة إلكترونية كاملة ولوحة إدارة وتطبيقات موبايل.",
    "blog.article.retail-brand-storefront-alnasser.section.performance-first.title":
      "الأداء كمتطلب أساسي",
    "blog.article.retail-brand-storefront-alnasser.section.performance-first.text":
      "بنينا الواجهة من الصفر بـ React 18 و TypeScript و Vite، وتعاملنا مع السرعة كخاصية. تحمل الأقسام أسفل الصفحة عبر تقسيم الكود و Suspense، وتتجنب المكونات إعادة العرض غير الضرورية، والملفات محسنة. واخترنا مكتبة AOS الخفيفة لحركات التمرير بدلا من إطار حركة أثقل للحفاظ على حجم الحزمة وسلاسة العرض.",
    "blog.article.retail-brand-storefront-alnasser.section.visuals-without-cost.title":
      "مؤثرات غنية دون إبطاء الصفحة",
    "blog.article.retail-brand-storefront-alnasser.section.visuals-without-cost.text":
      "تمنح خلفية Three.js المخصصة الموقع عمقا، لكن سياق WebGL لا يحمل إلا بعد المحتوى الأساسي، فيظهر أكبر محتوى بسرعة. وتتبع أداة صغيرة لإدارة السمة تفضيل الزائر للوضع الفاتح أو الداكن، والنتيجة 100 في الأداء وتحسين محركات البحث في Google Lighthouse.",
    "blog.article.retail-brand-storefront-alnasser.section.bilingual-gcc.title":
      "مبني لجمهور العربية والإنجليزية",
    "blog.article.retail-brand-storefront-alnasser.section.bilingual-gcc.text":
      "الموقع معرب بالكامل بالعربية والإنجليزية مع اتجاه من اليمين إلى اليسار، وهذا مهم لعلامة تخدم مصر والكويت. ويعني هذا الأساس أن مراحل التجارة الإلكترونية والتطبيقات القادمة يمكنها إعادة استخدام نظام التصميم والمحتوى ودعم اللغات نفسه.",
    "blog.article.ugc-influencer-marketplace-igc.title":
      "منصة بين العلامات التجارية وصناع المحتوى: بناء IGC",
    "blog.article.ugc-influencer-marketplace-igc.deck":
      "كيف تربط IGC العلامات التجارية بالمؤثرين وصناع المحتوى عبر تسجيل منفصل لكل طرف وسوق قابل للبحث ومحادثات لحظية ودفع آمن وتحليلات للعائد.",
    "blog.article.ugc-influencer-marketplace-igc.topic": "قصص المشروعات",
    "blog.article.ugc-influencer-marketplace-igc.readTime": "قراءة 5 دقائق",
    "blog.article.ugc-influencer-marketplace-igc.publishedAt": "ديسمبر 2026",
    "blog.article.ugc-influencer-marketplace-igc.audience": "قادة التسويق ومؤسسو المنصات والوكالات",
    "blog.article.ugc-influencer-marketplace-igc.question":
      "كيف تجد العلامات صناع المحتوى المناسبين وتقيس عائد الحملة؟",
    "blog.article.ugc-influencer-marketplace-igc.signal.0.label": "الأطراف",
    "blog.article.ugc-influencer-marketplace-igc.signal.0.value": "علامات وصناع محتوى",
    "blog.article.ugc-influencer-marketplace-igc.signal.1.label": "القياس",
    "blog.article.ugc-influencer-marketplace-igc.signal.1.value": "تحليلات العائد",
    "blog.article.ugc-influencer-marketplace-igc.signal.2.label": "التقنية",
    "blog.article.ugc-influencer-marketplace-igc.signal.2.value": "React Router v7",
    "blog.article.ugc-influencer-marketplace-igc.section.the-marketplace.title":
      "جمهوران وسوق واحد",
    "blog.article.ugc-influencer-marketplace-igc.section.the-marketplace.text":
      "تربط IGC العلامات التجارية التي تحتاج إلى محتوى بصناع المحتوى والمؤثرين الذين ينتجونه. لكل طرف مسار تسجيل خاص مع التحقق برمز OTP، فيرى كل من العلامات وصناع المحتوى الأدوات المناسبة لدوره من الشاشة الأولى. وحولنا تصميمات Figma إلى واجهة متجاوبة وآمنة الأنواع وربطنا كل الواجهات البرمجية.",
    "blog.article.ugc-influencer-marketplace-igc.section.discovery-and-messaging.title":
      "الاكتشاف والمحادثة",
    "blog.article.ugc-influencer-marketplace-igc.section.discovery-and-messaging.text":
      "تبحث العلامات في سوق صناع المحتوى بمرشحات تفصيلية وتراسلهم لحظيا داخل المنصة. ووجود الاكتشاف والمحادثة في مكان واحد يعني أن الموجز والتفاوض والعمل المتفق عليه تبقى مترابطة بدلا من أن تتوزع بين البريد وتطبيقات المحادثة.",
    "blog.article.ugc-influencer-marketplace-igc.section.orders-and-roi.title":
      "الطلبات والمدفوعات والعائد",
    "blog.article.ugc-influencer-marketplace-igc.section.orders-and-roi.text":
      "بعد اتفاق العلامة وصانع المحتوى يتابع مسار دفع آمن وإدارة للطلبات تنفيذ العمل. وتساعد حاسبات العائد المخصصة ورسوم الأداء العلامات على تقييم نجاح الحملة، وهو السؤال الذي يجب أن تجيب عنه فرق التسويق لتستمر في الاستثمار في محتوى صناع المحتوى.",
    "blog.article.ugc-influencer-marketplace-igc.section.architecture.title":
      "بنية للسرعة ومحركات البحث",
    "blog.article.ugc-influencer-marketplace-igc.section.architecture.text":
      "بنينا IGC على React Router v7 (المعروف سابقا باسم Remix) للعرض من الخادم الذي يحسن الظهور في البحث وسرعة الظهور الأول. وتدير Zustand وسياقات React مسارات العمل المعقدة دون مكتبات حالة ثقيلة، وتتحقق Formik و Yup من نماذج التسجيل الطويلة، وتضيف Framer Motion حركات دقيقة دون التأثير على سرعة الاستجابة.",
    "blog.article.contracting-company-website-saudi-medad-alqemam.title":
      "موقع مؤسسي لشركة مقاولات سعودية: مداد القمم",
    "blog.article.contracting-company-website-saudi-medad-alqemam.deck":
      "كيف بنينا منصة مؤسسية تفاعلية وثنائية اللغة بـ Three.js و GSAP لشركة مقاولات تعرض أعمال الهندسة المدنية والبنية التحتية في السعودية.",
    "blog.article.contracting-company-website-saudi-medad-alqemam.topic": "قصص المشروعات",
    "blog.article.contracting-company-website-saudi-medad-alqemam.readTime": "قراءة 5 دقائق",
    "blog.article.contracting-company-website-saudi-medad-alqemam.publishedAt": "ديسمبر 2026",
    "blog.article.contracting-company-website-saudi-medad-alqemam.audience":
      "شركات الإنشاءات والمقاولات ومسؤولو التسويق في السعودية",
    "blog.article.contracting-company-website-saudi-medad-alqemam.question":
      "كيف تعرض شركة مقاولات حجم أعمالها على الإنترنت دون موقع بطيء؟",
    "blog.article.contracting-company-website-saudi-medad-alqemam.signal.0.label": "السوق",
    "blog.article.contracting-company-website-saudi-medad-alqemam.signal.0.value": "السعودية",
    "blog.article.contracting-company-website-saudi-medad-alqemam.signal.1.label": "المؤثرات",
    "blog.article.contracting-company-website-saudi-medad-alqemam.signal.1.value":
      "Three.js و GSAP",
    "blog.article.contracting-company-website-saudi-medad-alqemam.signal.2.label": "اللغة",
    "blog.article.contracting-company-website-saudi-medad-alqemam.signal.2.value": "عربي وإنجليزي",
    "blog.article.contracting-company-website-saudi-medad-alqemam.section.the-client.title":
      "عرض أعمال هندسية كبيرة",
    "blog.article.contracting-company-website-saudi-medad-alqemam.section.the-client.text":
      "مداد القمم شركة مقاولات في السعودية تنفذ مشروعات هندسة مدنية وبنية تحتية كبيرة. وجمهورها العملاء والشركاء الذين يقيمون من يستطيع تنفيذ الأعمال الكبرى، ويعكس الموقع توافق الشركة مع رؤية السعودية 2030. وكان على الموقع أن يبدو بثقل المشروعات التي يعرضها.",
    "blog.article.contracting-company-website-saudi-medad-alqemam.section.immersive-visuals.title":
      "مؤثرات غامرة لها هدف",
    "blog.article.contracting-company-website-saudi-medad-alqemam.section.immersive-visuals.text":
      "بنينا أقسام واجهة مخصصة بتقنية WebGL عبر Three.js لانطباع أول قوي، واستخدمنا GSAP لحركات إظهار مع التمرير توجه الزائر عبر القدرات والمشروعات. وتخدم الحركات المحتوى بدلا من أن تنافسه، فيجد الزائر الخدمات وبيانات التواصل بسرعة.",
    "blog.article.contracting-company-website-saudi-medad-alqemam.section.bilingual-saudi.title":
      "العربية أولا للسوق السعودي",
    "blog.article.contracting-company-website-saudi-medad-alqemam.section.bilingual-saudi.text":
      "تبديل اللغة مدمج عبر i18next مع اتجاه كامل من اليمين إلى اليسار للعربية. وبالنسبة لشركة سعودية لا يمكن أن تكون التجربة العربية أمرا ثانويا، لذلك صممت التخطيطات والخطوط والحركات لتعمل في الاتجاهين.",
    "blog.article.contracting-company-website-saudi-medad-alqemam.section.fast-delivery.title":
      "سريع رغم المؤثرات ثلاثية الأبعاد",
    "blog.article.contracting-company-website-saudi-medad-alqemam.section.fast-delivery.text":
      "يحافظ التجميع عبر Vite والتحميل المؤجل وتحسين الملفات على صغر حجم الإصدار وسرعة استجابة الصفحات، وتدعم Supabase احتياجات الموقع من البيانات. والنتيجة حضور مؤسسي راق يبقى سريعا على شبكات الموبايل، حيث يراه كثير من صناع القرار أول مرة.",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.title":
      "قوائم طعام بالواقع المعزز في المتصفح: بناء عارض الأطباق والنماذج ثلاثية الأبعاد",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.deck":
      "تطبيق ويب يعرض الأطباق والأثاث والتشريح كنماذج ثلاثية الأبعاد تفاعلية ويضعها في المكان الحقيقي بالواقع المعزز على آيفون وأندرويد دون تثبيت تطبيق.",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.topic": "قصص المشروعات",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.readTime": "قراءة 5 دقائق",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.publishedAt": "ديسمبر 2026",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.audience":
      "المطاعم ومتاجر الأثاث والعلامات التي تستكشف الواقع المعزز",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.question":
      "هل يمكن للعميل رؤية طبق أو منتج ثلاثي الأبعاد وبالواقع المعزز دون تنزيل تطبيق؟",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.signal.0.label": "المنصة",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.signal.0.value": "ويب دون تثبيت",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.signal.1.label": "الواقع المعزز",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.signal.1.value": "iOS وأندرويد",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.signal.2.label": "الدرجة",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.signal.2.value": "Lighthouse 100",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.section.the-idea.title":
      "ثلاثي الأبعاد وواقع معزز دون تطبيق",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.section.the-idea.text":
      "تريد المطاعم ومتاجر التجزئة أن يرى العميل الطبق أو المنتج قبل الطلب، لكن قليلا من العملاء سيثبتون تطبيقا لذلك. يقدم هذا المشروع نماذج تفاعلية ثلاثية الأبعاد وواقعا معززا مباشرة من صفحة ويب، فيكفي رمز QR على الطاولة أو رابط في رسالة.",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.section.how-it-works.title": "كيف يعمل العارض",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.section.how-it-works.text":
      "يتيح مكون model-viewer من Google للزائر تدوير كل نموذج وتكبيره وتحريكه وتشغيل حركاته. وللواقع المعزز يمنح التطبيق أجهزة آيفون ملف USDZ لـ AR Quick Look وأجهزة أندرويد ملف GLB لـ Scene Viewer. وضبطنا الإضاءة والظلال لتندمج النماذج بواقعية في الغرف والطاولات الحقيقية.",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.section.catalog.title": "كتالوج سهل التحديث",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.section.catalog.text":
      "تأتي المنتجات والأوصاف والقيم الغذائية من كتالوج منظم، فإضافة طبق أو منتج تعني إضافة بيانات لا بناء صفحة جديدة. ويخدم العارض نفسه نماذج الطعام والأثاث والتشريح، ما يوضح كيف يدعم بناء واحد عدة صناعات.",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.section.performance.title":
      "سريع بما يكفي لقائمة طعام",
    "blog.article.web-ar-3d-menu-viewer-dsm-ar.section.performance.text":
      "ملفات النماذج ثلاثية الأبعاد ثقيلة بطبيعتها، لذلك حسنا ملفات GLB و USDZ والصور وربطنا مكون الويب بـ React بشكل نظيف. ويحقق الموقع درجة كاملة 100 في Google Lighthouse، وهذا مهم عندما يفتحه العميل على هاتفه وهو على الطاولة.",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.title":
      "تحديث الخلفية القديمة لمنصة عقارات عالمية: عملنا على كيميدار",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.deck":
      "كيف ساعد عملنا على الخلفية كيميدار في نقل سنوات من كود Laravel المتشابك نحو حدود خدمات مصغرة واضحة، مع MongoDB وبوابة واجهات برمجية وزمن استجابة أسرع بنسبة 40%.",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.topic": "قصص المشروعات",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.readTime": "قراءة 5 دقائق",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.publishedAt": "ديسمبر 2026",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.audience":
      "مديرو التقنية وقادة الهندسة أصحاب الأنظمة القديمة",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.question":
      "كيف تحدث نظاما قديما كبيرا دون كسر المنتج الذي يستخدمه الناس؟",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.signal.0.label": "المنصة",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.signal.0.value": "عقارات عالمية",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.signal.1.label": "العمل",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.signal.1.value": "إعادة هيكلة",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.signal.2.label": "النتيجة",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.signal.2.value": "استجابة أسرع 40%",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.section.the-platform.title":
      "منصة عقارات قائمة على الثقة",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.section.the-platform.text":
      "أنشئت كيميدار لجعل شراء العقارات واستئجارها أكثر أمانا بعد تجربة مؤسسها مع وسيط محتال، ثم نمت لتصبح منصة عالمية تزيل الحدود وحواجز اللغة من سوق العقارات. وتضم منظومتها Kemetro و Kemmeta و Kemedar Academy، وبنيت على مدار أكثر من خمس سنوات.",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.section.our-role.title":
      "دورنا ضمن فريق كبير",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.section.our-role.text":
      "عملنا كمطوري خلفية داخل الفريق الهندسي الكبير لكيميدار مع التركيز على جانب Laravel. وكانت المهمة التحديث: أخذ كود نما على مدار خمس سنوات، وفصل الأجزاء المتشابكة، وترك الفريق مع قاعدة كود يستطيع تعديلها بأمان.",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.section.the-refactor.title":
      "إعادة الهيكلة دون إيقاف المنتج",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.section.the-refactor.text":
      "جعلت الأجزاء شديدة التشابك تعديل النظام أو توسيعه صعبا دون كسر خصائص قائمة. فككنا نقاط الاختناق الحرجة، ونقلنا المنطق خلف حدود واضحة قائمة على الخدمات المصغرة، وحسنا انتقال البيانات بين نواة Laravel و MongoDB. فقل الدين التقني وأصبحت البنية أكثر ثباتا وقابلية للصيانة لكل من يعمل عليها.",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.section.the-architecture.title":
      "البنية الناتجة",
    "blog.article.real-estate-platform-legacy-refactor-kemedar.section.the-architecture.text":
      "تعمل المنصة بخدمات مصغرة لقابلية التوسع، و MongoDB لبيانات العقارات الكبيرة والمعقدة، وبوابة واجهات برمجية مع مصادقة JWT، ونشر في حاويات عبر Docker و Nginx. وحققت هذه التغييرات معا تحسنا بنسبة 40% في زمن الاستجابة العام.",
    "blog.article.sports-fan-community-platform-fanzvar.title":
      "منصة مجتمع لمشجعي كرة القدم: المسابقات والمقاطع والمحادثة المباشرة في فانزفار",
    "blog.article.sports-fan-community-platform-fanzvar.deck":
      "كيف بنينا وحدة المسابقات والمقاطع القصيرة والمحادثة اللحظية والواجهات البرمجية الآمنة ولوحة إدارة Filament كاملة لمنصة مشجعين متعددة اللغات.",
    "blog.article.sports-fan-community-platform-fanzvar.topic": "قصص المشروعات",
    "blog.article.sports-fan-community-platform-fanzvar.readTime": "قراءة 5 دقائق",
    "blog.article.sports-fan-community-platform-fanzvar.publishedAt": "ديسمبر 2026",
    "blog.article.sports-fan-community-platform-fanzvar.audience":
      "مؤسسو المجتمعات والإعلام والمؤسسات الرياضية",
    "blog.article.sports-fan-community-platform-fanzvar.question":
      "ماذا تحتاج منصة المشجعين لإبقاء مجتمع متعدد اللغات نشطا لحظيا؟",
    "blog.article.sports-fan-community-platform-fanzvar.signal.0.label": "الجمهور",
    "blog.article.sports-fan-community-platform-fanzvar.signal.0.value": "مشجعو كرة القدم",
    "blog.article.sports-fan-community-platform-fanzvar.signal.1.label": "لحظي",
    "blog.article.sports-fan-community-platform-fanzvar.signal.1.value": "Laravel Reverb",
    "blog.article.sports-fan-community-platform-fanzvar.signal.2.label": "الإدارة",
    "blog.article.sports-fan-community-platform-fanzvar.signal.2.value": "Filament",
    "blog.article.sports-fan-community-platform-fanzvar.section.the-platform.title":
      "مكان للمشجعين",
    "blog.article.sports-fan-community-platform-fanzvar.section.the-platform.text":
      "فانزفار منصة لمشجعي الرياضة محليا وإقليميا وعالميا مع تركيز خاص على مشجعي كرة القدم من أندية ومنتخبات مختلفة. تجمع خصائص التواصل والترفيه والخدمات في مكان واحد، بتطبيق Flutter فوق خلفية Laravel.",
    "blog.article.sports-fan-community-platform-fanzvar.section.what-we-built.title":
      "المسابقات والمقاطع والمحادثة",
    "blog.article.sports-fan-community-platform-fanzvar.section.what-we-built.text":
      "طورنا الخصائص الأساسية التي تعيد المشجعين إلى المنصة: وحدة المسابقات، والمقاطع القصيرة لمشاركة الوسائط، ونظام المحادثة اللحظية. وتعمل المحادثة والإشعارات على Laravel Reverb و WebSockets لتصل الرسائل فورا عبر المناطق، ويتلقى المستخدمون والإدارة إشعارات بالأحداث التي تهمهم.",
    "blog.article.sports-fan-community-platform-fanzvar.section.admin-and-security.title":
      "تحكم إداري وواجهات آمنة",
    "blog.article.sports-fan-community-platform-fanzvar.section.admin-and-security.text":
      "بنينا لوحة الإدارة كاملة في Filament ليدير الفريق المحتوى والمستخدمين والخصائص دون مساعدة المطورين، وأمنا الوصول إلى الواجهات البرمجية بمصادقة JWT لتطبيق الموبايل.",
    "blog.article.sports-fan-community-platform-fanzvar.section.multilingual.title":
      "تعدد لغات دون ارتباك",
    "blog.article.sports-fan-community-platform-fanzvar.section.multilingual.text":
      "محتوى فانزفار متاح بالعربية والعبرية والإنجليزية. وكان الحفاظ على سهولة الاستخدام تحديا كبيرا، لذلك بنينا تبديلا ديناميكيا للغة مع تعريب يشمل التطبيق ولوحة الإدارة، ووحدنا التعامل مع الوقت بناء على موقع المستخدم ووقت الخادم.",
    "blog.article.contractor-consultant-management-system-kenz.title":
      "نظام إدارة للمقاولين والاستشاريين: كيف بنينا كنز",
    "blog.article.contractor-consultant-management-system-kenz.deck":
      "الفرق والمشروعات والمحادثة اللحظية والتذاكر والحضور بالموقع الجغرافي وتتبع المديونيات في نظام Laravel و Filament واحد متعدد اللغات لعمليات المقاولات.",
    "blog.article.contractor-consultant-management-system-kenz.topic": "قصص المشروعات",
    "blog.article.contractor-consultant-management-system-kenz.readTime": "قراءة 5 دقائق",
    "blog.article.contractor-consultant-management-system-kenz.publishedAt": "ديسمبر 2026",
    "blog.article.contractor-consultant-management-system-kenz.audience":
      "المقاولون والاستشاريون ومديرو المشروعات",
    "blog.article.contractor-consultant-management-system-kenz.question":
      "كيف تحتفظ فرق المقاولات بالأشخاص والمشروعات والحضور والأموال في مكان واحد؟",
    "blog.article.contractor-consultant-management-system-kenz.signal.0.label": "المستخدمون",
    "blog.article.contractor-consultant-management-system-kenz.signal.0.value": "أدوار متعددة",
    "blog.article.contractor-consultant-management-system-kenz.signal.1.label": "الميدان",
    "blog.article.contractor-consultant-management-system-kenz.signal.1.value": "حضور بالموقع",
    "blog.article.contractor-consultant-management-system-kenz.signal.2.label": "اللغة",
    "blog.article.contractor-consultant-management-system-kenz.signal.2.value":
      "عربي وعبري وإنجليزي",
    "blog.article.contractor-consultant-management-system-kenz.section.the-problem.title":
      "عمليات موزعة على أدوات كثيرة",
    "blog.article.contractor-consultant-management-system-kenz.section.the-problem.text":
      "تدير شركات المقاولات والاستشارات أشخاصا في مواقع كثيرة ومحادثات مشروعات وحضورا ميدانيا ومبالغ مستحقة بين الأطراف. وعندما تتوزع هذه الأمور بين جداول ومجموعات محادثة منفصلة يفقد المديرون معرفة من أين وما المتبقي. ويجمعها كنز في نظام واحد مصمم للتحكم التشغيلي على نطاق واسع.",
    "blog.article.contractor-consultant-management-system-kenz.section.people-and-projects.title":
      "الأشخاص والمشروعات والمحادثة",
    "blog.article.contractor-consultant-management-system-kenz.section.people-and-projects.text":
      "يسند للموظفين أدوار ومشروعات، ويجب الموافقة على المستخدمين الجدد قبل دخولهم. ولكل مشروع محادثة لحظية مبنية على Laravel Reverb و WebSockets، ويسجل نظام التذاكر استفسارات المشروع ومشكلاته لتتابع حتى الحل بدلا من أن تضيع بين الرسائل.",
    "blog.article.contractor-consultant-management-system-kenz.section.attendance-and-money.title":
      "الحضور في الميدان والمبالغ المستحقة",
    "blog.article.contractor-consultant-management-system-kenz.section.attendance-and-money.text":
      "يسجل العاملون في الميدان حضورهم بالموقع الجغرافي، وتدار الورديات داخل النظام مع توحيد التعامل مع الوقت ليبقى الحضور دقيقا عبر المناطق. وتتابع وحدة المديونيات المدفوعات والأرصدة عبر المستخدمين والمشروعات، فيرى المديرون صورة محدثة لما هو مستحق.",
    "blog.article.contractor-consultant-management-system-kenz.section.built-for-scale.title":
      "بنية واحدة وثلاث لغات",
    "blog.article.contractor-consultant-management-system-kenz.section.built-for-scale.text":
      "صممنا البنية الكاملة، من هيكل قاعدة البيانات وأدوار المستخدمين إلى خصائص تعدد اللغات والتحديث اللحظي. ولوحة الإدارة مبنية بـ Filament و Livewire، ويتبدل المحتوى والواجهات بين العربية والعبرية والإنجليزية في أقسام المستخدمين والإدارة.",
    "blog.article.elearning-platform-zoom-integration-edu-chain.title":
      "منصة تعليم إلكتروني بحصص Zoom مباشرة: بناء إديو تشين",
    "blog.article.elearning-platform-zoom-integration-edu-chain.deck":
      "أدوار للإدارة والمنظمين والمعلمين والطلاب، ولوحة للمعلم للدورات والتقييم، وحصص مباشرة عبر Zoom، وتقارير مالية في منصة Laravel واحدة.",
    "blog.article.elearning-platform-zoom-integration-edu-chain.topic": "قصص المشروعات",
    "blog.article.elearning-platform-zoom-integration-edu-chain.readTime": "قراءة 5 دقائق",
    "blog.article.elearning-platform-zoom-integration-edu-chain.publishedAt": "ديسمبر 2026",
    "blog.article.elearning-platform-zoom-integration-edu-chain.audience":
      "شركات التعليم ومقدمو التدريب والأكاديميات",
    "blog.article.elearning-platform-zoom-integration-edu-chain.question":
      "ماذا تحتاج الأكاديمية لإدارة الدورات والحصص المباشرة والمدفوعات في مكان واحد؟",
    "blog.article.elearning-platform-zoom-integration-edu-chain.signal.0.label": "الأدوار",
    "blog.article.elearning-platform-zoom-integration-edu-chain.signal.0.value": "4 بصلاحيات",
    "blog.article.elearning-platform-zoom-integration-edu-chain.signal.1.label": "الحصص",
    "blog.article.elearning-platform-zoom-integration-edu-chain.signal.1.value": "Zoom مباشر ومسجل",
    "blog.article.elearning-platform-zoom-integration-edu-chain.signal.2.label": "الإدارة",
    "blog.article.elearning-platform-zoom-integration-edu-chain.signal.2.value": "تقارير مالية",
    "blog.article.elearning-platform-zoom-integration-edu-chain.section.the-platform.title":
      "منصة واحدة للأكاديمية كلها",
    "blog.article.elearning-platform-zoom-integration-edu-chain.section.the-platform.text":
      "تدعم إديو تشين من يديرون الأكاديمية الإلكترونية ومن يستخدمونها: الإدارة والمنظمين والمعلمين والطلاب، ولكل منهم صلاحيات قابلة للتخصيص. ويحصل الطالب على تجربة مركزة بلوحة ودليل دورات وواجبات ودرجات وإعدادات، بينما يعمل الفريق في لوحاته الخاصة.",
    "blog.article.elearning-platform-zoom-integration-edu-chain.section.teaching-tools.title":
      "أدوات يستخدمها المعلمون فعلا",
    "blog.article.elearning-platform-zoom-integration-edu-chain.section.teaching-tools.text":
      "تتيح لوحة المعلم إنشاء الدورات وإدارتها ومتابعة الواجبات وتقييم الأعمال في مكان واحد. ويقلل جمع هذه المهام معا الجداول والرسائل التي تحيط عادة بالتدريس الإلكتروني.",
    "blog.article.elearning-platform-zoom-integration-edu-chain.section.live-sessions.title":
      "حصص مباشرة وجلسات مسجلة",
    "blog.article.elearning-platform-zoom-integration-edu-chain.section.live-sessions.text":
      "دمجنا واجهة Zoom البرمجية ليدير المعلمون الحصص المباشرة من المنصة، وبنينا دعما لرفع الفيديوهات المسجلة الكبيرة للطلاب الذين يتعلمون في أوقاتهم الخاصة.",
    "blog.article.elearning-platform-zoom-integration-edu-chain.section.admin-and-finance.title":
      "التقارير والمالية للجهة المشغلة",
    "blog.article.elearning-platform-zoom-integration-edu-chain.section.admin-and-finance.text":
      "ترى الإدارة التقارير وتدير تذاكر الدعم وتتابع الرسوم المالية، مع تحسين الأداء للتحديثات اللحظية. والنتيجة منصة تغطي التدريس وتقديم الحصص والجانب التجاري لإدارة الدورات.",
    "blog.article.saudi-logistics-website-forsa.title":
      "موقع ثنائي اللغة لشركة نقل بري سعودية: فرصة للخدمات اللوجستية",
    "blog.article.saudi-logistics-website-forsa.deck":
      "كيف قدمنا فرصة كشريك نقل واضح للشركات السعودية، بمسار من الطلب إلى التوصيل، وبالعربية والإنجليزية، ومحتوى لكل صناعة تخدمها.",
    "blog.article.saudi-logistics-website-forsa.topic": "قصص المشروعات",
    "blog.article.saudi-logistics-website-forsa.readTime": "قراءة 5 دقائق",
    "blog.article.saudi-logistics-website-forsa.publishedAt": "ديسمبر 2026",
    "blog.article.saudi-logistics-website-forsa.audience":
      "شركات اللوجستيات والنقل في السعودية والخليج",
    "blog.article.saudi-logistics-website-forsa.question":
      "كيف تحول شركة الشحن زيارة الموقع إلى طلب نقل؟",
    "blog.article.saudi-logistics-website-forsa.signal.0.label": "السوق",
    "blog.article.saudi-logistics-website-forsa.signal.0.value": "السعودية",
    "blog.article.saudi-logistics-website-forsa.signal.1.label": "الرحلة",
    "blog.article.saudi-logistics-website-forsa.signal.1.value": "من الطلب إلى التوصيل",
    "blog.article.saudi-logistics-website-forsa.signal.2.label": "اللغة",
    "blog.article.saudi-logistics-website-forsa.signal.2.value": "عربي وإنجليزي",
    "blog.article.saudi-logistics-website-forsa.section.positioning.title":
      "رسالة واضحة للشركات السعودية",
    "blog.article.saudi-logistics-website-forsa.section.positioning.text":
      "تربط فرصة الشركات التي تحتاج إلى نقل بري موثوق بالسائقين وشركات النقل. ويقدم الموقع فرصة كشريك نقل واضح، برسالة مباشرة تنقل الزائر من فهم الخدمة إلى تقديم الطلب.",
    "blog.article.saudi-logistics-website-forsa.section.the-journey.title": "مبني حول الطلب",
    "blog.article.saudi-logistics-website-forsa.section.the-journey.text":
      "بدلا من ملف تعريفي عام يتبع الموقع تسلسل العميل الحقيقي: وصف الشحنة، ثم الربط بالسائق أو شركة النقل المناسبة، ثم تنسيق التوصيل بأقل تعقيد. ويشير كل قسم إلى هذه الخطوة التالية.",
    "blog.article.saudi-logistics-website-forsa.section.bilingual-theme.title":
      "عربي وإنجليزي وفاتح وداكن",
    "blog.article.saudi-logistics-website-forsa.section.bilingual-theme.text":
      "صممت التجربة لجمهور العربية والإنجليزية، ويدعم نظام السمات العرض الفاتح والداكن مع الحفاظ على هوية فرصة البرتقالية والكحلية في الحالتين.",
    "blog.article.saudi-logistics-website-forsa.section.industries.title": "محتوى لكل صناعة",
    "blog.article.saudi-logistics-website-forsa.section.industries.text":
      "يغطي نظام محتوى مرن الإنشاءات والتصنيع والتجزئة والتوزيع والعمليات الصناعية والفرق التجارية والموردين، فتخاطب فرصة احتياجات كل جمهور وتضيف قطاعات جديدة دون إعادة تصميم الموقع.",
    "blog.article.multi-business-group-website-inomhub.title":
      "موقع واحد لمجموعة شركات: كيف بنينا إينوم هب",
    "blog.article.multi-business-group-website-inomhub.deck":
      "موقع مؤسسي متجاوب ومتعدد اللغات لشركة أم تجمع عدة أنشطة، صممناه وبنيناه ونشرناه واستضفناه بالكامل، بما في ذلك البريد الإلكتروني.",
    "blog.article.multi-business-group-website-inomhub.topic": "قصص المشروعات",
    "blog.article.multi-business-group-website-inomhub.readTime": "قراءة 5 دقائق",
    "blog.article.multi-business-group-website-inomhub.publishedAt": "ديسمبر 2026",
    "blog.article.multi-business-group-website-inomhub.audience":
      "الشركات القابضة ومجموعات الأعمال",
    "blog.article.multi-business-group-website-inomhub.question":
      "كيف تقدم مجموعة شركات علامة واحدة واضحة على الإنترنت؟",
    "blog.article.multi-business-group-website-inomhub.signal.0.label": "العميل",
    "blog.article.multi-business-group-website-inomhub.signal.0.value": "مجموعة أعمال",
    "blog.article.multi-business-group-website-inomhub.signal.1.label": "النطاق",
    "blog.article.multi-business-group-website-inomhub.signal.1.value": "من التصميم إلى الاستضافة",
    "blog.article.multi-business-group-website-inomhub.signal.2.label": "اللغة",
    "blog.article.multi-business-group-website-inomhub.signal.2.value": "متعدد اللغات",
    "blog.article.multi-business-group-website-inomhub.section.the-brief.title":
      "أنشطة كثيرة وعلامة واحدة",
    "blog.article.multi-business-group-website-inomhub.section.the-brief.text":
      "تجمع إينوم هب عدة أنشطة تحت هيكل موحد. وكان على موقعها أن يشرح رؤية المجموعة وخدماتها بوضوح لأصحاب المصلحة والشركاء والعملاء، وأن يمنح كل نشاط مكانه داخل العلامة الأكبر.",
    "blog.article.multi-business-group-website-inomhub.section.end-to-end.title":
      "مسؤولون من التصميم إلى النشر",
    "blog.article.multi-business-group-website-inomhub.section.end-to-end.text":
      "تولينا المشروع كاملا: تصميم الواجهة وتجربة المستخدم والتطوير والنشر وإعداد البنية التحتية بما فيها خادم البريد. ووجود فريق واحد لكل الطبقات يعني تسليمات أقل وموقعا أطلق دون فجوات بين التصميم والاستضافة.",
    "blog.article.multi-business-group-website-inomhub.section.lightweight-build.title":
      "بناء خفيف ومتجاوب",
    "blog.article.multi-business-group-website-inomhub.section.lightweight-build.text":
      "اخترنا PHP و Bootstrap مع حركات AOS، ما يبقي الموقع سريعا وسهل الاستضافة والصيانة. والتخطيط متجاوب على الهواتف والأجهزة اللوحية وأجهزة الكمبيوتر.",
    "blog.article.multi-business-group-website-inomhub.section.multilingual.title":
      "مسارات متعددة اللغات بشكل صحيح",
    "blog.article.multi-business-group-website-inomhub.section.multilingual.text":
      "كان تعدد اللغات ضروريا، لذلك نفذنا التعريب مع مسارات متعددة اللغات مضبوطة على الخادم إلى جانب إعداد البريد، للحفاظ على بنية نظيفة ونشر سلس.",
    "blog.article.ecommerce-website-design-egypt.title":
      "تصميم مواقع التجارة الإلكترونية في مصر: خطط للعمليات قبل الصفحات",
    "blog.article.ecommerce-website-design-egypt.deck":
      "ما يجب أن تقرره قبل تصميم متجر إلكتروني في مصر: الكتالوج، والدفع والدفع عند الاستلام، وشركات الشحن، والمحتوى بالعربية والإنجليزية، ونظام الإدارة الذي ينفذ كل طلب.",
    "blog.article.ecommerce-website-design-egypt.topic": "ERP",
    "blog.article.ecommerce-website-design-egypt.readTime": "قراءة 8 دقائق",
    "blog.article.ecommerce-website-design-egypt.publishedAt": "ديسمبر 2026",
    "blog.article.ecommerce-website-design-egypt.audience":
      "المؤسسون ومسؤولو التجارة الإلكترونية والتسويق",
    "blog.article.ecommerce-website-design-egypt.question":
      "هل يمكن تنفيذ كل طلب يقبله الموقع وتحصيل قيمته ومطابقته؟",
    "blog.article.ecommerce-website-design-egypt.signal.0.label": "القناة",
    "blog.article.ecommerce-website-design-egypt.signal.0.value": "الموبايل أولا",
    "blog.article.ecommerce-website-design-egypt.signal.1.label": "الدفع",
    "blog.article.ecommerce-website-design-egypt.signal.1.value": "بطاقة ودفع عند الاستلام",
    "blog.article.ecommerce-website-design-egypt.signal.2.label": "النتيجة",
    "blog.article.ecommerce-website-design-egypt.signal.2.value": "طلبات منفذة",
    "blog.article.ecommerce-website-design-egypt.section.start-with-order.title":
      "ابدأ بالطلب لا بالصفحة الرئيسية",
    "blog.article.ecommerce-website-design-egypt.section.start-with-order.text":
      "المتجر الجميل الذي يقبل طلبات لا تستطيع الشركة تنفيذها يصنع مرتجعات ومكالمات غاضبة وفقدانا للثقة. قبل تصميم أي صفحة، اكتب ما يحدث لطلب واحد: أين يحجز المخزون، وكيف يتأكد الدفع، ومن يجهز الطلب، وأي شركة شحن تستلمه، ومتى تحتسبه الإدارة المالية إيرادا. يجب أن تخدم كل صفحة هذا التدفق، من صفحة المنتج التي تعرض التوفر الحقيقي إلى رسالة التأكيد التي تحدد موعد توصيل صادقا.",
    "blog.article.ecommerce-website-design-egypt.section.mobile-arabic.title":
      "صمم للموبايل وللغتين",
    "blog.article.ecommerce-website-design-egypt.section.mobile-arabic.text":
      "يتصفح أغلب المشترين في مصر ويشترون من هواتفهم، لذلك يجب أن تكون عملية الدفع سريعة على شاشة صغيرة واتصال بطيء. خطط للعربية والإنجليزية من البداية بدلا من الترجمة في النهاية: فاتجاه الصفحة من اليمين إلى اليسار وأسماء المنتجات والمقاسات والبحث كلها تعمل بشكل مختلف بالعربية. اجعل النماذج قصيرة، وتذكر العملاء العائدين، واجعل إدخال العنوان مرنا لأن عناوين التوصيل في مصر تعتمد على العلامات المميزة بقدر اعتمادها على أسماء الشوارع.",
    "blog.article.ecommerce-website-design-egypt.section.payments-cod.title":
      "خطط للدفع الإلكتروني والدفع عند الاستلام معا",
    "blog.article.ecommerce-website-design-egypt.section.payments-cod.text":
      "تؤكد البطاقات والمحافظ الإلكترونية وشركات التقسيط والدفع عند الاستلام عملية الدفع في لحظات مختلفة. وما زال الدفع عند الاستلام نسبة كبيرة من طلبات كثير من المتاجر المصرية، لذلك يجب أن يتابع النظام الطلب كغير مدفوع حتى يورد المندوب المبلغ، وأن يطابق توريدات شركات الشحن مع الطلبات المسلمة. حدد وسائل الدفع التي ستقدمها، وكيف تعالج المدفوعات الفاشلة والجزئية، ومن يراجع المطابقة كل يوم.",
    "blog.article.ecommerce-website-design-egypt.section.delivery-returns.title":
      "اربط الشحن والمرتجعات قبل الإطلاق",
    "blog.article.ecommerce-website-design-egypt.section.delivery-returns.text":
      "التوصيل هو المكان الذي تتحقق فيه وعود التجارة الإلكترونية أو تنهار. اربط النظام بشركات الشحن بحيث تنشأ الشحنة من الطلب، ويصل التتبع إلى العميل، وتعود عمليات التوصيل الفاشلة إلى حالة واضحة بدلا من أن تختفي. حدد سياسة المرتجعات داخل النظام أيضا: من يوافق على المرتجع، وهل يعود المنتج إلى البيع، وكيف يرد المبلغ إذا كان الدفع الأصلي نقدا.",
    "blog.article.ecommerce-website-design-egypt.section.back-office.title":
      "امنح الفريق نظام إدارة لا واجهة متجر فقط",
    "blog.article.ecommerce-website-design-egypt.section.back-office.text":
      "يحتاج من يديرون المتجر إلى شاشات مصممة لعملهم: قائمة طلبات بحالات واضحة، وتسويات مخزون بأسبابها، وسجل للعميل، وتقارير تثق بها الإدارة المالية. تطلق متاجر كثيرة في مصر بقالب جاهز ثم تدير العمليات في جداول ومجموعات محادثة. ونظام الإدارة المترابط هو ما يسمح للشركة بالنمو دون إضافة موظف لكل مئة طلب.",
    "blog.article.ecommerce-website-design-egypt.section.launch-measure.title":
      "أطلق الموقع والقياس جاهز",
    "blog.article.ecommerce-website-design-egypt.section.launch-measure.text":
      "جهز التحليلات وأدوات محركات البحث وتقارير الطلبات قبل الإطلاق حتى ترى أين يتوقف المشترون وأي المنتجات والقنوات تحقق ربحا. تابع نسبة نجاح التوصيل ونسبة المرتجعات والتحصيل النقدي إلى جانب معدل التحويل، لأن البيع الذي يرتجع أو لا يحصل ليس بيعا. ثم طور الموقع بإصدارات صغيرة بناء على ما تقوله الأرقام وفريق التشغيل.",
    "blog.article.ip-pbx-voip-phone-system-egypt.title":
      "سنترالات IP-PBX وأنظمة VoIP للشركات في مصر: دليل عملي",
    "blog.article.ip-pbx-voip-phone-system-egypt.deck":
      "كيف تخطط لنظام اتصالات للشركة على سنترال IP-PBX: التحويلات الداخلية والفروع وتوجيه المكالمات والتسجيل والربط مع CRM وبقية العمليات.",
    "blog.article.ip-pbx-voip-phone-system-egypt.topic": "الاتصالات",
    "blog.article.ip-pbx-voip-phone-system-egypt.readTime": "قراءة 7 دقائق",
    "blog.article.ip-pbx-voip-phone-system-egypt.publishedAt": "ديسمبر 2026",
    "blog.article.ip-pbx-voip-phone-system-egypt.audience":
      "مديرو تقنية المعلومات والعمليات والمؤسسون",
    "blog.article.ip-pbx-voip-phone-system-egypt.question":
      "هل تصل كل مكالمة إلى الشخص الصحيح، وهل يوجد سجل لما حدث؟",
    "blog.article.ip-pbx-voip-phone-system-egypt.signal.0.label": "النطاق",
    "blog.article.ip-pbx-voip-phone-system-egypt.signal.0.value": "تحويلات وقوائم انتظار",
    "blog.article.ip-pbx-voip-phone-system-egypt.signal.1.label": "الربط",
    "blog.article.ip-pbx-voip-phone-system-egypt.signal.1.value": "CRM",
    "blog.article.ip-pbx-voip-phone-system-egypt.signal.2.label": "النتيجة",
    "blog.article.ip-pbx-voip-phone-system-egypt.signal.2.value": "مكالمات مجابة",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.what-it-is.title":
      "ما الذي يحل محله سنترال IP-PBX فعلا",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.what-it-is.text":
      "يربط السنترال التقليدي كل تحويلة بخط فعلي وجهاز في غرفة. أما سنترال IP-PBX فيؤدي المهمة نفسها برمجيا: التحويلات الداخلية، ونقل المكالمات، ومجموعات الرنين، والبريد الصوتي، وقوائم الانتظار، والرد الآلي، والتسجيل، وكلها تعمل على شبكة الشركة. يمكن للموظفين استخدام هواتف مكتبية أو برامج اتصال على الكمبيوتر أو تطبيقات موبايل بالتحويلة نفسها، وتصبح إضافة موظف جديد تعديلا في الإعدادات لا أعمال تمديد كابلات.",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.map-call-flows.title":
      "ارسم مسارات المكالمات قبل اختيار الأجهزة",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.map-call-flows.text":
      "ابدأ بطريقة انتقال المكالمات لا بموديلات الهواتف. اكتب الأرقام التي يتصل بها العملاء، وما يسمعونه أولا، وأي فريق يرد على أي طلب، وما يحدث بعد ساعات العمل، ومتى تصعد المكالمة. يوضح رسم بسيط لهذه المسارات عدد قوائم الانتظار ومجموعات الرنين وخيارات القائمة التي تحتاجها، ويمنع الشكوى الأكثر شيوعا من أنظمة الاتصالات الجديدة: تنقل المتصل بين الأقسام دون حل.",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.branches-remote.title":
      "الفروع والعاملون عن بعد",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.branches-remote.text":
      "من أقوى أسباب الانتقال إلى IP-PBX ربط الفروع والعاملين خارج المكتب. تصبح المكالمات بين الفروع تحويلات داخلية مجانية، ويستطيع موظف الاستقبال في فرع تحويل المكالمة إلى متخصص في فرع آخر، ويحتفظ العاملون عن بعد بتحويلاتهم على الكمبيوتر أو الموبايل. خطط للشبكة بعناية: فالصوت يحتاج سرعة مستقرة وإعدادات جودة خدمة، ويجب تأمين روابط الفروع بدلا من كشفها مباشرة على الإنترنت.",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.trunks-compliance.title":
      "الخطوط وخطوط SIP والمزودون المرخصون",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.trunks-compliance.text":
      "يحتاج سنترال IP-PBX إلى وسيلة للوصول إلى شبكة الهاتف العامة، وعادة ما تكون خط SIP أو خطوطا عبر بوابة من شركة اتصالات. في مصر، احصل على الخطوط الخارجية من مزود مرخص وتأكد من أنواع الأرقام وحجم المكالمات والاتصال الدولي الذي يسمح به العقد. واحتفظ بأرقامك المعروفة كلما أمكن حتى لا يضطر العملاء إلى حفظ رقم جديد.",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.recording-reporting.title":
      "التسجيل والتقارير والجودة",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.recording-reporting.text":
      "تحول تسجيلات المكالمات وتقارير المكالمات الفائتة وإحصاءات قوائم الانتظار نظام الاتصالات إلى أداة إدارة. حدد أي المكالمات تسجل، ومن يستطيع الاستماع إليها، ومدة الاحتفاظ بها، وأبلغ المتصلين أن المكالمات مسجلة. وغالبا ما تكون التقارير اليومية عن المكالمات الفائتة وأوقات الانتظار أول مرة ترى فيها الشركة عدد العملاء الذين لم يستطيعوا الوصول إليها.",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.connect-crm.title":
      "اربطه ببقية أنظمة الشركة",
    "blog.article.ip-pbx-voip-phone-system-egypt.section.connect-crm.text":
      "تظهر القيمة الكاملة عندما يتواصل نظام الاتصالات مع أنظمتك الأخرى. مع ربط CRM يفتح ملف المتصل عند رنين الهاتف وتسجل المكالمة تلقائيا. ومع نظام الطلبات أو الدعم يرى الموظف الطلبات أو التذاكر المفتوحة أثناء المكالمة. خطط لهذه التكاملات من البداية حتى لو نفذت في مرحلة ثانية.",
    "blog.article.call-center-software-egypt.title":
      "أنظمة الكول سنتر في مصر: ما يجب التحقق منه قبل الاختيار",
    "blog.article.call-center-software-egypt.deck":
      "الخصائص المهمة لفرق المكالمات الواردة والصادرة: قوائم الانتظار والرد الآلي، وشاشة الموظف بسجل العميل، والتسجيل، وتقارير المشرفين، والربط مع CRM والطلبات.",
    "blog.article.call-center-software-egypt.topic": "الاتصالات",
    "blog.article.call-center-software-egypt.readTime": "قراءة 7 دقائق",
    "blog.article.call-center-software-egypt.publishedAt": "ديسمبر 2026",
    "blog.article.call-center-software-egypt.audience": "مسؤولو خدمة العملاء والمبيعات والعمليات",
    "blog.article.call-center-software-egypt.question":
      "عندما يتصل العميل، هل يعرف الموظف من هو وما يحتاجه قبل أن يتكلم؟",
    "blog.article.call-center-software-egypt.signal.0.label": "الانتظار",
    "blog.article.call-center-software-egypt.signal.0.value": "توجيه بالرد الآلي",
    "blog.article.call-center-software-egypt.signal.1.label": "الموظف",
    "blog.article.call-center-software-egypt.signal.1.value": "سياق العميل",
    "blog.article.call-center-software-egypt.signal.2.label": "النتيجة",
    "blog.article.call-center-software-egypt.signal.2.value": "مكالمات محلولة",
    "blog.article.call-center-software-egypt.section.inbound-outbound.title":
      "مكالمات واردة أم صادرة أم كلاهما",
    "blog.article.call-center-software-egypt.section.inbound-outbound.text":
      "ترد فرق المكالمات الواردة على العملاء المتصلين: الدعم والطلبات والشكاوى والحجوزات. وتتصل فرق المكالمات الصادرة بالعملاء: المبيعات والتحصيل وتأكيد التوصيل والمتابعة. واحتياجات النظام مختلفة: فالمكالمات الواردة تعتمد على قوائم الانتظار والتوجيه والتحكم في وقت الانتظار، والصادرة تعتمد على قوائم الاتصال وأنماط الطلب ومتابعة النتائج. كن واضحا بشأن العمل الذي يؤديه فريقك اليوم وما تتوقعه العام المقبل قبل مقارنة المنتجات.",
    "blog.article.call-center-software-egypt.section.ivr-queues.title":
      "رد آلي وقوائم انتظار يمر منها العملاء",
    "blog.article.call-center-software-egypt.section.ivr-queues.text":
      "يجب أن يوصل الرد الآلي المتصل إلى الفريق الصحيح في أقل عدد من الخطوات، بالعربية والإنجليزية عند الحاجة. اجعل القوائم قصيرة، ووفر طريقة للوصول إلى موظف، ووجه العملاء المعروفين مباشرة عند التعرف على أرقامهم. وإعدادات الانتظار مثل الموسيقى وإعلان الترتيب وطلب معاودة الاتصال والتحويل إلى فريق آخر عند الازدحام هي التي تحدد عدد المتصلين الذين يغلقون الخط قبل أن يرد أحد.",
    "blog.article.call-center-software-egypt.section.agent-screen.title": "شاشة الموظف هي المنتج",
    "blog.article.call-center-software-egypt.section.agent-screen.text":
      "يقضي الموظفون ورديتهم كلها أمام شاشة واحدة، لذلك تحدد السرعة والجودة أكثر من أي خاصية أخرى. عند وصول المكالمة يجب أن يرى الموظف هوية المتصل وطلباته أو تذاكره الأخيرة ومحادثاته السابقة دون بحث. وبعد المكالمة يجب أن يكون إنهاؤها بنتيجة ومهمة متابعة أمرا سريعا، حتى تبقى السجلات دقيقة في أكثر الأيام ازدحاما.",
    "blog.article.call-center-software-egypt.section.supervision.title": "الإشراف والجودة",
    "blog.article.call-center-software-egypt.section.supervision.text":
      "يحتاج المشرفون إلى عرض مباشر للمكالمات المنتظرة والموظفين المتاحين والمكالمات الطويلة، إلى جانب تقارير يومية وأسبوعية عن نسبة الرد ووقت الانتظار والنتائج. ويدعم تسجيل المكالمات والاستماع إليها أو توجيه الموظف أثناءها التدريب ومراجعة الجودة. اتفقوا على مقاييس قليلة تعبر عن الخدمة الجيدة في نشاطكم بدلا من متابعة كل رقم يستطيع النظام إنتاجه.",
    "blog.article.call-center-software-egypt.section.channels.title":
      "المكالمات قناة واحدة من عدة قنوات",
    "blog.article.call-center-software-egypt.section.channels.text":
      "يصل العملاء إلى الشركات أيضا عبر الشات المباشر على الموقع وواتساب والاتصال من صفحة ويب أو رمز QR. وإذا كانت كل قناة في أداة منفصلة تتوزع قصة العميل الواحد بينها. ابحث عن نظام، أو خطة تكامل، تجمع هذه المحادثات في سجل عميل واحد يراه الفريق.",
    "blog.article.call-center-software-egypt.section.pilot.title": "ابدأ بتجربة مع فريق واحد",
    "blog.article.call-center-software-egypt.section.pilot.text":
      "ابدأ التشغيل مع فريق واحد ومجموعة محددة من أنواع المكالمات، وقارن النتائج بطريقة العمل القديمة لبضعة أسابيع، ثم توسع. تكشف التجربة أخطاء التوجيه والتكاملات الناقصة واحتياجات التدريب بينما يكون إصلاحها رخيصا، وتمنح بقية المؤسسة نموذجا يعمل فعلا لا وعدا.",
    "blog.article.crm-telephony-integration.title":
      "CRM مرتبط بالسنترال: ما الذي يجب أن يحدث في كل مكالمة",
    "blog.article.crm-telephony-integration.deck":
      "كيف يمنح ربط نظام الاتصالات بنظام CRM الموظفين سياق المتصل، ويسجل كل مكالمة تلقائيا، ويحول المحادثات إلى مهام متابعة يستطيع الفريق تتبعها.",
    "blog.article.crm-telephony-integration.topic": "الاتصالات",
    "blog.article.crm-telephony-integration.readTime": "قراءة 6 دقائق",
    "blog.article.crm-telephony-integration.publishedAt": "ديسمبر 2026",
    "blog.article.crm-telephony-integration.audience": "المبيعات والدعم والعمليات",
    "blog.article.crm-telephony-integration.question":
      "هل تسجل كل محادثة مع العميل في المكان الذي سيبحث فيه الفريق؟",
    "blog.article.crm-telephony-integration.signal.0.label": "المحفز",
    "blog.article.crm-telephony-integration.signal.0.value": "مكالمة واردة",
    "blog.article.crm-telephony-integration.signal.1.label": "السجل",
    "blog.article.crm-telephony-integration.signal.1.value": "ملف العميل",
    "blog.article.crm-telephony-integration.signal.2.label": "النتيجة",
    "blog.article.crm-telephony-integration.signal.2.value": "متابعة لها مسؤول",
    "blog.article.crm-telephony-integration.section.screen-pop.title": "اعرف من يتصل قبل أن ترد",
    "blog.article.crm-telephony-integration.section.screen-pop.text":
      "عندما يرتبط نظام الاتصالات بنظام CRM، يطابق الرقم الوارد مع ملف العميل ويفتح الملف على شاشة الموظف أثناء الرنين. يستطيع الموظف تحية العميل باسمه ورؤية طلباته المفتوحة وشكاواه السابقة ومسؤول المبيعات عن حسابه. وللأرقام غير المعروفة يمكنه إنشاء عميل محتمل جديد بخطوة واحدة بدلا من كتابة البيانات على ورقة.",
    "blog.article.crm-telephony-integration.section.auto-logging.title":
      "سجل كل مكالمة دون أن تطلب ذلك من الموظفين",
    "blog.article.crm-telephony-integration.section.auto-logging.text":
      "التسجيل اليدوي للمكالمات هو أول ما يهمل في الأيام المزدحمة. ومع الربط ترتبط كل مكالمة واردة وصادرة بالعميل تلقائيا مع الوقت والمدة والموظف ورابط التسجيل. يحصل المديرون على سجل كامل، ويرى أي شخص يتسلم الحساب لاحقا ما قيل وما وعد به.",
    "blog.article.crm-telephony-integration.section.click-to-call.title":
      "الاتصال بنقرة والحملات الصادرة",
    "blog.article.crm-telephony-integration.section.click-to-call.text":
      "يتيح الاتصال بنقرة لموظفي المبيعات والدعم الاتصال بالعميل مباشرة من CRM، فتختفي أخطاء طلب الأرقام وتسجل المكالمة على الملف الصحيح. وفي العمل الصادر مثل التجديدات والتحصيل وتأكيد التوصيل، يحتفظ CRM بقائمة الاتصال ويمر عليها نظام الاتصالات، وتحفظ نتيجة كل مكالمة عند انتهاء الموظف منها.",
    "blog.article.crm-telephony-integration.section.outcomes.title":
      "حول نتائج المكالمات إلى مهام لها مسؤول",
    "blog.article.crm-telephony-integration.section.outcomes.text":
      "كثيرا ما تنتهي المحادثة بوعد: إرسال عرض سعر، أو مراجعة توصيل، أو معاودة الاتصال غدا. حدد قائمة قصيرة من نتائج المكالمات والمتابعة التي تنشئها كل نتيجة، مع مسؤول وموعد. هذا ما يحول نظام الاتصالات من تكلفة إلى مسار عمل يديره الفريق، لأن ما يتفق عليه في المكالمة لا يعتمد على ذاكرة أحد.",
    "blog.article.crm-telephony-integration.section.reporting.title":
      "قس المحادثات لا عدد المكالمات فقط",
    "blog.article.crm-telephony-integration.section.reporting.text":
      "يعرض عدد المكالمات ومدتها النشاط، لكن مع بيانات CRM يعرض النتائج: أي الحملات تؤدي إلى مبيعات، وأي العملاء يتصلون مرارا بالمشكلة نفسها، ومدى سرعة إنجاز المتابعات. تساعد هذه التقارير المديرين على تحديد أين يضيفون موظفين، وأي العمليات تسبب تكرار المكالمات، وأي الحسابات تحتاج اهتماما.",
    "blog.article.crm-telephony-integration.section.rollout.title": "طبقه حسب الفريق ومسار العمل",
    "blog.article.crm-telephony-integration.section.rollout.text":
      "اربط فريقا واحدا ومسار عمل أو اثنين أولا، مثل مكالمات الدعم الواردة أو متابعات المبيعات الصادرة. تأكد أن الأرقام تطابق الملفات بشكل صحيح، وأن نتائج المكالمات تستخدم، وأن التقارير تعكس الواقع، ثم توسع إلى فرق أخرى. ونظف أرقام هواتف العملاء في CRM قبل الإطلاق لأن المطابقة تعتمد عليها.",
    "blog.article.pos-inventory-system-egypt.title":
      "نقاط البيع والمخزون في نظام واحد: لماذا يربطهما تجار التجزئة في مصر",
    "blog.article.pos-inventory-system-egypt.deck":
      "ما يجب أن يتعامل معه نظام نقاط بيع ومخزون مترابط عبر الفروع: المخزون اللحظي والتحويلات والمرتجعات وصلاحيات الكاشير ومتطلبات الفاتورة والإيصال الإلكتروني في مصر.",
    "blog.article.pos-inventory-system-egypt.topic": "نقاط البيع",
    "blog.article.pos-inventory-system-egypt.readTime": "قراءة 7 دقائق",
    "blog.article.pos-inventory-system-egypt.publishedAt": "ديسمبر 2026",
    "blog.article.pos-inventory-system-egypt.audience":
      "أصحاب متاجر التجزئة ومديرو الفروع والمالية",
    "blog.article.pos-inventory-system-egypt.question":
      "هل تحدث كل عملية بيع سجل المخزون نفسه الذي يستخدمه المستودع والإدارة المالية؟",
    "blog.article.pos-inventory-system-egypt.signal.0.label": "النطاق",
    "blog.article.pos-inventory-system-egypt.signal.0.value": "فروع متعددة",
    "blog.article.pos-inventory-system-egypt.signal.1.label": "السجل",
    "blog.article.pos-inventory-system-egypt.signal.1.value": "دفتر مخزون واحد",
    "blog.article.pos-inventory-system-egypt.signal.2.label": "النتيجة",
    "blog.article.pos-inventory-system-egypt.signal.2.value": "أيام مطابقة",
    "blog.article.pos-inventory-system-egypt.section.one-stock-record.title":
      "سجل مخزون واحد لكل الفروع",
    "blog.article.pos-inventory-system-egypt.section.one-stock-record.text":
      "عندما تنفصل نقاط البيع عن المخزون يحتفظ كل فرع بنسخته من الحقيقة وتعرف الإدارة بالنقص متأخرة. أما النظام المترابط فيحدث المخزون لحظة بيع الصنف أو إرجاعه أو استلامه أو تحويله، فيرى المديرون المتاح في كل فرع وفي المتجر الإلكتروني من شاشة واحدة. وهذا السجل الواحد هو أساس إعادة الطلب والتحويلات وعرض توفر صادق للعملاء.",
    "blog.article.pos-inventory-system-egypt.section.offline-speed.title":
      "السرعة والعمل دون إنترنت عند الكاشير",
    "blog.article.pos-inventory-system-egypt.section.offline-speed.text":
      "يحتاج الكاشير إلى شاشة سريعة مع قارئ الباركود ولوحة المفاتيح، تتحمل ساعات الذروة، وتستمر في البيع إذا انقطع الإنترنت. تحقق من طريقة حفظ النظام للمبيعات دون اتصال ومزامنتها لاحقا دون تكرار حركات المخزون أو فقدها. واختبره عند كاشير حقيقي بمنتجات حقيقية قبل القرار.",
    "blog.article.pos-inventory-system-egypt.section.returns-exchanges.title":
      "المرتجعات والاستبدال والخصومات بضوابط",
    "blog.article.pos-inventory-system-egypt.section.returns-exchanges.text":
      "المرتجعات والاستبدال والخصومات اليدوية هي المكان الذي تختبئ فيه خسائر التجزئة. ضع لكل منها قاعدة واضحة في النظام: من يوافق عليها، وهل يلزم الإيصال، وأين يذهب الصنف المرتجع. وتحمي صلاحيات الكاشير وفتح الوردية وإغلاقها وتقارير الإلغاءات والخصومات لكل كاشير الشركة دون إبطاء الموظفين الأمناء.",
    "blog.article.pos-inventory-system-egypt.section.transfers-reorder.title":
      "التحويلات وإعادة الطلب",
    "blog.article.pos-inventory-system-egypt.section.transfers-reorder.text":
      "مع المخزون اللحظي عبر الفروع يستطيع النظام اقتراح تحويلات من فرع لديه فائض إلى فرع يوشك على النفاد، وإنشاء أوامر شراء عندما ينخفض إجمالي المخزون عن حد إعادة الطلب. تابع التحويل كعمليتي إرسال واستلام، حتى لا تحسب الأصناف في الطريق مرتين أو تضيع بين المواقع.",
    "blog.article.pos-inventory-system-egypt.section.tax-reconciliation.title":
      "المستندات الضريبية ومطابقة نهاية اليوم",
    "blog.article.pos-inventory-system-egypt.section.tax-reconciliation.text":
      "تلتزم شركات كثيرة في مصر بإصدار الفاتورة الإلكترونية أو الإيصال الإلكتروني عبر منظومات مصلحة الضرائب المصرية، لذلك تحقق مما ينطبق عليك ومن قدرة نظام نقاط البيع على إصدارها وإرسالها. وفي نهاية كل يوم يجب أن يطابق النظام المدفوعات النقدية والبطاقات والمحافظ مع المبيعات لكل خزينة وفرع، وأن يظهر الفروق للإدارة المالية بدلا من إخفائها في جدول.",
    "blog.article.pos-inventory-system-egypt.section.online-channel.title":
      "أدخل المتجر الإلكتروني في النظام نفسه",
    "blog.article.pos-inventory-system-egypt.section.online-channel.text":
      "يحتاج تجار التجزئة الذين يبيعون إلكترونيا أيضا إلى أن يسحب الموقع من مخزون الفروع نفسه، وإلا باعوا أصنافا لم تعد لديهم. تعامل مع المتجر الإلكتروني كفرع آخر في النظام، له طلباته ومسار تنفيذه لكن بالمنتجات والأسعار وسجل المخزون نفسه، حتى تقدم الشركة الشراء أونلاين والاستلام من الفرع والتوصيل من الفروع بثقة.",
    "blog.article.back": "العودة إلى المجلة",
    "blog.article.operatingQuestion": "سؤال التشغيل",
    "blog.article.signals": "إشارات يجب مراقبتها",
    "blog.article.related": "تابع القراءة.",
    "blog.article.cta": "أحضر تدفق العمل إلى الطاولة.",
    "blog.preferredSource": "تابع TRAFFODATA على Google",
    "blog.article.quickAnswer": "الإجابة المختصرة",
    "blog.article.evidence": "مصادر وأعمال ذات صلة",
    "blog.article.warehouse-management-software-egypt.title":
      "برامج المستودعات في مصر: كيف تختار نظاما يستخدمه المشغلون",
    "blog.article.warehouse-management-software-egypt.deck":
      "دليل عملي للفرق التي تقارن بين برامج المستودعات ودقة المخزون ومسارات الباركود والاستلام والتجهيز وعمليات التوصيل في مصر.",
    "blog.article.warehouse-management-software-egypt.topic": "المستودع",
    "blog.article.warehouse-management-software-egypt.readTime": "قراءة 8 دقائق",
    "blog.article.warehouse-management-software-egypt.publishedAt": "سبتمبر 2026",
    "blog.article.warehouse-management-software-egypt.audience": "المستودع، اللوجستيات، التجارة",
    "blog.article.warehouse-management-software-egypt.question":
      "هل يستطيع النظام إظهار الخطوة التالية قبل وصول الطلب إلى أرضية العمل؟",
    "blog.article.warehouse-management-software-egypt.signal.0.label": "الأولوية",
    "blog.article.warehouse-management-software-egypt.signal.0.value": "قابلية التتبع",
    "blog.article.warehouse-management-software-egypt.signal.1.label": "التحكم",
    "blog.article.warehouse-management-software-egypt.signal.1.value": "حقيقة المخزون",
    "blog.article.warehouse-management-software-egypt.signal.2.label": "المخرج",
    "blog.article.warehouse-management-software-egypt.signal.2.value": "توصيل أسرع",
    "blog.article.warehouse-management-software-egypt.section.operating-question.title":
      "ابدأ من أرضية العمل لا من قائمة المزايا",
    "blog.article.warehouse-management-software-egypt.section.operating-question.text":
      "يجب أن يجعل برنامج إدارة المستودعات القرار التشغيلي التالي واضحا: ما الذي تم استلامه، وأين تم تخزينه، وما الذي تم حجزه، وما الذي يمكن تجهيزه، وما الذي أصبح جاهزا للمغادرة. ابدأ برسم اللحظات التي يراجع فيها المشرف حاليا جدولا أو يتصل بفريق آخر أو يصحح حالة الطلب يدويا.",
    "blog.article.warehouse-management-software-egypt.section.buying-criteria.title":
      "معايير الشراء التي تستحق الاهتمام",
    "blog.article.warehouse-management-software-egypt.section.buying-criteria.text":
      "ابحث عن سجل واحد يمكن تتبعه من الاستلام والتخزين إلى التجهيز والتعبئة والشحن والمرتجعات والتعديلات. اختبر مسارات الباركود والمخزون متعدد المواقع والحجوزات وصلاحيات الأدوار وسجل التدقيق والتكامل مع التجارة الإلكترونية ونقاط البيع والمحاسبة والتوصيل قبل مقارنة لوحات البيانات أو لقطات الشاشة.",
    "blog.article.warehouse-management-software-egypt.section.egypt-context.title":
      "ما الذي يجب التحقق منه في عملية داخل مصر",
    "blog.article.warehouse-management-software-egypt.section.egypt-context.text":
      "يحتاج النظام المستخدم في مصر إلى ملاءمة نقاط التسليم الفعلية حول المستودع: فرق تعمل بالعربية والإنجليزية، وشركاء توصيل محليين، ومطابقة المدفوعات النقدية والإلكترونية، وتحويلات الفروع، ومستندات الضرائب، وواقع الاتصال المتقطع. هذه متطلبات تدفق عمل وليست تحسينات اختيارية تؤجل إلى ما بعد الإطلاق.",
    "blog.article.warehouse-management-software-egypt.section.decision.title":
      "قاعدة عملية لاتخاذ القرار",
    "blog.article.warehouse-management-software-egypt.section.decision.text":
      "اختر المنصة التي تستطيع شرح كل حركة مخزون للشخص المسؤول عن الخطوة التالية. إذا كانت الإجابة تتطلب تصدير البيانات أو مطابقة عدة أنظمة أو الثقة في قائمة استثناءات بلا مالك، فقد تجاوزت العملية حدود الأداة حتى لو بدت الواجهة حديثة.",
    "blog.article.digital-storefront-egypt.title":
      "المتاجر الرقمية في مصر تحتاج إلى نظام تشغيل خلفها",
    "blog.article.digital-storefront-egypt.deck":
      "المتجر الرقمي هو الباب الأمامي فقط. القيمة الحقيقية تظهر عندما يظل الكتالوج والمخزون والمدفوعات والتوصيل وبيانات العملاء متصلة.",
    "blog.article.digital-storefront-egypt.topic": "ERP",
    "blog.article.digital-storefront-egypt.readTime": "قراءة 6 دقائق",
    "blog.article.digital-storefront-egypt.publishedAt": "سبتمبر 2026",
    "blog.article.digital-storefront-egypt.audience": "التجارة، المؤسسون، العمليات",
    "blog.article.digital-storefront-egypt.question":
      "ما الذي يجب أن يتحدث تلقائيا عندما يضع العميل طلبا؟",
    "blog.article.digital-storefront-egypt.signal.0.label": "الباب الأمامي",
    "blog.article.digital-storefront-egypt.signal.0.value": "المتجر الرقمي",
    "blog.article.digital-storefront-egypt.signal.1.label": "المصدر",
    "blog.article.digital-storefront-egypt.signal.1.value": "مخزون مباشر",
    "blog.article.digital-storefront-egypt.signal.2.label": "النتيجة",
    "blog.article.digital-storefront-egypt.signal.2.value": "طلبات مترابطة",
    "blog.article.digital-storefront-egypt.section.front-door.title": "المتجر هو الباب الأمامي",
    "blog.article.digital-storefront-egypt.section.front-door.text":
      "يساعد المتجر الرقمي العميل على التصفح والشراء، لكنه لا يقرر وحده ما إذا كان المنتج متاحا فعلا، ومن سيجهزه، وكيف ستتم مطابقة الدفع، وما الذي سيسمعه العميل بعد ذلك. هذه القرارات تنتمي إلى نظام التشغيل خلف المتجر.",
    "blog.article.digital-storefront-egypt.section.source-of-truth.title": "اربط مصدر الحقيقة",
    "blog.article.digital-storefront-egypt.section.source-of-truth.text":
      "يجب أن يشترك الكتالوج والأسعار والمخزون وسجلات العملاء وحالة الدفع وحالة التوصيل في نموذج واضح. عندما تكتب كل قناة نسختها الخاصة من الطلب، تقضي الفرق وقتها في تفسير الفروقات بدلا من خدمة العملاء. المنصة المترابطة تجعل الحالة ومالكها واضحين.",
    "blog.article.digital-storefront-egypt.section.operating-loop.title": "صمم دورة الطلب كاملة",
    "blog.article.digital-storefront-egypt.section.operating-loop.text":
      "ارسم ما يحدث بعد إتمام الشراء: الحجز والتجهيز والاستبدال وتأكيد الدفع والشحن ومحاولة التوصيل والإرجاع والاسترداد والدعم. وبالنسبة لفرق التجارة في مصر، أدرج منذ البداية نقاط التسليم بين الطلبات الإلكترونية والفروع وعمليات التوصيل المحلية والفريق المالي.",
    "blog.article.digital-storefront-egypt.section.decision.title": "الاختبار المفيد",
    "blog.article.digital-storefront-egypt.section.decision.text":
      "اسأل هل يستطيع شخص واحد الإجابة عن ثلاثة أسئلة دون فتح خمس أدوات: ماذا طلب العميل، وأين يوجد الطلب الآن، وما الذي يجب أن يحدث بعد ذلك؟ إذا لم يكن ذلك ممكنا، فغالبا لا يحتاج الاستثمار التالي إلى ميزة أخرى في المتجر، بل إلى طبقة تشغيل مترابطة خلفه.",
    "blog.article.ecommerce-software-egypt.title":
      "برامج التجارة الإلكترونية في مصر: من ينشئ متجرك الإلكتروني وماذا يجب أن يشمل؟",
    "blog.article.ecommerce-software-egypt.deck":
      "كيف تختار بين منصة جاهزة ومطور مستقل وشركة برمجيات لإنشاء متجر إلكتروني في مصر، وما الذي يجب أن يشمله التنفيذ، وما الأسئلة التي تطرحها قبل التعاقد.",
    "blog.article.ecommerce-software-egypt.topic": "ERP",
    "blog.article.ecommerce-software-egypt.readTime": "قراءة 5 دقائق",
    "blog.article.ecommerce-software-egypt.publishedAt": "سبتمبر 2026",
    "blog.article.ecommerce-software-egypt.audience": "التجارة، المؤسسون، العمليات",
    "blog.article.ecommerce-software-egypt.question":
      "من المسؤول عندما يتعثر الطلب: المتجر أم شركة الشحن أم شركة البرمجيات؟",
    "blog.article.ecommerce-software-egypt.signal.0.label": "التنفيذ",
    "blog.article.ecommerce-software-egypt.signal.0.value": "منصة أو نظام مخصص",
    "blog.article.ecommerce-software-egypt.signal.1.label": "الدفع",
    "blog.article.ecommerce-software-egypt.signal.1.value": "عند الاستلام + بطاقة",
    "blog.article.ecommerce-software-egypt.signal.2.label": "الملكية",
    "blog.article.ecommerce-software-egypt.signal.2.value": "الكود والبيانات",
    "blog.article.ecommerce-software-egypt.section.who-can-build.title":
      "من يستطيع إنشاء متجر إلكتروني في مصر؟",
    "blog.article.ecommerce-software-egypt.section.who-can-build.text":
      "أمامك ثلاث طرق واقعية. المنصة الجاهزة تتيح لك البدء بسرعة بكتالوج وخطوات شراء قياسية، مقابل الالتزام بقواعدها ورسومها المستمرة. والمطور المستقل أو الاستوديو الصغير يمكنه إعداد هذه المنصة وتعديل التصميم وإضافة خصائص قليلة، وهذا مناسب ما دام العمل بسيطا ويمكن لشخص واحد أن يلم بكل تفاصيله. أما شركة البرمجيات فهي الاختيار المنطقي عندما يكون المتجر جزءا من عملية أكبر: عدة فروع، أو مخزون مشترك، أو أسعار خاصة، أو ربط مع الشحن والحسابات، أو تطبيقات للعملاء والمندوبين. ابدأ بأبسط طريقة تستوعب الطلبات التي تتوقعها في العام القادم، لا طلبات اليوم فقط.",
    "blog.article.ecommerce-software-egypt.section.build-scope.title":
      "ماذا يجب أن يشمل تنفيذ المتجر؟",
    "blog.article.ecommerce-software-egypt.section.build-scope.text":
      "اطلب أكثر من الصفحات. يحتاج المتجر إلى منتجات بخياراتها وأسعارها، ومخزون محدث، وسلة وخطوات شراء، ودفع بالبطاقة وعند الاستلام، ومناطق توصيل ورسومها، وحالات للطلب، ومرتجعات واسترداد، وحسابات للعملاء، وقواعد للخصومات، ومحتوى بالعربية والإنجليزية. وخلف ذلك يحتاج الفريق إلى قائمة طلبات وتسويات مخزون وصلاحيات للموظفين وتقارير تفيد الإدارة المالية. إذا كان العرض يصف التصميم وعدد الصفحات فقط، فالجزء الذي يدير العمل غير موجود.",
    "blog.article.ecommerce-software-egypt.section.egypt-order-path.title":
      "ارسم مسار الطلب قبل أن تطلب السعر",
    "blog.article.ecommerce-software-egypt.section.egypt-order-path.text":
      "اكتب ما يحدث لطلب واحد منذ لحظة تسجيله. من يؤكده، بالهاتف أم عبر واتساب؟ أي فرع يحجز المخزون؟ متى يعتبر طلب الدفع عند الاستلام مدفوعا؟ ماذا يحدث إذا لم يكن العميل في المنزل، أو أعاد منتجا واحدا من ثلاثة؟ هذه الإجابات تحدد معظم العمل. ولا يمكنك مقارنة عرضين من شركتين إلا إذا كانتا تسعران المسار نفسه.",
    "blog.article.ecommerce-software-egypt.section.cost-timeline.title":
      "ما الذي يؤثر في التكلفة والمدة؟",
    "blog.article.ecommerce-software-egypt.section.cost-timeline.text":
      "العوامل الأساسية هي عدد التكاملات وأدوار المستخدمين والتطبيقات، لا عدد الصفحات. المتجر على منصة جاهزة هو أصغر مشروع. وربط الدفع والشحن والمخزون والحسابات يضيف عملا مع كل نظام، وتطبيقات الموبايل للعملاء أو المندوبين تضيف المزيد. كما يحتاج نقل المنتجات والعملاء من نظام قديم إلى وقت. اطلب من كل شركة تقسيم عرضها إلى إصدار أول ومراحل لاحقة، مع ذكر التكاليف المستمرة منفصلة: الاستضافة ورسوم الدفع والرسائل والدعم.",
    "blog.article.ecommerce-software-egypt.section.choose-company.title": "أي شركة تتواصل معها؟",
    "blog.article.ecommerce-software-egypt.section.choose-company.text":
      "تواصل مع شركتين أو ثلاث وقدم لها جميعا مسار الطلب المكتوب نفسه. اطلب رؤية متجر أو نظام تجارة نفذته الشركة، واسأل عن الجزء الذي تولته منه. اسأل من سيعمل على مشروعك، وكيف تعالج الشركة الدفع عند الاستلام ومحاولات التوصيل الفاشلة، وماذا يحدث إذا نجح الدفع ولم يحفظ الطلب. تأكد من أنك ستملك الكود والبيانات وحسابات النطاق والاستضافة. واحذر من شركة تعطيك سعرا نهائيا قبل أن تسأل كيف تعمل طلباتك. الشركة الجيدة تبدأ بالسؤال عن طريقة عملك.",
    "blog.article.ecommerce-software-egypt.section.after-launch.title":
      "اتفق على ما يحدث بعد الإطلاق",
    "blog.article.ecommerce-software-egypt.section.after-launch.text":
      "يحتاج المتجر إلى متابعة كل أسبوع: أخطاء الدفع، وتغييرات شركات الشحن، والمنتجات الجديدة، والمواسم المزدحمة، وتحديثات الأمان. قبل التوقيع، اتفق على من يراقب المتجر، وسرعة الرد على المشكلات، وتكلفة الدعم، وطريقة طلب التحسينات الصغيرة. واطلب من اليوم الأول صلاحية الوصول إلى الاستضافة والكود ونسخة احتياطية من البيانات، حتى تستطيع تغيير المورد لاحقا دون البدء من جديد.",
    "blog.article.laravel-rest-api-business-systems.title":
      "واجهات Laravel REST لأنظمة الأعمال: ما الذي يجب ربطه أولا؟",
    "blog.article.laravel-rest-api-business-systems.deck":
      "دليل عملي لتصميم واجهات Laravel REST للمخزون والطلبات والمدفوعات وتطبيقات الموبايل دون تحويل كل تكامل إلى نقطة تسليم هشة.",
    "blog.article.laravel-rest-api-business-systems.topic": "الأتمتة",
    "blog.article.laravel-rest-api-business-systems.readTime": "قراءة 7 دقائق",
    "blog.article.laravel-rest-api-business-systems.publishedAt": "سبتمبر 2026",
    "blog.article.laravel-rest-api-business-systems.audience": "المنتج، الهندسة، العمليات",
    "blog.article.laravel-rest-api-business-systems.question":
      "هل يمكن إعادة تشغيل كل حدث تجاري مهم وتتّبعه ومعرفة مالكه؟",
    "blog.article.laravel-rest-api-business-systems.signal.0.label": "العقد",
    "blog.article.laravel-rest-api-business-systems.signal.0.value": "موارد واضحة",
    "blog.article.laravel-rest-api-business-systems.signal.1.label": "الموثوقية",
    "blog.article.laravel-rest-api-business-systems.signal.1.value": "أحداث قابلة للتكرار بأمان",
    "blog.article.laravel-rest-api-business-systems.signal.2.label": "المخرج",
    "blog.article.laravel-rest-api-business-systems.signal.2.value": "تكاملات أكثر أمانا",
    "blog.article.laravel-rest-api-business-systems.section.start-with-events.title":
      "ابدأ بأحداث العمل",
    "blog.article.laravel-rest-api-business-systems.section.start-with-events.text":
      "يجب أن تمثل واجهة Laravel REST العمل الذي يفهمه النشاط: إنشاء طلب أو تسجيل حركة مخزون أو تحصيل دفعة أو تنفيذ محاولة توصيل. ابدأ بهذه الأحداث ومالكيها قبل اختيار أسماء المتحكمات أو توليد نقاط النهاية.",
    "blog.article.laravel-rest-api-business-systems.section.resource-boundaries.title":
      "اجعل حدود الموارد واضحة",
    "blog.article.laravel-rest-api-business-systems.section.resource-boundaries.text":
      "حدد النظام الذي يملك العملاء والمنتجات والمخزون والطلبات والمدفوعات وحالات التوصيل. استخدم معرفات ثابتة والتحقق والصلاحيات والتقسيم إلى صفحات وعقودا ذات إصدارات حتى لا يرتبط تطبيق الموبايل أو تكامل الشريك بشكل قاعدة بيانات خاصة.",
    "blog.article.laravel-rest-api-business-systems.section.mobile-and-partners.title":
      "صمم للموبايل والشركاء",
    "blog.article.laravel-rest-api-business-systems.section.mobile-and-partners.text":
      "تحتاج تطبيقات الموبايل والخدمات الخارجية إلى ردود متوقعة وأخطاء مفيدة وعمليات كتابة آمنة عند إعادة المحاولة وسلوك واضح للـ webhooks. تعامل مع الشبكات البطيئة والطلبات المكررة وانتهاء الرموز والفشل الجزئي كظروف تشغيل طبيعية لا كحالات نادرة.",
    "blog.article.laravel-rest-api-business-systems.section.production-readiness.title":
      "الجاهزية للإنتاج جزء من الواجهة",
    "blog.article.laravel-rest-api-business-systems.section.production-readiness.text":
      "قبل الإطلاق أضف سجلات الطلبات ومعرفات التتبع وحدود المعدل ومراقبة الطوابير وفحوص الصحة والنسخ الاحتياطية وطريقة لإعادة تشغيل العمل الفاشل أو مطابقته. لا تنتهي الواجهة عندما تعيد 200، بل عندما يستطيع الفريق شرح ما حدث بعد ذلك.",
    "blog.article.custom-business-software-egypt.title":
      "برامج الأعمال المخصصة في مصر: عندما تصبح طريقة العمل هي المنتج",
    "blog.article.custom-business-software-egypt.deck":
      "كيف تقرر أن برامج الأعمال المخصصة مبررة عندما لا تعود الجداول وأدوات SaaS والموافقات اليدوية متفقة.",
    "blog.article.custom-business-software-egypt.topic": "ERP",
    "blog.article.custom-business-software-egypt.readTime": "قراءة 6 دقائق",
    "blog.article.custom-business-software-egypt.publishedAt": "سبتمبر 2026",
    "blog.article.custom-business-software-egypt.audience": "المؤسسون، COO، العمليات",
    "blog.article.custom-business-software-egypt.question":
      "هل عنق الزجاجة ميزة مفقودة أم نموذج تشغيل مفقود؟",
    "blog.article.custom-business-software-egypt.signal.0.label": "المحفز",
    "blog.article.custom-business-software-egypt.signal.0.value": "استثناءات متكررة",
    "blog.article.custom-business-software-egypt.signal.1.label": "النطاق",
    "blog.article.custom-business-software-egypt.signal.1.value": "الإصدار الأول",
    "blog.article.custom-business-software-egypt.signal.2.label": "النتيجة",
    "blog.article.custom-business-software-egypt.signal.2.value": "تدفق مملوك",
    "blog.article.custom-business-software-egypt.section.signal-to-build.title":
      "إشارة أن وقت البناء قد حان",
    "blog.article.custom-business-software-egypt.section.signal-to-build.text":
      "تستحق البرامج المخصصة الدراسة عندما تتكرر الاستثناءات نفسها، وتكون القواعد مهمة للعمل، ولا تستطيع أداة جاهزة إظهار صاحب الخطوة التالية. المشكلة ليست غياب لوحة بيانات أخرى، بل إعادة بناء نموذج التشغيل يدويا.",
    "blog.article.custom-business-software-egypt.section.map-before-code.title":
      "ارسم العمل قبل كتابة الكود",
    "blog.article.custom-business-software-egypt.section.map-before-code.text":
      "وثّق الأدوار والموافقات والسجلات والحالات ونقاط التسليم ومسارات الفشل. أدرج القيود الفعلية حول الفروع والفرق العربية والإنجليزية ومطابقة المدفوعات والتوصيل المحلي والتقارير. خريطة عملية قصيرة أثمن من قائمة مزايا طويلة.",
    "blog.article.custom-business-software-egypt.section.buy-and-build.title":
      "اعرف ما الذي تشتريه وما الذي تبنيه",
    "blog.article.custom-business-software-egypt.section.buy-and-build.text":
      "احتفظ بالقدرات العامة حيث تؤدي أداة مستقرة المهمة جيدا، وابنِ تدفق العمل الذي يميز العملية. قد تتكامل المحاسبة والمصادقة والرسائل والمدفوعات والتحليلات بسهولة، بينما تكون القواعد التي تربطها هي الجزء الذي تملكه.",
    "blog.article.custom-business-software-egypt.section.first-release.title":
      "صمم إصدارا أوليا يثق به الناس",
    "blog.article.custom-business-software-egypt.section.first-release.text":
      "اختر دورة تشغيل واحدة ذات قيمة واجعلها قابلة للمراقبة من الطلب إلى النتيجة. امنح الفريق صلاحيات واضحة وأدلة وإشعارات ومسارا للاستثناءات. يجب أن يقلل الإصدار الأول نقطة تسليم حقيقية، لا أن يعيد إنشاء كل شاشة من الأدوات القديمة.",
    "blog.article.custom-software-vs-off-the-shelf-egypt.title":
      "البرامج المخصصة أم الجاهزة في مصر: دليل عملي لاتخاذ القرار",
    "blog.article.custom-software-vs-off-the-shelf-egypt.deck":
      "طريقة صادقة لمقارنة البرامج الجاهزة بنظام مبني حول تدفق العمل والميزانية والفريق والملكية طويلة المدى.",
    "blog.article.custom-software-vs-off-the-shelf-egypt.topic": "ERP",
    "blog.article.custom-software-vs-off-the-shelf-egypt.readTime": "قراءة 7 دقائق",
    "blog.article.custom-software-vs-off-the-shelf-egypt.publishedAt": "سبتمبر 2026",
    "blog.article.custom-software-vs-off-the-shelf-egypt.audience": "المؤسسون، COO، العمليات",
    "blog.article.custom-software-vs-off-the-shelf-egypt.question":
      "متى تتوقف الأداة العامة عن المساعدة وتبدأ في تحميل العملية تكلفة إضافية؟",
    "blog.article.custom-software-vs-off-the-shelf-egypt.signal.0.label": "السؤال",
    "blog.article.custom-software-vs-off-the-shelf-egypt.signal.0.value": "شراء أم بناء",
    "blog.article.custom-software-vs-off-the-shelf-egypt.signal.1.label": "المخاطر",
    "blog.article.custom-software-vs-off-the-shelf-egypt.signal.1.value": "حلول مؤقتة",
    "blog.article.custom-software-vs-off-the-shelf-egypt.signal.2.label": "النتيجة",
    "blog.article.custom-software-vs-off-the-shelf-egypt.signal.2.value": "الملاءمة قبل المزايا",
    "blog.article.custom-software-vs-off-the-shelf-egypt.section.start-with-ceiling.title":
      "ابدأ من الحد لا من الحماس",
    "blog.article.custom-software-vs-off-the-shelf-egypt.section.start-with-ceiling.text":
      "غالبا ما تكون البرامج الجاهزة هي الخطوة الأولى الصحيحة. لكنها تصبح مشكلة عندما يقضي الفريق وقتا أطول في الالتفاف حول المنتج بدلا من استخدامه، أو عندما تعيش قواعد العمل الأهم في الجداول والرسائل والذاكرة الشخصية. اعثر على الحد قبل مقارنة التقنيات.",
    "blog.article.custom-software-vs-off-the-shelf-egypt.section.total-cost.title":
      "قارن التكلفة الكاملة للقرار",
    "blog.article.custom-software-vs-off-the-shelf-egypt.section.total-cost.text":
      "السعر ليس اشتراكا أو تقديرا للتطوير فقط. احسب التنفيذ ونقل البيانات والتدريب والتكاملات والمطابقة اليدوية والدعم وطلبات التغيير وتكلفة الأخطاء. قد تصبح الأداة الأرخص مكلفة عندما يحتاج كل استثناء إلى حل يدوي.",
    "blog.article.custom-software-vs-off-the-shelf-egypt.section.ownership.title":
      "اسأل من يملك تدفق العمل",
    "blog.article.custom-software-vs-off-the-shelf-egypt.section.ownership.text":
      "يجب أن تأتي البرامج المخصصة مع نموذج ملكية واضح يشمل الكود المصدري والاستضافة وبيانات الدخول والتوثيق والمراقبة والدعم ومسار التحسينات المستقبلية. شراء منتج قد يقلل الصيانة، لكنه قد يعني قبول طريقة عمل وأولويات إصدار يحددها طرف آخر.",
    "blog.article.custom-software-vs-off-the-shelf-egypt.section.decision.title":
      "قاعدة مفيدة لاتخاذ القرار",
    "blog.article.custom-software-vs-off-the-shelf-egypt.section.decision.text":
      "اشترِ القدرة العامة المستقرة، وابنِ تدفق العمل الخاص فعلا بالنشاط. بالنسبة لعملية نامية في مصر أو الخليج أو السوق الدولي، غالبا ما تكون الإجابة الأفضل نظاما مترابطا يحتفظ بالمنتجات الموثوقة حيث تعمل ويخصص نقاط التسليم التي تصنع الميزة.",
    "blog.article.software-project-timeline-3-15-weeks.title":
      "لماذا تستغرق مشاريع البرامج المخصصة من 3 إلى 15 أسبوعا؟",
    "blog.article.software-project-timeline-3-15-weeks.deck":
      "طريقة واضحة لفهم جداول تسليم البرمجيات: ما يمكن إطلاقه خلال ثلاثة أسابيع، وما يحتاج إلى وقت أطول، وما يحمي الإصدار الأول.",
    "blog.article.software-project-timeline-3-15-weeks.topic": "الأتمتة",
    "blog.article.software-project-timeline-3-15-weeks.readTime": "قراءة 6 دقائق",
    "blog.article.software-project-timeline-3-15-weeks.publishedAt": "سبتمبر 2026",
    "blog.article.software-project-timeline-3-15-weeks.audience": "المؤسسون، المنتج، العمليات",
    "blog.article.software-project-timeline-3-15-weeks.question":
      "ما أصغر إصدار يغير العملية إلى الأفضل؟",
    "blog.article.software-project-timeline-3-15-weeks.signal.0.label": "النطاق",
    "blog.article.software-project-timeline-3-15-weeks.signal.0.value": "3–15 أسبوعا",
    "blog.article.software-project-timeline-3-15-weeks.signal.1.label": "التحكم",
    "blog.article.software-project-timeline-3-15-weeks.signal.1.value": "حدود الإصدار",
    "blog.article.software-project-timeline-3-15-weeks.signal.2.label": "المخرج",
    "blog.article.software-project-timeline-3-15-weeks.signal.2.value": "برنامج يعمل",
    "blog.article.software-project-timeline-3-15-weeks.section.scope-first.title":
      "النطاق هو الذي يحدد التقويم",
    "blog.article.software-project-timeline-3-15-weeks.section.scope-first.text":
      "يبدأ التقدير المفيد بدورة تشغيل واحدة لا بقائمة أمنيات. حدد المستخدمين والقرارات والسجلات والتكاملات والصلاحيات ودليل النجاح. كلما كان الحد أوضح، أصبح الجدول أكثر صدقا وأصبح اتخاذ المفاضلات أسهل.",
    "blog.article.software-project-timeline-3-15-weeks.section.three-week.title":
      "ما الذي يمكن أن يفعله إصدار من ثلاثة أسابيع؟",
    "blog.article.software-project-timeline-3-15-weeks.section.three-week.text":
      "قد تكفي ثلاثة أسابيع لإصدار مركز: تدفق عمل واحد وعدد صغير من الأدوار ونموذج بيانات محدد والشاشات اللازمة لاستخدامه. يناسب ذلك تجربة أولية أو أداة داخلية أو بوابة ضيقة أو الشريحة الأولى من منصة أكبر.",
    "blog.article.software-project-timeline-3-15-weeks.section.fifteen-week.title":
      "ما الذي يحتاج إلى ما يقارب خمسة عشر أسبوعا؟",
    "blog.article.software-project-timeline-3-15-weeks.section.fifteen-week.text":
      "يتيح وقت التسليم الأطول مساحة لأدوار متعددة وتطبيقات الموبايل أو الشركاء والتكاملات العميقة ونقل البيانات والتقارير والصلاحيات والاختبار والتدريب وواجهة تشغيل أكثر اكتمالا. الهدف ليس ملء خمسة عشر أسبوعا، بل حماية جودة نظام سيعتمد عليه الناس.",
    "blog.article.software-project-timeline-3-15-weeks.section.protect-the-timeline.title":
      "احم الإصدار الأول",
    "blog.article.software-project-timeline-3-15-weeks.section.protect-the-timeline.text":
      "اجعل القرارات مرئية وراجع البرنامج العامل مبكرا وجهز الوصول إلى الأنظمة الخارجية وعين شخصا واحدا يستطيع الإجابة عن أسئلة النطاق. غالبا ما تأتي التأخيرات من ملكية غير واضحة وتفاصيل تكامل متأخرة وتوسيع الإصدار الأول قبل أن تعمل دورته الأساسية.",
    "blog.article.post-launch-software-support-ownership.title":
      "دعم البرامج بعد الإطلاق: من يملك النظام بعد الإصدار؟",
    "blog.article.post-launch-software-support-ownership.deck":
      "لماذا يجب تصميم الملكية والدعم والمراقبة والتحسينات الصغيرة قبل إطلاق البرامج المخصصة.",
    "blog.article.post-launch-software-support-ownership.topic": "الأتمتة",
    "blog.article.post-launch-software-support-ownership.readTime": "قراءة 6 دقائق",
    "blog.article.post-launch-software-support-ownership.publishedAt": "سبتمبر 2026",
    "blog.article.post-launch-software-support-ownership.audience": "المؤسسون، العمليات، التقنية",
    "blog.article.post-launch-software-support-ownership.question":
      "من يستطيع شرح النظام عندما يتغير العمل أو يحدث عطل؟",
    "blog.article.post-launch-software-support-ownership.signal.0.label": "بعد الإطلاق",
    "blog.article.post-launch-software-support-ownership.signal.0.value": "مالك محدد",
    "blog.article.post-launch-software-support-ownership.signal.1.label": "الاستجابة",
    "blog.article.post-launch-software-support-ownership.signal.1.value": "دعم واضح",
    "blog.article.post-launch-software-support-ownership.signal.2.label": "النتيجة",
    "blog.article.post-launch-software-support-ownership.signal.2.value": "نظام متين",
    "blog.article.post-launch-software-support-ownership.section.ownership-after-launch.title":
      "الملكية لا تنتهي عند الإطلاق",
    "blog.article.post-launch-software-support-ownership.section.ownership-after-launch.text":
      "يحتاج النظام الإنتاجي إلى شخص يفهم قراراته وتبعياته وبيانات الدخول والبيانات وحالات الفشل. اجعل الملكية واضحة بين العميل وفريق التنفيذ قبل اعتماد أول مستخدم حقيقي عليه.",
    "blog.article.post-launch-software-support-ownership.section.support-model.title":
      "حدد نموذج الدعم",
    "blog.article.post-launch-software-support-ownership.section.support-model.text":
      "اتفقوا على طريقة الإبلاغ عن الحوادث وما الذي يعد عاجلا وكيف تتم الاستجابة وأين تخطط التحسينات المعتادة. يصبح الدعم أكثر فائدة عندما يشمل المراقبة والنسخ الاحتياطية وملاحظات الإصدارات ومسارا قصيرا من المشكلة المتكررة إلى تحسين المنتج.",
    "blog.article.post-launch-software-support-ownership.section.handover.title":
      "اجعل التسليم جزءا من العمل",
    "blog.article.post-launch-software-support-ownership.section.handover.text":
      "يشمل التسليم الحقيقي الكود المصدري والبيئات والوصول إلى النشر والتكاملات ونموذج البيانات ودليل التشغيل وأدوار المستخدمين والقيود المعروفة. تعني الملكية أن يستطيع العميل مواصلة التشغيل واتخاذ قرارات واعية حتى عندما لا يكون فريق المشروع الأصلي موجودا.",
    "blog.article.post-launch-software-support-ownership.section.measure-improvement.title":
      "قِس العمل بعد الإطلاق",
    "blog.article.post-launch-software-support-ownership.section.measure-improvement.text":
      "راقب الإشارات التي تهم العملية: الوظائف الفاشلة والاستثناءات غير المحلولة وزمن الاستجابة والتبني والعمل اليدوي الذي تمت إزالته والوقت اللازم لإتمام دورة العمل الأساسية. يجب أن يجعل الدعم بعد الإطلاق النظام أكثر اعتمادية، لا أن يبقيه مضاء فقط.",
    "blog.article.egypt-gulf-software-integrations.title":
      "تكاملات البرامج لمصر والخليج: صمم لنقاط التسليم الفعلية",
    "blog.article.egypt-gulf-software-integrations.deck":
      "متطلبات الدفع والتوصيل واللغة والتشغيل المحلية مهمة عندما يحتاج نظام الأعمال إلى العمل عبر مصر والخليج والفرق الدولية.",
    "blog.article.egypt-gulf-software-integrations.topic": "ERP",
    "blog.article.egypt-gulf-software-integrations.readTime": "قراءة 7 دقائق",
    "blog.article.egypt-gulf-software-integrations.publishedAt": "سبتمبر 2026",
    "blog.article.egypt-gulf-software-integrations.audience": "التجارة، اللوجستيات، العمليات",
    "blog.article.egypt-gulf-software-integrations.question":
      "أي قاعدة محلية أو شريك يمكنه تغيير حالة العمل؟",
    "blog.article.egypt-gulf-software-integrations.signal.0.label": "الانتشار",
    "blog.article.egypt-gulf-software-integrations.signal.0.value": "مصر + الخليج",
    "blog.article.egypt-gulf-software-integrations.signal.1.label": "التحكم",
    "blog.article.egypt-gulf-software-integrations.signal.1.value": "تكاملات مملوكة",
    "blog.article.egypt-gulf-software-integrations.signal.2.label": "المخرج",
    "blog.article.egypt-gulf-software-integrations.signal.2.value": "مفاجآت أقل",
    "blog.article.egypt-gulf-software-integrations.section.local-reality.title":
      "ابدأ من الواقع المحلي",
    "blog.article.egypt-gulf-software-integrations.section.local-reality.text":
      "يجب أن تراعي البرامج الإقليمية طريقة عمل الفرق فعليا: واجهات عربية وإنجليزية وطرق دفع محلية والدفع عند الاستلام وشركاء التوصيل وعمليات الفروع ومستندات الضرائب وعادات الموافقة المختلفة. هذه التفاصيل تغير تدفق العمل لا ملف الترجمة فقط.",
    "blog.article.egypt-gulf-software-integrations.section.integration-boundaries.title":
      "امنح كل تكامل حدا واضحا",
    "blog.article.egypt-gulf-software-integrations.section.integration-boundaries.text":
      "حدد النظام الذي يملك كل حالة وما يحدث عندما يتأخر الشريك أو يتوقف أو يعيد استجابة غير متوقعة. تحافظ العقود المستقرة وإعادة المحاولة والمطابقة وسجل التدقيق على التكامل المحلي من التحول إلى عملية يدوية مخفية.",
    "blog.article.egypt-gulf-software-integrations.section.regional-readiness.title":
      "صمم للتغير الإقليمي",
    "blog.article.egypt-gulf-software-integrations.section.regional-readiness.text":
      "اجعل العملات والضرائب واللغات والفروع والصلاحيات وقواعد التوصيل قابلة للتهيئة حيث تختلف فعلا. لا تضع كل دولة في الإصدار الأول، لكن لا تتظاهر أيضا بأن تدفق عمل عاما واحدا يناسب كل سوق.",
    "blog.article.egypt-gulf-software-integrations.section.international-without-generic.title":
      "توسع دوليا دون أن تصبح عاما",
    "blog.article.egypt-gulf-software-integrations.section.international-without-generic.text":
      "تحافظ المنصة القوية على نموذج أساسي واضح وتسمح للعمليات المحلية بالاتصال به. هكذا يمكن للنظام دعم فرق مصر والخليج ثم النمو إلى عمليات دولية دون فقدان نقاط التسليم الخاصة التي جعلته مفيدا منذ البداية.",
    "blog.article.before-another-dashboard.title": "ما يحتاجه المشغلون قبل لوحة بيانات أخرى",
    "blog.article.before-another-dashboard.deck":
      "نظرة عملية على الموافقات وأحداث المخزون وقواعد المالية التي يجب رسمها قبل بدء تصميم الواجهة.",
    "blog.article.before-another-dashboard.topic": "ERP",
    "blog.article.before-another-dashboard.readTime": "قراءة 7 دقائق",
    "blog.article.before-another-dashboard.publishedAt": "يونيو 2026",
    "blog.article.before-another-dashboard.audience": "COO، المالية، المنتج",
    "blog.article.before-another-dashboard.question":
      "أي نقاط تسليم يجب أن يجعلها النظام مستحيلة التجاهل؟",
    "blog.article.before-another-dashboard.signal.0.label": "نقاط التسليم",
    "blog.article.before-another-dashboard.signal.0.value": "الموافقات",
    "blog.article.before-another-dashboard.signal.1.label": "المخاطر",
    "blog.article.before-another-dashboard.signal.1.value": "الاستثناءات",
    "blog.article.before-another-dashboard.signal.2.label": "المخرج",
    "blog.article.before-another-dashboard.signal.2.value": "خريطة الإصدار",
    "blog.article.inventory-exceptions-are-requirements.title": "استثناءات المخزون هي متطلبات منتج",
    "blog.article.inventory-exceptions-are-requirements.deck":
      "الفروقات والمخزون التالف والاستلامات الجزئية تكشف تدفقات العمل التي تخفيها أدوات المخزون العامة.",
    "blog.article.inventory-exceptions-are-requirements.topic": "المخزون",
    "blog.article.inventory-exceptions-are-requirements.readTime": "قراءة 5 دقائق",
    "blog.article.inventory-exceptions-are-requirements.publishedAt": "يونيو 2026",
    "blog.article.inventory-exceptions-are-requirements.audience": "المخزون، المستودع، المالية",
    "blog.article.inventory-exceptions-are-requirements.question":
      "ماذا يجب أن يحدث عندما يختلف العد والاستلام والفاتورة؟",
    "blog.article.inventory-exceptions-are-requirements.signal.0.label": "المحفز",
    "blog.article.inventory-exceptions-are-requirements.signal.0.value": "عدم تطابق",
    "blog.article.inventory-exceptions-are-requirements.signal.1.label": "المالك",
    "blog.article.inventory-exceptions-are-requirements.signal.1.value": "قائد العمليات",
    "blog.article.inventory-exceptions-are-requirements.signal.2.label": "المخرج",
    "blog.article.inventory-exceptions-are-requirements.signal.2.value": "أثر تدقيق",
    "blog.article.finance-close-handoffs.title": "تصميم الإقفال المالي حول نقاط التسليم الحقيقية",
    "blog.article.finance-close-handoffs.deck":
      "تعمل برمجيات نهاية الشهر أفضل عندما تعامل المطابقة والموافقات ومسارات التدقيق كنظام تشغيل واحد.",
    "blog.article.finance-close-handoffs.topic": "المحاسبة",
    "blog.article.finance-close-handoffs.readTime": "قراءة 6 دقائق",
    "blog.article.finance-close-handoffs.publishedAt": "مايو 2026",
    "blog.article.finance-close-handoffs.audience": "CFO، المحاسبة، المؤسسون",
    "blog.article.finance-close-handoffs.question":
      "أي مهام إغلاق تحتاج دليلا قبل أن يبدأ الفريق التالي؟",
    "blog.article.finance-close-handoffs.signal.0.label": "المحفز",
    "blog.article.finance-close-handoffs.signal.0.value": "مهمة إغلاق",
    "blog.article.finance-close-handoffs.signal.1.label": "المالك",
    "blog.article.finance-close-handoffs.signal.1.value": "المالية",
    "blog.article.finance-close-handoffs.signal.2.label": "المخرج",
    "blog.article.finance-close-handoffs.signal.2.value": "الدليل",
    "blog.article.warehouse-speed-order-model.title": "سرعة المستودع تبدأ من نموذج الطلب",
    "blog.article.warehouse-speed-order-model.deck":
      "مسارات الالتقاط وتخطيط الموجات ودقة الإرسال تعتمد كلها على قرارات تتم قبل أن يرى فريق الأرضية الطلب.",
    "blog.article.warehouse-speed-order-model.topic": "المستودع",
    "blog.article.warehouse-speed-order-model.readTime": "قراءة 4 دقائق",
    "blog.article.warehouse-speed-order-model.publishedAt": "مايو 2026",
    "blog.article.warehouse-speed-order-model.audience": "المستودع، اللوجستيات، التجارة",
    "blog.article.warehouse-speed-order-model.question":
      "ماذا يحتاج فريق الأرضية أن يعرف قبل وجود قائمة الالتقاط؟",
    "blog.article.warehouse-speed-order-model.signal.0.label": "المحفز",
    "blog.article.warehouse-speed-order-model.signal.0.value": "حالة الطلب",
    "blog.article.warehouse-speed-order-model.signal.1.label": "المالك",
    "blog.article.warehouse-speed-order-model.signal.1.value": "المستودع",
    "blog.article.warehouse-speed-order-model.signal.2.label": "المخرج",
    "blog.article.warehouse-speed-order-model.signal.2.value": "خطة الموجة",
    "blog.article.pos-data-is-operations-data.title": "بيانات نقاط البيع هي بيانات تشغيل",
    "blog.article.pos-data-is-operations-data.deck":
      "تصبح أنظمة التجزئة مفيدة عندما تقوم الإيصالات والمرتجعات والمخزون والتسويات بتحديث نموذج التشغيل نفسه.",
    "blog.article.pos-data-is-operations-data.topic": "نقاط البيع",
    "blog.article.pos-data-is-operations-data.readTime": "قراءة 5 دقائق",
    "blog.article.pos-data-is-operations-data.publishedAt": "أبريل 2026",
    "blog.article.pos-data-is-operations-data.audience": "التجزئة، المحاسبة، التجارة",
    "blog.article.pos-data-is-operations-data.question":
      "أي أحداث متجر يجب أن تحدث المخزون والمالية في الوقت نفسه؟",
    "blog.article.pos-data-is-operations-data.signal.0.label": "المحفز",
    "blog.article.pos-data-is-operations-data.signal.0.value": "حدث متجر",
    "blog.article.pos-data-is-operations-data.signal.1.label": "المالك",
    "blog.article.pos-data-is-operations-data.signal.1.value": "عمليات التجزئة",
    "blog.article.pos-data-is-operations-data.signal.2.label": "المخرج",
    "blog.article.pos-data-is-operations-data.signal.2.value": "دفتر مشترك",
    "blog.article.automation-needs-operators.title": "الأتمتة ما زالت تحتاج نموذج مشغل",
    "blog.article.automation-needs-operators.deck":
      "الأتمتة الجيدة تعرف من يملك الاستثناء، ومتى تتوقف، وما الدليل الذي سيحتاجه العمل لاحقا.",
    "blog.article.automation-needs-operators.topic": "الأتمتة",
    "blog.article.automation-needs-operators.readTime": "قراءة 6 دقائق",
    "blog.article.automation-needs-operators.publishedAt": "أبريل 2026",
    "blog.article.automation-needs-operators.audience": "العمليات، المنتج، التقنية",
    "blog.article.automation-needs-operators.question": "أين يجب أن تتوقف الأتمتة بدلا من التخمين؟",
    "blog.article.automation-needs-operators.signal.0.label": "المحفز",
    "blog.article.automation-needs-operators.signal.0.value": "كسر قاعدة",
    "blog.article.automation-needs-operators.signal.1.label": "المالك",
    "blog.article.automation-needs-operators.signal.1.value": "صاحب القرار",
    "blog.article.automation-needs-operators.signal.2.label": "المخرج",
    "blog.article.automation-needs-operators.signal.2.value": "تدفق مضبوط",
    "blog.cta.title": "أحضر تدفق العمل إلى الطاولة.",
    "blog.cta.copy": "إذا بدت مقالة قريبة من مشكلتك التشغيلية، أرسل لنا التدفق والأنظمة حوله.",
    "contact.hero.eyebrow": "تواصل معنا",
    "contact.hero.title":
      "أحضر لنا تدفق العمل أو فجوة النظام أو سلسلة الأدوات المنفصلة التي تبطئ الشركة.",
    "contact.hero.copy":
      "أخبرنا ما الذي يتعطل، وما الذي ينمو، وما الذي يجب أن يتصل. سنرسم أول محادثة مفيدة حول نظام التشغيل الحقيقي الذي يحتاجه فريقك.",
    "contact.method.email": "البريد",
    "contact.method.phone": "الهاتف",
    "contact.method.region": "المنطقة",
    "contact.method.emailValue": "info@traffodata.com",
    "contact.method.phoneValue": "حدد عبر البريد",
    "contact.method.regionValue": "عمليات دبي",
    "contact.form.website": "الموقع",
    "contact.form.name": "الاسم",
    "contact.form.email": "بريد العمل",
    "contact.form.company": "الشركة",
    "contact.form.services": "بماذا تحتاج مساعدة؟",
    "contact.form.servicesHelp": "اختر واحدا أو أكثر. سنوجه المحادثة.",
    "contact.form.message": "ما أول شيء يجب أن نفهمه؟",
    "contact.form.messageHelp":
      "شارك تدفق العمل والأدوات المنفصلة والموعد والأنظمة المعنية وما يجب أن تجيب عنه أول مكالمة مفيدة.",
    "contact.form.send": "إرسال الاستفسار",
    "contact.form.sending": "جار إرسال الاستفسار",
    "contact.form.sent": "تم إرسال الاستفسار. سنراجع التدفق ونرد بالخطوة التالية المناسبة.",
    "contact.form.manual": "إرسال البريد غير مهيأ بعد.",
    "contact.form.error": "تعذر إرسال الرسالة.",
    "contact.form.emailInstead": "أرسلها بالبريد بدلا من ذلك.",
    "contact.mailto.subject": "استفسار TRAFFODATA",
    "contact.mailto.name": "الاسم",
    "contact.mailto.email": "البريد",
    "contact.mailto.company": "الشركة",
    "contact.mailto.services": "الخدمات",
    "contact.inquiry.title": "استفسار جديد من TRAFFODATA",
    "contact.inquiry.name": "الاسم",
    "contact.inquiry.email": "البريد",
    "contact.inquiry.company": "الشركة",
    "contact.inquiry.companyMissing": "غير مذكور",
    "contact.inquiry.services": "الخدمات",
    "contact.inquiry.message": "الرسالة",
    "contact.inquiry.subject": "استفسار TRAFFODATA",
    "contact.validation.name": "أضف اسمك حتى نعرف لمن نرد.",
    "contact.validation.email": "استخدم بريد عمل صحيحا.",
    "contact.validation.services": "اختر مجالا واحدا على الأقل.",
    "contact.validation.message": "اكتب 20 حرفا على الأقل عن العمل.",
    "contact.service.erp": "منصة ERP",
    "contact.service.inventory": "المخزون والمستودعات",
    "contact.service.pos": "نقاط البيع والتجارة",
    "contact.service.accounting": "تدفقات المحاسبة",
    "contact.service.crm": "CRM والذكاء الاصطناعي",
    "contact.service.custom": "برمجيات مخصصة",
    "contact.service.unsure": "لست متأكدا بعد",
    "contact.next.title": "ماذا يحدث بعد ذلك.",
    "contact.next.one": "نراجع السياق التشغيلي ونرد بالخطوة التالية المناسبة.",
    "contact.next.two": "إذا كان هناك توافق، نرسم الأنظمة والمستخدمين والمخاطر وحدود أول إصدار.",
    "contact.next.three": "تخرج من أول محادثة بمسار أوضح، لا بعرض عام.",
  },
};

type I18nContextValue = {
  locale: Locale;
  direction: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (key: string) => string;
  tWithFallback: (key: string, fallback: string) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const direction = localeDirections[locale];

  useEffect(() => {
    setLocaleState(initialLocale);
  }, [initialLocale]);

  useEffect(() => {
    const root = document.documentElement;
    document.documentElement.lang = locale;
    document.documentElement.dir = direction;
    root.dataset.locale = locale;
    window.localStorage.setItem(localeStorageKey, locale);
  }, [direction, locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    const path = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    window.location.assign(localizedPath(path, nextLocale));
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "en" ? "ar" : "en");
  }, [locale, setLocale]);

  const t = useCallback(
    (key: string) => translations[locale][key] ?? translations[DEFAULT_LOCALE][key] ?? key,
    [locale],
  );
  const tWithFallback = useCallback(
    (key: string, fallback: string) =>
      translations[locale][key] ??
      translations[DEFAULT_LOCALE][key] ??
      translateWorkItemFallback(locale, key, fallback),
    [locale],
  );

  const value = useMemo(
    () => ({ locale, direction, setLocale, toggleLocale, t, tWithFallback }),
    [direction, locale, setLocale, t, tWithFallback, toggleLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside I18nProvider");
  return context;
}
