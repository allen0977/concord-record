import { createFileRoute } from "@tanstack/react-router";
import { BillList } from "@/components/bill-row";
import { WeekFigure } from "@/components/figures";
import { OnThisPage, PageIntro, sectionClass } from "@/components/shell";
import { loadWeek } from "@/lib/legislature/api";
import { pageHead } from "@/lib/legislature/page-head";

export const Route = createFileRoute("/week")({
  loader: () => loadWeek(),
  head: () => pageHead("This week", "What the New Hampshire House and Senate did in the last seven days. Signed, vetoed, and ended bills are listed first."),
  component: WeekPage,
});

function WeekPage() {
  const data = Route.useLoaderData();

  return (
    <div>
      <PageIntro
        title="What happened this week."
        lede={
          data.usingLatest
            ? `Nothing is dated in the last seven days. The paper trail stops at ${data.newestAction}, so here is ${data.span}.`
            : `Signed, vetoed, or ended comes first. The rest only moved, which is not the same as finished.`
        }
      />
      <WeekFigure signed={data.signedCount} stopped={data.stoppedCount} moved={data.movedCount} />
      <OnThisPage
        links={[
          { href: "#ended", label: "Signed, vetoed, or ended" },
          { href: "#motion", label: "Still in motion" },
        ]}
      />

      <ActionList
        id="ended"
        title="Signed, vetoed, or ended"
        count={data.endedCount}
        days={data.ended}
        empty={`Nothing was signed, vetoed, or ended ${data.span}.`}
      />
      <div className="mt-10">
        <ActionList
          id="motion"
          title="Still in motion"
          count={data.movedCount}
          days={data.moved}
          empty={`Nothing else moved ${data.span}.`}
        />
      </div>
    </div>
  );
}

function ActionList({
  id,
  title,
  count,
  days,
  empty,
}: {
  id: string;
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
    <section id={id} className="scroll-mt-6">
      <h2 className={sectionClass}>
        {title}
        {count > 1 ? <span className="ml-2 text-base font-normal text-muted">{count}</span> : null}
      </h2>
      {count === 0 ? (
        <p className="mt-3 text-muted">{empty}</p>
      ) : (
        <div className="mt-4 space-y-8">
          {days.map((day) => (
            <section key={day.day}>
              <h3 className="font-medium">{day.label}</h3>
              <div className="mt-3">
                <BillList bills={day.items} />
              </div>
            </section>
          ))}
        </div>
      )}
    </section>
  );
}
