const NAMED = [
  [/AS AMENDED BY THE SENATE/i, "As amended by the Senate."],
  [/AS AMENDED BY THE HOUSE/i, "As amended by the House."],
  [/AS INTRODUCED/i, "As introduced."],
  [/VERSION ADOPTED BY BOTH BODIES/i, "Adopted by both bodies."],
  [/FINAL VERSION/i, "The final version."],
  [/^\s*CHAPTER\s+\d+/i, "The chapter."],
] as const;

/** The name printed on the draft. The state's title wins when the text has not caught up. */
export function draftName(text: string, label = ""): string {
  const line = text.split("\n").slice(0, 8).find((item) => NAMED.some(([pattern]) => pattern.test(item))) ?? "";
  return nameIn(line) || nameIn(label) || "The state did not name this draft.";
}

function nameIn(value: string): string {
  for (const [pattern, name] of NAMED) {
    if (pattern.test(value)) return name;
  }
  return "";
}

/**
 * The sentence ahead of the fiscal note. One statement is returned.
 * More than one is "several", and none is "".
 */
export function takeEffect(text: string): "" | "several" | string {
  const cut = text.search(/\nFISCAL NOTE\b/i);
  const region = cut >= 0 ? text.slice(0, cut) : text;
  const found = [...region.matchAll(/this (?:act|section) shall take effect\s+([^.\n]+)/gi)];
  const unique = [...new Set(found.map((match) => match[1].replace(/\s+/g, " ").trim()))];
  if (unique.length === 0) return "";
  if (unique.length > 1) return "several";
  return `This act shall take effect ${unique[0]}.`;
}

/** A signed bill already carries the date. Do not print a second one. */
export function effectLine(text: string, sentence: string): "" | "several" | string {
  if (/\bEffective\b/.test(sentence)) return "";
  return takeEffect(text);
}
