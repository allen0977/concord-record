import { billPath } from "@/lib/legislature/path";
import { sectionClass } from "@/components/shell";

export function BillPath({ entries }: { entries: { when: string; body: string; reading: string }[] }) {
  const steps = billPath(entries);
  if (steps.length < 2) return null;
  return (
    <section id="path" className="mt-10 scroll-mt-6">
      <h2 className={sectionClass}>The path</h2>
      <p className="mt-2 max-w-3xl text-sm text-muted">
        A square is the House, on the left. A triangle is the Senate, on the right. A circle is both, or the governor. Time runs down.
      </p>
      <ol className="relative mx-auto mt-6 max-w-3xl">
        <span aria-hidden className="absolute top-1 bottom-1 left-3 w-px -translate-x-1/2 bg-ink sm:left-1/2" />
        {steps.map((step, index) => {
          const last = index === steps.length - 1;
          return (
            <li key={`${step.when}-${index}`} className="relative pb-6 pl-10 sm:pl-0">
              <PathMark side={step.side} filled={last} raised={step.side === "center"} />
              <div
                className={
                  step.side === "senate"
                    ? "sm:ml-[50%] sm:pl-6"
                    : step.side === "house"
                      ? "sm:w-1/2 sm:pr-6 sm:text-right"
                      : "sm:px-16 sm:pt-5 sm:text-center"
                }
              >
                <p className="text-xs font-medium tracking-wide text-muted uppercase">{step.when || "Undated"}</p>
                <p className="mt-1 text-sm leading-snug">{step.label}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function PathMark({ side, filled, raised }: { side: "house" | "senate" | "center"; filled: boolean; raised: boolean }) {
  const fill = filled ? "var(--color-ink)" : "var(--color-paper)";
  const stroke = "var(--color-ink)";
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden
      className={`absolute top-1 left-3 h-2.5 w-2.5 -translate-x-1/2 sm:left-1/2 ${raised ? "sm:top-0" : ""}`}
    >
      {side === "house" ? <rect x="1.25" y="1.25" width="9.5" height="9.5" fill={fill} stroke={stroke} strokeWidth="1.4" /> : null}
      {side === "senate" ? <polygon points="6,1.2 11,10.8 1,10.8" fill={fill} stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" /> : null}
      {side === "center" ? <circle cx="6" cy="6" r="4.4" fill={fill} stroke={stroke} strokeWidth="1.4" /> : null}
    </svg>
  );
}
