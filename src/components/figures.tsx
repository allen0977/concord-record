import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { sectionClass } from "@/components/shell";

const RING = 2 * Math.PI * 40;

const billSearch = {
  q: "",
  topic: "",
  chamber: "",
  status: "",
  year: "2026" as const,
  committee: "",
  sort: "recent" as const,
  page: 1,
};

export function SessionRing({
  law,
  moving,
  waiting,
  ended,
}: {
  law: number;
  moving: number;
  waiting: number;
  ended: number;
}) {
  const parts = [
    { label: "Became law", count: law, stroke: "var(--color-law)", moving: "law" as const },
    { label: "Still moving", count: moving, stroke: "var(--color-accent)", moving: "live" as const },
    { label: "Waiting", count: waiting, stroke: "var(--color-faint)", moving: "waiting" as const },
    { label: "Ended", count: ended, stroke: "var(--color-ended)", moving: "ended" as const },
  ].filter((part) => part.count > 0);
  const total = parts.reduce((sum, part) => sum + part.count, 0);
  if (!total) return null;
  const lawShare = Math.round((law / total) * 100);
  let cursor = 0;

  return (
    <section id="session" className="mt-10 flex scroll-mt-6 flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className={sectionClass}>The session, so far</h2>
        <p className="mt-2 max-w-xl text-sm text-muted">Each bill once. A bill filed under two topics is still one bill here.</p>
        <ul className="mt-3 space-y-1 text-sm">
          {parts.map((part) => (
            <li key={part.label}>
              <Link to="/bills" search={{ ...billSearch, moving: part.moving }} className="inline-flex items-baseline gap-2 hover:text-accent">
                <span aria-hidden className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: part.stroke }} />
                <span className="tabular-nums">{part.count.toLocaleString("en-US")}</span>
                <span>{part.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <svg viewBox="0 0 100 100" className="h-36 w-36 shrink-0">
        <title>{lawShare} percent became law</title>
        {parts.map((part) => {
          const length = (part.count / total) * RING;
          const gap = length > 4 ? 1.5 : 0;
          const dash = `${Math.max(length - gap, 0)} ${RING}`;
          const offset = -cursor;
          cursor += length;
          return (
            <a key={part.label} href={`/bills?moving=${part.moving}`} aria-label={`${part.count} ${part.label}`}>
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke={part.stroke}
                strokeWidth="12"
                strokeDasharray={dash}
                strokeDashoffset={offset}
                transform="rotate(-90 50 50)"
              >
                <title>
                  {part.count} {part.label}
                </title>
              </circle>
            </a>
          );
        })}
        <text x="50" y="48" textAnchor="middle" fill="var(--color-ink)" style={{ fontFamily: "Georgia, serif", fontSize: "16px" }}>
          {lawShare}%
        </text>
        <text x="50" y="60" textAnchor="middle" fill="var(--color-muted)" style={{ fontSize: "7px" }}>
          became law
        </text>
      </svg>
    </section>
  );
}

type BarPart = {
  label: string;
  count: number;
  className: string;
  style?: CSSProperties;
  href?: string;
  current?: boolean;
  onSelect?: () => void;
};

function barName(part: BarPart) {
  return `${part.count} ${part.label}`;
}

export function ShareBar({
  parts,
  caption,
  allowSingle = false,
}: {
  parts: BarPart[];
  caption?: string;
  allowSingle?: boolean;
}) {
  const shown = parts.filter((part) => part.count > 0);
  const total = shown.reduce((sum, part) => sum + part.count, 0);
  if (!total || shown.length < (allowSingle ? 1 : 2)) return null;
  const weights = shown.map((part) => Math.max(part.count / total, 0.025));
  const weightTotal = weights.reduce((sum, weight) => sum + weight, 0);
  const label = shown.map((part) => barName(part)).join(", ");
  const interactive = shown.some((part) => part.href || part.onSelect);
  return (
    <figure className="mt-4 max-w-xl">
      <div className="flex h-3 gap-1" role={interactive ? undefined : "img"} aria-label={interactive ? undefined : label}>
        {shown.map((part, index) => (
          <BarSegment key={part.label} part={part} width={`${(weights[index] / weightTotal) * 100}%`} />
        ))}
      </div>
      <p className="mt-2 text-sm text-muted">
        {shown.map((part) => (
          <BarLegend key={part.label} part={part} />
        ))}
      </p>
      {caption ? <p className="mt-1 text-sm text-muted">{caption}</p> : null}
    </figure>
  );
}

function BarSegment({ part, width }: { part: BarPart; width: string }) {
  const style = { width, ...part.style };
  const className = `relative block h-3 rounded-full ${part.className} before:absolute before:-inset-y-3 before:inset-x-0`;
  if (part.href) {
    return <a href={part.href} aria-label={barName(part)} aria-current={part.current ? "true" : undefined} className={className} style={style} />;
  }
  if (part.onSelect) {
    return (
      <button type="button" aria-label={barName(part)} aria-pressed={part.current || undefined} onClick={part.onSelect} className={className} style={style} />
    );
  }
  return <span className={className} style={style} />;
}

function BarLegend({ part }: { part: BarPart }) {
  const body = (
    <>
      <span aria-hidden className={`inline-block h-2.5 w-2.5 rounded-full ${part.className}`} />
      <span className="tabular-nums text-ink">{part.count}</span>
      {part.label}
    </>
  );
  const className = `mr-3 inline-flex items-baseline gap-1.5 ${part.href || part.onSelect ? "hover:text-accent" : ""} ${part.current ? "underline decoration-2 underline-offset-4" : ""}`;
  if (part.href) return <a href={part.href} aria-current={part.current ? "true" : undefined} className={className}>{body}</a>;
  if (part.onSelect) return <button type="button" aria-pressed={part.current || undefined} onClick={part.onSelect} className={className}>{body}</button>;
  return <span className={className}>{body}</span>;
}

export function WeekFigure({ signed, stopped, moved }: { signed: number; stopped: number; moved: number }) {
  if (signed + stopped + moved === 0) return null;
  return (
    <figure className="mt-8 flex flex-wrap gap-10">
      <div>
        <p className="font-serif text-5xl font-medium text-law tabular-nums">{signed}</p>
        <p className="mt-1 max-w-40 text-sm text-muted">Signed</p>
      </div>
      <div>
        <p className="font-serif text-5xl font-medium text-ended tabular-nums">{stopped}</p>
        <p className="mt-1 max-w-40 text-sm text-muted">Vetoed or ended</p>
      </div>
      <div>
        <p className="font-serif text-5xl font-medium tabular-nums">{moved}</p>
        <p className="mt-1 max-w-40 text-sm text-muted">Still in motion</p>
      </div>
    </figure>
  );
}

export function DayStrip({ days }: { days: { day: string; label: string; items: { speak: boolean }[] }[] }) {
  const cells = days.slice(0, 8).map((day) => {
    const speak = day.items.some((item) => item.speak);
    const watch = day.items.some((item) => !item.speak);
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(day.day);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const month = match ? months[Number(match[2]) - 1] : "";
    const date = match ? String(Number(match[3])) : "";
    return {
      day: day.day,
      name: day.label.split(",")[0] ?? day.label,
      date: month ? `${month} ${date}` : day.day,
      speak,
      watch,
    };
  });
  if (!cells.length) return null;
  return (
    <figure className="mt-4">
      <ol className="grid max-w-3xl grid-cols-4 gap-2 sm:grid-cols-8">
        {cells.map((cell) => (
          <li key={cell.day} className="text-center">
            <span className="block text-xs text-muted">{cell.name.slice(0, 3)}</span>
            <span className={`mt-1 block h-8 rounded-md border ${cell.speak ? "border-ink bg-ink" : "border-ink/40 bg-chip"}`} />
            <span className="sr-only">{cell.speak ? "Hearing you can speak at." : "Board or commission."}</span>
            <span className="mt-1 block text-xs text-muted tabular-nums">{cell.date}</span>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-sm text-muted">A solid mark is a hearing you can speak at, and a pale mark is a board or a commission you can only sit in on.</p>
    </figure>
  );
}