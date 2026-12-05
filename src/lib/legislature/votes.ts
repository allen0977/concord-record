export const VOTE_ORDER = ["Yea", "Nay", "Not Voting/Excused", "Not Voting/Not Excused", "Presiding"] as const;

export function voteWord(vote: string): string {
  if (vote === "Not Voting/Excused") return "Excused";
  if (vote === "Not Voting/Not Excused") return "Not voting";
  return vote;
}

export function findTown<T extends { town: string }>(towns: T[], q: string): T | null {
  const key = q.trim().toLowerCase().replace(/\s+/g, " ");
  if (!key) return null;
  return towns.find((town) => town.town.toLowerCase().replace(/\s+/g, " ") === key) ?? null;
}

export function countsDisagree(call: { yea: number; nay: number; namedYea: number; namedNay: number }): boolean {
  return call.yea !== call.namedYea || call.nay !== call.namedNay;
}
