export type Side = "" | "R" | "D" | "both";

export type PartyMark = "" | "R" | "D" | "I";

export function partyMark(party: string): PartyMark {
  const code = party.trim().toUpperCase();
  if (code === "R" || code === "D" || code === "I") return code;
  return "";
}

export function sponsorSide(parties: string[]): Side {
  const known = new Set(parties.map((party) => party.trim().toUpperCase()).filter(Boolean));
  const major = [...known].filter((party) => party === "R" || party === "D");
  if (major.length === 0) return "";
  if (new Set(major).size === 1 && known.size === 1) return major[0] as "R" | "D";
  return "both";
}
