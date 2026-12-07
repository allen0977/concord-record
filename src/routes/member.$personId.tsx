import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { BillList } from "@/components/bill-row";
import { MemberVotes } from "@/components/votes";
import { ShareBar } from "@/components/figures";
import { CopyLink, MailLink, Offsite, OnThisPage, PhoneLink, SideMark, StaffLine, sectionClass } from "@/components/shell";
import { loadMember } from "@/lib/legislature/api";
import { pageHead } from "@/lib/legislature/page-head";
import { stringifySearch } from "@/lib/legislature/query";
import { JsonLd } from "@/components/json-ld";

export const Route = createFileRoute("/member/$personId")({
  validateSearch: (search: Record<string, unknown>) => ({
    life: search.life === "law" || search.life === "live" || search.life === "waiting" || search.life === "ended" ? search.life : "",
  }),
  loader: async ({ params }) => {
    const member = await loadMember({ data: params.personId });
    if (!member) throw notFound();
    return member;
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(
          loaderData.name,
          `${loaderData.name}, ${loaderData.chamber}${loaderData.district ? `, district ${loaderData.district}` : ""}. Bills they filed, and votes on the record.`,
        )
      : pageHead("Legislator", "That person is not on the current roster."),
  notFoundComponent: () => (
    <div>
      <h1 className="font-serif text-3xl font-medium">That member is not on the current roster.</h1>
      <Link to="/members" search={{ q: "", chamber: "", county: "", party: "", page: 1 }} className="mt-4 inline-block text-accent">
        Back to legislators
      </Link>
    </div>
  ),
  component: MemberPage,
});

const LIFE = [
  { key: "law", life: "Became law", label: "became law", className: "bg-law" },
  { key: "live", life: "Still moving", label: "still moving", className: "bg-accent" },
  { key: "waiting", life: "Waiting", label: "waiting", className: "bg-faint" },
  { key: "ended", life: "Ended", label: "ended", className: "bg-ended" },
] as const;

function lifeKey(life: string) {
  return LIFE.find((part) => part.life === life)?.key ?? "";
}

function MemberPage() {
  const member = Route.useLoaderData();
  const { life } = Route.useSearch();
  const bills = life ? member.bills.filter((bill) => lifeKey(bill.life) === life) : member.bills;
  const place = [member.city, member.county].filter(Boolean).join(", ");
  const seat = [member.district ? `District ${member.district}` : "", place].filter(Boolean).join(" · ");
  const hasContact = Boolean(member.phone || member.email || member.staff);
  const officialPage = member.chamber === "Senate" && member.district
    ? `https://gc.nh.gov/senate/members/webpages/district${member.district.padStart(2, "0")}.aspx`
    : member.chamber === "House"
      ? `https://gc.nh.gov/house/members/member.aspx?pid=${member.id}`
      : "";

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: member.name,
          jobTitle: member.chamber === "Senate" ? "New Hampshire State Senator" : "New Hampshire State Representative",
        }}
      />
      <header className="lead rounded-md border-2 border-ink px-4 py-5 shadow-[0_1px_2px_rgba(28,25,22,0.06)] sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <h1 className="flex flex-wrap items-center gap-x-3 gap-y-2 font-serif text-4xl font-medium tracking-tight">
            {member.name}
            <SideMark side={member.partyCode} large />
          </h1>
          <div className="shrink-0 text-right">
            <p className="text-2xl text-muted">{member.chamber}</p>
            {member.seat ? <p className="text-sm text-muted">Seat {member.seat}</p> : null}
            <div className="mt-1">
              <CopyLink />
            </div>
          </div>
        </div>
        {seat ? <p className="mt-3 text-muted">{seat}</p> : null}
        {officialPage ? (
          <p className="mt-3 text-sm font-medium">
            <Offsite href={officialPage} className="text-accent">
              Official page
            </Offsite>
          </p>
        ) : null}
        {hasContact ? (
          <div className="mt-4 flex flex-col gap-2 border-t border-line pt-4">
            {member.phone || member.email ? (
              <p className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
                {member.phone ? <PhoneLink phone={member.phone} className="text-sm font-medium text-accent" /> : null}
                {member.email ? <MailLink email={member.email} className="text-sm font-medium text-accent" /> : null}
              </p>
            ) : null}
            {member.staff ? <StaffLine name={member.staff} /> : null}
          </div>
        ) : null}
      </header>
      <OnThisPage
        links={[
          ...(member.committees.length ? [{ href: "#committees", label: "Committees" }] : []),
          ...(member.votes.length ? [{ href: "#how-they-voted", label: "How they voted" }] : []),
          { href: "#sponsored-bills", label: "Sponsored bills" },
        ]}
      />
      {member.committees.length ? (
        <section id="committees" className="mt-10 scroll-mt-6">
          <h2 className={sectionClass}>Committees</h2>
          <p className="mt-2 max-w-3xl text-sm text-muted">Where they sit. The phone is the committee's, not theirs.</p>
          <ul className="mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]">
            {member.committees.map((post) => (
              <li key={`${post.name}-${post.code}`} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3">
                {post.code ? (
                  <Link to="/committee/$code" params={{ code: post.code }} className="font-medium text-accent">
                    {post.name}
                  </Link>
                ) : (
                  <span className="font-medium">{post.name}</span>
                )}
                {post.phone ? <PhoneLink phone={post.phone} className="text-sm font-medium text-accent" /> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <MemberVotes votes={member.votes} />
      <h2 id="sponsored-bills" className={`mt-10 scroll-mt-6 ${sectionClass}`}>
        Sponsored bills
        {member.bills.length ? <span className="ml-2 text-lg text-muted tabular-nums">{life ? bills.length : member.bills.length}</span> : null}
      </h2>
      <ShareBar
        caption="Bills with their name on them, including the ones they only co-sponsored."
        parts={LIFE.map((part) => ({
          label: part.label,
          count: member.bills.filter((bill) => bill.life === part.life).length,
          className: part.className,
          href: `/member/${member.id}${stringifySearch({ life: life === part.key ? "" : part.key })}`,
          current: life === part.key,
        }))}
      />
      {member.bills.length === 0 ? (
        <p className="mt-3 text-muted">No bills sponsored this session.</p>
      ) : bills.length === 0 ? (
        <p className="mt-3 text-muted">None of their bills are in that slice.</p>
      ) : (
        <div className="mt-3">
          <BillList bills={bills} roleFor={(bill) => (bill.prime ? "Prime sponsor" : "Co-sponsor")} />
        </div>
      )}
    </article>
  );
}
