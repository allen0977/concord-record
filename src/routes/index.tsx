import { createFileRoute, Link } from "@tanstack/react-router";
import { BillList } from "@/components/bill-row";
import { ExternalMark, Field, OnThisPage, PageIntro, PersonMark, SearchMark, SpeakMark, WeekMark, buttonClass, controlClass, sectionClass } from "@/components/shell";
import { loadHome } from "@/lib/legislature/api";
import { CITIZENS_TOWN } from "@/lib/legislature/civic";
import { searchAction } from "@/lib/legislature/query";

export const Route = createFileRoute("/")({
  loader: () => loadHome(),
  component: Home,
});

function Home() {
  const data = Route.useLoaderData();

  return (
    <div>
      <PageIntro
        title="What they are meeting about, without the scavenger hunt."
        lede="Bills, hearings, and what changed, in one place. The official site keeps about a week of the calendar and puts the rest behind another click."
      />

      <form
        action="/bills"
        method="get"
        className="rounded-md border border-line p-4 sm:p-5"
        onSubmit={(event) => {
          event.preventDefault();
          window.location.assign(searchAction(event.currentTarget));
        }}
      >
        <input type="hidden" name="year" value="all" />
        <input type="hidden" name="moving" value="all" />
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <div className="min-w-0 flex-1">
            <Field label="Search a bill, a topic, or a name">
              <input name="q" placeholder="Education, HB 112, a sponsor's name" className={controlClass} />
            </Field>
          </div>
          <button type="submit" className={`${buttonClass} sm:w-auto`}>
            <SearchMark />
            Search
          </button>
        </div>
      </form>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Link to="/upcoming" className="lead rounded-md border border-line border-l-2 border-l-accent px-4 py-4 hover:border-accent">
          <p className="flex items-center gap-2 font-medium">
            <SpeakMark />
            Where you can still speak
          </p>
          <p className="mt-1 text-sm text-muted">Hearings from today forward. Public hearings are marked as the place to testify.</p>
        </Link>
        <Link to="/week" className="rounded-md border border-line px-4 py-4 hover:border-accent">
          <p className="flex items-center gap-2 text-muted">
            <WeekMark />
            What happened this week
          </p>
          <p className="mt-1 text-sm text-muted">The last seven days of bill actions. If none are recorded, it shows the newest week instead.</p>
        </Link>
        <Link to="/members" search={{ q: "", chamber: "", county: "", page: 1 }} className="rounded-md border border-line px-4 py-4 hover:border-accent sm:col-span-2">
          <p className="flex items-center gap-2 text-muted">
            <PersonMark />
            Who represents you
          </p>
          <p className="mt-1 text-sm text-muted">Search a town for the senator, the representatives, and the phone.</p>
        </Link>
      </div>
      <p className="mt-3 text-sm text-muted">
        Cities split into wards are still clearest on{" "}
        <a href={CITIZENS_TOWN} className="font-medium text-accent" target="_blank" rel="noreferrer">
          Citizens Count
          <ExternalMark />
          <span className="sr-only"> (opens another site)</span>
        </a>
        .
      </p>

      <OnThisPage
        links={[
          { href: "#topics", label: "Topics" },
          { href: "#boards", label: "Boards" },
          { href: "#recent", label: "Latest action" },
        ]}
      />

      <section id="topics" className="mt-10 scroll-mt-6">
        <div className="mb-4 flex items-end justify-between gap-3">
          <h2 className={sectionClass}>Browse by topic</h2>
          <Link to="/bills" search={{ q: "", topic: "", chamber: "", status: "", year: "2026", committee: "", moving: "moving", sort: "recent", page: 1 }} className="text-sm font-medium text-accent">
            Still moving
          </Link>
        </div>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.topicCounts.map((topic) => (
            <li key={topic.name}>
              <Link
                to="/bills"
                search={{ q: "", topic: topic.name, chamber: "", status: "", year: "2026", committee: "", moving: "moving", sort: "recent", page: 1 }}
                className="flex h-full items-center justify-between rounded-md border border-line px-4 py-4 hover:border-accent"
              >
                <span className="font-medium">{topic.name}</span>
                <span className="rounded-md bg-chip px-2 py-1 text-sm tabular-nums text-muted">{topic.count}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-muted">Counts are bills still moving. A bill can be in more than one topic.</p>
      </section>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <section id="boards" className="scroll-mt-6">
          <div className="mb-4 flex items-end justify-between">
            <h2 className={sectionClass}>Boards and commissions</h2>
            <Link to="/schedule" className="text-sm font-medium text-accent">
              Full list
            </Link>
          </div>
          {data.upcoming.length === 0 ? (
            <p className="text-muted">Nothing upcoming in the published window.</p>
          ) : (
            <ul className="divide-y divide-line overflow-hidden rounded-md border border-line">
              {data.upcoming.map((meeting) => (
                <li key={meeting.id} className="px-4 py-4">
                  <p className="text-sm text-muted">{meeting.kind} · {meeting.when}</p>
                  <p className="mt-1 font-medium">{meeting.title}</p>
                  {meeting.place ? <p className="text-sm text-muted">{meeting.place}</p> : null}
                </li>
              ))}
            </ul>
          )}
        </section>
        <section id="recent" className="scroll-mt-6">
          <div className="mb-4 flex items-end justify-between">
            <h2 className={sectionClass}>Latest action</h2>
            <Link to="/week" className="text-sm font-medium text-accent">
              This week
            </Link>
          </div>
          <BillList bills={data.recent} />
        </section>
      </div>
    </div>
  );
}
