export type PathStep = {
  side: "house" | "senate" | "center";
  when: string;
  label: string;
};

export function billPath(entries: { when: string; body: string; reading: string }[]): PathStep[] {
  const steps: PathStep[] = [];
  for (const entry of [...entries].reverse()) {
    if (!entry.reading) continue;
    steps.push({ side: sideOf(entry.body, entry.reading), when: entry.when, label: entry.reading });
  }
  return steps;
}

function sideOf(body: string, reading: string): PathStep["side"] {
  const low = reading.toLowerCase();
  if (/governor|enrolled|conference|both chambers/.test(low)) return "center";
  if (body === "Senate") return "senate";
  if (body === "House") return "house";
  return "center";
}
