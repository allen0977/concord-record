export type DeskKind = "signature" | "veto";
export type DeskExit = "signed" | "unsigned" | "override" | "sustained" | "pocket";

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

export function deskExit(generalCode: string, lines: { at: string; text: string }[]): { kind: DeskExit; at: string } | null {
  if (deskKind(generalCode, lines)) return null;
  let left: { kind: DeskExit; at: string } | null = null;
  for (const line of lines) {
    const low = line.text.toLowerCase();
    const at: string = line.at || left?.at || "";
    if (/signed by (the )?governor/.test(low)) left = { kind: "signed", at: line.at || at };
    else if (/veto overridden/.test(low)) left = { kind: "override", at: line.at || at };
    else if (/law without signature/.test(low)) left = { kind: "unsigned", at: line.at || at };
    else if (/veto sustained/.test(low)) left = { kind: "sustained", at: line.at || at };
    else if (/pocket veto/.test(low)) left = { kind: "pocket", at: line.at || at };
  }
  if (left) return left;
  if (generalCode === "05") return { kind: "signed", at: "" };
  if (generalCode === "06") return { kind: "unsigned", at: "" };
  if (generalCode === "09") return { kind: "override", at: "" };
  if (generalCode === "08") return { kind: "pocket", at: "" };
  return null;
}

export function deskExitLabel(kind: DeskExit): string {
  if (kind === "signed") return "Signed";
  if (kind === "unsigned") return "Law without a signature";
  if (kind === "override") return "Veto overridden";
  if (kind === "sustained") return "Veto sustained";
  return "Pocket veto";
}
