import { createFileRoute, Link } from "@tanstack/react-router";
import { ShareBar } from "@/components/figures";
import { Field, PageIntro, PageWord, Pager, SearchMark, buttonClass, controlClass, pageLinkClass, pageNextClass } from "@/components/shell";
import { SessionRow } from "@/components/session-row";
import { loadHearings } from "@/lib/legislature/api";
import { pageHead } from "@/lib/legislature/page-head";
import type { HearingSearch } from "@/lib/legislature/types";
import { asQuery, searchAction, stringifySearch } from "@/lib/legislature/query";
import { rememberSearch } from "@/lib/legislature/traffic-client";

export const Route = createFileRoute("/hearings")({
  validateSearch: (search: Record<string, unknown>): HearingSearch => ({
    q: asQuery(search.q, 200),
    topic: typeof search.topic === "string" ? search.topic : "",
    kind: search.kind === "hearing" || search.kind === "executive" || search.kind === "work" ? search.kind : "",
    page: Math.max(1, Math.floor(Number(search.page)) || 1),
  }),
  loaderDeps: ({ search }) => search,
  loader: ({ deps }) => loadHearings({ data: deps }),
  head: () => pageHead("Past hearings", "Hearings that already happened. They stay here after the official calendar moves on."),
  component: HearingsPage,
});

function kindHref(search: HearingSearch, kind: HearingSearch["kind"]) {
  return `/hearings${stringifySearch({ q: search.q, topic: search.topic, kind: search.kind === kind ? "" : kind })}`;
}

function HearingsPage() {
  const search = Route.useSearch();
  const data = Route.useLoaderData();

  return (
    <div>
      <PageIntro
        title="What committees already heard."
        lede="These hearings already happened. The calendar forgets. This page does not."
      />
      <form
        key={JSON.stringify(search)}
        action="/hearings"
        method="get"
        className="grid grid-cols-1 gap-3 rounded-md border border-line bg-raised p-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] sm:grid-cols-2 lg:grid-cols-3"
        onSubmit={(event) => {
          event.preventDefault();
          rememberSearch(event.currentTarget);
          window.location.assign(searchAction(event.currentTarget));
        }}
      >
        <div className="sm:col-span-2 lg:col-span-3">
          <Field label="Search">
            <input name="q" defaultValue={search.q} placeholder="Education, Room 100, HB 112" className={controlClass} />
          </Field>
        </div>
        <Field label="Topic">
          <select name="topic" defaultValue={search.topic} className={controlClass}>
            <option value="">Any topic</option>
            {data.topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Kind">
          <select name="kind" defaultValue={search.kind} className={controlClass}>
            <option value="">Any</option>
            <option value="hearing">Hearing</option>
            <option value="executive">Executive session</option>
            <option value="work">Work session</option>
          </select>
        </Field>
        <div className="flex items-end">
          <button type="submit" className={buttonClass}>
            <SearchMark />
            Search
          </button>
        </div>
      </form>
      <ShareBar
        caption="Choose a kind to narrow the list. A public hearing is the one where you could have spoken."
        parts={[
          { label: "public hearings", count: data.kinds.hearing, className: "bg-ink", href: kindHref(search, "hearing"), current: search.kind === "hearing" },
          { label: "executive sessions", count: data.kinds.executive, className: "bg-exec", href: kindHref(search, "executive"), current: search.kind === "executive" },
          { label: "work sessions", count: data.kinds.work, className: "bg-work", href: kindHref(search, "work"), current: search.kind === "work" },
        ]}
      />

      <div className="mt-6">
        <Pager
          page={data.page}
          pages={data.pages}
          total={data.total}
          unit="hearings"
          previous={
            data.page > 1 ? (
              <Link to="/hearings" search={{ ...search, page: data.page - 1 }} aria-label="Previous page" className={pageLinkClass}>
                <PageWord direction="back">Previous</PageWord>
              </Link>
            ) : undefined
          }
          next={
            data.page < data.pages ? (
              <Link to="/hearings" search={{ ...search, page: data.page + 1 }} aria-label="Next page" className={pageNextClass}>
                <PageWord direction="forward">Next</PageWord>
              </Link>
            ) : undefined
          }
        />
      </div>

      {data.items.length === 0 ? (
        <p className="mt-8 text-muted">No hearing lines matched.</p>
      ) : (
        <ul className="mt-4 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]">
          {data.items.map((item, index) => (
            <li key={`${item.billId}-${item.when}-${index}`}>
              <SessionRow
                  item={{
                    billId: item.billId,
                    kind: item.kind,
                    when: item.when,
                    place: item.place,
                    number: item.number,
                    side: item.side,
                    title: item.title,
                    topics: item.topics,
                  }}
                />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
