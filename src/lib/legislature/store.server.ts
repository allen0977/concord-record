import billsRaw from "../../data/legislature/bills.json?raw";
import docketsRaw from "../../data/legislature/dockets.json?raw";
import hearingsRaw from "../../data/legislature/hearings.json?raw";
import lookupsRaw from "../../data/legislature/lookups.json?raw";
import meetingsRaw from "../../data/legislature/meetings.json?raw";
import membersRaw from "../../data/legislature/members.json?raw";
import metaRaw from "../../data/legislature/meta.json?raw";
import readStatusRaw from "../../data/legislature/read-status.json?raw";
import rollcallsRaw from "../../data/legislature/rollcalls.json?raw";
import townsRaw from "../../data/legislature/towns.json?raw";
import rsaRaw from "../../data/legislature/rsa-chapters.json?raw";
import rsaNamesRaw from "../../data/legislature/rsa-names.json?raw";
import assignmentsRaw from "../../data/legislature/assignments.json?raw";
import { citizensCountUrl } from "./civic";
import { readBills, readDockets, readHearings, readLookups, readMeetings, readMembers, readMeta, readRollCalls, readTexts, readTowns } from "./corpus";
import { currentSession, keptSession } from "./session";
import { deskExit, deskExitLabel, deskKind, type DeskExit } from "./desk";
import { citesIn, statuteUrl } from "./statutes";
import { fiscalNote } from "./fiscal";
import { draftName, effectLine } from "./draft";
import { addDays, chamberName, formatDay, formatRead, formatSpan, formatWhen, generalLabel, kindLabel, roomOnly, todayInConcord, weekdayLabel } from "./format";
import { rollCalls, journalCite } from "./rollcall";
import { describeBill, hearingFactLabel, lifeLabel, readDocketLine } from "./plain";
import { partyMark, sponsorSide } from "./side";
import { formatPerson } from "./name";
import { countsDisagree, findTown } from "./votes";
import { memberMatches, memberTerms } from "./member-query";
import { committeePage } from "./committees";
import { textExcerpt } from "./text";
import { compareBills } from "./sort";
import type { Outcome } from "./plain";
import type {
  Bill,
  BillSearch,
  HearingSearch,
  Meeting,
} from "./types";

