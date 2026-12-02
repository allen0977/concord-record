import { Link } from "@tanstack/react-router";
import { BillNumber, ChamberWord, SideMark, lifeClass } from "@/components/shell";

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
};

export function BillRow({ bill, role }: { bill: BillRowBill; role?: string }) {
  return (
    <Link to="/bill/$billId" params={{ billId: bill.id }} className="block px-4 py-4 hover:bg-paper sm:px-5">
      <div className="flex items-center justify-between gap-3">
        <p className="flex min-w-0 flex-wrap items-center gap-2">
          <BillNumber number={bill.number} label={false} className="font-medium tracking-wide" />
          <SideMark side={bill.side} />
        </p>
        <ChamberWord number={bill.number} />
      </div>
      <p className="mt-1 text-lg leading-snug">{bill.title}</p>
      {role ? <p className="mt-2 text-sm font-medium text-ink">{role}</p> : null}
      {bill.leads.length ? (
        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-ink">
          {bill.leads.map((sponsor) => (
            <span key={sponsor.name} className="inline-flex items-center gap-1.5">
              {sponsor.name}
              <SideMark side={sponsor.party} />
            </span>
          ))}
          {bill.extra > 0 ? <span>and {bill.extra} more</span> : null}
        </p>
      ) : null}
      <p className="mt-2 text-sm text-ink">
        <span className={`font-medium ${lifeClass(bill.life)}`}>{bill.life}</span>
        {bill.plain ? ` · ${bill.plain}` : ""}
      </p>
      {bill.subjectName || bill.committee ? (
        <p className="mt-2 text-sm text-muted">
          {bill.subjectName ? <span className="block sm:inline">{bill.subjectName}</span> : null}
          {bill.subjectName && bill.committee ? <span className="hidden sm:inline"> · </span> : null}
          {bill.committee ? <span className="mt-0.5 block sm:mt-0 sm:inline">{bill.committee}</span> : null}
        </p>
      ) : null}
      {bill.topics.length ? (
        <p className="mt-2 flex flex-wrap gap-2">
          {bill.topics.map((topic) => (
            <span key={topic} className="rounded-md bg-chip px-2 py-1 text-xs font-medium text-ink">
              {topic}
            </span>
          ))}
        </p>
      ) : null}
    </Link>
  );
}

export function BillList<T extends BillRowBill>({ bills, roleFor }: { bills: T[]; roleFor?: (bill: T) => string | undefined }) {
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-raised">
      {bills.map((bill) => (
        <li key={bill.id}>
          <BillRow bill={bill} role={roleFor?.(bill)} />
        </li>
      ))}
    </ul>
  );
}
