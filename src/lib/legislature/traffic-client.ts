import { recordHit, recordSearch } from "./api";
import { classifySearch, cleanMark, type ClassifiedSearch } from "./traffic";

const KEY = "concord-record-search";

type Lists = { counting: boolean; topics: string[]; towns: string[] };

let lists: Lists = { counting: false, topics: [], towns: [] };

export function configureTraffic(next: Lists) {
  lists = next;
}

function marks(): { source: string; campaign: string } {
  const params = new URLSearchParams(window.location.search);
  return { source: cleanMark(params.get("utm_source") ?? ""), campaign: cleanMark(params.get("utm_campaign") ?? "") };
}

export function rememberSearch(form: HTMLFormElement) {
  if (!lists.counting || typeof sessionStorage === "undefined") return;
  const query = new FormData(form).get("q");
  const classified = classifySearch(typeof query === "string" ? query : "", lists.topics, lists.towns);
  if (!classified) return;
  const pending = { ...classified, ...marks() };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(pending));
  } catch {
    /* The search still runs. The tally can miss this one. */
  }
}

export function sendVisit(path: string) {
  if (!lists.counting) return;
  const screen = window.matchMedia("(max-width: 640px)").matches ? "phone" : "desk";
  void recordHit({ data: { path, ...marks(), screen } }).catch(() => undefined);
  let pending: (ClassifiedSearch & { source?: string; campaign?: string }) | null = null;
  try {
    const raw = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    pending = raw ? (JSON.parse(raw) as ClassifiedSearch & { source?: string; campaign?: string }) : null;
  } catch {
    pending = null;
  }
  if (!pending?.kind) return;
  void recordSearch({ data: { kind: pending.kind, value: pending.value, source: pending.source ?? "" } }).catch(() => undefined);
}
