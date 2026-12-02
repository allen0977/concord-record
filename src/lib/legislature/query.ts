export function asQuery(value: unknown, max: number): string {
  const text = typeof value === "string" ? value : typeof value === "number" && Number.isFinite(value) ? String(value) : "";
  return text.slice(0, max);
}
