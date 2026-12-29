import { readFileSync, writeFileSync } from "node:fs";

const SITE_URL = "https://traffodata.com";
const LASTMOD = "2026-06-29";
const CONTENT_LASTMOD = "2026-09-26";
const SOLUTION_LASTMOD = "2026-09-26";
// Home gained the telecom services; every case study got new titles and related links.
const HOME_LASTMOD = "2026-12-02";
const WORK_LASTMOD = "2026-12-02";
// Guides published after the September batch, with their own dates.
const GUIDE_LASTMOD = {
  "ecommerce-software-egypt": "2026-12-30",
  "mobile-app-development-egypt": "2026-12-13",
  "website-development-egypt": "2026-12-13",
  "custom-erp-development-egypt": "2026-12-13",
  "ecommerce-website-design-egypt": "2026-12-12",
  "ip-pbx-voip-phone-system-egypt": "2026-12-12",
  "call-center-software-egypt": "2026-12-12",
  "crm-telephony-integration": "2026-12-12",
  "pos-inventory-system-egypt": "2026-12-12",
  "construction-project-management-platform-blueprint-authority": "2026-12-12",
  "multi-vendor-delivery-platform-wikifood": "2026-12-12",
  "online-printing-delivery-platform-printout": "2026-12-12",
  "ai-event-photography-platform-taggz": "2026-12-12",
  "horse-riding-booking-app-egypt-jawad": "2026-12-12",
  "ecommerce-logistics-backend-elnasser": "2026-12-12",
  "retail-brand-storefront-alnasser": "2026-12-12",
  "ugc-influencer-marketplace-igc": "2026-12-12",
  "contracting-company-website-saudi-medad-alqemam": "2026-12-12",
  "web-ar-3d-menu-viewer-dsm-ar": "2026-12-12",
  "real-estate-platform-legacy-refactor-kemedar": "2026-12-12",
  "sports-fan-community-platform-fanzvar": "2026-12-12",
  "contractor-consultant-management-system-kenz": "2026-12-12",
  "elearning-platform-zoom-integration-edu-chain": "2026-12-12",
  "saudi-logistics-website-forsa": "2026-12-12",
  "multi-business-group-website-inomhub": "2026-12-12",
};
const BLOG_INDEX_LASTMOD = "2026-12-13";
const WORK_SOURCE_FILES = [
  "src/components/site/workData.ts",
  "src/components/site/behanceWorkData.generated.ts",
];
const BLOG_SOURCE_FILE = "src/components/site/blogData.ts";

const workSlugs = new Set();
const slugPattern = /^\s+slug:\s+"([^"]+)",/gm;

for (const file of WORK_SOURCE_FILES) {
  const source = readFileSync(file, "utf8");
  let match;

  while ((match = slugPattern.exec(source)) !== null) {
    workSlugs.add(match[1]);
  }
}

const blogSlugs = new Set();
const blogSource = readFileSync(BLOG_SOURCE_FILE, "utf8");
let blogMatch;

while ((blogMatch = slugPattern.exec(blogSource)) !== null) {
  blogSlugs.add(blogMatch[1]);
}

const paths = [
  "/",
  "/work",
  "/blog",
  "/contact",
  "/solutions/egypt",
  "/solutions/gcc",
  ...Array.from(workSlugs)
    .sort()
    .map((slug) => `/work/${slug}`),
  ...Array.from(blogSlugs)
    .filter((slug) =>
      [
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
      ].includes(slug),
    )
    .sort()
    .map((slug) => `/blog/${slug}`),
];

const toArabicPath = (path) => (path === "/" ? "/ar/" : `/ar${path}`);
const localizedPaths = paths.map(toArabicPath);
const sitemapPaths = [...paths, ...localizedPaths];

function lastmodFor(englishPath) {
  if (englishPath.startsWith("/solutions/")) return SOLUTION_LASTMOD;
  if (englishPath === "/blog") return BLOG_INDEX_LASTMOD;
  if (englishPath.startsWith("/blog/")) {
    return GUIDE_LASTMOD[englishPath.slice("/blog/".length)] ?? CONTENT_LASTMOD;
  }
  if (englishPath === "/") return HOME_LASTMOD;
  if (englishPath === "/work" || englishPath.startsWith("/work/")) return WORK_LASTMOD;
  return LASTMOD;
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapPaths
  .map((path) => {
    const englishPath = path === "/ar/" ? "/" : path.replace(/^\/ar(?=\/|$)/, "");
    const arabicPath = toArabicPath(englishPath);

    return `  <url>
    <loc>${SITE_URL}${path}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${englishPath}"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${SITE_URL}${arabicPath}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${englishPath}"/>
    <lastmod>${lastmodFor(englishPath)}</lastmod>
    <changefreq>${englishPath === "/" ? "weekly" : "monthly"}</changefreq>
    <priority>${englishPath === "/" ? "1.0" : englishPath === "/work" ? "0.8" : "0.6"}</priority>
  </url>`;
  })
  .join("\n")}
</urlset>
`;

writeFileSync("public/sitemap.xml", xml);
console.log(`Wrote public/sitemap.xml with ${sitemapPaths.length} URLs.`);
