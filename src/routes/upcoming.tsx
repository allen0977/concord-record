import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro, SideMark } from "@/components/shell";
import { loadUpcoming } from "@/lib/legislature/api";
import { CITIZENS_TESTIFY, HOUSE_SIGN_IN, SENATE_SIGN_IN } from "@/lib/legislature/civic";

export const Route = createFileRoute("/upcoming")({
  loader: () => loadUpcoming(),
  head: () => ({ meta: [{ title: "Speak · Concord Record" }] }),
  component: UpcomingPage,
});

function UpcomingPage() {
  const data = Route.useLoaderData();
  const hearingCount = data.days.reduce((sum, day) => sum + day.items.length, 0);

  return (
    <div>
      <PageIntro
        kicker="Speak"
        title="Where you can still speak."
        lede="Bill hearings dated today or later. You do not have to be a lawyer. You do have to be brief. A public hearing is where you testify. An executive session is where the committee votes, and you can watch. Hearings that already happened are under Past hearings."
      />
      <p className="mb-8 max-w-3xl text-sm text-muted">
        To register support or opposition, use the{" "}
        <a href={HOUSE_SIGN_IN} className="font-medium text-accent" target="_blank" rel="noreferrer">
          House sign-in form
        </a>{" "}
        or the{" "}
        <a href={SENATE_SIGN_IN} className="font-medium text-accent" target="_blank" rel="noreferrer">
          Senate sign-in form
        </a>
        . Neither one can open on a bill number. You pick the date, then the bill.{" "}
        <a href={CITIZENS_TESTIFY} className="font-medium text-accent" target="_blank" rel="noreferrer">
          Citizens Count explains how a hearing works
        </a>
        .
      </p>

      {hearingCount === 0 ? (
        <p className="max-w-3xl text-muted">
          No bill hearing is on the calendar. Concord is quiet, which is not the same as finished.
          {data.newestHearing ? ` The newest one in this record is ${data.newestHearing}.` : ""}
        </p>
      ) : (
        <div className="space-y-8">
          {data.days.map((day) => (
            <section key={day.day}>
              <h2 className="font-serif text-2xl font-medium tracking-tight">{day.label}</h2>
              <ul className="mt-4 divide-y divide-line rounded-3xl border border-line bg-raised">
                {day.items.map((item) => (
                  <li key={`${item.billId}-${item.time}-${item.note}`}>
                    <Link to="/bill/$billId" params={{ billId: item.billId }} className="block px-4 py-4 hover:bg-paper sm:px-5">
                      <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <p className="text-sm text-muted">{item.note}</p>
                        <p className="ml-auto text-right text-sm text-muted">{[item.time, item.place].filter(Boolean).join(" · ")}</p>
                      </span>
                      <p className="mt-1 flex flex-wrap items-baseline gap-2 font-medium">
                        {item.number}
                        <SideMark side={item.side} />
                        <span>· {item.title}</span>
                      </p>
                      <p className="mt-1 text-sm text-ink">{item.plain}</p>
                      {item.topics.length ? (
                        <p className="mt-2 flex flex-wrap gap-2">
                          {item.topics.map((topic) => (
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
            </section>
          ))}
        </div>
      )}

      <section className="mt-10">
        <h2 className="font-serif text-2xl font-medium tracking-tight">Still on the official calendar</h2>
        <p className="mt-2 max-w-3xl text-sm text-muted">
          These are boards and commissions, not hearings on a bill. You can attend, but this is not the meeting where the public testifies on legislation.
        </p>
        {data.calendar.length === 0 ? (
          <p className="mt-3 text-muted">Nothing dated today or later in the published window.</p>
        ) : (
          <div className="mt-4 space-y-8">
            {data.calendar.map((day) => (
              <section key={day.day}>
                <h3 className="font-medium">{day.label}</h3>
                <ul className="mt-3 divide-y divide-line rounded-3xl border border-line bg-raised">
                  {day.items.map((meeting) => (
                    <li key={meeting.id} className="px-4 py-4 sm:px-5">
                      <p className="text-sm text-muted">{meeting.time}</p>
                      <p className="mt-1 font-medium">{meeting.title}</p>
                      {meeting.place ? <p className="text-sm text-muted">{meeting.place}</p> : null}
                      <a href={meeting.officialUrl} className="mt-2 inline-flex text-sm font-medium text-accent" target="_blank" rel="noreferrer">
                        Official details
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
