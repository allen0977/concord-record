export type DeskKind = "signature" | "veto";

const FINISHED = new Set(["05", "06", "08", "09"]);

export function deskKind(generalCode: string, lines: { at: string; text: string }[]): { kind: DeskKind; at: string } | null {
  if (FINISHED.has(generalCode)) return null;
  let cleared = false;
  let enrolled = "";
  let vetoed = "";
  for (const line of lines) {
    const low = line.text.toLowerCase();
    if (/signed by (the )?governor/.test(low) || /law without signature/.test(low) || /veto overridden/.test(low)) cleared = true;
    if (/veto sustained/.test(low) || /lacking necessary/.test(low) || /pocket veto/.test(low)) cleared = true;
    if (/vetoed by governor/.test(low)) vetoed = line.at || vetoed;
    if (/enrolled bill amendment/.test(low)) continue;
    if (/^enrolled\b/.test(low.trim()) || /enrolled adopted/.test(low)) enrolled = line.at || enrolled;
  }
  if (cleared) return null;
  if (generalCode === "07" || vetoed) return { kind: "veto", at: vetoed };
  if (enrolled) return { kind: "signature", at: enrolled };
  return null;
}
