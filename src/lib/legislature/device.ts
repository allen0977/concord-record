import type { BillSearch } from "./types";

export const HOME_TOWN_KEY = "concord-record-home-town";
export const SEARCHED_TOWN_KEY = "concord-record-town";
export const FOCUS_KEY = "concord-record-focus";

export type Focus = { kind: "topic"; value: string } | { kind: "chamber"; value: "H" | "S" };

function storage(): Storage | null {
  if (typeof localStorage === "undefined") return null;
  return localStorage;
}

export function parseFocus(raw: string | null): Focus | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return null;
    const row = parsed as { kind?: unknown; value?: unknown };
    if (row.kind === "topic" && typeof row.value === "string" && row.value.trim()) {
      return { kind: "topic", value: row.value.trim() };
    }
    if (row.kind === "chamber" && (row.value === "H" || row.value === "S")) {
      return { kind: "chamber", value: row.value };
    }
    return null;
  } catch {
    return null;
  }
}

export function readHomeTown(): string {
  const saved = storage()?.getItem(HOME_TOWN_KEY) ?? "";
  return saved.trim();
}

export function writeHomeTown(town: string) {
  const box = storage();
  if (!box) return;
  const name = town.trim();
  if (!name) box.removeItem(HOME_TOWN_KEY);
  else box.setItem(HOME_TOWN_KEY, name);
}

export function readFocus(): Focus | null {
  return parseFocus(storage()?.getItem(FOCUS_KEY) ?? null);
}

export function writeFocus(focus: Focus | null) {
  const box = storage();
  if (!box) return;
  if (!focus) box.removeItem(FOCUS_KEY);
  else box.setItem(FOCUS_KEY, JSON.stringify(focus));
}

export function billsSearchFor(focus: Focus | null): BillSearch {
  const search: BillSearch = {
    q: "",
    topic: "",
    chamber: "",
    status: "",
    year: "current",
    committee: "",
    moving: "moving",
    sort: "recent",
    page: 1,
  };
  if (!focus) return search;
  if (focus.kind === "topic") return { ...search, topic: focus.value };
  return { ...search, chamber: focus.value };
}

export function focusLabel(focus: Focus): string {
  if (focus.kind === "topic") return focus.value;
  return focus.value === "H" ? "the House" : "the Senate";
}
