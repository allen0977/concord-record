const SUFFIX = /^(?:jr|sr|ii|iii|iv|v)\.?$/i;

export function formatPerson(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length < 3) return parts.join(" ");
  let last = parts.length - 1;
  if (SUFFIX.test(parts[last]) && parts.length > 3) last -= 1;
  return parts
    .map((part, index) => (index > 0 && index < last && /^[A-Za-z]$/.test(part) ? `${part}.` : part))
    .join(" ");
}
