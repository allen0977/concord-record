import type { Bill, DocketEntry, Hearing, Lookups, Meeting, Member, Meta } from "./types";

export class CorpusError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CorpusError";
  }
}

function parse(raw: string, file: string): unknown {
  try {
    return JSON.parse(raw);
  } catch (error) {
    const detail = error instanceof Error ? error.message : "parse failed";
    throw new CorpusError(`${file} is not valid JSON. ${detail}`);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function stringField(row: Record<string, unknown>, key: string, where: string): void {
  if (typeof row[key] !== "string") throw new CorpusError(`${where} is missing ${key}.`);
}

function textField(row: Record<string, unknown>, key: string, where: string): void {
  const value = row[key];
  if (typeof value !== "string" || value.length === 0) throw new CorpusError(`${where} is missing ${key}.`);
}

export function readBills(raw: string): Bill[] {
  const parsed = parse(raw, "bills.json");
  if (!Array.isArray(parsed)) throw new CorpusError("bills.json must be a list.");
  const seen = new Set<string>();
  return parsed.map((row, index) => {
    if (!isRecord(row)) throw new CorpusError(`bills.json item ${index} is not an object.`);
    textField(row, "id", `bills.json item ${index}`);
    const id = row.id as string;
    if (seen.has(id)) throw new CorpusError(`bills.json repeats ${id}.`);
    seen.add(id);
    textField(row, "number", `bill ${id}`);
    if (typeof row.year !== "number") throw new CorpusError(`bill ${id} is missing year.`);
    if (!Array.isArray(row.sponsors) || !Array.isArray(row.topics)) {
      throw new CorpusError(`bill ${id} is missing sponsors or topics.`);
    }
    for (const key of ["origin", "generalCode", "title", "officialUrl", "houseStatus", "senateStatus", "chapter"]) {
      stringField(row, key, `bill ${id}`);
    }
    return row as Bill;
  });
}

export function readDockets(raw: string): Record<string, DocketEntry[]> {
  const parsed = parse(raw, "dockets.json");
  if (!isRecord(parsed)) throw new CorpusError("dockets.json must be an object keyed by bill id.");
  const dockets: Record<string, DocketEntry[]> = {};
  for (const [id, rows] of Object.entries(parsed)) {
    if (!Array.isArray(rows)) throw new CorpusError(`docket ${id} is not a list.`);
    rows.forEach((row, index) => {
      if (!isRecord(row)) throw new CorpusError(`docket ${id} line ${index} is not an object.`);
      for (const key of ["at", "body", "text"]) stringField(row, key, `docket ${id} line ${index}`);
    });
    dockets[id] = rows as DocketEntry[];
  }
  return dockets;
}

export function readHearings(raw: string): Hearing[] {
  const parsed = parse(raw, "hearings.json");
  if (!Array.isArray(parsed)) throw new CorpusError("hearings.json must be a list.");
  return parsed.map((row, index) => {
    if (!isRecord(row)) throw new CorpusError(`hearings.json item ${index} is not an object.`);
    for (const key of ["billId", "at", "kind"]) stringField(row, key, `hearings.json item ${index}`);
    return row as Hearing;
  });
}

export function readMeetings(raw: string): Meeting[] {
  const parsed = parse(raw, "meetings.json");
  if (!Array.isArray(parsed)) throw new CorpusError("meetings.json must be a list.");
  return parsed.map((row, index) => {
    if (!isRecord(row)) throw new CorpusError(`meetings.json item ${index} is not an object.`);
    textField(row, "id", `meetings.json item ${index}`);
    for (const key of ["title", "officialUrl"]) stringField(row, key, `meeting ${row.id as string}`);
    return row as Meeting;
  });
}

export function readMembers(raw: string): Member[] {
  const parsed = parse(raw, "members.json");
  if (!Array.isArray(parsed)) throw new CorpusError("members.json must be a list.");
  const seen = new Set<string>();
  return parsed.map((row, index) => {
    if (!isRecord(row)) throw new CorpusError(`members.json item ${index} is not an object.`);
    textField(row, "id", `members.json item ${index}`);
    const id = row.id as string;
    if (seen.has(id)) throw new CorpusError(`members.json repeats ${id}.`);
    seen.add(id);
    stringField(row, "name", `member ${id}`);
    if (!Array.isArray(row.bills)) throw new CorpusError(`member ${id} is missing bills.`);
    return row as Member;
  });
}

export function readLookups(raw: string): Lookups {
  const parsed = parse(raw, "lookups.json");
  if (!isRecord(parsed)) throw new CorpusError("lookups.json must be an object.");
  if (!Array.isArray(parsed.topics) || parsed.topics.some((topic) => typeof topic !== "string")) {
    throw new CorpusError("lookups.json topics must be a list of strings.");
  }
  if (!Array.isArray(parsed.committees)) throw new CorpusError("lookups.json is missing committees.");
  parsed.committees.forEach((row, index) => {
    if (!isRecord(row)) throw new CorpusError(`lookups.json committee ${index} is not an object.`);
    textField(row, "code", `lookups.json committee ${index}`);
    stringField(row, "name", `lookups.json committee ${row.code as string}`);
  });
  return parsed as Lookups;
}

export function readMeta(raw: string): Meta {
  const parsed = parse(raw, "meta.json");
  if (!isRecord(parsed)) throw new CorpusError("meta.json must be an object.");
  textField(parsed, "generatedAt", "meta.json");
  return parsed as Meta;
}
