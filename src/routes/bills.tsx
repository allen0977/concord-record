import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { BillNumber, ChamberWord, Field, lifeClass, PageIntro, PageWord, Pager, SearchMark, SideMark, controlClass } from "@/components/shell";
import { loadBills } from "@/lib/legislature/api";
import type { BillSearch } from "@/lib/legislature/types";
import { asQuery } from "@/lib/legislature/query";

const pageLink = "inline-flex h-11 items-center rounded-lg border border-line bg-raised px-3 font-medium";
const pageNext = "inline-flex h-11 items-center rounded-lg bg-accent px-3 font-medium text-accent-fg";

export const Route = createFileRoute("/bills")({
  validateSearch: (search: Record<string, unknown>): BillSearch => ({
    q: asQuery(search.q, 200),
    topic: typeof search.topic === "string" ? search.topic : "",
    chamber: search.chamber === "H" || search.chamber === "S" ? search.chamber : "",
    status: typeof search.status === "string" ? search.status : "",
    year: search.year === "2025" || search.year === 2025 ? "2025" : search.year === "all" ? "all" : "2026",
    committee: typeof search.committee === "string" ? search.committee : "",
    moving: search.moving === "all" ? "all" : "moving",
    sort: search.sort === "number" ? "number" : "recent",
    page: Math.max(1, Math.floor(Number(search.page)) || 1),
  }),
  loaderDeps: ({ search }) => search,
  loader: ({ deps }) => loadBills({ data: deps }),
  head: () => ({ meta: [{ title: "Bills · Concord Record" }] }),
  component: BillsPage,
});

