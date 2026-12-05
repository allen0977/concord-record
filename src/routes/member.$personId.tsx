import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { BillList } from "@/components/bill-row";
import { MemberVotes } from "@/components/votes";
import { CopyLink, MailLink, OnThisPage, PhoneLink, SideMark, StaffLine, sectionClass } from "@/components/shell";
import { loadMember } from "@/lib/legislature/api";

export const Route = createFileRoute("/member/$personId")({
  loader: async ({ params }) => {
    const member = await loadMember({ data: params.personId });
    if (!member) throw notFound();
    return member;
  },
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData ? `${loaderData.name} · Concord Record` : "Member · Concord Record" }],
  }),
  notFoundComponent: () => (
    <div>
      <h1 className="font-serif text-3xl font-medium">That member is not on the current roster.</h1>
      <Link to="/members" search={{ q: "", chamber: "", county: "", page: 1 }} className="mt-4 inline-block text-accent">
        Back to legislators
      </Link>
    </div>
  ),
  component: MemberPage,
});

function MemberPage() {
  const member = Route.useLoaderData();
  const place = [member.city, member.county].filter(Boolean).join(", ");
  const seat = [member.district ? `District ${member.district}` : "", place].filter(Boolean).join(" · ");
  const hasContact = Boolean(member.phone || member.email || member.staff);

  return (
    <article>
      <header className="lead rounded-md border-2 border-ink px-4 py-5 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <h1 className="flex flex-wrap items-center gap-x-3 gap-y-2 font-serif text-4xl font-medium tracking-tight">
            {member.name}
            <SideMark side={member.partyCode} large />
          </h1>
          <div className="shrink-0 text-right">
            <p className="text-2xl text-muted">{member.chamber}</p>
            <div className="mt-1">
              <CopyLink />
            </div>
          </div>
        </div>
        {seat ? <p className="mt-3 text-muted">{seat}</p> : null}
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
          ...(member.votes.length ? [{ href: "#how-they-voted", label: "How they voted" }] : []),
          { href: "#sponsored-bills", label: "Sponsored bills" },
        ]}
      />
      <MemberVotes votes={member.votes} />
      <h2 id="sponsored-bills" className={`mt-10 scroll-mt-6 ${sectionClass}`}>
        Sponsored bills
        {member.bills.length ? <span className="ml-2 text-lg text-muted tabular-nums">{member.bills.length}</span> : null}
      </h2>
      {member.bills.length === 0 ? (
        <p className="mt-3 text-muted">No sponsored bills in this session table.</p>
      ) : (
        <div className="mt-3">
          <BillList bills={member.bills} roleFor={(bill) => (bill.prime ? "Prime sponsor" : "Co-sponsor")} />
        </div>
      )}
    </article>
  );
}
