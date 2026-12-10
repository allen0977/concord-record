import { Link, createFileRoute } from "@tanstack/react-router";
import { PageIntro, sectionClass } from "@/components/shell";
import { loadVisits } from "@/lib/legislature/api";
import { privateHead } from "@/lib/legislature/page-head";
import type { SearchKind } from "@/lib/legislature/traffic";

const KIND_LABEL: Record<SearchKind, string> = {
  number: "A bill number",
  topic: "A topic",
  town: "A town",
  words: "Other words",
  withheld: "Left out",
};

export const Route = createFileRoute("/visits")({
  loader: () => loadVisits(),
  head: () => privateHead("Visits"),
  component: VisitsPage,
});

function Count({ label, n }: { label: string; n: number }) {
  return (
    <li className="flex items-baseline justify-between gap-4 border-b border-line py-2">
      <span>{label}</span>
      <span className="tabular-nums text-ink">{n}</span>
    </li>
  );
}

function VisitsPage() {
  const data = Route.useLoaderData();
  const marked = data.campaigns.filter((row) => row.source || row.campaign);

  return (
    <div>
      <PageIntro
        title="Who came, not who they are."
        lede="The last 28 days. Which door, which campaign, and whether the search was a number or a phrase. A name is not in this tally."
      />
      {!data.connected ? (
        <p className="text-muted">The counter is not connected. Nothing is being counted.</p>
      ) : (
        <div className="grid max-w-3xl gap-10">
          {data.error ? <p className="text-muted">{data.error}</p> : null}
          <p className="text-muted">
            Since {data.since}. {data.visits} {data.visits === 1 ? "visit" : "visits"}. {data.phone} on a phone, {data.desk} on a larger screen. A campaign is counted on the address that carried it.
          </p>

          <section>
            <h2 className={sectionClass}>Doors</h2>
            {data.doors.length === 0 ? <p className="mt-3 text-muted">No one has opened a page in this window.</p> : (
              <ul className="mt-3">
                {data.doors.map((row) => (
                  <Count key={row.label} label={row.label} n={row.n} />
                ))}
              </ul>
            )}
          </section>

          <section>
            <h2 className={sectionClass}>Campaigns</h2>
            {marked.length === 0 ? <p className="mt-3 text-muted">No marked link yet. A post has to name itself, or it looks like someone typed the address.</p> : (
              <ul className="mt-3">
                {marked.map((row) => (
                  <Count key={`${row.source}-${row.campaign}`} label={[row.source, row.campaign].filter(Boolean).join(" · ")} n={row.n} />
                ))}
              </ul>
            )}
          </section>

          <section>
            <h2 className={sectionClass}>Bills opened</h2>
            {data.bills.length === 0 ? <p className="mt-3 text-muted">No bill page in this window.</p> : (
              <ul className="mt-3">
                {data.bills.map((row) => (
                  <li key={row.path} className="flex items-baseline justify-between gap-4 border-b border-line py-2">
                    <Link to="/bill/$billId" params={{ billId: decodeURIComponent(row.path.slice("/bill/".length)) }} className="font-medium text-accent">
                      {decodeURIComponent(row.path.slice("/bill/".length))}
                    </Link>
                    <span className="tabular-nums text-ink">{row.n}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h2 className={sectionClass}>Searches</h2>
            <ul className="mt-3">
              {data.kinds.map((row) => (
                <Count key={row.kind} label={KIND_LABEL[row.kind]} n={row.n} />
              ))}
            </ul>
            {data.words.length > 0 ? (
              <ul className="mt-4">
                {data.words.map((row) => (
                  <Count key={row.value} label={row.value} n={row.n} />
                ))}
              </ul>
            ) : null}
          </section>
        </div>
      )}
    </div>
  );
}
