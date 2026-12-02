const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const GENERAL_LABEL: Record<string, string> = {
  "01": "In Legislative Services",
  "02": "In the House",
  "03": "In the Senate",
  "04": "Passed",
  "05": "Signed by the governor",
  "06": "Law without signature",
  "07": "Vetoed by the governor",
  "08": "Pocket veto",
  "09": "Veto overridden",
  "10": "Miscellaneous",
};

export function generalLabel(code: string, fallback: string): string {
  return GENERAL_LABEL[code] || fallback || "Status not listed";
}

export function formatWhen(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(iso);
  if (!match) return "";
  const year = match[1];
  const month = MONTHS[Number(match[2]) - 1] ?? match[2];
  const day = Number(match[3]);
  const date = `${month} ${day}, ${year}`;
  if (!match[4] || (match[4] === "00" && match[5] === "00")) return date;
  let hour = Number(match[4]);
  const ap = hour >= 12 ? "PM" : "AM";
  hour = hour % 12 || 12;
  return `${date} · ${hour}:${match[5]} ${ap}`;
}

export function formatRead(iso: string): string {
  const zoned = /(?:Z|[+-]\d{2}:?\d{2})$/.test(iso) ? iso : `${iso}Z`;
  const date = new Date(zoned);
  if (Number.isNaN(date.getTime())) return formatWhen(iso);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(date);
}

export function roomOnly(place: string): string {
  return place
    .replace(/\b\d{1,2}:\d{2}\s*(?:am|pm)\b/gi, "")
    .replace(/\s+,/g, ",")
    .replace(/,\s*,/g, ",")
    .replace(/^[\s,]+|[\s,]+$/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export function formatDay(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!match) return "Date not listed";
  const month = MONTHS[Number(match[2]) - 1] ?? match[2];
  return `${month} ${Number(match[3])}, ${match[1]}`;
}

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function addDays(isoDay: string, days: number): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoDay);
  if (!match) return isoDay;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  date.setUTCDate(date.getUTCDate() + days);
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function weekdayLabel(isoDay: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoDay);
  if (!match) return formatDay(isoDay);
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return `${WEEKDAYS[date.getUTCDay()]}, ${formatDay(isoDay)}`;
}

export function formatSpan(start: string, end: string): string {
  const startLabel = formatDay(start);
  const endLabel = formatDay(end);
  if (start.slice(0, 7) === end.slice(0, 7)) {
    return `${startLabel.replace(/, \d{4}$/, "")}–${endLabel.replace(/^[A-Za-z]+ /, "")}`;
  }
  if (start.slice(0, 4) === end.slice(0, 4)) {
    return `${startLabel.replace(/, \d{4}$/, "")}–${endLabel}`;
  }
  return `${startLabel} – ${endLabel}`;
}

export function chamberName(code: string): string {
  if (code === "H") return "House";
  if (code === "S") return "Senate";
  return "General Court";
}

export function kindLabel(kind: string): string {
  switch (kind) {
    case "hearing":
      return "Hearing";
    case "executive":
      return "Executive session";
    case "work":
      return "Work session";
    case "meeting":
      return "Meeting";
    case "conference":
      return "Committee of conference";
    case "standing":
      return "Standing committee";
    case "session":
      return "Session day";
    default:
      return "Meeting";
  }
}

export function todayInConcord(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
