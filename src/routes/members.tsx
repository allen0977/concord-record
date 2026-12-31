import { createFileRoute, Link } from "@tanstack/react-router";
import { ShareBar } from "@/components/figures";
import { MakeHomeTown } from "@/components/preferences";
import { RememberTown } from "@/components/your-town";
import { houseSeats } from "@/lib/legislature/seats";
import { Offsite, Field, MailLink, OnThisPage, PageIntro, PageWord, Pager, PhoneLink, SearchMark, SideMark, StaffLine, buttonClass, controlClass, pageLinkClass, pageNextClass, sectionClass } from "@/components/shell";
import { loadMembers } from "@/lib/legislature/api";
import { CITIZENS_TOWN } from "@/lib/legislature/civic";
import { asQuery, searchAction, stringifySearch } from "@/lib/legislature/query";
import { rememberSearch } from "@/lib/legislature/traffic-client";
import { pageHead } from "@/lib/legislature/page-head";

const pageLink = pageLinkClass;
const pageNext = pageNextClass;

export const Route = createFileRoute("/members")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: asQuery(search.q, 120),
    chamber: search.chamber === "H" || search.chamber === "S" ? search.chamber : "",
    county: typeof search.county === "string" ? search.county : "",
    party: search.party === "R" || search.party === "D" || search.party === "I" ? search.party : "",
    page: Math.max(1, Math.floor(Number(search.page)) || 1),
  }),
  loaderDeps: ({ search }) => search,
  loader: ({ deps }) => loadMembers({ data: deps }),
  head: () => pageHead("Legislators", "New Hampshire senators and representatives. Search a name, a town, or a district."),
  component: MembersPage,
});

