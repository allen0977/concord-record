const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export type BillFacts = {
  origin: string;
  generalCode: string;
  houseStatus: string;
  senateStatus: string;
  chapter: string;
};

export type PlainKind = "open" | "moving" | "waiting" | "law" | "dead";

export type Outcome = {
  sentence: string;
  moving: boolean;
  kind: PlainKind;
};

const LAW = new Set(["05", "06", "09"]);

function tidy(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function chamber(code: string, origin: string): string {
  if (code === "H") return "House";
  if (code === "S") return "Senate";
  if (origin === "H") return "House";
  if (origin === "S") return "Senate";
  return "chamber";
}

function prettyDate(value: string): string {
  const match = /(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(value);
  if (!match) return "";
  const month = MONTHS[Number(match[1]) - 1];
  if (!month) return "";
  return `${month} ${Number(match[2])}, ${match[3]}`;
}

function chapterOf(value: string): string {
  return /chapter\s+(\d+)/i.exec(value)?.[1] ?? "";
}

function effectiveOf(value: string): string {
  const match = /eff(?:ective)?\.?\s*(\d{1,2}\/\d{1,2}\/\d{4})/i.exec(value);
  return match ? prettyDate(match[1]) : "";
}

function joinSentences(parts: string[]): string {
  return parts.filter(Boolean).join(" ");
}

function isPending(text: string): boolean {
  return /^pending motion\b/i.test(text);
}

function isMinority(text: string): boolean {
  return /^minority committee report\b/i.test(text);
}

function isCommitteeReport(text: string): boolean {
  return /^(majority )?committee report\b/i.test(text) || /^committee report:/i.test(text);
}

function motionPassed(text: string): boolean {
  return /\bma\b/i.test(text);
}

export function lifeLabel(kind: PlainKind): string {
  if (kind === "law") return "Became law";
  if (kind === "dead") return "Ended";
  if (kind === "waiting") return "Waiting";
  return "Still moving";
}

export function describeBill(bill: BillFacts, entries: { body: string; text: string }[]): Outcome {
  let rank = 0;
  let sentence = "No final action is recorded yet.";
  let moving = true;
  let kind: PlainKind = "open";

  const put = (nextRank: number, nextSentence: string, nextMoving: boolean, nextKind: PlainKind) => {
    if (nextRank < rank) return;
    rank = nextRank;
    sentence = nextSentence;
    moving = nextMoving;
    kind = nextKind;
  };

  for (const entry of entries) {
    const text = tidy(entry.text);
    const low = text.toLowerCase();
    if (!text) continue;
    const body = chamber(entry.body, bill.origin);
    const chapter = chapterOf(text) || bill.chapter;
    const effect = effectiveOf(text);
    const when = prettyDate(text);
    const pending = isPending(text);
    const minority = isMinority(text);
    const report = isCommitteeReport(text);
    const passed = motionPassed(text);

    if (/veto sustained/.test(low)) {
      put(100, "Vetoed, and the veto was sustained.", false, "dead");
      continue;
    }
    if (/veto overridden/.test(low) || (/notwithstanding the governor/.test(low) && /become law/.test(low) && !/lacking/.test(low))) {
      put(100, "The veto was overridden. It is law.", false, "law");
      continue;
    }
    if (/signed by (the )?governor/.test(low)) {
      put(
        100,
        joinSentences([
          chapter ? `Signed into law as Chapter ${chapter}.` : "Signed into law.",
          effect ? `It takes effect ${effect}.` : "",
        ]),
        false,
        "law",
      );
      continue;
    }
    if (/law without signature|without the signature of the governor/.test(low)) {
      put(
        100,
        joinSentences([
          chapter
            ? `Became law without the governor's signature, as Chapter ${chapter}.`
            : "Became law without the governor's signature.",
          effect ? `It takes effect ${effect}.` : "",
        ]),
        false,
        "law",
      );
      continue;
    }
    if (/vetoed by governor/.test(low)) {
      put(96, "Vetoed by the governor.", true, "waiting");
      continue;
    }
    if (/died on (the )?table|died, session ended/.test(low)) {
      put(90, "It died on the table when the session ended.", false, "dead");
      continue;
    }
    if (/indefinitely postpone/.test(low) && passed && !pending) {
      put(90, `The ${body} indefinitely postponed it. That ends the bill.`, false, "dead");
      continue;
    }
    if (
      !pending &&
      !minority &&
      !report &&
      (/===\s*bill killed\s*===/.test(low) || (/inexpedient to legislate/.test(low) && (passed || /inexpedient to legislate:\s*ma\b/.test(low))))
    ) {
      put(90, `The ${body} voted it inexpedient to legislate. That ends the bill.`, false, "dead");
      continue;
    }
    if (/laid on (the )?table|lay on (the )?table/.test(low) && passed && !pending) {
      if (bill.origin === "H" && body === "Senate") put(70, "Passed the House. The Senate laid it on the table.", true, "moving");
      else if (bill.origin === "S" && body === "House") put(70, "Passed the Senate. The House laid it on the table.", true, "moving");
      else put(70, `The ${body} laid it on the table. It is paused, not killed.`, true, "moving");
      continue;
    }
    if (/interim study report:\s*not recommended/.test(low)) {
      put(60, "Interim study did not recommend bringing it back.", true, "moving");
      continue;
    }
    if (/interim study report:\s*recommended/.test(low)) {
      put(60, "Interim study recommended it for a future bill.", true, "moving");
      continue;
    }
    if (/interim study/.test(low) && !pending && !minority) {
      if (report && !passed) put(24, `The committee recommended interim study. The ${body} has not voted that yet.`, true, "moving");
      else if (passed || /refer for interim study:/.test(low)) put(55, `The ${body} sent it to interim study.`, true, "moving");
      continue;
    }
    if (/nonconcur/.test(low) && passed && !pending) {
      put(72, `The ${body} did not agree with the other chamber's changes.`, true, "waiting");
      continue;
    }
    if (/refused to accede/.test(low)) {
      put(74, `The ${body} refused a committee of conference.`, true, "waiting");
      continue;
    }
    if (/conference committee report/.test(low) && /adopted/.test(low)) {
      put(78, "Both chambers adopted the conference report.", true, "waiting");
      continue;
    }
    if (/conference committee report/.test(low) && /not signed/.test(low)) {
      put(74, "The conference report was not signed. There is no compromise yet.", true, "waiting");
      continue;
    }
    if (/concurs? with/.test(low) && passed) {
      put(76, `The ${body} agreed to the other chamber's changes.`, true, "waiting");
      continue;
    }
    if (/\benrolled\b/.test(low)) {
      put(80, "Passed both chambers and enrolled. A signature is not recorded after that.", true, "waiting");
      continue;
    }
    if (/ought to pass/.test(low) && passed && !pending && !report && !minority) {
      const amended = /with amendment/.test(low);
      put(50, amended ? `The ${body} voted ought to pass with an amendment.` : `The ${body} voted ought to pass.`, true, "moving");
      continue;
    }
    if (report && /inexpedient to legislate/.test(low)) {
      put(22, `The committee recommended killing it as inexpedient to legislate. The ${body} has not voted that yet.`, true, "moving");
      continue;
    }
    if (report && /ought to pass/.test(low)) {
      put(22, `The committee recommended ought to pass. The ${body} has not voted that yet.`, true, "moving");
      continue;
    }
    if (/public hearing\s*:|^\s*hearing\s*:/.test(low)) {
      put(15, when ? `A hearing was noticed for ${when}.` : "A hearing was noticed.", true, "moving");
      continue;
    }
    if (/executive session/.test(low)) {
      put(16, when ? `An executive session was noticed for ${when}.` : "An executive session was noticed.", true, "moving");
      continue;
    }
    if (/^introduced\b/.test(low)) {
      put(10, `Introduced in the ${body}.`, true, "moving");
    }
  }

  if (!LAW.has(bill.generalCode) && rank < 90) {
    const house = bill.houseStatus.toLowerCase();
    const senate = bill.senateStatus.toLowerCase();
    if (house.includes("veto sustained") || senate.includes("veto sustained")) {
      put(90, "Vetoed, and the veto was sustained.", false, "dead");
    } else if (house.includes("died") || senate.includes("died")) {
      put(90, "It died when the session ended.", false, "dead");
    } else if (senate.includes("inexpedient")) {
      put(90, "The Senate voted it inexpedient to legislate. That ends the bill.", false, "dead");
    } else if (house.includes("inexpedient")) {
      put(90, "The House voted it inexpedient to legislate. That ends the bill.", false, "dead");
    }
  }

  if (bill.generalCode === "05" && rank < 100) {
    put(100, bill.chapter ? `Signed into law as Chapter ${bill.chapter}.` : "Signed into law.", false, "law");
  } else if (bill.generalCode === "06" && rank < 100) {
    put(
      100,
      bill.chapter ? `Became law without the governor's signature, as Chapter ${bill.chapter}.` : "Became law without the governor's signature.",
      false,
      "law",
    );
  } else if (bill.generalCode === "09" && rank < 100) {
    put(100, "The veto was overridden. It is law.", false, "law");
  } else if (bill.generalCode === "08" && rank < 100) {
    put(100, "The governor did not sign it before the deadline. It died as a pocket veto.", false, "dead");
  } else if (bill.generalCode === "07" && rank < 96) {
    put(96, "Vetoed by the governor.", true, "waiting");
  }

  if (rank < 55 && bill.generalCode === "03" && bill.origin === "H") {
    put(56, "Passed the House. It is in the Senate.", true, "moving");
  } else if (rank < 55 && bill.generalCode === "02" && bill.origin === "S") {
    put(56, "Passed the Senate. It is in the House.", true, "moving");
  } else if (rank < 20 && bill.generalCode === "02") {
    put(20, "Still in the House.", true, "moving");
  } else if (rank < 20 && bill.generalCode === "03") {
    put(20, "Still in the Senate.", true, "moving");
  } else if (rank < 20 && bill.generalCode === "04") {
    put(20, "Passed both chambers.", true, "waiting");
  } else if (rank < 20 && bill.generalCode === "01") {
    put(20, "Still with Legislative Services.", true, "moving");
  }

  return { sentence, moving, kind };
}

export function readDocketLine(text: string, bodyCode: string): string {
  const clean = tidy(text);
  const low = clean.toLowerCase();
  if (!clean) return "";
  const body = bodyCode === "H" ? "House" : bodyCode === "S" ? "Senate" : "";
  const when = prettyDate(clean);
  const chapter = chapterOf(clean);
  const effect = effectiveOf(clean);
  const where = body ? `The ${body}` : "The chamber";

  if (/signed by (the )?governor/.test(low)) {
    return joinSentences([
      when ? `Signed by the governor on ${when}.` : "Signed by the governor.",
      chapter ? `Chapter ${chapter}.` : "",
      effect ? `Effective ${effect}.` : "",
    ]);
  }
  if (/law without signature|without the signature of the governor/.test(low)) {
    return joinSentences([
      "Became law without the governor's signature.",
      chapter ? `Chapter ${chapter}.` : "",
      effect ? `Effective ${effect}.` : "",
    ]);
  }
  if (/veto sustained/.test(low)) return "The veto was sustained. It did not become law.";
  if (/vetoed by governor/.test(low)) return when ? `Vetoed by the governor on ${when}.` : "Vetoed by the governor.";
  if (/===\s*bill killed\s*===/.test(low) || (/inexpedient to legislate/.test(low) && motionPassed(clean) && !isCommitteeReport(clean) && !isMinority(clean) && !isPending(clean))) {
    return `${where} voted the bill inexpedient to legislate. That kills it.`;
  }
  if (isCommitteeReport(clean) && /inexpedient to legislate/.test(low)) {
    return "The committee recommended inexpedient to legislate. That is a recommendation until the chamber votes it.";
  }
  if (/died on (the )?table/.test(low)) return "Died on the table at the end of the session.";
  if (/laid on (the )?table|lay on (the )?table/.test(low) && motionPassed(clean)) return `${where} laid it on the table.`;
  if (/interim study report:\s*not recommended/.test(low)) return "The interim study did not recommend future legislation.";
  if (/interim study report:\s*recommended/.test(low)) return "The interim study recommended future legislation.";
  if (/interim study/.test(low) && motionPassed(clean) && !isPending(clean)) return `${where} sent it to interim study.`;
  if (isCommitteeReport(clean) && /interim study/.test(low)) return "The committee recommended interim study. The chamber still has to vote.";
  if (/nonconcur/.test(low) && motionPassed(clean)) return `${where} did not agree with the other chamber's changes.`;
  if (/concurs? with/.test(low) && motionPassed(clean)) return `${where} agreed to the other chamber's changes.`;
  if (/refused to accede/.test(low)) return `${where} refused a committee of conference.`;
  if (/conference committee report/.test(low) && /adopted/.test(low)) return "The conference report was adopted.";
  if (/\benrolled\b/.test(low)) return "Enrolled, which means both chambers passed the same text.";
  if (/ought to pass/.test(low) && motionPassed(clean) && !isCommitteeReport(clean) && !isMinority(clean) && !isPending(clean)) {
    return /with amendment/.test(low) ? `${where} voted ought to pass with an amendment.` : `${where} voted ought to pass.`;
  }
  if (isCommitteeReport(clean) && /ought to pass/.test(low)) return "The committee recommended ought to pass. The chamber still has to vote.";
  if (isMinority(clean)) return "A minority of the committee filed a different recommendation.";
  if (isPending(clean)) return "A motion was left pending. It had not been voted when this line was written.";
  if (/public hearing\s*:|^\s*hearing\s*:/.test(low)) return when ? `Public hearing noticed for ${when}.` : "Public hearing noticed.";
  if (/executive session/.test(low)) return when ? `Executive session noticed for ${when}.` : "Executive session noticed.";
  if (/^introduced\b/.test(low)) return body ? `Introduced in the ${body}.` : "Introduced.";
  return "";
}

export function hearingFactLabel(iso: string, today: string): string {
  const day = iso.slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return "Hearing on the record";
  return day >= today ? "Next hearing" : "Last hearing on the record";
}
