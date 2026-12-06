export function clipWords(value: string, max: number): string {
  const text = value.replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

export function pageHead(title: string, description: string) {
  const full = title.includes("Concord Record") ? title : `${title} · Concord Record`;
  return {
    meta: [
      { title: full },
      { name: "description", content: clipWords(description, 160) },
    ],
  };
}

export function privateHead(title: string) {
  return {
    meta: [
      { title: title.includes("Concord Record") ? title : `${title} · Concord Record` },
      { name: "robots", content: "noindex" },
    ],
  };
}
