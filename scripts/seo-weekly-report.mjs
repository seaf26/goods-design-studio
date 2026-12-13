// Weekly Search Console report: rising searches, near-page-one searches, and
// searches with no dedicated page. Read-only; writes a Markdown file to reports/seo/.
//
// Usage:
//   node scripts/seo-weekly-report.mjs                  (uses the Search Console API)
//   node scripts/seo-weekly-report.mjs --fixture f.json (uses saved rows, for testing)
//
// Access: a Google Cloud service account JSON key, added as a user on the
// Search Console property. Path from GSC_KEY_FILE, or the default below.
// Keep the key outside this repository.
import { createSign } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const SITE = process.env.GSC_SITE ?? "https://traffodata.com/";
const KEY_FILE = process.env.GSC_KEY_FILE ?? join(homedir(), ".secrets", "traffodata-gsc.json");
const WINDOW_DAYS = 28;
const DATA_LAG_DAYS = 3; // Search Console data is usually 2-3 days behind.
const OUT_DIR = "reports/seo";

const day = (d) => d.toISOString().slice(0, 10);
function windows(today = new Date()) {
  const end = new Date(today);
  end.setUTCDate(end.getUTCDate() - DATA_LAG_DAYS);
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - (WINDOW_DAYS - 1));
  const prevEnd = new Date(start);
  prevEnd.setUTCDate(prevEnd.getUTCDate() - 1);
  const prevStart = new Date(prevEnd);
  prevStart.setUTCDate(prevStart.getUTCDate() - (WINDOW_DAYS - 1));
  return {
    current: { startDate: day(start), endDate: day(end) },
    previous: { startDate: day(prevStart), endDate: day(prevEnd) },
  };
}

// ---------- Search Console API (service account, no extra packages) ----------
const b64url = (v) => Buffer.from(v).toString("base64url");
async function accessToken(key) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = b64url(
    JSON.stringify({
      iss: key.client_email,
      scope: "https://www.googleapis.com/auth/webmasters.readonly",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  );
  const signer = createSign("RSA-SHA256");
  signer.update(`${header}.${claims}`);
  const jwt = `${header}.${claims}.${signer.sign(key.private_key).toString("base64url")}`;
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });
  const body = await res.json();
  if (!res.ok)
    throw new Error(`Token request failed: ${body.error_description ?? body.error ?? res.status}`);
  return body.access_token;
}

async function queryRows(token, range) {
  const url = `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`;
  const res = await fetch(url, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ ...range, dimensions: ["query", "page"], rowLimit: 5000 }),
  });
  const body = await res.json();
  if (!res.ok) {
    const hint =
      res.status === 403
        ? " Is the service account added as a user on this Search Console property?"
        : "";
    throw new Error(
      `Search Console query failed (${res.status}): ${body.error?.message ?? "unknown error"}.${hint}`,
    );
  }
  return (body.rows ?? []).map((r) => ({
    query: r.keys[0],
    page: r.keys[1],
    clicks: r.clicks,
    impressions: r.impressions,
    position: r.position,
  }));
}

// ---------- Analysis (pure, testable) ----------
function byQuery(rows) {
  const map = new Map();
  for (const r of rows) {
    const q = map.get(r.query) ?? {
      query: r.query,
      clicks: 0,
      impressions: 0,
      posWeight: 0,
      pages: new Map(),
    };
    q.clicks += r.clicks;
    q.impressions += r.impressions;
    q.posWeight += r.position * r.impressions;
    q.pages.set(r.page, (q.pages.get(r.page) ?? 0) + r.impressions);
    map.set(r.query, q);
  }
  for (const q of map.values()) {
    q.position = q.impressions ? q.posWeight / q.impressions : 0;
    q.topPage = [...q.pages.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "";
  }
  return map;
}

const GENERIC_PAGES = new Set([
  "/",
  "/ar",
  "/blog",
  "/ar/blog",
  "/work",
  "/ar/work",
  "/contact",
  "/ar/contact",
]);
const pathOf = (url) => {
  try {
    return new URL(url).pathname.replace(/\/$/, "") || "/";
  } catch {
    return url;
  }
};

export function analyse(currentRows, previousRows) {
  const cur = byQuery(currentRows);
  const prev = byQuery(previousRows);
  const total = (rows) =>
    rows.reduce(
      (a, r) => ({ clicks: a.clicks + r.clicks, impressions: a.impressions + r.impressions }),
      { clicks: 0, impressions: 0 },
    );

  const rising = [...cur.values()]
    .map((q) => ({ ...q, prevImpressions: prev.get(q.query)?.impressions ?? 0 }))
    .map((q) => ({ ...q, change: q.impressions - q.prevImpressions }))
    .filter((q) => q.change >= 3)
    .sort((a, b) => b.change - a.change)
    .slice(0, 15);

  const nearPageOne = [...cur.values()]
    .filter((q) => q.position >= 8 && q.position <= 30 && q.impressions >= 3)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 15);

  const noDedicatedPage = [...cur.values()]
    .filter((q) => q.impressions >= 3 && GENERIC_PAGES.has(pathOf(q.topPage)))
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 15);

  const pages = new Map();
  for (const r of currentRows) {
    const p = pages.get(r.page) ?? { page: r.page, clicks: 0, impressions: 0 };
    p.clicks += r.clicks;
    p.impressions += r.impressions;
    pages.set(r.page, p);
  }
  const topPages = [...pages.values()].sort((a, b) => b.impressions - a.impressions).slice(0, 10);

  return {
    totals: { current: total(currentRows), previous: total(previousRows) },
    rising,
    nearPageOne,
    noDedicatedPage,
    topPages,
    queryCount: cur.size,
  };
}

