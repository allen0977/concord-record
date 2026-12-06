export type FiscalLine = { who: string; kind: "Revenue" | "Cost" | "Appropriation"; value: string };

export type FiscalNote = {
  version: string;
  unfunded: boolean;
  none: boolean;
  lines: FiscalLine[];
};

const CELL = /\$(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?|Indeterminable(?: Increase| Decrease)?/gi;

export function fiscalNote(text: string): FiscalNote | null {
  const start = text.search(/FISCAL NOTE/i);
  if (start < 0) return null;
  const head = text.slice(start, start + 320);
  let version = "";
  if (/AS INTRODUCED/i.test(head)) version = "as introduced";
  else if (/AS AMENDED BY THE SENATE/i.test(head)) version = "as amended by the Senate";
  else if (/AS AMENDED BY THE HOUSE/i.test(head)) version = "as amended by the House";
  const impactAt = text.search(/FISCAL IMPACT\s*:/i);
  if (impactAt < 0) return { version, unfunded: false, none: false, lines: [] };
  const impact = text.slice(impactAt, impactAt + 2500);
  const method = impact.search(/METHODOLOGY/i);
  const body = method > 0 ? impact.slice(0, method) : impact;
  const unfunded = /does not provide funding|does not contain an appropriation|no funding is provided/i.test(body);
  const lines = [...readSide(body, "Estimated State Impact", "State"), ...readSide(body, "Estimated Political Subdivision Impact", "")];
  const none = !lines.length && /no fiscal impact/i.test(body);
  return { version, unfunded, none, lines };
}

function readSide(body: string, marker: string, fallback: string): FiscalLine[] {
  const at = body.toLowerCase().indexOf(marker.toLowerCase());
  if (at < 0) return [];
  let section = body.slice(at + marker.length);
  for (const end of ["estimated state impact", "estimated political subdivision impact"]) {
    if (end === marker.toLowerCase()) continue;
    const cut = section.toLowerCase().indexOf(end);
    if (cut >= 0) section = section.slice(0, cut);
  }
  const years = [...section.matchAll(/FY\s+(\d{4})/gi)].map((match) => match[1]);
  if (!years.length) return [];
  const labels = [...section.matchAll(/(County|Local)?\s*(Revenue|Expenditures|Appropriations)\*?/gi)];
  const lines: FiscalLine[] = [];
  for (let index = 0; index < labels.length; index += 1) {
    const label = labels[index];
    if (!label || label.index === undefined) continue;
    const word = label[2] ?? "";
    if (/^revenue fund/i.test(section.slice(label.index, label.index + 16))) continue;
    const start = label.index + label[0].length;
    const end = labels[index + 1]?.index ?? section.length;
    const cells = cellsIn(section.slice(start, end), years.length);
    if (!cells) continue;
    const kind = /^expenditures/i.test(word) ? "Cost" : /^appropriations/i.test(word) ? "Appropriation" : "Revenue";
    const who = fallback || (label[1] ? label[1][0].toUpperCase() + label[1].slice(1).toLowerCase() : "Local");
    lines.push({ who, kind, value: say(cells, years) });
  }
  return lines;
}

function cellsIn(blob: string, count: number): string[] | null {
  const cells = [...blob.matchAll(CELL)].map((match) => match[0].replace(/\s+/g, " "));
  if (cells.length >= count) return cells.slice(0, count);
  if (cells.length === 1 && /^indeterminable/i.test(cells[0])) return cells;
  return null;
}

function say(cells: string[], years: string[]): string {
  const pretty = cells.map(prettyCell);
  if (pretty.every((cell) => cell === pretty[0])) {
    if (pretty[0] === "$0") return "$0";
    if (pretty[0].startsWith("Indeterminable")) return pretty[0];
    return `${pretty[0]} in each year on the note`;
  }
  const named = pretty.flatMap((cell, index) => (cell === "$0" ? [] : [`FY ${years[index] ?? index + 1} ${cell}`]));
  const zeros = pretty.filter((cell) => cell === "$0").length;
  if (named.length && zeros === pretty.length - named.length) {
    return `${named.join(". ")}. $0 in the other ${zeros === 1 ? "year" : "years"} on the note`;
  }
  return pretty.map((cell, index) => `FY ${years[index] ?? index + 1} ${cell}`).join(". ");
}

function prettyCell(cell: string): string {
  if (/^indeterminable increase/i.test(cell)) return "Indeterminable increase";
  if (/^indeterminable decrease/i.test(cell)) return "Indeterminable decrease";
  if (/^indeterminable/i.test(cell)) return "Indeterminable";
  return cell;
}
