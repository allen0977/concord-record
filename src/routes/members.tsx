import { createFileRoute, Link } from "@tanstack/react-router";
import { Offsite, PageIntro, PageWord, Pager, SearchMark, SideMark, controlClass } from "@/components/shell";
import { loadMembers } from "@/lib/legislature/api";
import { CITIZENS_TOWN } from "@/lib/legislature/civic";

const pageLink = "inline-flex h-11 items-center rounded-lg border border-line bg-raised px-3 font-medium";
const pageNext = "inline-flex h-11 items-center rounded-lg bg-accent px-3 font-medium text-accent-fg";

export const Route = createFileRoute("/members")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q : "",
    page: Math.max(1, Math.floor(Number(search.page)) || 1),
  }),
  loaderDeps: ({ search }) => search,
  loader: ({ deps }) => loadMembers({ data: deps }),
  head: () => ({ meta: [{ title: "Legislators · Concord Record" }] }),
  component: MembersPage,
});

function MembersPage() {
  const search = Route.useSearch();
  const data = Route.useLoaderData();

  return (
    <div>
      <PageIntro
        kicker="Legislators"
        title="Who filed it."
        lede="The current House and Senate. Search a name to see the bills they sponsored. A town often matches the State House, where their mail goes, not the town they represent."
      />
      <p className="mb-6 max-w-3xl text-sm text-muted">
        A town search here matches the mailing address, which is often the State House.{" "}
        <Offsite href={CITIZENS_TOWN} className="font-medium text-accent">
          Citizens Count lists who represents a town
        </Offsite>
        , including the cities that are split into wards.
      </p>
      <form key={search.q} action="/members" method="get" className="flex flex-col gap-2 rounded-3xl border border-line bg-raised p-4 sm:flex-row">
        <label className="sr-only" htmlFor="member-q">
          Search members
        </label>
        <input id="member-q" name="q" defaultValue={search.q} placeholder="A legislator's name" className={controlClass} />
        <button type="submit" className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 font-medium text-accent-fg">
          <SearchMark />
          Search
        </button>
      </form>

      <div className="mt-6">
        <MembersPager search={search} page={data.page} pages={data.pages} total={data.total} />
      </div>

      {data.items.length === 0 ? (
        <p className="mt-8 text-muted">No legislator matched. Try a last name.</p>
      ) : (
        <ul className="mt-4 divide-y divide-line rounded-3xl border border-line bg-raised">
          {data.items.map((member) => {
            const place = [member.county, member.district ? `District ${member.district}` : ""].filter(Boolean).join(" · ");
            return (
              <li key={member.id}>
                <Link to="/member/$personId" params={{ personId: member.id }} className="flex items-start justify-between gap-3 px-4 py-3 hover:bg-paper">
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-medium">{member.name}</span>
                      <SideMark side={member.party} />
                    </span>
                    {place ? <span className="mt-1 block text-sm text-muted">{place}</span> : null}
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block text-sm tabular-nums text-muted">
                      {member.billCount}
                      <span className="sr-only"> bills</span>
                    </span>
                    <span className="mt-1 block text-sm text-muted">{member.chamber}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      {data.pages > 1 ? (
        <div className="mt-6">
          <MembersPager search={search} page={data.page} pages={data.pages} total={data.total} />
        </div>
      ) : null}
    </div>
  );
}

function MembersPager({
  search,
  page,
  pages,
  total,
}: {
  search: { q: string; page: number };
  page: number;
  pages: number;
  total: number;
}) {
  return (
    <Pager
      page={page}
      pages={pages}
      total={total}
      unit="members"
      note="last name"
      previous={
        page > 1 ? (
          <Link to="/members" search={{ q: search.q, page: page - 1 }} aria-label="Previous page" className={pageLink}>
            <PageWord direction="back">Previous</PageWord>
          </Link>
        ) : undefined
      }
      next={
        page < pages ? (
          <Link to="/members" search={{ q: search.q, page: page + 1 }} aria-label="Next page" className={pageNext}>
            <PageWord direction="forward">Next</PageWord>
          </Link>
        ) : undefined
      }
    />
  );
}