function MembersPage() {
  const search = Route.useSearch();
  const data = Route.useLoaderData();

  return (
    <div>
      <PageIntro
        title="Who represents you."
        lede="Search a town for the senator, the representatives, and the phone. Search a name for the bills they filed."
      />
      <p className="mb-6 max-w-3xl text-sm text-muted">
        House districts start over in every county. District 6 in Belknap is not district 6 in Cheshire. Pick the county, then the number. A city split into wards is still easier on{" "}
        <Offsite href={CITIZENS_TOWN} className="font-medium text-accent">
          Citizens Count
        </Offsite>
        .
      </p>
      <form
        key={`${search.q}|${search.chamber}|${search.county}|${search.party}`}
        action="/members"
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
            <input name="q" defaultValue={search.q} placeholder="A name, a district, or a town" className={controlClass} />
          </Field>
        </div>
        <Field label="Chamber">
          <select name="chamber" defaultValue={search.chamber} className={controlClass}>
            <option value="">Either</option>
            <option value="H">House</option>
            <option value="S">Senate</option>
          </select>
        </Field>
        <Field label="Party">
          <select name="party" defaultValue={search.party} className={controlClass}>
            <option value="">Any party</option>
            <option value="R">Republican</option>
            <option value="D">Democrat</option>
            <option value="I">Independent</option>
          </select>
        </Field>
        <Field label="County">
          <select name="county" defaultValue={search.county} className={controlClass}>
            <option value="">Any county</option>
            {data.facets.counties.map((county) => (
              <option key={county} value={county}>
                {county}
              </option>
            ))}
          </select>
        </Field>
        <div className="flex items-end">
          <button type="submit" className={buttonClass}>
            <SearchMark />
            Search
          </button>
        </div>
      </form>

      <OnThisPage
        links={[
          ...(data.town ? [{ href: "#town", label: `Who represents ${data.town.town}` }] : []),
          { href: "#roster", label: "The roster" },
          { href: "#sits", label: "Who sits there" },
        ]}
      />

      {data.town ? <RememberTown town={data.town.town} /> : null}
      {data.town ? <TownCard town={data.town} /> : null}

      <section id="roster" className="scroll-mt-6">
        <h2 className={`mt-8 ${sectionClass}`}>The roster</h2>
        <div className="mt-4">
          <MembersPager search={search} page={data.page} pages={data.pages} total={data.total} />
        </div>

      {data.items.length === 0 ? (
        <p className="mt-8 text-muted">
          {data.town ? "No one on the roster uses this as a mailing address. The card above is who represents the town." : "No legislator matched. Try a last name, a town, or set the chamber back to either."}
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]">
          {data.items.map((member) => {
            const place = [member.county, member.district ? `District ${member.district}` : ""].filter(Boolean).join(" · ");
            return (
              <li key={member.id}>
                <Link to="/member/$personId" params={{ personId: member.id }} search={{ life: "" }} className="flex items-start justify-between gap-3 px-4 py-3 hover:bg-chip/70">
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-medium">{member.name}</span>
                      <SideMark side={member.party} />
                    </span>
                    {place ? <span className="mt-1 block text-sm text-muted">{place}</span> : null}
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block text-sm tabular-nums text-muted">
                      {member.billCount} {member.billCount === 1 ? "bill" : "bills"}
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
      </section>
      <section id="sits" className="mt-10 scroll-mt-6">
        <h2 className={sectionClass}>Who sits there</h2>
        <p className="mt-2 max-w-xl text-sm text-muted">The whole roster, not this search. An empty seat is not in the file.</p>
        <ChamberBalance name="House" chamber="H" tally={data.body.house} search={search} />
        <ChamberBalance name="Senate" chamber="S" tally={data.body.senate} search={search} />
      </section>
    </div>
  );
}

function ChamberBalance({
  name,
  chamber,
  tally,
  search,
}: {
  name: string;
  chamber: "H" | "S";
  tally: { r: number; d: number; i: number };
  search: { chamber: string; party: string };
}) {
  const href = (party: "R" | "D" | "I") => {
    const on = search.chamber === chamber && search.party === party;
    return `/members${stringifySearch({ chamber, party: on ? "" : party })}`;
  };
  return (
    <div className="mt-4">
      <p className="text-sm font-medium">{name}</p>
      <ShareBar
        parts={[
          { label: "Republican", count: tally.r, className: "bg-gop", href: href("R"), current: search.chamber === chamber && search.party === "R" },
          {
            label: "Democrat",
            count: tally.d,
            className: "bg-[#3e7eb5]",
            style: { backgroundImage: "repeating-linear-gradient(135deg, transparent 0 3px, rgba(255,255,255,0.45) 3px 4px)" },
            href: href("D"),
            current: search.chamber === chamber && search.party === "D",
          },
          { label: "Independent", count: tally.i, className: "bg-mix", href: href("I"), current: search.chamber === chamber && search.party === "I" },
        ]}
      />
    </div>
  );
}

function MembersPager({
  search,
  page,
  pages,
  total,
}: {
  search: { q: string; chamber: string; county: string; party: string; page: number };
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
      previous={
        page > 1 ? (
          <Link to="/members" search={{ q: search.q, chamber: search.chamber, county: search.county, party: search.party, page: page - 1 }} aria-label="Previous page" className={pageLink}>
            <PageWord direction="back">Previous</PageWord>
          </Link>
        ) : undefined
      }
      next={
        page < pages ? (
          <Link to="/members" search={{ q: search.q, chamber: search.chamber, county: search.county, party: search.party, page: page + 1 }} aria-label="Next page" className={pageNext}>
            <PageWord direction="forward">Next</PageWord>
          </Link>
        ) : undefined
      }
    />
  );
}

type TownPerson = {
  name: string;
  district: string;
  phone: string;
  email: string;
  staff: string;
  staffEmail: string;
  place: string;
  party: string;
  memberId: string;
  roster: string;
};

function TownCard({
  town,
}: {
  town: {
    town: string;
    url: string;
    error: string;
    read: string;
    disagree: boolean;
    unread: boolean;
    senator: TownPerson | null;
    representatives: TownPerson[];
  };
}) {
  return (
    <section id="town" className="mt-6 scroll-mt-6 rounded-md border border-line bg-raised p-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] sm:p-5">
      <h2 className={sectionClass}>Who represents {town.town}</h2>
      <p className="mt-2 max-w-3xl text-sm text-muted">
        From the state's town page, as of {town.read}. The phone is theirs. A street address is not copied.{" "}
        <Offsite href={town.url} className="font-medium text-accent">
          Official town page
        </Offsite>
        .
      </p>
      <MakeHomeTown town={town.town} />
      {town.unread ? (
        <p className="mt-3 max-w-3xl text-sm text-muted">This town was not in the last reading. Use the official page until the next one.</p>
      ) : town.disagree ? (
        <p className="mt-3 max-w-3xl text-sm text-muted">
          {town.error
            ? "The town page did not name a senator. Use the official page before you rely on this."
            : "A name below is on the town page and not confirmed by the roster. The roster is who holds the seat. Use the official page before you rely on the unconfirmed name."}
        </p>
      ) : (
        <p className="mt-3 max-w-3xl text-sm text-muted">The roster agrees.</p>
      )}
      {town.senator ? <TownPersonRow person={town.senator} role="Senator" /> : null}
      {town.representatives.length ? (
        <div className="mt-4">
          <h3 className="text-sm font-medium text-muted">Representatives</h3>
          <HouseDistrictNote districts={town.representatives.map((person) => person.district)} town={town.town} />
          <ul className="mt-2 divide-y divide-line">
            {town.representatives.map((person) => (
              <li key={`${person.name}-${person.district}`}>
                <TownPersonRow person={person} role="Representative" />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <p className="mt-4 text-sm">
        <Link
          to="/bills"
          search={{ q: town.town, topic: "", chamber: "", status: "", year: "all", committee: "", moving: "all", sort: "recent", page: 1 }}
          className="font-medium text-accent"
        >
          Bills that name {town.town}
        </Link>
      </p>
      <p className="mt-1 max-w-3xl text-sm text-muted">The wording and the docket both count. A hearing in {town.town} matches too.</p>
    </section>
  );
}

function HouseDistrictNote({ districts, town }: { districts: string[]; town: string }) {
  const seats = houseSeats(districts);
  if (seats.kind === "floterial") {
    return (
      <p className="mt-2 max-w-3xl text-sm text-muted">
        District {seats.extra} is floterial. It sits on top of District {seats.base}.
      </p>
    );
  }
  if (seats.kind === "several") {
    return (
      <p className="mt-2 max-w-3xl text-sm text-muted">
        {town} is listed as more than one House district. The wards are together here. The official page separates them.
      </p>
    );
  }
  return null;
}

function TownPersonRow({ person, role }: { person: TownPerson; role: string }) {
  const name = person.memberId ? (
    <Link to="/member/$personId" params={{ personId: person.memberId }} search={{ life: "" }} className="font-medium text-ink hover:text-accent">
      {person.name}
    </Link>
  ) : (
    <span className="font-medium">{person.name}</span>
  );
  return (
    <div className="py-2">
      <p className="flex flex-wrap items-center gap-2">
        {name}
        {person.party ? <SideMark side={person.party} /> : null}
        <span className="text-sm text-muted">
          {role}
          {person.district ? ` · District ${person.district}` : ""}
          {person.place ? ` · ${person.place}` : ""}
          {person.roster !== "matched" ? " · Not confirmed by the roster" : ""}
        </span>
      </p>
      {person.phone ? <PhoneLink phone={person.phone} className="mt-1 text-sm font-medium text-accent" /> : null}
      {person.email ? <MailLink email={person.email} className="mt-1 text-sm font-medium text-accent" /> : null}
      {person.staff ? <StaffLine name={person.staff} className="mt-1" /> : null}
    </div>
  );
}