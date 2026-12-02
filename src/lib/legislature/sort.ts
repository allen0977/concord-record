export type BillSort = "recent" | "number";

export function compareBills(
  a: { number: string; numberKey: string; lastAction: string },
  b: { number: string; numberKey: string; lastAction: string },
  sort: BillSort,
  compact: string,
): number {
  const aExact = compact && a.numberKey.toLowerCase() === compact ? 1 : 0;
  const bExact = compact && b.numberKey.toLowerCase() === compact ? 1 : 0;
  if (aExact !== bExact) return bExact - aExact;
  if (sort === "number") return a.number.localeCompare(b.number, "en", { numeric: true });
  return (b.lastAction || "").localeCompare(a.lastAction || "") || a.number.localeCompare(b.number, "en", { numeric: true });
}