// ---------- Markdown ----------
const fmt = (n) => Math.round(n).toLocaleString("en-US");
const pos = (n) => n.toFixed(1);
const pct = (a, b) => (b ? `${a >= b ? "+" : ""}${Math.round(((a - b) / b) * 100)}%` : "new");
function table(head, rows) {
  if (!rows.length) return "_None this week._\n";
  return (
    [
      `| ${head.join(" | ")} |`,
      `| ${head.map(() => "---").join(" | ")} |`,
      ...rows.map((r) => `| ${r.join(" | ")} |`),
    ].join("\n") + "\n"
  );
}

export function toMarkdown(result, range, generatedAt = new Date()) {
  const { totals, rising, nearPageOne, noDedicatedPage, topPages, queryCount } = result;
  return `# Weekly search report: ${SITE}

Generated ${day(generatedAt)}. Last ${WINDOW_DAYS} days (${range.current.startDate} to ${range.current.endDate}) compared with the ${WINDOW_DAYS} days before.

## Totals

| | This period | Previous | Change |
| --- | --- | --- | --- |
| Impressions | ${fmt(totals.current.impressions)} | ${fmt(totals.previous.impressions)} | ${pct(totals.current.impressions, totals.previous.impressions)} |
| Clicks | ${fmt(totals.current.clicks)} | ${fmt(totals.previous.clicks)} | ${pct(totals.current.clicks, totals.previous.clicks)} |
| Searches you appeared for | ${fmt(queryCount)} | | |

## Rising searches

Searches whose impressions grew the most.

${table(
  ["Search", "Impressions", "Before", "Avg position", "Main page"],
  rising.map((q) => [
    q.query,
    fmt(q.impressions),
    fmt(q.prevImpressions),
    pos(q.position),
    pathOf(q.topPage),
  ]),
)}
## Close to page one (position 8 to 30)

One better page or a clearer answer could move these onto the first page.

${table(
  ["Search", "Impressions", "Avg position", "Main page"],
  nearPageOne.map((q) => [q.query, fmt(q.impressions), pos(q.position), pathOf(q.topPage)]),
)}
## No dedicated page yet

Searches that land on the home, blog, work or contact page instead of a page about that topic.

${table(
  ["Search", "Impressions", "Avg position", "Lands on"],
  noDedicatedPage.map((q) => [q.query, fmt(q.impressions), pos(q.position), pathOf(q.topPage)]),
)}
## Top pages

${table(
  ["Page", "Impressions", "Clicks"],
  topPages.map((p) => [pathOf(p.page), fmt(p.impressions), fmt(p.clicks)]),
)}`;
}

// ---------- Main ----------
async function main() {
  const range = windows();
  let current, previous;
  const fixtureArg = process.argv.indexOf("--fixture");
  if (fixtureArg !== -1) {
    const fixture = JSON.parse(readFileSync(process.argv[fixtureArg + 1], "utf8"));
    ({ current, previous } = fixture);
  } else {
    if (!existsSync(KEY_FILE)) {
      throw new Error(
        `No Search Console key found at ${KEY_FILE}. Set GSC_KEY_FILE or place the service account key there.`,
      );
    }
    const token = await accessToken(JSON.parse(readFileSync(KEY_FILE, "utf8")));
    [current, previous] = await Promise.all([
      queryRows(token, range.current),
      queryRows(token, range.previous),
    ]);
  }
  const markdown = toMarkdown(analyse(current, previous), range);
  mkdirSync(OUT_DIR, { recursive: true });
  const file = `${OUT_DIR}/${day(new Date())}.md`;
  writeFileSync(file, markdown);
  console.log(`Wrote ${file}`);
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("scripts/seo-weekly-report.mjs")) {
  main().catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}
