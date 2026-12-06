export type WatchMark = { action: string; plain: string };

const KEY = "concord-record-watching";

export function moved(saved: WatchMark, current: WatchMark): boolean {
  return saved.action !== current.action || saved.plain !== current.plain;
}

export function readWatch(): Record<string, WatchMark> {
  if (typeof localStorage === "undefined") return {};
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "{}") as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    const marks: Record<string, WatchMark> = {};
    for (const [id, value] of Object.entries(parsed)) {
      if (!value || typeof value !== "object") continue;
      const mark = value as { action?: unknown; plain?: unknown };
      if (typeof mark.action !== "string" || typeof mark.plain !== "string") continue;
      marks[id] = { action: mark.action, plain: mark.plain };
    }
    return marks;
  } catch {
    return {};
  }
}

export function writeWatch(marks: Record<string, WatchMark>) {
  localStorage.setItem(KEY, JSON.stringify(marks));
}
