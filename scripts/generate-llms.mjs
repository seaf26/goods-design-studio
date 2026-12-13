// Generates public/llms.txt: a plain-markdown summary of TRAFFODATA for AI
// assistants and answer engines (https://llmstxt.org). Facts here must match
// what the site itself says; run with `npm run llms` after content changes.
import { readFileSync, writeFileSync } from "node:fs";

const SITE_URL = "https://traffodata.com";

// Keep in step with the indexed guides list in scripts/generate-sitemap.mjs.
const INDEXED_GUIDES = [
  "warehouse-management-software-egypt",
  "digital-storefront-egypt",
  "ecommerce-software-egypt",
  "laravel-rest-api-business-systems",
  "custom-business-software-egypt",
  "custom-erp-development-egypt",
  "mobile-app-development-egypt",
  "website-development-egypt",
  "custom-software-vs-off-the-shelf-egypt",
  "software-project-timeline-3-15-weeks",
  "post-launch-software-support-ownership",
  "egypt-gulf-software-integrations",
  "ecommerce-website-design-egypt",
  "ip-pbx-voip-phone-system-egypt",
  "call-center-software-egypt",
  "crm-telephony-integration",
  "pos-inventory-system-egypt",
  "construction-project-management-platform-blueprint-authority",
  "multi-vendor-delivery-platform-wikifood",
  "online-printing-delivery-platform-printout",
  "ai-event-photography-platform-taggz",
  "horse-riding-booking-app-egypt-jawad",
  "ecommerce-logistics-backend-elnasser",
  "retail-brand-storefront-alnasser",
  "ugc-influencer-marketplace-igc",
  "contracting-company-website-saudi-medad-alqemam",
  "web-ar-3d-menu-viewer-dsm-ar",
  "real-estate-platform-legacy-refactor-kemedar",
  "sports-fan-community-platform-fanzvar",
  "contractor-consultant-management-system-kenz",
  "elearning-platform-zoom-integration-edu-chain",
  "saudi-logistics-website-forsa",
  "multi-business-group-website-inomhub",
];

const unescape = (value) => value.replace(/\\"/g, '"').replace(/\s+/g, " ").trim();

function blogGuides() {
  const source = readFileSync("src/components/site/blogData.ts", "utf8").replace(/\r\n/g, "\n");
  const guides = [];
  for (const block of source.split(/\n {2}\{\n/).slice(1)) {
    const slug = block.match(/^\s+slug:\s+"([^"]+)"/m)?.[1];
    if (!slug || !INDEXED_GUIDES.includes(slug)) continue;
    const title = block.match(/^\s+title:\s*\n?\s*"((?:[^"\\]|\\.)+)"/m)?.[1];
    const answer = block.match(/directAnswer:\s*\{\s*en:\s*\n?\s*"((?:[^"\\]|\\.)+)"/)?.[1];
    if (title) guides.push({ slug, title: unescape(title), answer: answer && unescape(answer) });
  }
  return guides.sort((a, b) => INDEXED_GUIDES.indexOf(a.slug) - INDEXED_GUIDES.indexOf(b.slug));
}

function caseStudies() {
  const source = readFileSync("src/components/site/workData.ts", "utf8");
  const items = [];
  const pattern = /title:\s*"((?:[^"\\]|\\.)+)",\s*\r?\n\s*slug:\s*"([^"]+)"/g;
  for (const match of source.matchAll(pattern)) {
    items.push({ title: unescape(match[1]), slug: match[2] });
  }
  return items;
}

const guides = blogGuides();
if (guides.length !== INDEXED_GUIDES.length) {
  throw new Error(`Expected ${INDEXED_GUIDES.length} guides, parsed ${guides.length}.`);
}
const work = caseStudies();
if (work.length < 10) throw new Error(`Parsed only ${work.length} case studies.`);

const lines = [
  "# TRAFFODATA",
  "",
  "> TRAFFODATA is a software company that builds and supports custom operational software for businesses in Egypt, the Gulf, and international markets that have outgrown spreadsheets and disconnected tools: backends, dashboards, mobile apps, automations, and business telephony.",
  "",
  "The site is available in English and Arabic; every English URL below has an Arabic version under `/ar` (for example `/ar/solutions/egypt`).",
  "",
  "## Services",
  "",
  "- Operational platforms, inventory management, warehouse management, point of sale, accounting systems, CRM",
  "- AI automation and system integration with the tools a business already runs",
  "- Mobile and desktop apps (Flutter, React, Next.js)",
  "- Business telephony: IP-PBX and VoIP, call center solutions, web calling and QR, live chat, CRM integrated with telephony, secure remote connectivity, meeting rooms and video conferencing",
  "",
  "## Who it is for",
  "",
  "- Commerce, logistics, retail, service and growth companies that need software built around how their teams actually operate",
  "- Markets: Egypt, the Gulf (GCC, including Saudi Arabia and the UAE), and international clients",
  "",
  "## How projects run",
  "",
  "Five stages: discovery, strategy, design, development (agile cycles with weekly demos), and deployment (migration, training, and long-term support).",
  "",
  "## Technology",
  "",
  "Laravel, PHP and Node.js on the backend; React, Next.js and Flutter for web and mobile; MySQL, PostgreSQL and Redis for data; Docker and AWS for infrastructure.",
  "",
  "## Key pages",
  "",
  `- [Home](${SITE_URL}/): services, process, FAQ`,
  `- [Custom business software in Egypt](${SITE_URL}/solutions/egypt)`,
  `- [Custom operational software for GCC businesses](${SITE_URL}/solutions/gcc)`,
  `- [Case studies](${SITE_URL}/work): shipped systems with stack and outcomes`,
  `- [Guides](${SITE_URL}/blog)`,
  `- [Contact](${SITE_URL}/contact): book a 30-minute call, or email info@traffodata.com`,
  "",
  "## Guides",
  "",
  ...guides.map(
    (guide) =>
      `- [${guide.title}](${SITE_URL}/blog/${guide.slug})${guide.answer ? `: ${guide.answer}` : ""}`,
  ),
  "",
  "## Case studies",
  "",
  ...work.map((item) => `- [${item.title}](${SITE_URL}/work/${item.slug})`),
  "",
  "## Contact",
  "",
  "- Email: info@traffodata.com",
  `- Website: ${SITE_URL}`,
  "",
];

writeFileSync("public/llms.txt", lines.join("\n"));
console.log(`llms.txt written: ${guides.length} guides, ${work.length} case studies.`);
