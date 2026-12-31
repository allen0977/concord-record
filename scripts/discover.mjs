const PAGES = [
  ["/", "daily"],
  ["/bills", "daily"],
  ["/upcoming", "daily"],
  ["/week", "daily"],
  ["/hearings", "weekly"],
  ["/members", "weekly"],
  ["/schedule", "daily"],
  ["/desk", "daily"],
  ["/official", "monthly"],
];

/** @param {unknown} value */
export function xmlEscape(value) {
  const amp = "&" + "amp;";
  const lt = "&" + "lt;";
  const gt = "&" + "gt;";
  const quot = "&" + "quot;";
  return String(value).replace(/[&<>"]/g, (ch) => {
    if (ch === "&") return amp;
    if (ch === "<") return lt;
    if (ch === ">") return gt;
    return quot;
  });
}

/**
 * @param {unknown} host
 * @param {unknown} proto
 */
export function originFromHost(host, proto) {
  const name = String(host || "").split(",")[0].trim();
  if (!name) return "";
  const scheme = String(proto || "https").split(",")[0].trim() || "https";
  return `${scheme}://${name}`.replace(/\/$/, "");
}

/** @param {string} origin */
export function robotsTxt(origin) {
  const sitemap = origin ? `${origin}/sitemap.xml` : "/sitemap.xml";
  return [
    "User-agent: AhrefsBot",
    "Disallow: /",
    "",
    "User-agent: *",
    "Allow: /",
    "Disallow: /settings",
    "Disallow: /watching",
    "Disallow: /visits",
    "Crawl-delay: 11",
    "",
    `Sitemap: ${sitemap}`,
    "",
  ].join("\n");
}

/** @param {string} origin */
export function llmsTxt(origin) {
  const root = origin || "";
  return [
    "# Concord Record",
    "",
    "> A readable archive of the New Hampshire House and Senate. Not an official General Court site. The state's site is https://gc.nh.gov.",
    "",
    "Each bill has one sentence on where it stands, the docket, the hearings, the sponsors, and the published wording when this record has read it. The record keeps the session, not only the current week.",
    "",
    "## Start here",
    "",
    `- [Home](${root}/): what is still moving, by topic`,
    `- [Bills](${root}/bills): one sentence each`,
    `- [Speak](${root}/upcoming): hearings a person can still attend`,
    `- [This week](${root}/week): what changed in the last seven days`,
    `- [Legislators](${root}/members): a name, or a town`,
    `- [Past hearings](${root}/hearings): hearings the official calendar has moved past`,
    `- [Meeting schedule](${root}/schedule): boards and commissions`,
    "",
    "## One record",
    "",
    `- A bill is ${root}/bill/{year-id}, for example ${root}/bill/2026-0001`,
    `- A legislator is ${root}/member/{id}`,
    `- A committee is ${root}/committee/{code}`,
    `- Every public address is ${root}/sitemap.xml`,
    "",
    "The wording on a bill is the text the state published. It is not a summary.",
    "Settings and Watching are saved in the browser. They are not part of the public record.",
    "Visits is a tally of pages and searches. It is not a list of people, and it is not part of the public record.",
    "",
  ].join("\n");
}

/**
 * @param {string} origin
 * @param {{ id?: unknown; lastAction?: unknown; houseCommittee?: unknown; senateCommittee?: unknown; currentCommittee?: unknown }[]} bills
 * @param {{ id?: unknown }[]} members
 */
export function sitemapXml(origin, bills, members) {
  const root = origin || "";
  const urls = [];
  for (const [path, freq] of PAGES) {
    urls.push({ loc: `${root}${path}`, changefreq: freq });
  }
  for (const bill of bills) {
    if (!bill || typeof bill.id !== "string" || !bill.id) continue;
    const lastmod = typeof bill.lastAction === "string" ? bill.lastAction.slice(0, 10) : "";
    urls.push({ loc: `${root}/bill/${encodeURIComponent(bill.id)}`, lastmod });
  }
  for (const member of members) {
    if (!member || typeof member.id !== "string" || !member.id) continue;
    urls.push({ loc: `${root}/member/${encodeURIComponent(member.id)}` });
  }
  const committees = new Set();
  for (const bill of bills) {
    for (const code of [bill && bill.houseCommittee, bill && bill.senateCommittee, bill && bill.currentCommittee]) {
      if (typeof code === "string" && code) committees.add(code);
    }
  }
  for (const code of [...committees].sort()) {
    urls.push({ loc: `${root}/committee/${encodeURIComponent(code)}`, changefreq: "daily" });
  }
  const body = urls
    .map((url) => {
      const last = url.lastmod && /^\d{4}-\d{2}-\d{2}$/.test(url.lastmod) ? `<lastmod>${url.lastmod}</lastmod>` : "";
      const freq = url.changefreq ? `<changefreq>${url.changefreq}</changefreq>` : "";
      return `<url><loc>${xmlEscape(url.loc)}</loc>${last}${freq}</url>`;
    })
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`;
}

/**
 * @param {string} path
 * @param {string} origin
 * @param {{ id?: unknown; lastAction?: unknown; houseCommittee?: unknown; senateCommittee?: unknown; currentCommittee?: unknown }[]} bills
 * @param {{ id?: unknown }[]} members
 */
export function discoverBody(path, origin, bills, members) {
  if (path === "/robots.txt") return { type: "text/plain; charset=utf-8", body: robotsTxt(origin) };
  if (path === "/llms.txt") return { type: "text/plain; charset=utf-8", body: llmsTxt(origin) };
  if (path === "/sitemap.xml") return { type: "application/xml; charset=utf-8", body: sitemapXml(origin, bills, members) };
  return null;
}
