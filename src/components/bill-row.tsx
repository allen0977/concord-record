import { Link } from "@tanstack/react-router";
import { BillNumber, ChamberWord, SideMark, chipClass, lifeClass } from "@/components/shell";

export type BillRowBill = {
  id: string;
  number: string;
  title: string;
  side: string;
  life: string;
  plain: string;
  leads: { name: string; party: string }[];
  extra: number;
  subjectName: string;
  committee: string;
  topics: string[];
  excerpt?: string;
};

export function BillRow({ bill, role }: { bill: BillRowBill; role?: string }) {
  return (
    <Link to="/bill/$billId" params={{ billId: bill.id }} className="block px-4 py-3 hover:bg-chip/70 sm:px-5">
      <div className="flex items-center justify-between gap-3">
        <p className="flex min-w-0 flex-wrap items-center gap-2">
          <BillNumber number={bill.number} label={false} className="font-medium tracking-wide" />
          <SideMark side={bill.side} />
        </p>
        <ChamberWord number={bill.number} />
      </div>
      <p className="mt-1 text-lg leading-snug">{bill.title}</p>
      {role ? <p className="mt-1 text-sm font-medium text-ink">{role}</p> : null}
      {bill.leads.length ? (
        <p className="mt-1 text-sm font-medium text-ink">
          {bill.leads.map((sponsor) => sponsor.name).join(", ")}
          {bill.extra > 0 ? ` and ${bill.extra} more` : ""}
        </p>
      ) : null}
      {bill.plain || bill.life !== "Still moving" ? (
        <p className="mt-1 text-sm text-ink">
          {bill.life !== "Still moving" ? <span className={`font-medium ${lifeClass(bill.life)}`}>{bill.life}</span> : null}
          {bill.life !== "Still moving" && bill.plain ? " · " : null}
          {bill.plain}
        </p>
      ) : null}
      {bill.excerpt ? <p className="mt-2 text-sm text-muted">“{bill.excerpt}”</p> : null}
      {bill.subjectName || bill.committee || bill.topics.length ? (
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          {bill.subjectName || bill.committee ? (
            <p className="text-sm text-muted">
              {bill.subjectName ? <span className="block sm:inline">{bill.subjectName}</span> : null}
              {bill.subjectName && bill.committee ? <span className="hidden sm:inline"> · </span> : null}
              {bill.committee ? <span className="mt-0.5 block sm:mt-0 sm:inline">{bill.committee}</span> : null}
            </p>
          ) : (
            <span />
          )}
          <TopicChips topics={bill.topics} />
        </div>
      ) : null}
    </Link>
  );
}

export function TopicChips({ topics }: { topics: string[] }) {
  if (!topics.length) return null;
  return (
    <p className="flex flex-wrap justify-end gap-2">
      {topics.map((topic) => (
        <span key={topic} className={chipClass}>
          {topic}
        </span>
      ))}
    </p>
  );
}

export function BillList<T extends BillRowBill>({ bills, roleFor }: { bills: T[]; roleFor?: (bill: T) => string | undefined }) {
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]">
      {bills.map((bill) => (
        <li key={bill.id}>
          <BillRow bill={bill} role={roleFor?.(bill)} />
        </li>
      ))}
    </ul>
  );
}
