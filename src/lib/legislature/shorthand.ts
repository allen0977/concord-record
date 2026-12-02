export type Code = {
  id: string;
  label: string;
  title: string;
  plain: string;
  re: RegExp;
};

export type Phrase = {
  id: string;
  label: string;
  plain: string;
  test: (text: string) => boolean;
};

export type OfficialPart =
  | { kind: "text"; value: string }
  | { kind: "code"; value: string; code: Code };

/** Short codes that actually show up in General Court docket lines, longest first. */
export const CODES: Code[] = [
  {
    id: "ot3",
    label: "OT3rdg",
    title: "Ordered to third reading",
    plain: "Sent to the last vote in that chamber. Passage there sends the bill on.",
    re: /\bOT3rdg\b/gi,
  },
  {
    id: "flam",
    label: "FLAM",
    title: "Floor amendment",
    plain: "A change offered during the chamber debate, not in committee.",
    re: /\bFLAM\b/g,
  },
  {
    id: "ma",
    label: "MA",
    title: "Motion adopted",
    plain: "The vote passed. Whatever action is named on that line is what the chamber did.",
    re: /\bMA\b/g,
  },
  {
    id: "mf",
    label: "MF",
    title: "Motion failed",
    plain: "The vote lost. The action named on that line did not happen.",
    re: /\bMF\b/g,
  },
  {
    id: "vv",
    label: "VV",
    title: "Voice vote",
    plain: "Members called out aye or no. Individual votes were not recorded.",
    re: /\bVV\b/g,
  },
  {
    id: "dv",
    label: "DV",
    title: "Division vote",
    plain: "Members stood or were counted. The count is recorded, not each name.",
    re: /\bDV\b/g,
  },
  {
    id: "rc",
    label: "RC",
    title: "Roll call, or the regular calendar",
    plain: "If a count follows, such as RC 191–155, each member’s vote was recorded. Beside a committee vote, such as Vote 18–0; RC, it means the regular calendar rather than the consent list.",
    re: /\bRC\b/g,
  },
  {
    id: "aa",
    label: "AA",
    title: "Amendment adopted",
    plain: "The chamber agreed to that change in the bill.",
    re: /\bAA\b/g,
  },
  {
    id: "af",
    label: "AF",
    title: "Amendment failed",
    plain: "The chamber rejected that change. The bill text stayed as it was.",
    re: /\bAF\b/g,
  },
  {
    id: "cc",
    label: "CC",
    title: "Consent calendar",
    plain: "A list of bills expected to pass without debate. A committee note of CC means they placed it on that list.",
    re: /\bCC\b/g,
  },
  {
    id: "nt",
    label: "NT",
    title: "New title",
    plain: "The amendment changed the bill’s title, usually because the subject changed.",
    re: /\bNT\b/g,
  },
  {
    id: "hj",
    label: "HJ",
    title: "House Journal",
    plain: "The official written record of a House session day. The number is the journal, and P. is the page.",
    re: /\bHJ\b/g,
  },
  {
    id: "sj",
    label: "SJ",
    title: "Senate Journal",
    plain: "The official written record of a Senate session day. The number is the journal.",
    re: /\bSJ\b/g,
  },
  {
    id: "hc",
    label: "HC",
    title: "House Calendar",
    plain: "The House notice of upcoming bills and committee reports. The number is the issue.",
    re: /\bHC\b/g,
  },
  {
    id: "sc",
    label: "SC",
    title: "Senate Calendar",
    plain: "The Senate notice of upcoming bills and committee reports. The number is the issue.",
    re: /\bSC\b/g,
  },
  {
    id: "page",
    label: "P.",
    title: "Page",
    plain: "The page in the journal or calendar just named.",
    re: /\bP\./g,
  },
  {
    id: "lob",
    label: "LOB",
    title: "Legislative Office Building",
    plain: "The usual building for House committee rooms, at 33 North State Street. It was closed for renovation during this session.",
    re: /\bLOB\b/g,
  },
  {
    id: "gp",
    label: "GP",
    title: "Granite Place",
    plain: "1 Granite Place in Concord. House committees are meeting there while the Legislative Office Building is closed. The number after GP is the room.",
    re: /\bGP\b/g,
  },
  {
    id: "sh",
    label: "SH",
    title: "State House",
    plain: "The State House on Main Street. Senate committees are meeting there this session.",
    re: /\bSH\b/g,
  },
  {
    id: "sl",
    label: "SL",
    title: "State Library",
    plain: "The State Library, across from the State House. Some hearings use its Map Room.",
    re: /\bSL\b/g,
  },
  {
    id: "eff",
    label: "eff.",
    title: "Effective",
    plain: "The date the new law takes effect, if the bill is signed or otherwise becomes law.",
    re: /\beff\.?(?![a-z])/gi,
  },
  {
    id: "fn",
    label: "FN",
    title: "Fiscal note",
    plain: "A bill marked FN has an official estimate of what it would cost or save.",
    re: /\bFN\b/g,
  },
];

