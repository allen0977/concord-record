import sessionRaw from "../../data/legislature/session.json?raw";

/** First session whose wording we keep. Earlier years stay docket-only. */
export const SESSION_FLOOR = Number(JSON.parse(sessionRaw).floor) || 2026;

/** The search default. The server turns it into the newest session on file. */
export const CURRENT_SESSION = "current";

export function keptSession(year: number): boolean {
  return year >= SESSION_FLOOR && year <= SESSION_FLOOR + 20;
}

export function normalizeYear(value: unknown): string {
  if (value === "all" || value === "2025") return String(value);
  if (value === CURRENT_SESSION || value == null || value === "") return CURRENT_SESSION;
  const text = typeof value === "number" && Number.isFinite(value) ? String(value) : typeof value === "string" ? value : "";
  if (/^\d{4}$/.test(text) && keptSession(Number(text))) return text;
  return CURRENT_SESSION;
}

export function currentSession(years: Iterable<number>): number {
  let latest = SESSION_FLOOR;
  for (const year of years) {
    if (keptSession(year) && year > latest) latest = year;
  }
  return latest;
}
