import { createFileRoute } from "@tanstack/react-router";
import { SessionRow } from "@/components/session-row";
import { Offsite, OnThisPage, PageIntro, sectionClass } from "@/components/shell";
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
        title="Where you can still speak."
        lede="Bill hearings dated today or later. You do not have to be a lawyer. You do have to be brief. A public hearing is where you testify. An executive session is where the committee votes, and you can watch."
      />
      <p className="mb-8 max-w-3xl text-sm text-muted">
        To register support or opposition, use the <Offsite href={HOUSE_SIGN_IN} className="font-medium text-accent">House sign-in form</Offsite> or the{" "}
        <Offsite href={SENATE_SIGN_IN} className="font-medium text-accent">Senate sign-in form</Offsite>. Neither one can open on a bill number. You pick the date, then the bill.{" "}
        <Offsite href={CITIZENS_TESTIFY} className="font-medium text-accent">Citizens Count explains how a hearing works</Offsite>.
      </p>
      <OnThisPage
        links={[
          { href: "#hearings", label: "Hearings" },
          { href: "#calendar", label: "Boards and commissions" },
        ]}
      />

      {hearingCount === 0 ? (
        <p id="hearings" className="max-w-3xl scroll-mt-6 text-muted">
          No bill hearing is on the calendar. Concord is quiet, which is not the same as finished.
          {data.newestHearing ? ` The newest one in this record is ${data.newestHearing}.` : ""}
        </p>
      ) : (
        <section id="hearings" className="scroll-mt-6">
          <div className="space-y-8">
            {data.days.map((day) => (
              <section key={day.day}>
                <h3 className="font-medium">{day.label}</h3>
                <ul className="mt-3 divide-y divide-line overflow-hidden rounded-md border border-line">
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
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>
      )}

      <section id="calendar" className="mt-10 scroll-mt-6">
        <h2 className={sectionClass}>Still on the official calendar</h2>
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
                <ul className="mt-3 divide-y divide-line overflow-hidden rounded-md border border-line">
                  {day.items.map((meeting) => (
                    <li key={meeting.id} className="px-4 py-4 sm:px-5">
                      <p className="text-sm text-muted">{meeting.time}</p>
                      <p className="mt-1 font-medium">{meeting.title}</p>
                      {meeting.place ? <p className="text-sm text-muted">{meeting.place}</p> : null}
                      <Offsite href={meeting.officialUrl} className="mt-2 text-sm font-medium text-accent">
                        Official details
                      </Offsite>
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
