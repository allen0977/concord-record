export type PriorDraft = { label: string; text: string; at: string };

export type BillText = {
  label: string;
  url: string;
  text: string;
  clipped: boolean;
  hash?: string;
  fetchedAt?: string;
  checkedAt?: string;
  prior?: PriorDraft;
};

export function textExcerpt(body: string, terms: string[], surface: string): string {
  const hidden = terms.filter((term) => term.length > 2 && !surface.includes(term));
  const focus = hidden[0];
  if (!focus || !body) return "";
  const at = body.toLowerCase().indexOf(focus);
  if (at < 0) return "";
  const from = Math.max(0, body.lastIndexOf(" ", Math.max(0, at - 70)));
  const slice = body.slice(from, at + focus.length + 90).replace(/\s+/g, " ").trim();
  return `${from > 0 ? "…" : ""}${slice}…`;
}
