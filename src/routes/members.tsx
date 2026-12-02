import { createFileRoute, Link } from "@tanstack/react-router";
import { Offsite, PageIntro, SearchMark, controlClass } from "@/components/shell";
import { loadMembers } from "@/lib/legislature/api";
import { CITIZENS_TOWN } from "@/lib/legislature/civic";

export const Route = createFileRoute("/members")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q : "",
  }),
  loaderDeps: ({ search }) => search,
  loader: ({ deps }) => loadMembers({ data: deps.q }),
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
      <p className="mt-4 text-sm text-muted">
        {data.total.toLocaleString()} members{data.total > data.items.length ? `, showing the first ${data.items.length}` : ""}.
      </p>
      <ul className="mt-3 divide-y divide-line rounded-3xl border border-line bg-raised">
        {data.items.map((member) => (
          <li key={member.id}>
            <Link to="/member/$personId" params={{ personId: member.id }} className="flex items-baseline justify-between gap-3 px-4 py-3 hover:bg-paper">
              <span>
                <span className="font-medium">{member.name}</span>
                <span className="mt-1 block text-sm text-muted">
                  {[member.chamber, member.party, member.county, member.district ? `District ${member.district}` : ""].filter(Boolean).join(" · ")}
                </span>
              </span>
              <span className="text-sm tabular-nums text-muted">{member.billCount}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
