export function memberTerms(q: string): string[] {
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter((term) => term && term !== "district" && term !== "dist" && term !== "dist.");
}

export function memberMatches(
  member: { name: string; county: string; city: string; party: string; district: string },
  terms: string[],
  formattedName: string,
): boolean {
  if (!terms.length) return true;
  const text = `${member.name} ${formattedName} ${member.county} ${member.city} ${member.party}`.toLowerCase();
  return terms.every((term) => (/^\d+$/.test(term) ? member.district === term : text.includes(term)));
}