export const PHRASES: Phrase[] = [
  {
    id: "killed",
    label: "Bill killed",
    plain: "The chamber’s vote ended the bill.",
    test: (text) => text.includes("bill killed"),
  },
  {
    id: "itl",
    label: "Inexpedient to legislate",
    plain: "A recommendation or vote to kill the bill. It does not mean the idea was studied and rejected forever. It means this bill stops.",
    test: (text) => text.includes("inexpedient to legislate"),
  },
  {
    id: "otp",
    label: "Ought to pass",
    plain: "A recommendation or vote that the bill should pass. “With amendment” means pass it only with that change.",
    test: (text) => text.includes("ought to pass"),
  },
  {
    id: "table",
    label: "Laid on the table",
    plain: "Set aside. It can be taken up again. If the session ends while it is still on the table, it dies.",
    test: (text) => /laid on (the )?table|lay (on )?(the )?table|on table/.test(text),
  },
  {
    id: "interim",
    label: "Interim study",
    plain: "Held for study instead of a pass or kill vote. The committee may later say whether a future bill is worth filing.",
    test: (text) => text.includes("interim study"),
  },
  {
    id: "nonconcur",
    label: "Nonconcur",
    plain: "This chamber rejected the other chamber’s changes. A conference committee is the usual next try at a compromise.",
    test: (text) => text.includes("nonconcur"),
  },
  {
    id: "concur",
    label: "Concur",
    plain: "This chamber accepted the other chamber’s changes. The bill then has one agreed text.",
    test: (text) => /(?<!non)concur/.test(text),
  },
  {
    id: "enrolled",
    label: "Enrolled",
    plain: "Both chambers passed the same text. The bill is checked for errors and sent on toward the governor.",
    test: (text) => text.includes("enrolled"),
  },
  {
    id: "executive",
    label: "Executive session",
    plain: "The committee meets to vote on its recommendation. People may watch. It is not the public hearing.",
    test: (text) => text.includes("executive session"),
  },
  {
    id: "conference",
    label: "Committee of conference",
    plain: "House and Senate members meet to write one compromise after the chambers passed different versions.",
    test: (text) => text.includes("conference"),
  },
];

export function splitOfficial(text: string): OfficialPart[] {
  const hits: { start: number; end: number; code: Code }[] = [];
  for (const code of CODES) {
    const re = new RegExp(code.re.source, code.re.flags.includes("g") ? code.re.flags : `${code.re.flags}g`);
    for (const match of text.matchAll(re)) {
      if (match.index == null) continue;
      hits.push({ start: match.index, end: match.index + match[0].length, code });
    }
  }
  hits.sort((a, b) => a.start - b.start || b.end - a.end);
  const parts: OfficialPart[] = [];
  let cursor = 0;
  for (const hit of hits) {
    if (hit.start < cursor) continue;
    if (hit.start > cursor) parts.push({ kind: "text", value: text.slice(cursor, hit.start) });
    parts.push({ kind: "code", value: text.slice(hit.start, hit.end), code: hit.code });
    cursor = hit.end;
  }
  if (cursor < text.length) parts.push({ kind: "text", value: text.slice(cursor) });
  return parts;
}

export function keyFor(texts: string[]): { phrases: Phrase[]; codes: Code[] } {
  const blob = texts.join("\n").toLowerCase();
  const phrases = PHRASES.filter((phrase) => phrase.test(blob));
  const codes: Code[] = [];
  const seen = new Set<string>();
  for (const part of texts.flatMap(splitOfficial)) {
    if (part.kind !== "code" || seen.has(part.code.id)) continue;
    seen.add(part.code.id);
    codes.push(part.code);
  }
  codes.sort((a, b) => CODES.findIndex((code) => code.id === a.id) - CODES.findIndex((code) => code.id === b.id));
  return { phrases, codes };
}
