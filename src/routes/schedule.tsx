import { createFileRoute } from "@tanstack/react-router";
import { Offsite, OnThisPage, PageIntro, sectionClass } from "@/components/shell";
import { loadSchedule } from "@/lib/legislature/api";

export const Route = createFileRoute("/schedule")({
  loader: () => loadSchedule(),
  head: () => ({ meta: [{ title: "Schedule · Concord Record" }] }),
  component: SchedulePage,
});

function SchedulePage() {
  const data = Route.useLoaderData();

  return (
    <div>
      <PageIntro
        kicker="Boards and commissions"
        title="The short official calendar."
        lede="Most of what is published here is a board or a commission, not a hearing on a bill. Useful, and rarely the reason you came."
      />
      <OnThisPage
        links={[
          { href: "#upcoming", label: "Upcoming" },
          { href: "#past", label: "Already past" },
        ]}
      />
      <MeetingList id="upcoming" title="Upcoming" meetings={data.upcoming} empty="Nothing dated today or later in the published window." />
      <div className="mt-10">
        <MeetingList id="past" title="Already published, now past" meetings={data.earlier} empty="No earlier entries were in this snapshot." />
      </div>
    </div>
  );
}

function MeetingList({
  id,
  title,
  meetings,
  empty,
}: {
  id: string;
  title: string;
  meetings: Array<{
    id: string;
    title: string;
    kind: string;
    cancelled: boolean;
    when: string;
    place: string;
    officialUrl: string;
  }>;
  empty: string;
}) {
  return (
    <section id={id} className="scroll-mt-6">
      <h2 className={sectionClass}>{title}</h2>
      {meetings.length === 0 ? (
        <p className="mt-3 text-muted">{empty}</p>
      ) : (
        <ul className="mt-4 divide-y divide-line overflow-hidden rounded-md border border-line">
          {meetings.map((meeting) => (
            <li key={meeting.id} className="px-4 py-4 sm:px-5">
              <p className="text-sm text-muted">
                {meeting.kind}
                {meeting.cancelled ? " · Cancelled" : ""} · {meeting.when}
              </p>
              <p className="mt-1 font-medium">{meeting.title}</p>
              {meeting.place ? <p className="text-sm text-muted">{meeting.place}</p> : null}
              <Offsite href={meeting.officialUrl} className="mt-2 text-sm font-medium text-accent">
                Official details
              </Offsite>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
