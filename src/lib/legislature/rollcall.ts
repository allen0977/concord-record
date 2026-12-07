const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export type RollCall = {
  chamber: "House" | "Senate";
  yeas: number;
  nays: number;
  motion: string;
  result: string;
  when: string;
  journal: string;
  url: string;
};

export function rollCalls(entries: { body: string; text: string }[]): RollCall[] {
  const found: RollCall[] = [];
  for (const entry of entries) {
    const call = oneRollCall(entry.body, entry.text);
    if (call) found.push(call);
  }
  return found;
}

function oneRollCall(body: string, text: string): RollCall | null {
  if (/\(Vote\s+\d+\s*[-–]\s*\d+\s*;\s*RC\)/i.test(text) || /Vote\s+\d+\s*[-–]\s*\d+\s*;\s*RC/i.test(text)) return null;
  const house = /RC\s+(\d+)\s*[-–]\s*(\d+)\s+(\d{2})\/(\d{2})\/(\d{4})\s+HJ\s+(\d+)/i.exec(text);
  const senate = /RC\s+(\d+)\s*Y\s*[-–]\s*(\d+)\s*N/i.exec(text);
  const senateDate = /(\d{2})\/(\d{2})\/(\d{4})/.exec(text);
  const senateJournal = /SJ\s+(\d+)/i.exec(text);
  if (house) {
    return finish("House", house[1], house[2], house[3], house[4], house[5], house[6], text);
  }
  if (senate && senateDate && senateJournal && body !== "H") {
    return finish("Senate", senate[1], senate[2], senateDate[1], senateDate[2], senateDate[3], senateJournal[1], text);
  }
  return null;
}

function journalFile(chamber: "House" | "Senate", month: string, day: string, year: string, journal: string) {
  const journalNumber = journal.padStart(2, "0");
  const monthName = MONTHS[Number(month) - 1] ?? month;
  const dayNumber = String(Number(day));
  const stem = chamber === "House" ? "house" : "senate";
  const file = chamber === "House" ? "HJ" : "SJ";
  const ext = chamber === "House" ? "PDF" : "pdf";
  return {
    journal: `${chamber} Journal ${Number(journal)}`,
    url: `https://gc.nh.gov/${stem}/calendars_journals/Journals/${year}/${file}%20${journalNumber}%20${monthName}%20${dayNumber},%20${year}.${ext}`,
  };
}

function finish(
  chamber: "House" | "Senate",
  yeas: string,
  nays: string,
  month: string,
  day: string,
  year: string,
  journal: string,
  text: string,
): RollCall {
  const motion = text.split(/\bRC\b/i)[0].replace(/\b(MA|MF)\b/g, "").replace(/[:,\s]+$/g, "").replace(/\s+/g, " ").trim();
  const adopted = /\bMA\b/.test(text);
  const failed = /\bMF\b/.test(text);
  const file = journalFile(chamber, month, day, year, journal);
  return {
    chamber,
    yeas: Number(yeas),
    nays: Number(nays),
    motion: motion || "Recorded vote",
    result: adopted ? "Adopted" : failed ? "Failed" : "",
    when: `${MONTHS[Number(month) - 1] ?? month} ${Number(day)}, ${year}`,
    journal: file.journal,
    url: file.url,
  };
}

function findCite(text: string, mark: "HJ" | "SJ") {
  const found = new RegExp(`(\\d{2})\\/(\\d{2})\\/(\\d{4})\\s*[,;]?\\s*${mark}\\s+(\\d+)`, "i").exec(text);
  if (!found) return null;
  return { month: found[1], day: found[2], year: found[3], journal: found[4], mark };
}

/** A docket line that names a journal, whether or not the vote was a roll call. */
export function journalCite(body: string, text: string): { journal: string; url: string } | null {
  const house = findCite(text, "HJ");
  const senate = findCite(text, "SJ");
  const pick = body === "S" ? (senate ?? house) : (house ?? senate);
  if (!pick) return null;
  return journalFile(pick.mark === "SJ" ? "Senate" : "House", pick.month, pick.day, pick.year, pick.journal);
}
