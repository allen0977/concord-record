import type { Bill, DocketEntry, Hearing, Lookups, Meeting, Member, Meta, RollCallFile, TownsFile } from "./types";
import type { BillText } from "./text";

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

export function readTexts(raw: string): Record<string, BillText> {
  const parsed = parse(raw, "texts.json");
  if (!isRecord(parsed)) throw new CorpusError("texts.json must be an object.");
  for (const [id, row] of Object.entries(parsed)) {
    if (!isRecord(row)) throw new CorpusError(`texts.json ${id} is not an object.`);
    textField(row, "url", id);
    textField(row, "text", id);
    stringField(row, "label", id);
    if (typeof row.clipped !== "boolean") row.clipped = false;
    if (row.prior !== undefined) {
      if (!isRecord(row.prior)) throw new CorpusError(`texts.json ${id} prior is not an object.`);
      stringField(row.prior, "label", id);
      textField(row.prior, "text", id);
      stringField(row.prior, "at", id);
    }
  }
  return parsed as Record<string, BillText>;
}

const ROSTER_NOTES = new Set(["matched", "missing", "ambiguous"]);

function readTownPerson(row: Record<string, unknown>, where: string, senator: boolean): void {
  textField(row, "name", where);
  stringField(row, "district", where);
  stringField(row, "memberId", where);
  if (!ROSTER_NOTES.has(String(row.roster))) throw new CorpusError(`${where} has a bad roster note.`);
  if (senator) {
    for (const key of ["phone", "email", "staff", "staffEmail"]) stringField(row, key, where);
  } else {
    stringField(row, "place", where);
  }
}

export function readTowns(raw: string): TownsFile {
  const parsed = parse(raw, "towns.json");
  if (!isRecord(parsed) || !Array.isArray(parsed.towns)) throw new CorpusError("towns.json must list towns.");
  textField(parsed, "fetchedAt", "towns.json");
  const seen = new Set<string>();
  parsed.towns.forEach((row, index) => {
    if (!isRecord(row)) throw new CorpusError(`towns.json item ${index} is not an object.`);
    textField(row, "town", `towns.json item ${index}`);
    const town = row.town as string;
    if (seen.has(town.toLowerCase())) throw new CorpusError(`towns.json repeats ${town}.`);
    seen.add(town.toLowerCase());
    stringField(row, "url", town);
    stringField(row, "error", town);
    if (row.senator !== null) {
      if (!isRecord(row.senator)) throw new CorpusError(`${town} senator is not an object.`);
      readTownPerson(row.senator, `${town} senator`, true);
    }
    if (!Array.isArray(row.representatives)) throw new CorpusError(`${town} is missing representatives.`);
    row.representatives.forEach((rep, repIndex) => {
      if (!isRecord(rep)) throw new CorpusError(`${town} representative ${repIndex} is not an object.`);
      readTownPerson(rep, `${town} representative ${repIndex}`, false);
    });
  });
  return parsed as TownsFile;
}

const VOTE_WORDS = new Set(["Yea", "Nay", "Not Voting/Excused", "Not Voting/Not Excused", "Presiding"]);

export function readRollCalls(raw: string): RollCallFile {
  const parsed = parse(raw, "rollcalls.json");
  if (!isRecord(parsed) || !Array.isArray(parsed.calls) || !Array.isArray(parsed.ballots)) {
    throw new CorpusError("rollcalls.json must have calls and ballots.");
  }
  textField(parsed, "fetchedAt", "rollcalls.json");
  const ids = new Set<string>();
  parsed.calls.forEach((row, index) => {
    if (!isRecord(row)) throw new CorpusError(`rollcalls.json call ${index} is not an object.`);
    textField(row, "id", `rollcalls.json call ${index}`);
    const id = row.id as string;
    if (ids.has(id)) throw new CorpusError(`rollcalls.json repeats ${id}.`);
    ids.add(id);
    for (const key of ["at", "chamber", "number", "numberKey", "motion", "question"]) stringField(row, key, id);
    for (const key of ["yea", "nay", "excused", "other", "namedYea", "namedNay"]) {
      if (typeof row[key] !== "number") throw new CorpusError(`${id} is missing ${key}.`);
    }
  });
  parsed.ballots.forEach((row, index) => {
    if (!Array.isArray(row) || row.length !== 3 || row.some((part) => typeof part !== "string")) {
      throw new CorpusError(`rollcalls.json ballot ${index} is not a triple.`);
    }
    if (!ids.has(row[0])) throw new CorpusError(`rollcalls.json ballot ${index} names an unknown roll call.`);
    if (!VOTE_WORDS.has(row[2])) throw new CorpusError(`rollcalls.json ballot ${index} has a bad vote.`);
  });
  return parsed as RollCallFile;
}

