import { createFileRoute } from "@tanstack/react-router";
import { Offsite, OnThisPage, PageIntro, sectionClass } from "@/components/shell";
import {
  ADMIN_RULES,
  AMENDED_BY_HOUSE,
  AMENDED_BY_SENATE,
  CALENDAR_SUBSCRIBE,
  CHAPTERED,
  CONFERENCE,
  CONSTITUTION,
  HOUSE_CALENDAR,
  HOUSE_TESTIMONY,
  HOUSE_VIDEO,
  HOW_TO_READ,
  LSR_2027,
  RSA_HOME,
  SENATE_CALENDAR,
  SENATE_VIDEO,
  VOTING_RECORDS,
  WHO_IS_MY_SENATOR,
} from "@/lib/legislature/civic";
import { pageHead } from "@/lib/legislature/page-head";

export const Route = createFileRoute("/official")({
  head: () => pageHead("The official record", "Links to the New Hampshire General Court for the calendar, the statutes, the journals, and testimony. This site is not that site."),
  component: OfficialPage,
});

const GROUPS: { id: string; title: string; note: string; links: { href: string; label: string }[] }[] = [
  {
    id: "senator",
    title: "Your senator, and the vote",
    note: "The state's own town search, in case you want to check the names on Legislators.",
    links: [
      { href: WHO_IS_MY_SENATOR, label: "Who's my senator" },
      { href: VOTING_RECORDS, label: "Voting records" },
    ],
  },
  {
    id: "law",
    title: "The law",
    note: "A bill is a proposal. These are the texts it would change.",
    links: [
      { href: RSA_HOME, label: "Revised statutes" },
      { href: CONSTITUTION, label: "Constitution" },
      { href: ADMIN_RULES, label: "Administrative rules" },
      { href: CHAPTERED, label: "Chaptered final versions" },
    ],
  },
  {
    id: "session",
    title: "The session day",
    note: "The floor calendar is a PDF. The video is the session itself.",
    links: [
      { href: HOUSE_CALENDAR, label: "House calendar" },
      { href: SENATE_CALENDAR, label: "Senate calendar" },
      { href: HOUSE_VIDEO, label: "House video" },
      { href: SENATE_VIDEO, label: "Senate video" },
    ],
  },
  {
    id: "around",
    title: "What happens around a bill",
    note: "Testimony already filed, the other chamber's amendments, and a disagreement sent to conference.",
    links: [
      { href: HOUSE_TESTIMONY, label: "House testimony on file" },
      { href: AMENDED_BY_SENATE, label: "House bills the Senate amended" },
      { href: AMENDED_BY_HOUSE, label: "Senate bills the House amended" },
      { href: CONFERENCE, label: "Committees of conference" },
      { href: CALENDAR_SUBSCRIBE, label: "Subscribe to calendars and journals" },
      { href: HOW_TO_READ, label: "How to read a bill draft" },
      { href: LSR_2027, label: "Requests for the 2027 session" },
    ],
  },
];

function OfficialPage() {
  return (
    <div>
      <PageIntro
        kicker="The official site"
        title="What stayed over there."
        lede="The statute, the floor calendar, and the forms stayed on the state's site. Who represents a town, and how they voted, are here."
      />
      <OnThisPage
        links={[
          { href: "#senator", label: "Senator and the vote" },
          { href: "#law", label: "The law" },
          { href: "#session", label: "The session day" },
          { href: "#around", label: "Around a bill" },
        ]}
      />
      <div className="space-y-10">
        {GROUPS.map((group) => (
          <section id={group.id} key={group.title} className="scroll-mt-6">
            <h2 className={sectionClass}>{group.title}</h2>
            <p className="mt-2 max-w-3xl text-sm text-muted">{group.note}</p>
            <ul className="mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]">
              {group.links.map((link) => (
                <li key={link.href} className="px-4 py-3">
                  <Offsite href={link.href} className="font-medium text-accent">
                    {link.label}
                  </Offsite>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
