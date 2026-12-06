import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { BillList } from "@/components/bill-row";
import { Offsite, PageIntro } from "@/components/shell";
import { loadStatute } from "@/lib/legislature/api";
import { pageHead } from "@/lib/legislature/page-head";

export const Route = createFileRoute("/statute/$chapter")({
  loader: async ({ params }) => {
    const statute = await loadStatute({ data: params.chapter });
    if (!statute) throw notFound();
    return statute;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData ? (loaderData.name ? `RSA ${loaderData.chapter}, ${loaderData.name}` : `RSA ${loaderData.chapter}`) : "Statute",
      loaderData
        ? `Bills in this session that cite RSA ${loaderData.chapter}. The statute itself stays on the state's site.`
        : "That statute is not cited in this session.",
    ),
  notFoundComponent: () => (
    <div>
      <h1 className="font-serif text-3xl font-medium">That statute is not in this session.</h1>
      <Link to="/bills" search={{ q: "", topic: "", chamber: "", status: "", year: "2026", committee: "", moving: "moving", sort: "recent", page: 1 }} className="mt-4 inline-block text-accent">
        Back to bills
      </Link>
    </div>
  ),
  component: StatutePage,
});

function StatutePage() {
  const statute = Route.useLoaderData();
  return (
    <div>
      <PageIntro
        kicker={statute.name ? `RSA ${statute.chapter}` : "Revised statutes"}
        title={statute.name || `RSA ${statute.chapter}`}
        lede={
          statute.bills.length
            ? `${statute.bills.length} ${statute.bills.length === 1 ? "bill cites" : "bills cite"} this chapter. The statute did not move in with them.`
            : "No bill in this reading cites this chapter."
        }
      />
      {statute.url ? (
        <p className="mt-4 text-sm font-medium">
          <Offsite href={statute.url} className="text-accent">
            Official chapter
          </Offsite>
        </p>
      ) : (
        <p className="mt-4 text-sm text-muted">This chapter is not in the official table of contents this record has.</p>
      )}
      {statute.bills.length ? (
        <div className="mt-6">
          <BillList bills={statute.bills} />
        </div>
      ) : null}
    </div>
  );
}
