import { createFileRoute, Link } from "@tanstack/react-router";
import { BillList } from "@/components/bill-row";
import { AddToCalendar } from "@/components/calendar";
import { SessionRing } from "@/components/figures";
import { ExternalMark, Field, OnThisPage, PageIntro, PersonMark, SearchMark, SpeakMark, WeekMark, buttonClass, controlClass, sectionClass } from "@/components/shell";
import { JsonLd } from "@/components/json-ld";
import { ForYou } from "@/components/preferences";
import { loadHome } from "@/lib/legislature/api";
import { pageHead } from "@/lib/legislature/page-head";
import { CITIZENS_TOWN } from "@/lib/legislature/civic";
import { searchAction } from "@/lib/legislature/query";
import { rememberSearch } from "@/lib/legislature/traffic-client";

export const Route = createFileRoute("/")({
  loader: () => loadHome(),
  head: () =>
    pageHead(
      "Concord Record",
      "What the New Hampshire House and Senate are meeting about. Bills, hearings, and who represents your town. Not an official General Court site.",
    ),
  component: Home,
});

function Home() {
  const data = Route.useLoaderData();

  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Concord Record",
          description: "A readable archive of the New Hampshire House and Senate. Not an official General Court site.",
        }}
      />
      <PageIntro
        title="What they are meeting about, without the scavenger hunt."
        lede="The official site keeps about a week, then the scavenger hunt begins. The rest of the session is here."
      />

      <form
        action="/bills"
        method="get"
        className="rounded-md border border-line bg-raised p-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] sm:p-5"
        onSubmit={(event) => {
          event.preventDefault();
          rememberSearch(event.currentTarget);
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
        <Link to="/upcoming" className="lead rounded-md border border-line border-l-4 border-l-accent px-4 py-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] hover:border-accent">
          <p className="flex items-center gap-2 font-medium">
            <SpeakMark />
            Where you can still speak
          </p>
          <p className="mt-1 text-sm text-muted">Hearings you can still make. A public hearing is where you testify.</p>
        </Link>
        <Link to="/week" className="rounded-md border border-line bg-raised px-4 py-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] hover:border-accent">
          <p className="flex items-center gap-2 text-muted">
            <WeekMark />
            What happened this week
          </p>
          <p className="mt-1 text-sm text-muted">
            {data.week.usingLatest ? `Nothing in the last seven days. This is ${data.week.span}.` : "The last seven days."}
          </p>
        </Link>
        <Link to="/members" search={{ q: "", chamber: "", county: "", party: "", page: 1 }} className="rounded-md border border-line bg-raised px-4 py-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] hover:border-accent sm:col-span-2">
          <p className="flex items-center gap-2 text-muted">
            <PersonMark />
            Who represents you
          </p>
          <p className="mt-1 text-sm text-muted">A town, then the senator, the representatives, and a phone.</p>
        </Link>
      </div>
      <ForYou />
      <p className="mt-3 text-sm text-muted">
        A city split into wards is still easier on{" "}
        <a href={CITIZENS_TOWN} className="font-medium text-accent" target="_blank" rel="noreferrer">
          Citizens Count
          <ExternalMark />
          <span className="sr-only"> (opens another site)</span>
        </a>
        .
      </p>

      <OnThisPage
        links={[
          { href: "#topics", label: "Bills by topic" },
          { href: "#session", label: "The session" },
          { href: "#boards", label: "Meeting schedule" },
          { href: "#recent", label: "Latest action" },
        ]}
      />

      <div className="flex flex-col">
        <section id="topics" className="order-1 mt-10 scroll-mt-6 lg:order-2">
        <div className="mb-4 flex items-end justify-between gap-3">
          <h2 className={sectionClass}>Bills by topic</h2>
          <Link to="/bills" search={{ q: "", topic: "", chamber: "", status: "", year: "current", committee: "", moving: "moving", sort: "recent", page: 1 }} className="text-sm font-medium text-accent">
            All bills
          </Link>
        </div>
        <p className="mb-4 max-w-3xl text-sm text-muted">
          Bills still moving, under a plain word. The number is how many. One bill can sit in two, and Concord's own subject can be narrower.
        </p>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.topicCounts.map((topic) => (
            <li key={topic.name}>
              <Link
                to="/bills"
                search={{ q: "", topic: topic.name, chamber: "", status: "", year: "current", committee: "", moving: "moving", sort: "recent", page: 1 }}
                className="flex h-full items-center justify-between rounded-md border border-line bg-raised px-4 py-4 shadow-[0_1px_2px_rgba(28,25,22,0.04)] hover:border-accent"
              >
                <span className="font-medium">{topic.name}</span>
                <span className="rounded-md bg-chip px-2 py-1 text-sm tabular-nums text-muted">{topic.count}</span>
              </Link>
            </li>
          ))}
        </ul>
        </section>
        <div className="order-2 lg:order-1">
          <SessionRing {...data.session} />
          {data.desk > 0 ? (
            <p className="mt-4 text-sm">
              <Link to="/desk" className="font-medium text-accent">
                {data.desk} on the Governor's desk
              </Link>
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <section id="boards" className="scroll-mt-6">
          <div className="mb-4 flex items-end justify-between">
            <h2 className={sectionClass}>Meeting schedule</h2>
            <Link to="/schedule" className="text-sm font-medium text-accent">
              Full list
            </Link>
          </div>
          <p className="mb-4 max-w-3xl text-sm text-muted">
            The House and Senate call this the meeting schedule. Mostly boards, commissions, and councils. Not where you testify on a bill.
          </p>
          {data.upcoming.length === 0 ? (
            <p className="text-muted">Nothing on the schedule from today on.</p>
          ) : (
            <ul className="divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]">
              {data.upcoming.map((meeting) => (
                <li key={meeting.id} className="px-4 py-4">
                  <p className="text-sm text-muted">{meeting.kind} · {meeting.when}</p>
                  <p className="mt-1 font-medium">{meeting.title}</p>
                  {meeting.place ? <p className="text-sm text-muted">{meeting.place}</p> : null}
                  {meeting.start ? (
                    <p className="mt-2">
                      <AddToCalendar
                        event={{
                          uid: `meeting-${meeting.id}-${meeting.start}`,
                          title: meeting.title,
                          start: meeting.start,
                          end: meeting.end,
                          place: meeting.place,
                          description: "On the General Court meeting schedule.",
                        }}
                      />
                    </p>
                  ) : null}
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
          <p className="mb-4 text-sm text-muted">The five bills with the newest line on the docket.</p>
          <BillList bills={data.recent} />
        </section>
      </div>
    </div>
  );
}
