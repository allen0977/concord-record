import { Link } from "@tanstack/react-router";
import { TopicChips } from "@/components/bill-row";
import { BillNumber, ChamberWord, SideMark } from "@/components/shell";

export function SessionRow({
  item,
}: {
  item: {
    billId: string;
    kind: string;
    when: string;
    place?: string;
    number: string;
    side: string;
    title: string;
    plain?: string;
    topics: string[];
  };
}) {
  const where = [item.when, item.place].filter(Boolean).join(" · ");
  return (
    <Link to="/bill/$billId" params={{ billId: item.billId }} className="block px-4 py-4 hover:bg-chip/70 sm:px-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-sm text-muted">{item.kind}</p>
        {where ? <p className="text-sm text-muted">{where}</p> : null}
      </div>
      <div className="mt-1 flex items-center justify-between gap-3">
        <p className="flex min-w-0 flex-wrap items-center gap-2">
          <BillNumber number={item.number} label={false} className="font-medium tracking-wide" />
          <SideMark side={item.side} />
        </p>
        <ChamberWord number={item.number} />
      </div>
      <p className="mt-1 text-lg leading-snug">{item.title}</p>
      {item.plain ? <p className="mt-2 text-sm text-ink">{item.plain}</p> : null}
      <TopicChips topics={item.topics} />
    </Link>
  );
}
