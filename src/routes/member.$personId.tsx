import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { CopyLink, lifeClass, SideMark } from "@/components/shell";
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
      <Link to="/members" search={{ q: "" }} className="mt-4 inline-block text-accent">
        Back to legislators
      </Link>
    </div>
  ),
  component: MemberPage,
});

function MemberPage() {
  const member = Route.useLoaderData();
  const place = [member.city, member.county].filter(Boolean).join(", ");

  return (
    <article>
      <p className="text-sm">
        <Link to="/members" search={{ q: "" }} className="font-medium text-accent">
          Legislators
        </Link>
      </p>
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h1 className="font-serif text-4xl font-medium tracking-tight">{member.name}</h1>
        <CopyLink />
      </div>
      <p className="mt-2 text-muted">
        {[member.chamber, member.party, member.district ? `District ${member.district}` : "", place].filter(Boolean).join(" · ")}
      </p>
      {member.email ? (
        <p className="mt-2">
          <a className="text-sm font-medium text-accent" href={`mailto:${member.email}`}>
            {member.email}
          </a>
        </p>
      ) : null}
      <h2 className="mt-10 font-serif text-2xl font-medium">Sponsored bills</h2>
      {member.bills.length === 0 ? (
        <p className="mt-3 text-muted">No sponsored bills in this session table.</p>
      ) : (
        <ul className="mt-3 divide-y divide-line rounded-3xl border border-line bg-raised">
          {member.bills.map((bill) => (
            <li key={bill.id}>
              <Link to="/bill/$billId" params={{ billId: bill.id }} className="block px-4 py-3 hover:bg-paper">
                <p className="text-sm text-muted">
                  {bill.number} <SideMark side={bill.side} /> · {bill.prime ? "Prime sponsor" : "Co-sponsor"} · <span className={lifeClass(bill.life)}>{bill.life}</span>
                </p>
                <p className="mt-1">{bill.title}</p>
                <p className="mt-1 text-sm text-muted">{bill.status}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
