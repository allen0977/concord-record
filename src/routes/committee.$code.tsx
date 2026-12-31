import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { BillList } from "@/components/bill-row";
import { AddToCalendar } from "@/components/calendar";
import { SessionRow } from "@/components/session-row";
import { Offsite, OnThisPage, PageIntro, SideMark, sectionClass } from "@/components/shell";
import { loadCommittee } from "@/lib/legislature/api";
import { pageHead } from "@/lib/legislature/page-head";

export const Route = createFileRoute("/committee/$code")({
  loader: async ({ params }) => {
    const committee = await loadCommittee({ data: params.code });
    if (!committee) throw notFound();
    return committee;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData ? `${loaderData.chamber} ${loaderData.name}` : "Committee",
      loaderData
        ? `Hearings still ahead for the ${loaderData.chamber} ${loaderData.name} committee, and the bills that have not left it.`
        : "That committee is not in this record.",
    ),
  notFoundComponent: () => (
    <div>
      <h1 className="font-serif text-3xl font-medium">That committee is not in this record.</h1>
      <Link to="/bills" search={{ q: "", topic: "", chamber: "", status: "", year: "current", committee: "", moving: "moving", sort: "recent", page: 1 }} className="mt-4 inline-block text-accent">
        Back to bills
      </Link>
    </div>
  ),
  component: CommitteePage,
});

function CommitteePage() {
  const committee = Route.useLoaderData();
  const hearings = committee.hearings.reduce((sum, day) => sum + day.items.length, 0);
  return (
    <div>
      <PageIntro
        kicker={`${committee.chamber} committee`}
        title={committee.name}
        lede="Hearings you can still attend, then the bills that have not left. Who sits here is listed. The biography stayed on the state's page."
      />
      {committee.officialUrl ? (
        <p className="mt-4 text-sm font-medium">
          <Offsite href={committee.officialUrl} className="text-accent">
            Official committee page
          </Offsite>
        </p>
      ) : null}
      <OnThisPage
        links={[
          { href: "#hearings", label: "Hearings" },
          { href: "#here", label: "Still here" },
          { href: "#members", label: "Who sits here" },
        ]}
      />
      <section id="hearings" className="scroll-mt-6">
        <h2 className={sectionClass}>Hearings</h2>
        {hearings === 0 ? (
          <p className="mt-3 max-w-3xl text-muted">Nothing is dated from today on. The pile below has not gone anywhere.</p>
        ) : (
          <div className="mt-4 space-y-8">
            {committee.hearings.map((day) => (
              <section key={day.day}>
                <h3 className="font-medium">{day.label}</h3>
                <ul className="mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]">
                  {day.items.map((item) => (
                    <li key={`${item.billId}-${item.start}`}>
                      <SessionRow
                        item={{
                          billId: item.billId,
                          kind: item.note,
                          when: item.time,
                          place: item.place,
                          number: item.number,
                          side: item.side,
                          title: item.title,
                          plain: item.plain,
                          topics: item.topics,
                        }}
                      />
                      {item.start ? (
                        <p className="px-4 pb-3 sm:px-5">
                          <AddToCalendar
                            event={{
                              uid: `hearing-${item.billId}-${item.start}`,
                              title: `${item.number} hearing`,
                              start: item.start,
                              place: item.place,
                              description: `${item.note} ${item.title}`,
                            }}
                          />
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </section>
      <section id="here" className="mt-10 scroll-mt-6">
        <h2 className={sectionClass}>
          Still here
          {committee.bills.length > 1 ? <span className="ml-2 text-base font-normal text-muted">{committee.bills.length}</span> : null}
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-muted">Assigned here, and not yet law or dead.</p>
        {committee.bills.length === 0 ? (
          <p className="mt-3 text-muted">Nothing is still in front of this committee.</p>
        ) : (
          <div className="mt-3">
            <BillList bills={committee.bills} />
          </div>
        )}
        {committee.named > committee.bills.length ? (
          <p className="mt-4 text-sm">
            <Link
              to="/bills"
              search={{ q: "", topic: "", chamber: "", status: "", year: String(committee.session), committee: committee.code, moving: "all", sort: "recent", page: 1 }}
              className="font-medium text-accent"
            >
              {committee.named - committee.bills.length} already left
            </Link>
          </p>
        ) : null}
      </section>
      <section id="members" className="mt-10 scroll-mt-6">
        <h2 className={sectionClass}>
          Who sits here
          {committee.members.length > 1 ? <span className="ml-2 text-base font-normal text-muted">{committee.members.length}</span> : null}
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-muted">From the posted roster. A home street is not copied.</p>
        {committee.members.length === 0 ? (
          <p className="mt-3 text-muted">No one in that roster is listed here. The state's page has the names.</p>
        ) : (
          <ul className="mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]">
            {committee.members.map((person) => (
              <li key={person.id} className="flex flex-wrap items-center gap-2 px-4 py-3">
                <Link to="/member/$personId" params={{ personId: person.id }} search={{ life: "" }} className="font-medium text-accent">
                  {person.name}
                </Link>
                <SideMark side={person.party} />
                {person.district ? <span className="text-sm text-muted">District {person.district}</span> : null}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
