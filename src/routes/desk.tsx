import { createFileRoute } from "@tanstack/react-router";
import { BillList } from "@/components/bill-row";
import { PageIntro, sectionClass } from "@/components/shell";
import { loadDesk } from "@/lib/legislature/api";
import { pageHead } from "@/lib/legislature/page-head";

export const Route = createFileRoute("/desk")({
  loader: () => loadDesk(),
  head: () =>
    pageHead(
      "On the Governor's desk",
      "Bills that passed both chambers and are not yet law. A veto stays here until the chamber sustains it or overrides it.",
    ),
  component: DeskPage,
});

function DeskPage() {
  const data = Route.useLoaderData();
  const total = data.waiting.length + data.vetoes.length;
  return (
    <div>
      <PageIntro
        kicker="The Governor"
        title="On the Governor's desk"
        lede="Both chambers said yes. The Governor has not had the last word. A veto stays here until the chamber votes on it."
      />
      {total === 0 ? (
        <p className="mt-6 max-w-3xl">The desk is clear. Enjoy the quiet. It does not keep.</p>
      ) : (
        <div className="mt-8 space-y-10">
          {data.waiting.length ? (
            <section>
              <h2 className={sectionClass}>Waiting on a signature</h2>
              <p className="mt-2 text-sm text-muted">Enrolled. No signature on the docket yet.</p>
              <div className="mt-3">
                <BillList bills={data.waiting} />
              </div>
            </section>
          ) : null}
          {data.vetoes.length ? (
            <section>
              <h2 className={sectionClass}>Vetoed, not finished</h2>
              <p className="mt-2 text-sm text-muted">The Governor sent it back. The chamber has not sustained that veto, or overridden it.</p>
              <div className="mt-3">
                <BillList bills={data.vetoes} />
              </div>
            </section>
          ) : null}
        </div>
      )}
      {data.recent.length ? (
        <section className="mt-10">
          <h2 className={sectionClass}>What left lately</h2>
          <p className="mt-2 max-w-3xl text-sm text-muted">The newest twelve. Signed, or the veto was already voted. The rest of the laws are under Bills.</p>
          <div className="mt-3">
            <BillList bills={data.recent} roleFor={(bill) => bill.left} />
          </div>
        </section>
      ) : null}
    </div>
  );
}
