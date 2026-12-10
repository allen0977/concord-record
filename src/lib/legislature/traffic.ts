const BILL = /^(CACR|HCR|HJR|HR|HB|SB|SR)\s*-?\s*(\d+)(?:\s*-\s*[A-Za-z0-9]+)?$/i;

export const SEARCH_KINDS = ["number", "topic", "town", "words", "withheld"] as const;

export type SearchKind = (typeof SEARCH_KINDS)[number];

export type ClassifiedSearch = { kind: SearchKind; value: string };

function words(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function same(left: string, right: string): boolean {
  return words(left).toLowerCase() === words(right).toLowerCase();
}

/** An email, a phone number, or a street address. A year and a phrase is not a street. */
export function isWithheld(value: string): boolean {
  const text = words(value);
  if (!text) return false;
  const at = text.indexOf("@");
  if (at > 0 && text.slice(at + 1).includes(".")) return true;
  const digits = text.replace(/\D/g, "");
  if (digits.length >= 10 && digits.length <= 11 && /^[\d\s().+-]+$/.test(text)) return true;
  return /^\d{1,5}\s+\S+\s+\S+/.test(text);
}

export function classifySearch(raw: string, topics: string[], towns: string[]): ClassifiedSearch | null {
  const text = words(raw);
  if (!text) return null;
  if (isWithheld(text)) return { kind: "withheld", value: "" };
  const bill = text.match(BILL);
  if (bill) return { kind: "number", value: `${bill[1].toUpperCase()} ${bill[2]}` };
  const topic = topics.find((item) => same(item, text));
  if (topic) return { kind: "topic", value: topic };
  const town = towns.find((item) => same(item, text));
  if (town) return { kind: "town", value: town };
  return { kind: "words", value: text.slice(0, 80) };
}

export function acceptSearch(kind: unknown, value: unknown): ClassifiedSearch | null {
  if (typeof kind !== "string" || !SEARCH_KINDS.includes(kind as SearchKind)) return null;
  if (kind === "withheld") return { kind: "withheld", value: "" };
  if (typeof value !== "string") return null;
  const text = words(value);
  if (!text || text.length > 80) return null;
  if (isWithheld(text)) return { kind: "withheld", value: "" };
  return { kind: kind as SearchKind, value: text };
}

export function cleanPath(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const path = input.split("?")[0].split("#")[0];
  if (!/^\/[A-Za-z0-9._~/-]*$/.test(path) || path.startsWith("//") || path.length > 120) return null;
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path;
}

export function cleanMark(input: unknown): string {
  if (typeof input !== "string") return "";
  return input.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);
}

export function cleanScreen(input: unknown): "phone" | "desk" | "" {
  return input === "phone" || input === "desk" ? input : "";
}

export function concordDay(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

/** First day of a window that includes today. 28 days means today and the 27 before it. */
export function windowStart(days = 28, now = new Date()): string {
  const [year, month, day] = concordDay(now).split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day - (days - 1)));
  return date.toISOString().slice(0, 10);
}

export function doorLabel(path: string): string {
  if (path === "/") return "Home";
  if (path === "/bills") return "Bills";
  if (path === "/upcoming") return "Speak";
  if (path === "/week") return "This week";
  if (path === "/hearings") return "Past hearings";
  if (path === "/members") return "Legislators";
  if (path === "/schedule") return "Meeting schedule";
  if (path === "/desk") return "Governor's desk";
  if (path === "/official") return "The official record";
  if (path === "/visits") return "Visits";
  if (path.startsWith("/bill/")) return "A bill";
  if (path.startsWith("/member/")) return "A legislator";
  if (path.startsWith("/committee/")) return "A committee";
  if (path.startsWith("/statute/")) return "A statute";
  return "Somewhere else";
}

export type VisitReport = {
  connected: boolean;
  error: string;
  since: string;
  visits: number;
  phone: number;
  desk: number;
  campaigns: { source: string; campaign: string; n: number }[];
  doors: { label: string; n: number }[];
  bills: { path: string; n: number }[];
  kinds: { kind: SearchKind; n: number }[];
  words: { value: string; n: number }[];
};

function cell(value: unknown): string {
  if (value && typeof value === "object" && "value" in value && (value as { value: unknown }).value != null) {
    return String((value as { value: unknown }).value);
  }
  return "";
}

export function tablesFrom(body: unknown): string[][][] {
  if (!body || typeof body !== "object" || !Array.isArray((body as { results?: unknown }).results)) return [];
  return (body as { results: unknown[] }).results.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const row = item as { type?: string; response?: { result?: { rows?: unknown[] } } };
    if (row.type === "error") return [];
    const rows = row.response?.result?.rows;
    if (!Array.isArray(rows)) return [];
    return [rows.map((line) => (Array.isArray(line) ? line.map(cell) : []))];
  });
}

type HitRow = { path: string; source: string; campaign: string; screen: string; n: number };
type SearchRow = { kind: string; value: string; source: string; n: number };

function tally<T extends string>(rows: [T, number][]): { key: T; n: number }[] {
  const map = new Map<T, number>();
  for (const [key, n] of rows) map.set(key, (map.get(key) ?? 0) + n);
  return [...map.entries()].map(([key, n]) => ({ key, n })).sort((a, b) => b.n - a.n || a.key.localeCompare(b.key));
}

export function reportFrom(hits: HitRow[], searches: SearchRow[], since: string, error = ""): VisitReport {
  const campaignMap = new Map<string, { source: string; campaign: string; n: number }>();
  for (const row of hits) {
    const key = `${row.source}\n${row.campaign}`;
    const current = campaignMap.get(key) ?? { source: row.source, campaign: row.campaign, n: 0 };
    current.n += row.n;
    campaignMap.set(key, current);
  }
  return {
    connected: true,
    error,
    since,
    visits: hits.reduce((sum, row) => sum + row.n, 0),
    phone: hits.filter((row) => row.screen === "phone").reduce((sum, row) => sum + row.n, 0),
    desk: hits.filter((row) => row.screen === "desk").reduce((sum, row) => sum + row.n, 0),
    campaigns: [...campaignMap.values()].sort((a, b) => b.n - a.n),
    doors: tally(hits.map((row) => [doorLabel(row.path), row.n] as [string, number])).map((row) => ({ label: row.key, n: row.n })),
    bills: tally(hits.filter((row) => row.path.startsWith("/bill/")).map((row) => [row.path, row.n] as [string, number]))
      .slice(0, 15)
      .map((row) => ({ path: row.key, n: row.n })),
    kinds: SEARCH_KINDS.map((kind) => ({
      kind,
      n: searches.filter((row) => row.kind === kind).reduce((sum, row) => sum + row.n, 0),
    })),
    words: tally(searches.filter((row) => row.kind === "words" && row.value).map((row) => [row.value, row.n] as [string, number]))
      .slice(0, 20)
      .map((row) => ({ value: row.key, n: row.n })),
  };
}

