import { createFileRoute } from "@tanstack/react-router";
import { SessionRow } from "@/components/session-row";
import { AddToCalendar } from "@/components/calendar";
import { DayStrip } from "@/components/figures";
import { Offsite, OnThisPage, PageIntro, sectionClass } from "@/components/shell";
import { loadUpcoming } from "@/lib/legislature/api";
import { pageHead } from "@/lib/legislature/page-head";
import { CITIZENS_TESTIFY, HOUSE_SIGN_IN, SENATE_SIGN_IN } from "@/lib/legislature/civic";

export const Route = createFileRoute("/upcoming")({
  loader: () => loadUpcoming(),
  head: () => pageHead("Speak", "Hearings you can still attend. A public hearing is where you testify. An executive session is where the committee votes."),
  component: UpcomingPage,
});

function comingDays(
  hearings: { day: string; label: string; items: { speak: boolean }[] }[],
  calendar: { day: string; label: string; items: unknown[] }[],
) {
  const days = new Map<string, { day: string; label: string; items: { speak: boolean }[] }>();
  for (const day of hearings) days.set(day.day, { day: day.day, label: day.label, items: day.items.map((item) => ({ speak: item.speak })) });
  for (const day of calendar) {
    const existing = days.get(day.day);
    const extra = day.items.map(() => ({ speak: false }));
    if (existing) existing.items.push(...extra);
    else days.set(day.day, { day: day.day, label: day.label, items: extra });
  }
  return [...days.values()].sort((a, b) => a.day.localeCompare(b.day));
}

function UpcomingPage() {
  const data = Route.useLoaderData();
  const hearingCount = data.days.reduce((sum, day) => sum + day.items.length, 0);

  return (
    <div>
      <PageIntro
        title="Where you can still speak."
        lede="Bill hearings dated today or later. You do not have to be a lawyer. You do have to be brief. A public hearing is where you testify. An executive session is where the committee votes, and you can watch."
      />
      <p className="mb-8 max-w-3xl text-sm text-muted">
        To say you are for it or against it, use the <Offsite href={HOUSE_SIGN_IN} className="font-medium text-accent">House sign-in form</Offsite> or the{" "}
        <Offsite href={SENATE_SIGN_IN} className="font-medium text-accent">Senate sign-in form</Offsite>. The form will not open on a bill number. Pick the date, then the bill.{" "}
        <Offsite href={CITIZENS_TESTIFY} className="font-medium text-accent">Citizens Count explains how a hearing works</Offsite>.
      </p>
      <OnThisPage
        links={[
          { href: "#hearings", label: "Hearings" },
          { href: "#calendar", label: "Meeting schedule" },
        ]}
      />
      <DayStrip days={comingDays(data.days, data.calendar)} />

      <section id="hearings" className="scroll-mt-6">
        <h2 className={sectionClass}>Hearings</h2>
        {hearingCount === 0 ? (
          <p className="mt-3 max-w-3xl text-muted">
            No bill hearing is on the calendar. Concord is quiet, which is not the same as finished.
            {data.newestHearing ? ` The newest one we have is ${data.newestHearing}.` : ""}
          </p>
        ) : (
          <div className="mt-4 space-y-8">
            {data.days.map((day) => (
              <section key={day.day}>
                <h3 className="font-medium">{day.label}</h3>
                <ul className="mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]">
                  {day.items.map((item) => (
                    <li key={`${item.billId}-${item.time}-${item.note}`}>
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

      <section id="calendar" className="mt-10 scroll-mt-6">
        <h2 className={sectionClass}>Meeting schedule</h2>
        <p className="mt-2 max-w-3xl text-sm text-muted">
          Boards, commissions, and councils. You can sit in. You do not testify on a bill.
        </p>
        {data.calendar.length === 0 ? (
          <p className="mt-3 text-muted">Nothing else on the schedule from today on.</p>
        ) : (
          <div className="mt-4 space-y-8">
            {data.calendar.map((day) => (
              <section key={day.day}>
                <h3 className="font-medium">{day.label}</h3>
                <ul className="mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]">
                  {day.items.map((meeting) => (
                    <li key={meeting.id} className="px-4 py-4 sm:px-5">
                      <p className="text-sm text-muted">{meeting.time}</p>
                      <p className="mt-1 font-medium">{meeting.title}</p>
                      {meeting.place ? <p className="text-sm text-muted">{meeting.place}</p> : null}
                      <p className="mt-2 flex flex-wrap gap-x-4">
                        <Offsite href={meeting.officialUrl} className="text-sm font-medium text-accent">
                          Official details
                        </Offsite>
                        {meeting.start ? (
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
                        ) : null}
                      </p>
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
