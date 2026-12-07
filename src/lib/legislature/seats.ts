export type HouseSeats =
  | { kind: "none" }
  | { kind: "single"; district: string }
  | { kind: "floterial"; base: string; extra: string }
  | { kind: "several"; districts: string[] };

/** The town page lists the regular district first. A second, higher number is the floterial. */
export function houseSeats(districts: string[]): HouseSeats {
  const ordered: string[] = [];
  for (const district of districts) {
    const value = district.trim();
    if (value && !ordered.includes(value)) ordered.push(value);
  }
  if (ordered.length === 0) return { kind: "none" };
  if (ordered.length === 1) return { kind: "single", district: ordered[0] };
  if (ordered.length === 2) {
    const base = Number(ordered[0]);
    const extra = Number(ordered[1]);
    if (Number.isFinite(base) && Number.isFinite(extra) && extra > base) return { kind: "floterial", base: ordered[0], extra: ordered[1] };
  }
  return { kind: "several", districts: ordered };
}
