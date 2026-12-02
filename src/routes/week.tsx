import { createFileRoute, Link } from "@tanstack/react-router";
import { BillNumber, lifeClass, PageIntro, SideMark } from "@/components/shell";
import { loadWeek } from "@/lib/legislature/api";

export const Route = createFileRoute("/week")({
  loader: () => loadWeek(),
  head: () => ({ meta: [{ title: "This week · Concord Record" }] }),
  component: WeekPage,
});

function WeekPage() {
  const data = Route.useLoaderData();

  return (
    <div>
      <PageIntro
        kicker="This week"
        title="What happened this week."
        lede={
          data.usingLatest
            ? `Nothing is dated in the last seven days. The newest action in this record is ${data.newestAction}, so this page shows ${data.span} instead.`
            : `Bills touched ${data.span}. What was signed, vetoed, or ended is listed first.`
        }
      />

      <ActionList
        title="Signed, vetoed, or ended"
        count={data.endedCount}
        days={data.ended}
        empty={`Nothing was signed, vetoed, or ended ${data.span}.`}
      />
      <div className="mt-10">
        <ActionList
          title="Still in motion"
          count={data.movedCount}
          days={data.moved}
          empty={`No other bill was touched ${data.span}.`}
        />
      </div>
    </div>
  );
}

function ActionList({
  title,
  count,
  days,
  empty,
}: {
  title: string;
  count: number;
  days: Array<{
    day: string;
    label: string;
    items: Array<{ id: string; number: string; title: string; plain: string; life: string }>;
  }>;
  empty: string;
}) {
  return (
    <section>
      <h2 className="font-serif text-2xl font-medium tracking-tight">
        {title}
        <span className="ml-2 text-base font-normal text-muted">{count}</span>
      </h2>
      {count === 0 ? (
        <p className="mt-3 text-muted">{empty}</p>
      ) : (
        <div className="mt-4 space-y-8">
          {days.map((day) => (
            <section key={day.day}>
              <h3 className="font-medium">{day.label}</h3>
              <ul className="mt-3 divide-y divide-line rounded-3xl border border-line bg-raised">
                {day.items.map((bill) => (
                  <li key={bill.id}>
                    <Link to="/bill/$billId" params={{ billId: bill.id }} className="block px-4 py-4 hover:bg-paper sm:px-5">
                      <p className="flex flex-wrap items-center gap-2 text-sm text-muted">
                        <BillNumber number={bill.number} />
                        <SideMark side={bill.side} />
                        <span>
                          · <span className={lifeClass(bill.life)}>{bill.life}</span>
                        </span>
                      </p>
                      <p className="mt-1 font-medium">{bill.title}</p>
                      <p className="mt-1 text-sm text-ink">{bill.plain}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </section>
  );
}
