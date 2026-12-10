import { env } from "../env.server";
import { acceptSearch, cleanMark, cleanPath, cleanScreen, concordDay, reportFrom, tablesFrom, windowStart, type VisitReport } from "./traffic";

type Arg = string;

function configured(): boolean {
  return Boolean(env("TURSO_DATABASE_URL") && env("TURSO_AUTH_TOKEN"));
}

/**
 * True on a published host that can receive Turso secrets.
 * - Grok deployer sets `GROK_PROJECT_ID`
 * - Cursor apps hosting sets `CURSOR_APP_ID`
 * Sandbox preview and a laptop have neither, so they do not fill the chart
 * even if someone points local env at Turso.
 */
function onPublishedHost(): boolean {
  return Boolean(env("GROK_PROJECT_ID") || env("CURSOR_APP_ID"));
}

/** Writes happen on the published host only. A preview and a laptop do not fill the chart. */
export function countingEnabled(): boolean {
  return configured() && onPublishedHost();
}

async function query(statements: { sql: string; args: Arg[] }[]): Promise<string[][][]> {
  const database = env("TURSO_DATABASE_URL");
  const token = env("TURSO_AUTH_TOKEN");
  if (!database || !token) throw new Error("The counter is not connected.");
  const http = database.replace(/^libsql:\/\//, "https://").replace(/\/$/, "");
  const response = await fetch(`${http}/v2/pipeline`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({
      requests: [
        ...statements.map((statement) => ({
          type: "execute",
          stmt: { sql: statement.sql, args: statement.args.map((value) => ({ type: "text", value })) },
        })),
        { type: "close" },
      ],
    }),
  });
  if (!response.ok) throw new Error("The counter did not answer.");
  const body = (await response.json()) as { results?: { type?: string }[] };
  if (body.results?.some((item) => item?.type === "error")) throw new Error("The counter did not answer.");
  return tablesFrom(body);
}

export async function writeHit(input: unknown): Promise<void> {
  if (!countingEnabled() || !input || typeof input !== "object") return;
  const row = input as { path?: unknown; source?: unknown; campaign?: unknown; screen?: unknown };
  const path = cleanPath(row.path);
  if (!path) return;
  try {
    await query([
      {
        sql: `insert into hits (day, path, source, campaign, screen, n) values (?, ?, ?, ?, ?, 1)
        on conflict (day, path, source, campaign, screen) do update set n = n + 1`,
        args: [concordDay(), path, cleanMark(row.source), cleanMark(row.campaign), cleanScreen(row.screen)],
      },
    ]);
  } catch {
    /* A missed tally is not a broken page. */
  }
}

export async function writeSearch(input: unknown): Promise<void> {
  if (!countingEnabled() || !input || typeof input !== "object") return;
  const row = input as { kind?: unknown; value?: unknown; source?: unknown };
  const search = acceptSearch(row.kind, row.value);
  if (!search) return;
  try {
    await query([
      {
        sql: `insert into searches (day, kind, value, source, n) values (?, ?, ?, ?, 1)
        on conflict (day, kind, value, source) do update set n = n + 1`,
        args: [concordDay(), search.kind, search.value, cleanMark(row.source)],
      },
    ]);
  } catch {
    /* A missed tally is not a broken page. */
  }
}

function numberAt(row: string[], index: number): number {
  const value = Number(row[index] || 0);
  return Number.isFinite(value) ? value : 0;
}

const empty = (since: string, error = ""): VisitReport => ({
  connected: false,
  error,
  since,
  visits: 0,
  phone: 0,
  desk: 0,
  campaigns: [],
  doors: [],
  bills: [],
  kinds: [],
  words: [],
});

export async function readVisits(): Promise<VisitReport> {
  const since = windowStart();
  if (!configured()) return empty(since);
  try {
    const [hitRows, searchRows] = await query([
      { sql: "select path, source, campaign, screen, sum(n) from hits where day >= ? group by path, source, campaign, screen", args: [since] },
      { sql: "select kind, value, source, sum(n) from searches where day >= ? group by kind, value, source", args: [since] },
    ]);
    const hits = (hitRows ?? []).map((row) => ({ path: row[0] || "", source: row[1] || "", campaign: row[2] || "", screen: row[3] || "", n: numberAt(row, 4) }));
    const searches = (searchRows ?? []).map((row) => ({ kind: row[0] || "", value: row[1] || "", source: row[2] || "", n: numberAt(row, 3) }));
    return reportFrom(hits, searches, since);
  } catch (error) {
    return { ...empty(since, error instanceof Error ? error.message : "The counter did not answer."), connected: true };
  }
}
