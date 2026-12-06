import { createFileRoute } from "@tanstack/react-router";
import { BillList } from "@/components/bill-row";
import { PageIntro, sectionClass } from "@/components/shell";
import { loadDesk } from "@/lib/legislature/api";
import { pageHead } from "@/lib/legislature/page-head";

export const Route = createFileRoute("/desk")({
  loader: () => loadDesk(),
  head: () =>
    pageHead(
      "On the governor's desk",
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
        kicker="The governor"
        title="On the governor's desk"
        lede="Passed both chambers. Not signed, and not dead. A veto stays here until the chamber votes on it."
      />
      {total === 0 ? (
        <p className="mt-6 max-w-3xl text-muted">Nothing is waiting on a signature. The bills that got this far were signed, or the veto was sustained.</p>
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
              <p className="mt-2 text-sm text-muted">The governor sent it back. The chamber has not sustained or overridden that veto.</p>
              <div className="mt-3">
                <BillList bills={data.vetoes} />
              </div>
            </section>
          ) : null}
        </div>
      )}
    </div>
  );
}
