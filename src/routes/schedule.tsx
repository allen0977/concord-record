import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/shell";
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
        kicker="Schedule"
        title="The published calendar, with the room still attached."
        lede="House and Senate calendars only keep a short window, and right now that window is mostly statutory commissions rather than standing-committee bill hearings. Rooms and buildings are saved with each entry. Older bill hearings live in the hearing archive."
      />
      <MeetingList title="Upcoming" meetings={data.upcoming} empty="Nothing dated today or later in the published window." />
      <div className="mt-10">
        <MeetingList title="Already published, now past" meetings={data.earlier} empty="No earlier entries were in this snapshot." />
      </div>
    </div>
  );
}

function MeetingList({
  title,
  meetings,
  empty,
}: {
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
    <section>
      <h2 className="font-serif text-2xl font-medium tracking-tight">{title}</h2>
      {meetings.length === 0 ? (
        <p className="mt-3 text-muted">{empty}</p>
      ) : (
        <ul className="mt-4 divide-y divide-line rounded-3xl border border-line bg-raised">
          {meetings.map((meeting) => (
            <li key={meeting.id} className="px-4 py-4 sm:px-5">
              <p className="text-sm text-muted">
                {meeting.kind}
                {meeting.cancelled ? " · Cancelled" : ""} · {meeting.when}
              </p>
              <p className="mt-1 font-medium">{meeting.title}</p>
              {meeting.place ? <p className="text-sm text-muted">{meeting.place}</p> : null}
              <a href={meeting.officialUrl} className="mt-2 inline-flex text-sm font-medium text-accent" target="_blank" rel="noreferrer">
                Official details
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