function BillsPage() {
  const search = Route.useSearch();
  const data = Route.useLoaderData();

  return (
    <div>
      <PageIntro
        kicker="Bills"
        title="One page for the bill, not six."
        lede="The list opens on bills that are still moving. Each row is one sentence about where that bill stands. A switch shows laws and bills that already died."
      />
      <BillFilters key={JSON.stringify({ ...search, page: 1 })} search={search} facets={data.facets} />

      <div className="mt-6">
        <BillsPager search={search} page={data.page} pages={data.pages} total={data.total} showSort />
      </div>

      {data.items.length === 0 ? (
        <p className="mt-8 text-muted">
          {search.moving === "moving"
            ? "Nothing matched among bills still moving. Switch “Which bills” to everything on the record, or try a broader topic."
            : "Nothing matched. Try a broader topic, or switch the session year to both."}
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-line rounded-3xl border border-line bg-raised">
          {data.items.map((bill) => (
            <li key={bill.id}>
              <Link to="/bill/$billId" params={{ billId: bill.id }} className="block px-4 py-4 hover:bg-paper sm:px-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="flex min-w-0 flex-wrap items-center gap-2">
                    <BillNumber number={bill.number} label={false} className="font-medium tracking-wide" />
                    <SideMark side={bill.side} />
                  </p>
                  <ChamberWord number={bill.number} />
                </div>
                <p className="mt-1 text-lg leading-snug">{bill.title}</p>
                {bill.sponsors ? <p className="mt-2 text-sm font-medium text-ink">{bill.sponsors}</p> : null}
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
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6">
        <BillsPager search={search} page={data.page} pages={data.pages} total={data.total} />
      </div>
    </div>
  );
}

function BillFilters({
  search,
  facets,
}: {
  search: BillSearch;
  facets: {
    topics: string[];
    statuses: { code: string; name: string }[];
    committees: { code: string; name: string; chamber: string }[];
  };
}) {
  const [chamber, setChamber] = useState(search.chamber);
  const [committee, setCommittee] = useState(() => keptCommittee(facets.committees, search.chamber, search.committee));
  const groups = chamber === "H" ? ["House"] : chamber === "S" ? ["Senate"] : ["House", "Senate"];

  function changeChamber(next: string) {
    setChamber(next);
    setCommittee((current) => keptCommittee(facets.committees, next, current));
  }

  return (
    <form action="/bills" method="get" className="grid grid-cols-1 gap-3 rounded-3xl border border-line bg-raised p-4 sm:grid-cols-2 lg:grid-cols-3">
      <input type="hidden" name="sort" value={search.sort} />
      <div className="sm:col-span-2 lg:col-span-3">
        <Field label="Search">
          <input name="q" defaultValue={search.q} placeholder="School funding, a bill number, a name" className={controlClass} />
        </Field>
      </div>
      <Field label="Topic">
        <select name="topic" defaultValue={search.topic} className={controlClass}>
          <option value="">Any topic</option>
          {facets.topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Chamber of origin">
        <select name="chamber" value={chamber} onChange={(event) => changeChamber(event.target.value)} className={controlClass}>
          <option value="">Either</option>
          <option value="H">House</option>
          <option value="S">Senate</option>
        </select>
      </Field>
      <Field label="Where it stands">
        <select name="status" defaultValue={search.status} className={controlClass}>
          <option value="">Any status</option>
          {facets.statuses.map((status) => (
            <option key={status.code} value={status.code}>
              {status.name}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Which bills">
        <select name="moving" defaultValue={search.moving} className={controlClass}>
          <option value="moving">Still moving</option>
          <option value="all">Everything on the record</option>
        </select>
      </Field>
      <Field label="Session year">
        <select name="year" defaultValue={search.year} className={controlClass}>
          <option value="2026">2026, with titles</option>
          <option value="2025">2025, docket only</option>
          <option value="all">Both years</option>
        </select>
      </Field>
      <Field label="Committee">
        <select name="committee" value={committee} onChange={(event) => setCommittee(event.target.value)} className={controlClass}>
          <option value="">Any committee</option>
          {groups.map((group) => {
            const items = facets.committees.filter((item) => item.chamber === group);
            if (!items.length) return null;
            return (
              <optgroup key={group} label={group}>
                {items.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.name}
                  </option>
                ))}
              </optgroup>
            );
          })}
        </select>
      </Field>
      <div className="flex items-end">
        <button type="submit" className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 font-medium text-accent-fg">
          <SearchMark />
          Search
        </button>
      </div>
    </form>
  );
}

function keptCommittee(committees: { code: string; chamber: string }[], chamber: string, committee: string): string {
  if (!committee) return "";
  const allowed = chamber === "H" ? "House" : chamber === "S" ? "Senate" : "";
  if (!allowed) return committee;
  return committees.some((item) => item.code === committee && item.chamber === allowed) ? committee : "";
}

function BillsPager({
  search,
  page,
  pages,
  total,
  showSort,
}: {
  search: BillSearch;
  page: number;
  pages: number;
  total: number;
  showSort?: boolean;
}) {
  return (
    <Pager
      page={page}
      pages={pages}
      total={total}
      aside={showSort ? <SortControl search={search} /> : undefined}
      previous={
        page > 1 ? (
          <Link to="/bills" search={{ ...search, page: page - 1 }} aria-label="Previous page" className={pageLink}>
            <PageWord direction="back">Previous</PageWord>
          </Link>
        ) : undefined
      }
      next={
        page < pages ? (
          <Link to="/bills" search={{ ...search, page: page + 1 }} aria-label="Next page" className={pageNext}>
            <PageWord direction="forward">Next</PageWord>
          </Link>
        ) : undefined
      }
    />
  );
}

function SortControl({ search }: { search: BillSearch }) {
  const navigate = useNavigate();
  return (
    <label className="flex items-center text-sm text-muted">
      <span className="sr-only">Sort</span>
      <select
        aria-label="Sort"
        className={`${controlClass} w-auto text-sm`}
        value={search.sort}
        onChange={(event) => {
          const sort = event.target.value === "number" ? "number" : "recent";
          void navigate({ to: "/bills", search: { ...search, sort, page: 1 } });
        }}
      >
        <option value="recent">Latest action</option>
        <option value="number">Bill number</option>
      </select>
    </label>
  );
}
