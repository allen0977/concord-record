export type Cite = { chapter: string; section: string };

const CITE = /\bRSA\s+(\d+(?:-[A-Z])?)(?::(\d+(?:-[a-z])?))?/g;

export function citesIn(text: string): Cite[] {
  const seen = new Set<string>();
  const cites: Cite[] = [];
  for (const match of text.matchAll(CITE)) {
    const chapter = match[1] ?? "";
    const section = match[2] ?? "";
    const key = `${chapter}:${section}`;
    if (!chapter || seen.has(key)) continue;
    seen.add(key);
    cites.push({ chapter, section });
  }
  return cites;
}

export function statuteUrl(chapter: string, title: string): string {
  if (!title) return "";
  return `https://gc.nh.gov/rsa/html/NHTOC/NHTOC-${title}-${chapter}.htm`;
}