const bills = readBills(billsRaw);
const dockets = readDockets(docketsRaw);
const hearings = readHearings(hearingsRaw);
const meetings = readMeetings(meetingsRaw);
const members = readMembers(membersRaw);
const lookups = readLookups(lookupsRaw);
lookups.topics.sort((a, b) => a.localeCompare(b));
const meta = readMeta(metaRaw);
const textFiles = import.meta.glob("../../data/legislature/texts/*.json", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const texts = readTexts(
  JSON.stringify(
    Object.entries(textFiles).reduce<Record<string, unknown>>((merged, [path, raw]) => {
      const year = Number(path.match(/(\d{4})\.json$/)?.[1] ?? 0);
      if (!keptSession(year)) return merged;
      return { ...merged, ...JSON.parse(raw) };
    }, {}),
  ),
);
const rsaTitles = JSON.parse(rsaRaw) as Record<string, string>;
const rsaNames = JSON.parse(rsaNamesRaw) as Record<string, string>;
const readStatus = readStatusFile(readStatusRaw);
const assignments = readAssignments(assignmentsRaw);

function readAssignments(raw: string): Map<string, { seat: string; committees: { name: string; phone: string; code: string }[] }> {
  try {
    const parsed = JSON.parse(raw) as { people?: Record<string, { seat?: unknown; committees?: unknown }> };
    const people = new Map<string, { seat: string; committees: { name: string; phone: string; code: string }[] }>();
    for (const [id, row] of Object.entries(parsed.people ?? {})) {
      const committees = Array.isArray(row.committees)
        ? row.committees.flatMap((item) => {
            if (!item || typeof item !== "object") return [];
            const post = item as { name?: unknown; phone?: unknown; code?: unknown };
            if (typeof post.name !== "string" || !post.name) return [];
            return [{ name: post.name, phone: typeof post.phone === "string" ? post.phone : "", code: typeof post.code === "string" ? post.code : "" }];
          })
        : [];
      people.set(id, { seat: typeof row.seat === "string" ? row.seat : "", committees });
    }
    return people;
  } catch {
    return new Map();
  }
}

function readStatusFile(raw: string): { ok: boolean; error: string; lastSuccess: string } {
  try {
    const parsed = JSON.parse(raw) as { ok?: unknown; error?: unknown; lastSuccess?: unknown };
    if (typeof parsed.ok !== "boolean") return { ok: true, error: "", lastSuccess: "" };
    return {
      ok: parsed.ok,
      error: typeof parsed.error === "string" ? parsed.error : "",
      lastSuccess: typeof parsed.lastSuccess === "string" ? parsed.lastSuccess : "",
    };
  } catch {
    return { ok: true, error: "", lastSuccess: "" };
  }
}

const billsById = new Map(bills.map((bill) => [bill.id, bill]));
const billsCiting = new Map<string, string[]>();
for (const bill of bills) {
  if (!keptSession(bill.year)) continue;
  const body = texts[bill.id]?.text;
  if (!body) continue;
  for (const chapter of new Set(citesIn(body).map((cite) => cite.chapter))) {
    const listed = billsCiting.get(chapter);
    if (listed) listed.push(bill.id);
    else billsCiting.set(chapter, [bill.id]);
  }
}
const billIdByNumber = new Map<string, string>();
const ambiguousNumbers = new Set<string>();
for (const bill of bills) {
  if (!bill.numberKey) continue;
  const key = `${bill.year}|${bill.numberKey}`;
  if (billIdByNumber.has(key)) ambiguousNumbers.add(key);
  else billIdByNumber.set(key, bill.id);
}
const membersById = new Map(members.map((member) => [member.id, member]));
const noticeMates = new Map<string, string[]>();
{
  const seen = new Map<string, Set<string>>();
  for (const hearing of hearings) {
    if (!hearing.at) continue;
    const key = `${hearing.at}|${hearing.place}|${hearing.kind}`;
    const set = seen.get(key) ?? new Set<string>();
    set.add(hearing.billId);
    seen.set(key, set);
  }
  for (const [key, set] of seen) noticeMates.set(key, [...set]);
}
const membersByCommittee = new Map<string, string[]>();
for (const [id, assignment] of assignments) {
  for (const post of assignment.committees) {
    if (!post.code) continue;
    const key = post.code.toLowerCase();
    const list = membersByCommittee.get(key) ?? [];
    list.push(id);
    membersByCommittee.set(key, list);
  }
}
const rollcalls = readRollCalls(rollcallsRaw);
const townFile = readTowns(townsRaw);
const callById = new Map(rollcalls.calls.map((call) => [call.id, call]));
const callsByNumber = new Map<string, typeof rollcalls.calls>();
for (const call of rollcalls.calls) {
  if (!call.numberKey) continue;
  const key = `${call.id.slice(0, 4)}|${call.numberKey}`;
  const list = callsByNumber.get(key) ?? [];
  list.push(call);
  callsByNumber.set(key, list);
}
const ballotsByCall = new Map<string, { id: string; vote: string }[]>();
const ballotsByMember = new Map<string, { callId: string; vote: string }[]>();
for (const [callId, memberId, vote] of rollcalls.ballots) {
  const list = ballotsByCall.get(callId) ?? [];
  list.push({ id: memberId, vote });
  ballotsByCall.set(callId, list);
  const mine = ballotsByMember.get(memberId) ?? [];
  mine.push({ callId, vote });
  ballotsByMember.set(memberId, mine);
}
const committeeName = new Map(lookups.committees.map((item) => [item.code, item.name]));
const haystacks = new Map<string, string>();
const outcomes = new Map<string, Outcome>();

const PAGE = 20;

function committee(code: string): string {
  return committeeName.get(code) ?? "";
}

function committeeChamber(code: string): "House" | "Senate" | "" {
  const lead = code[0]?.toUpperCase();
  if (lead === "H") return "House";
  if (lead === "S") return "Senate";
  return "";
}

function votePerson(id: string) {
  const member = membersById.get(id);
  if (!member) return { id, name: "Not on the current roster", party: "", linked: false };
  return { id, name: formatPerson(member.name), party: partyMark(member.party), linked: true };
}

function namedVote(call: (typeof rollcalls.calls)[number]) {
  const groups = new Map<string, ReturnType<typeof votePerson>[]>();
  for (const ballot of ballotsByCall.get(call.id) ?? []) {
    const list = groups.get(ballot.vote) ?? [];
    list.push(votePerson(ballot.id));
    groups.set(ballot.vote, list);
  }
  for (const list of groups.values()) list.sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
  return {
    id: call.id,
    when: call.at ? formatWhen(call.at) : "",
    chamber: chamberName(call.chamber),
    motion: call.motion || "Recorded vote",
    question: call.question,
    yea: call.yea,
    nay: call.nay,
    namedYea: call.namedYea,
    namedNay: call.namedNay,
    disagree: countsDisagree(call),
    groups: [...groups.entries()].map(([vote, people]) => ({ vote, people })),
  };
}

function townPerson(person: { name: string; district: string; memberId: string; roster: string; phone?: string; email?: string; staff?: string; staffEmail?: string; place?: string }) {
  const member = person.memberId ? membersById.get(person.memberId) : undefined;
  const confirmed = person.roster === "matched" && Boolean(member);
  return {
    name: member ? formatPerson(member.name) : person.name,
    district: person.district,
    phone: person.phone ?? "",
    email: person.email ?? "",
    staff: person.staff ?? "",
    staffEmail: person.staffEmail ?? "",
    place: person.place ?? "",
    party: member ? partyMark(member.party) : "",
    memberId: confirmed ? person.memberId : "",
    roster: confirmed ? "matched" : person.roster,
  };
}

function townView(q: string) {
  const found = findTown(townFile.towns, q);
  if (!found) return null;
  const senator = found.senator ? townPerson(found.senator) : null;
  const representatives = found.representatives.map((person) => townPerson(person));
  const people = [senator, ...representatives].filter((person) => person !== null);
  return {
    town: found.town,
    url: found.url,
    error: found.error,
    read: formatRead(townFile.fetchedAt),
    senator,
    representatives,
    disagree: Boolean(found.error) || people.some((person) => person.roster !== "matched"),
    unread: Boolean(found.error) && !found.error.includes("did not name"),
  };
}

function memberVotes(id: string) {
  return (ballotsByMember.get(id) ?? [])
    .map((ballot) => {
      const call = callById.get(ballot.callId);
      if (!call) return null;
      const yearKey = `${call.id.slice(0, 4)}|${call.numberKey}`;
      const billId = call.numberKey && !ambiguousNumbers.has(yearKey) ? (billIdByNumber.get(yearKey) ?? "") : "";
      const bill = billId ? billsById.get(billId) : undefined;
      const outcome = bill ? outcomeFor(bill) : null;
      return {
        id: call.id,
        when: call.at ? formatWhen(call.at) : "",
        at: call.at,
        chamber: chamberName(call.chamber),
        number: call.number,
        billId,
        title: bill?.title || "",
        plain: outcome?.sentence || "",
        life: outcome ? lifeLabel(outcome.kind) : "",
        motion: call.motion || "Recorded vote",
        vote: ballot.vote,
      };
    })
    .filter((vote) => vote !== null)
    .sort((a, b) => b.at.localeCompare(a.at) || b.id.localeCompare(a.id));
}

function haystack(bill: Bill): string {
  const cached = haystacks.get(bill.id);
  if (cached) return cached;
  const text = [
    bill.number,
    bill.numberKey,
    bill.title,
    bill.subjectName,
    bill.lsrNo,
    bill.lsr,
    ...bill.topics,
    ...bill.sponsors.map((sponsor) => `${sponsor.name} ${sponsor.party}`),
    committee(bill.houseCommittee),
    committee(bill.senateCommittee),
    committee(bill.currentCommittee),
    ...(dockets[bill.id] ?? []).map((entry) => entry.text),
    texts[bill.id]?.text ?? "",
  ]
    .join(" ")
    .toLowerCase();
  haystacks.set(bill.id, text);
  return text;
}

function outcomeFor(bill: Bill): Outcome {
  const cached = outcomes.get(bill.id);
  if (cached) return cached;
  const outcome = describeBill(bill, dockets[bill.id] ?? []);
  outcomes.set(bill.id, outcome);
  return outcome;
}

function numberQuery(q: string): boolean {
  const compact = q.toLowerCase().replace(/[^a-z0-9]/g, "");
  return /^(?:hb|sb|hr|sr|hjr|sjr|hcr|scr|cacr|cac|lsr)\d{1,5}$/.test(compact) || /^\d{2,5}$/.test(compact);
}

function sponsorLead(bill: Bill): { leads: { name: string; party: string }[]; extra: number } {
  const named = bill.sponsors.filter((sponsor) => sponsor.name);
  const primes = named.filter((sponsor) => sponsor.prime);
  const lead = (primes.length ? primes : named.slice(0, 1)).slice(0, 2);
  return {
    leads: lead.map((sponsor) => ({ name: formatPerson(sponsor.name), party: partyMark(sponsor.party) })),
    extra: named.length - lead.length,
  };
}

function billHit(bill: Bill) {
  const outcome = outcomeFor(bill);
  return {
    id: bill.id,
    number: bill.number,
    title: bill.title || "Title is not in the current bill table",
    titled: bill.titled,
    year: bill.year,
    subjectName: bill.subjectName,
    status: generalLabel(bill.generalCode, bill.generalStatus),
    plain: outcome.sentence,
    life: lifeLabel(outcome.kind),
    origin: bill.origin,
    chamber: chamberName(bill.origin),
    topics: bill.topics,
    committee: committee(bill.currentCommittee) || committee(bill.houseCommittee) || committee(bill.senateCommittee),
    ...sponsorLead(bill),
    side: sponsorSide(bill.sponsors.map((sponsor) => sponsor.party)),
    lastAction: formatWhen(bill.lastAction),
  };
}

function liveYear(): number {
  return currentSession(bills.map((bill) => bill.year));
}

function matchesBill(bill: Bill, query: BillSearch, terms: string[], compact: string): boolean {
  if (query.year === "2025" && bill.year !== 2025) return false;
  if (query.year !== "all" && query.year !== "2025" && bill.year !== Number(query.year)) return false;
  if (query.topic && !bill.topics.includes(query.topic)) return false;
  if (query.chamber && bill.origin !== query.chamber) return false;
  if (query.status && bill.generalCode !== query.status) return false;
  if (query.committee) {
    const codes = [bill.houseCommittee, bill.senateCommittee, bill.currentCommittee];
    if (!codes.includes(query.committee)) return false;
  }
  const outcome = outcomeFor(bill);
  if (query.moving === "law" || query.moving === "waiting" || query.moving === "ended" || query.moving === "live") {
    const kind = outcome.kind;
    const hit =
      (query.moving === "law" && kind === "law") ||
      (query.moving === "ended" && kind === "dead") ||
      (query.moving === "waiting" && kind === "waiting") ||
      (query.moving === "live" && kind !== "law" && kind !== "dead" && kind !== "waiting");
    if (!hit) return false;
  } else if (query.moving !== "all" && !numberQuery(query.q) && !outcome.moving) return false;
  if (!terms.length && !compact) return true;
  const hay = haystack(bill);
  const termsHit = terms.every((term) => hay.includes(term));
  const numberHit = compact.length > 1 && bill.numberKey.toLowerCase().includes(compact);
  return termsHit || numberHit;
}

export function getMeta() {
  return {
    ...meta,
    readOk: readStatus.ok,
    readError: readStatus.error,
    lastSuccess: readStatus.lastSuccess,
  };
}

export function lookupTown(q: string) {
  return townView(q);
}

export function getHome() {
  const today = todayInConcord();
  const upcoming = meetings.filter((meeting) => !meeting.cancelled && meeting.start.slice(0, 10) >= today);
  const topicCounts = lookups.topics.map((topic) => ({
    name: topic,
    count: bills.filter((bill) => bill.year === liveYear() && bill.titled && bill.topics.includes(topic) && outcomeFor(bill).moving).length,
  }));
  const session = { year: liveYear(), law: 0, moving: 0, waiting: 0, ended: 0 };
  for (const bill of bills) {
    if (!bill.titled || bill.year !== session.year) continue;
    const kind = outcomeFor(bill).kind;
    if (kind === "law") session.law += 1;
    else if (kind === "dead") session.ended += 1;
    else if (kind === "waiting") session.waiting += 1;
    else session.moving += 1;
  }
  const recent = bills
    .filter((bill) => bill.titled)
    .slice()
    .sort((a, b) => (b.lastAction || "").localeCompare(a.lastAction || ""))
    .slice(0, 5)
    .map(billHit);
  const week = getWeek();
  return {
    meta,
    today,
    topicCounts,
    session,
    upcoming: upcoming.slice(0, 6).map(meetingCard),
    upcomingCount: upcoming.length,
    recent,
    desk: deskRecord().pending,
    week: { span: week.span, usingLatest: week.usingLatest },
  };
}

function meetingCard(meeting: Meeting) {
  const cleaned = meeting.title
    .replace(/={2,}[^=]+={2,}/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const [name, ...rest] = cleaned.split(" : ");
  const room =
    meeting.room && (meeting.room.length > 24 || /room/i.test(meeting.room))
      ? meeting.room
      : meeting.room
        ? `Room ${meeting.room}`
        : "";
  const place = [meeting.building, room].filter(Boolean).join(", ") || rest.join(", ").trim();
  return {
    id: meeting.id,
    title: name.trim() || cleaned,
    kind: kindLabel(meeting.kind),
    cancelled: meeting.cancelled,
    when: meeting.startLabel
      ? `${meeting.dateLabel || formatWhen(meeting.start).split(" · ")[0]} · ${meeting.startLabel}${meeting.endLabel ? `–${meeting.endLabel}` : ""}`
      : formatWhen(meeting.start),
    day: meeting.start.slice(0, 10),
    place,
    officialUrl: meeting.officialUrl,
    agenda: meeting.agenda,
    start: meeting.start,
    end: meeting.end,
  };
}

export function searchBills(query: BillSearch) {
  const year = query.year === "current" ? String(liveYear()) : query.year;
  const resolved = { ...query, year };
  const terms = resolved.q
    .toLowerCase()
    .split(/\s+/)
    .map((term) => term.trim())
    .filter(Boolean);
  const compact = query.q.toLowerCase().replace(/[^a-z0-9]/g, "");
  const matched = bills.filter((bill) => matchesBill(bill, resolved, terms, compact));
  matched.sort((a, b) => compareBills(a, b, resolved.sort === "number" ? "number" : "recent", compact));
  const pages = Math.max(1, Math.ceil(matched.length / PAGE));
  const page = Math.min(resolved.page, pages);
  const start = (page - 1) * PAGE;
  return {
    total: matched.length,
    page,
    pages,
    items: matched.slice(start, start + PAGE).map((bill) => {
      const hit = billHit(bill);
      const body = texts[bill.id]?.text ?? "";
      const surface = `${hit.title} ${hit.plain} ${hit.subjectName} ${hit.committee}`.toLowerCase();
      return { ...hit, excerpt: textExcerpt(body, terms, surface) };
    }),
    facets: facets(),
    desk: deskRecord().pending,
    year,
  };
}

function facets() {
  const statuses = new Map<string, string>();
  const committees = new Map<string, string>();
  for (const bill of bills) {
    if (bill.generalCode) statuses.set(bill.generalCode, generalLabel(bill.generalCode, bill.generalStatus));
    for (const code of [bill.houseCommittee, bill.senateCommittee, bill.currentCommittee]) {
      const name = committee(code);
      if (code && name) committees.set(code, name);
    }
  }
  return {
    topics: lookups.topics.slice().sort((a, b) => a.localeCompare(b)),
    statuses: [...statuses.entries()]
      .map(([code, name]) => ({ code, name }))
      .sort((a, b) => a.name.localeCompare(b.name)),
    committees: [...committees.entries()]
      .map(([code, name]) => ({ code, name, chamber: committeeChamber(code) }))
      .sort((a, b) => a.chamber.localeCompare(b.chamber) || a.name.localeCompare(b.name)),
    sessions: [...new Set(bills.map((bill) => bill.year).filter((year) => keptSession(year)))].sort((a, b) => b - a),
    docket: bills.some((bill) => bill.year === 2025),
  };
}

function statuteHits(billId: string, text: string) {
  const grouped = new Map<string, string[]>();
  for (const cite of citesIn(text)) {
    const sections = grouped.get(cite.chapter) ?? [];
    if (cite.section && !sections.includes(cite.section)) sections.push(cite.section);
    grouped.set(cite.chapter, sections);
  }
  const chapters = [...grouped.entries()];
  return {
    shown: chapters.slice(0, 8).map(([chapter, sections]) => ({
      chapter,
      name: rsaNames[chapter] ?? "",
      sections: sections.slice(0, 4),
      url: statuteUrl(chapter, rsaTitles[chapter] ?? ""),
      others: (billsCiting.get(chapter) ?? []).filter((id) => id !== billId).length,
    })),
    rest: Math.max(0, chapters.length - 8),
  };
}

const RECENT_DESK = 12;

function deskRecord() {
  const pending: { bill: (typeof bills)[number]; kind: "signature" | "veto"; at: string }[] = [];
  const left: { bill: (typeof bills)[number]; kind: DeskExit; at: string }[] = [];
  for (const bill of bills) {
    if (!bill.titled || !keptSession(bill.year)) continue;
    const lines = dockets[bill.id] ?? [];
    const state = deskKind(bill.generalCode, lines);
    if (state) {
      pending.push({ bill, kind: state.kind, at: state.at });
      continue;
    }
    const exit = deskExit(bill.generalCode, lines);
    if (exit) left.push({ bill, kind: exit.kind, at: exit.at || bill.lastAction });
  }
  pending.sort((a, b) => (b.bill.lastAction || "").localeCompare(a.bill.lastAction || "") || a.bill.number.localeCompare(b.bill.number));
  left.sort((a, b) => b.at.localeCompare(a.at) || a.bill.number.localeCompare(b.bill.number));
  const rows = pending.map(({ bill, kind, at }) => ({ ...billHit(bill), desk: kind, arrived: at ? formatWhen(at) : "" }));
  return {
    pending: pending.length,
    waiting: rows.filter((row) => row.desk === "signature"),
    vetoes: rows.filter((row) => row.desk === "veto"),
    recent: left.slice(0, RECENT_DESK).map(({ bill, kind, at }) => ({
      ...billHit(bill),
      left: at ? `${deskExitLabel(kind)} ${formatWhen(at)}` : deskExitLabel(kind),
    })),
  };
}

export function getDesk() {
  const record = deskRecord();
  return { waiting: record.waiting, vetoes: record.vetoes, recent: record.recent };
}

export function getStatute(chapter: string) {
  const key = decodeURIComponent(chapter).trim();
  const ids = billsCiting.get(key) ?? [];
  if (!ids.length && !rsaTitles[key]) return null;
  const listed = ids
    .map((id) => billsById.get(id))
    .filter((bill): bill is NonNullable<typeof bill> => Boolean(bill && bill.titled))
    .map(billHit)
    .sort((a, b) => a.number.localeCompare(b.number, undefined, { numeric: true }));
  return { chapter: key, name: rsaNames[key] ?? "", url: statuteUrl(key, rsaTitles[key] ?? ""), bills: listed };
}

export function getCommittee(code: string) {
  const key = decodeURIComponent(code).trim().toLowerCase();
  const found = lookups.committees.find((item) => item.code.toLowerCase() === key);
  if (!found) return null;
  const same = (value: string) => value.toLowerCase() === found.code.toLowerCase();
  const today = todayInConcord();
  const ahead = hearings.flatMap((hearing) => {
    const day = (hearing.at || "").slice(0, 10);
    if (!day || day < today) return [];
    const bill = billsById.get(hearing.billId);
    if (!bill || !same(bill.currentCommittee)) return [];
    return [
      {
        billId: bill.id,
        number: bill.number,
        title: bill.title || "Title is not in the current bill table",
        plain: outcomeFor(bill).sentence,
        topics: bill.topics.slice().sort((a, b) => a.localeCompare(b)),
        day,
        time: clock(hearing.at),
        start: hearing.at,
        place: roomOnly(hearing.place),
        note: attendNote(hearing.kind),
        side: sponsorSide(bill.sponsors.map((sponsor) => sponsor.party)),
        sort: hearing.at,
      },
    ];
  });
  ahead.sort((a, b) => a.sort.localeCompare(b.sort) || a.number.localeCompare(b.number));
  const here = bills
    .filter((bill) => {
      if (!bill.titled || bill.year !== liveYear() || !same(bill.currentCommittee)) return false;
      const kind = outcomeFor(bill).kind;
      return kind === "moving" || kind === "waiting";
    })
    .sort((a, b) => (b.lastAction || "").localeCompare(a.lastAction || "") || a.number.localeCompare(b.number))
    .map(billHit);
  const named = bills.filter(
    (bill) => bill.titled && bill.year === liveYear() && (same(bill.houseCommittee) || same(bill.senateCommittee) || same(bill.currentCommittee)),
  ).length;
  return {
    code: found.code,
    name: found.name,
    chamber: committeeChamber(found.code),
    officialUrl: committeePage(found.code),
    hearings: groupByDay(
      ahead.map(({ sort: _sort, ...item }) => item),
      "asc",
    ),
    bills: here,
    named,
    session: liveYear(),
    members: committeeMembers(found.code),
  };
}

export function getBill(id: string) {
  const bill = billsById.get(id);
  if (!bill) return null;
  const chronological = dockets[id] ?? [];
  const history = chronological.slice().reverse();
  const outcome = outcomeFor(bill);
  const today = todayInConcord();
  const related = hearings
    .filter((hearing) => hearing.billId === id)
    .slice()
    .sort((a, b) => (b.at || "").localeCompare(a.at || ""));
  return {
    id: bill.id,
    number: bill.number,
    title: bill.title || "Title is not in the current bill table",
    titled: bill.titled,
    year: bill.year,
    lsr: bill.lsr,
    lsrNo: bill.lsrNo,
    chamber: chamberName(bill.origin),
    subjectName: bill.subjectName,
    chapter: bill.chapter,
    status: generalLabel(bill.generalCode, bill.generalStatus),
    plain: outcome.sentence,
    life: lifeLabel(outcome.kind),
    houseStatus: bill.houseStatus,
    senateStatus: bill.senateStatus,
    houseCommittee: committee(bill.houseCommittee),
    houseCommitteeCode: bill.houseCommittee,
    houseCommitteeUrl: committeePage(bill.houseCommittee),
    senateCommittee: committee(bill.senateCommittee),
    senateCommitteeCode: bill.senateCommittee,
    senateCommitteeUrl: committeePage(bill.senateCommittee),
    currentCommittee: committee(bill.currentCommittee),
    topics: bill.topics,
    side: sponsorSide(bill.sponsors.map((sponsor) => sponsor.party)),
    sponsors: bill.sponsors.map((sponsor) => {
      const person = membersById.get(sponsor.id);
      const contact = person ? memberContact(sponsor.id) : { phone: "", staff: "", staffEmail: "" };
      return {
        id: sponsor.id,
        name: sponsor.name ? formatPerson(sponsor.name) : "Not on the current roster",
        party: partyMark(sponsor.party),
        email: person?.email ?? "",
        phone: contact.phone,
        staff: contact.staff,
        chamber: person ? chamberName(person.chamber) : "",
        district: person?.district ?? "",
        county: person?.county ?? "",
        prime: sponsor.prime,
        linked: Boolean(sponsor.name && person),
      };
    }),
    officialUrl: bill.officialUrl,
    action: bill.lastAction,
    citizensUrl: citizensCountUrl(bill.number, chronological, bill.year),
    hearingLabel: bill.nextHearing ? hearingFactLabel(bill.nextHearing, today) : "",
    nextHearing: bill.nextHearing ? formatWhen(bill.nextHearing) : "",
    nextHearingAt: bill.nextHearing && bill.nextHearing.slice(0, 10) >= today ? bill.nextHearing : "",
    nextPlace: bill.nextPlace,
    text: texts[bill.id]
      ? {
          label: texts[bill.id].label,
          url: texts[bill.id].url,
          text: texts[bill.id].text,
          clipped: texts[bill.id].clipped,
          fetchedAt: texts[bill.id].fetchedAt ?? "",
          draft: draftName(texts[bill.id].text, texts[bill.id].label),
          effect: effectLine(texts[bill.id].text, outcome.sentence),
          prior: texts[bill.id].prior ?? null,
        }
      : null,
    statutes: texts[bill.id] ? statuteHits(bill.id, texts[bill.id].text) : { shown: [], rest: 0 },
    fiscal: texts[bill.id] ? fiscalNote(texts[bill.id].text) : null,
    docket: history.map((entry) => ({
      when: formatWhen(entry.at),
      body: chamberName(entry.body),
      text: entry.text,
      reading: readDocketLine(entry.text, entry.body),
      journal: journalCite(entry.body, entry.text),
    })),
    rollCalls: rollCalls(history),
    namedVotes: (callsByNumber.get(`${bill.year}|${bill.numberKey}`) ?? []).map(namedVote).sort((a, b) => b.id.localeCompare(a.id)),
    hearings: related.map((hearing) => {
      const company = alsoOnNotice(hearing);
      return {
        when: hearing.at ? formatWhen(hearing.at) : "Date not parsed",
        start: hearing.at && hearing.at.slice(0, 10) >= today ? hearing.at : "",
        kind: kindLabel(hearing.kind),
        place: roomOnly(hearing.place) || hearing.place,
        detail: hearing.detail,
        source: hearing.source,
        also: company.also,
        alsoMore: company.alsoMore,
      };
    }),
  };
}

export function getSchedule() {
  const today = todayInConcord();
  const cards = meetings.map(meetingCard);
  return {
    meta,
    today,
    upcoming: cards.filter((meeting) => !meeting.cancelled && meeting.day >= today),
    earlier: cards.filter((meeting) => meeting.cancelled || meeting.day < today),
  };
}

export function searchHearings(query: HearingSearch) {
  const terms = query.q
    .toLowerCase()
    .split(/\s+/)
    .map((term) => term.trim())
    .filter(Boolean);
  const base = hearings.filter((hearing) => {
    const bill = billsById.get(hearing.billId);
    if (!bill) return false;
    if (query.topic && !bill.topics.includes(query.topic)) return false;
    if (!terms.length) return true;
    const hay = `${bill.number} ${bill.title} ${hearing.detail} ${hearing.place} ${hearing.kind}`.toLowerCase();
    return terms.every((term) => hay.includes(term));
  });
  const matched = query.kind ? base.filter((hearing) => hearing.kind === query.kind) : base;
  matched.sort((a, b) => (b.at || "").localeCompare(a.at || ""));
  const pages = Math.max(1, Math.ceil(matched.length / PAGE));
  const page = Math.min(query.page, pages);
  const start = (page - 1) * PAGE;
  const kinds = { hearing: 0, executive: 0, work: 0 };
  for (const hearing of base) {
    if (hearing.kind === "hearing" || hearing.kind === "executive" || hearing.kind === "work") kinds[hearing.kind] += 1;
  }
  return {
    total: matched.length,
    page,
    pages,
    topics: lookups.topics.slice().sort((a, b) => a.localeCompare(b)),
    kinds,
    items: matched.slice(start, start + PAGE).map((hearing) => {
      const bill = billsById.get(hearing.billId)!;
      return {
        billId: bill.id,
        number: bill.number,
        title: bill.title || "Title is not in the current bill table",
        when: hearing.at ? formatWhen(hearing.at) : "Date not parsed",
        kind: kindLabel(hearing.kind),
        place: roomOnly(hearing.place),
        side: sponsorSide(bill.sponsors.map((sponsor) => sponsor.party)),
        topics: bill.topics.slice().sort((a, b) => a.localeCompare(b)),
      };
    }),
  };
}

export function searchMembers(query: { q: string; chamber: string; county: string; party: string; page: number }) {
  const terms = memberTerms(query.q);
  const county = query.county.toLowerCase();
  const matched = members.filter((member) => {
    if (query.chamber && member.chamber !== query.chamber) return false;
    if (query.party && partyMark(member.party) !== query.party) return false;
    if (county && member.county.toLowerCase() !== county) return false;
    return memberMatches(member, terms, formatPerson(member.name));
  });
  matched.sort(
    (a, b) => a.last.localeCompare(b.last, "en", { sensitivity: "base" }) || a.name.localeCompare(b.name, "en", { sensitivity: "base" }),
  );
  const pages = Math.max(1, Math.ceil(matched.length / PAGE));
  const page = Math.min(query.page, pages);
  const start = (page - 1) * PAGE;
  return {
    total: matched.length,
    page,
    pages,
    facets: {
      counties: [...new Set(members.map((member) => member.county).filter(Boolean))].sort((a, b) => a.localeCompare(b)),
    },
    items: matched.slice(start, start + PAGE).map((member) => ({
      id: member.id,
      name: formatPerson(member.name),
      chamber: chamberName(member.chamber),
      party: partyMark(member.party),
      county: member.county,
      district: member.district,
      city: member.city,
      billCount: member.billCount,
    })),
    town: townView(query.q),
    body: {
      house: partyTally("H"),
      senate: partyTally("S"),
    },
  };
}

function partyTally(chamber: "H" | "S") {
  const tally = { r: 0, d: 0, i: 0 };
  for (const member of members) {
    if (member.chamber !== chamber) continue;
    const code = partyMark(member.party);
    if (code === "R") tally.r += 1;
    else if (code === "D") tally.d += 1;
    else if (code === "I") tally.i += 1;
  }
  return tally;
}

function alsoOnNotice(hearing: { at: string; place: string; kind: string; billId: string }) {
  const ids = noticeMates.get(`${hearing.at}|${hearing.place}|${hearing.kind}`) ?? [];
  const others = [];
  for (const id of ids) {
    if (id === hearing.billId) continue;
    const bill = billsById.get(id);
    if (!bill?.number) continue;
    others.push({ id, number: bill.number, title: bill.title || "" });
  }
  others.sort((a, b) => a.number.localeCompare(b.number, undefined, { numeric: true }));
  return { also: others.slice(0, 6), alsoMore: Math.max(0, others.length - 6) };
}

function committeeMembers(code: string) {
  const ids = membersByCommittee.get(code.toLowerCase()) ?? [];
  return ids
    .map((id) => membersById.get(id))
    .filter((member): member is NonNullable<typeof member> => Boolean(member))
    .sort((a, b) => a.last.localeCompare(b.last, "en", { sensitivity: "base" }) || a.name.localeCompare(b.name, "en", { sensitivity: "base" }))
    .map((member) => ({
      id: member.id,
      name: formatPerson(member.name),
      party: partyMark(member.party),
      district: member.district,
    }));
}

function memberContact(id: string) {
  let phone = "";
  let staff = "";
  let staffEmail = "";
  for (const town of townFile.towns) {
    const people = [town.senator, ...town.representatives].filter((person) => person !== null);
    for (const person of people) {
      if (person.memberId !== id || person.roster !== "matched") continue;
      if (!phone && person.phone) phone = person.phone;
      if (!staff && person.staff) staff = person.staff;
      if (!staffEmail && person.staffEmail) staffEmail = person.staffEmail;
    }
  }
  return { phone, staff, staffEmail };
}

export function preferenceChoices() {
  const towns = [...new Set(townFile.towns.map((town) => town.town))].sort((a, b) => a.localeCompare(b));
  return { towns, topics: lookups.topics.slice().sort((a, b) => a.localeCompare(b)) };
}

export function getMember(id: string) {
  const member = membersById.get(id);
  if (!member) return null;
  const contact = memberContact(id);
  const linked = member.bills
    .map((item) => {
      const bill = billsById.get(item.billId);
      if (!bill) return null;
      return { ...billHit(bill), prime: item.prime };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);
  const code = partyMark(member.party);
  return {
    id: member.id,
    name: formatPerson(member.name),
    chamber: chamberName(member.chamber),
    party: code === "R" ? "Republican" : code === "D" ? "Democrat" : code === "I" ? "Independent" : member.party,
    partyCode: code,
    county: member.county,
    district: member.district,
    city: member.city,
    email: member.email,
    phone: contact.phone,
    staff: contact.staff,
    staffEmail: contact.staffEmail,
    seat: assignments.get(member.id)?.seat ?? "",
    committees: assignments.get(member.id)?.committees ?? [],
    bills: linked,
    votes: memberVotes(id),
  };
}

function clock(iso: string): string {
  const parts = formatWhen(iso).split(" · ");
  return parts.length > 1 ? parts[1] : "";
}

function attendNote(kind: string): string {
  if (kind === "hearing") return "Public hearing. You can sign up to speak.";
  if (kind === "executive") return "Executive session. The committee votes. You can watch.";
  if (kind === "work") return "Work session. The committee talks through the bill. This is not the public hearing.";
  if (kind === "conference") return "Conference committee. The two chambers try to agree on one text.";
  return "Listed meeting. Check the notice for whether the public may speak.";
}

function groupByDay<T extends { day: string }>(items: T[], direction: "asc" | "desc") {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const list = groups.get(item.day) ?? [];
    list.push(item);
    groups.set(item.day, list);
  }
  return [...groups.entries()]
    .sort((a, b) => (direction === "asc" ? a[0].localeCompare(b[0]) : b[0].localeCompare(a[0])))
    .map(([day, grouped]) => ({ day, label: weekdayLabel(day), items: grouped }));
}

export function watchedBills(ids: string[]) {
  return ids.slice(0, 40).map((id) => {
    const bill = billsById.get(id);
    if (!bill) return { id, missing: true as const };
    const outcome = outcomeFor(bill);
    return {
      id,
      missing: false as const,
      number: bill.number,
      title: bill.title || "Title is not in the current bill table",
      plain: outcome.sentence,
      life: lifeLabel(outcome.kind),
      action: bill.lastAction,
      when: formatWhen(bill.lastAction),
    };
  });
}

export function getUpcoming() {
  const today = todayInConcord();
  let newest = "";
  const upcoming = hearings.flatMap((hearing) => {
    const day = (hearing.at || "").slice(0, 10);
    if (day > newest) newest = day;
    if (!day || day < today) return [];
    const bill = billsById.get(hearing.billId);
    if (!bill) return [];
    const outcome = outcomeFor(bill);
    return [
      {
        billId: bill.id,
        number: bill.number,
        title: bill.title || "Title is not in the current bill table",
        plain: outcome.sentence,
        topics: bill.topics.slice().sort((a, b) => a.localeCompare(b)),
        day,
        time: clock(hearing.at),
        start: hearing.at,
        place: roomOnly(hearing.place),
        note: attendNote(hearing.kind),
        side: sponsorSide(bill.sponsors.map((sponsor) => sponsor.party)),
        speak: hearing.kind === "hearing",
        sort: `${hearing.kind === "hearing" ? "0" : hearing.kind === "work" ? "1" : "2"}-${hearing.at}`,
      },
    ];
  });
  upcoming.sort((a, b) => a.sort.localeCompare(b.sort));
  const calendar = meetings
    .filter((meeting) => !meeting.cancelled && meeting.start.slice(0, 10) >= today)
    .sort((a, b) => a.start.localeCompare(b.start))
    .map((meeting) => ({
      ...meetingCard(meeting),
      day: meeting.start.slice(0, 10),
      time: meeting.startLabel
        ? `${meeting.startLabel}${meeting.endLabel ? `–${meeting.endLabel}` : ""}`
        : clock(meeting.start),
    }));
  return {
    today,
    newestHearing: newest ? formatDay(newest) : "",
    days: groupByDay(
      upcoming.map(({ sort: _sort, ...item }) => item),
      "asc",
    ),
    calendar: groupByDay(calendar, "asc"),
  };
}

export function getWeek() {
  const today = todayInConcord();
  let newest = "";
  for (const bill of bills) {
    const day = (bill.lastAction || "").slice(0, 10);
    if (day > newest) newest = day;
  }
  const calendarStart = addDays(today, -6);
  const usingLatest = !newest || newest < calendarStart;
  const end = usingLatest && newest ? newest : today;
  const start = addDays(end, -6);
  const ended: ReturnType<typeof weekHit>[] = [];
  const moved: ReturnType<typeof weekHit>[] = [];
  let signedCount = 0;
  let stoppedCount = 0;
  for (const bill of bills) {
    const day = (bill.lastAction || "").slice(0, 10);
    if (!day || day < start || day > end) continue;
    const outcome = outcomeFor(bill);
    const hit = weekHit(bill, day);
    if (outcome.kind === "law") {
      ended.push(hit);
      signedCount += 1;
    } else if (outcome.kind === "dead") {
      ended.push(hit);
      stoppedCount += 1;
    } else moved.push(hit);
  }
  ended.sort((a, b) => b.day.localeCompare(a.day) || a.number.localeCompare(b.number));
  moved.sort((a, b) => b.day.localeCompare(a.day) || a.number.localeCompare(b.number));
  return {
    today,
    start,
    end,
    span: formatSpan(start, end),
    usingLatest,
    newestAction: newest ? formatDay(newest) : "",
    ended: groupByDay(ended, "desc"),
    moved: groupByDay(moved, "desc"),
    endedCount: ended.length,
    signedCount,
    stoppedCount,
    movedCount: moved.length,
  };
}

function weekHit(bill: Bill, day: string) {
  return { ...billHit(bill), day };
}
