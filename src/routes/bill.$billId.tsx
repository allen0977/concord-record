import { useState } from "react";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { CopyLink } from "@/components/shell";
import { loadBill } from "@/lib/legislature/api";
import { CITIZENS_TESTIFY, HOUSE_SIGN_IN, SENATE_SIGN_IN } from "@/lib/legislature/civic";
import { keyFor, splitOfficial, type Code } from "@/lib/legislature/shorthand";

export const Route = createFileRoute("/bill/$billId")({
  loader: async ({ params }) => {
    const bill = await loadBill({ data: params.billId });
    if (!bill) throw notFound();
    return bill;
  },
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData ? `${loaderData.number} · Concord Record` : "Bill · Concord Record" }],
  }),
  notFoundComponent: () => (
    <div>
      <h1 className="font-serif text-3xl font-medium">That bill is not in the record.</h1>
      <Link to="/bills" search={{ q: "", topic: "", chamber: "", status: "", year: "2026", committee: "", moving: "moving", page: 1 }} className="mt-4 inline-flex h-11 items-center text-accent">
        Back to bills
      </Link>
    </div>
  ),
  component: BillPage,
});

function BillPage() {
  const bill = Route.useLoaderData();
  const year = bill.year === 2025 ? "2025" : "2026";

  return (
    <article>
      <p className="text-sm font-medium text-muted">
        <Link to="/bills" search={{ q: "", topic: "", chamber: "", status: "", year, committee: "", moving: "moving", page: 1 }} className="text-accent">
          Bills
        </Link>
        {" · "}
        {bill.year} session · LSR {bill.lsrNo || bill.lsr}
      </p>
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h1 className="font-serif text-4xl font-medium tracking-tight">{bill.number}</h1>
        <CopyLink />
      </div>
      <p className="mt-3 max-w-3xl text-xl leading-snug text-ink">{bill.title}</p>
      <p className="mt-4 max-w-3xl text-lg font-medium leading-snug">{bill.plain}</p>
      <p className="mt-1 text-sm font-medium text-muted">
        {bill.life} · {bill.status}
      </p>

      {bill.topics.length ? (
        <ul className="mt-4 flex flex-wrap gap-2">
          {bill.topics.map((topic) => (
            <li key={topic}>
              <Link
                to="/bills"
                search={{ q: "", topic, chamber: "", status: "", year: "2026", committee: "", moving: "moving", page: 1 }}
                className="inline-flex rounded-md bg-chip px-2 py-1 text-sm font-medium hover:bg-accent hover:text-accent-fg"
              >
                {topic}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}

      <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Fact label="Chamber of origin" value={bill.chamber} />
        <Fact label="Subject" value={bill.subjectName || "Not coded"} />
        <Fact label="House committee" value={bill.houseCommittee || "None listed"} />
        <Fact label="Senate committee" value={bill.senateCommittee || "None listed"} />
        <Fact label="House status" value={bill.houseStatus || "Not listed"} />
        <Fact label="Senate status" value={bill.senateStatus || "Not listed"} />
        {bill.chapter ? <Fact label="Chapter" value={bill.chapter} /> : null}
        {bill.nextHearing ? (
          <Fact label={bill.hearingLabel} value={`${bill.nextHearing}${bill.nextPlace ? ` · ${bill.nextPlace}` : ""}`} />
        ) : null}
      </dl>

      <p className="mt-4">
        <a href={bill.officialUrl} className="text-sm font-medium text-accent" target="_blank" rel="noreferrer">
          Open the official bill status page
        </a>
      </p>

      <section className="mt-10 max-w-3xl">
        <h2 className="font-serif text-2xl font-medium">Weigh in</h2>
        <p className="mt-2 text-sm text-muted">
          The sign-in forms cannot open on {bill.number}. You pick the hearing date, then the bill. The House form asks you to sign in to an account first.
        </p>
        <ul className="mt-3 space-y-2 text-sm font-medium">
          <li>
            <a href={HOUSE_SIGN_IN} className="text-accent" target="_blank" rel="noreferrer">
              House sign-in form
            </a>
          </li>
          <li>
            <a href={SENATE_SIGN_IN} className="text-accent" target="_blank" rel="noreferrer">
              Senate sign-in form
            </a>
          </li>
          <li>
            <a href={bill.citizensUrl} className="text-accent" target="_blank" rel="noreferrer">
              Citizens Count summary of {bill.number}
            </a>
            <span className="font-normal text-muted">. Their staff write the plain-language version.</span>
          </li>
          <li>
            <a href={CITIZENS_TESTIFY} className="text-accent" target="_blank" rel="noreferrer">
              How a hearing works
            </a>
            <span className="font-normal text-muted">, also from Citizens Count.</span>
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl font-medium">Sponsors</h2>
        {bill.sponsors.length === 0 ? (
          <p className="mt-3 text-muted">No sponsors in the current roster file.</p>
        ) : (
          <ul className="mt-3 divide-y divide-line rounded-3xl border border-line bg-raised">
            {bill.sponsors.map((sponsor) => (
              <li key={`${sponsor.id}-${sponsor.name}`} className="flex items-baseline justify-between gap-3 px-4 py-3">
                {sponsor.linked ? (
                  <Link to="/member/$personId" params={{ personId: sponsor.id }} className="font-medium text-accent">
                    {sponsor.name}
                  </Link>
                ) : (
                  <span>{sponsor.name}</span>
                )}
                <span className="text-sm text-muted">
                  {[sponsor.prime ? "Prime" : "Co-sponsor", sponsor.party].filter(Boolean).join(" · ")}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl font-medium">Hearings</h2>
        {bill.hearings.length === 0 ? (
          <p className="mt-3 text-muted">No hearing, executive session, or work session line was found.</p>
        ) : (
          <ul className="mt-3 divide-y divide-line rounded-3xl border border-line bg-raised">
            {bill.hearings.map((hearing, index) => (
              <li key={`${hearing.when}-${index}`} className="px-4 py-3">
                <p className="text-sm text-muted">
                  {hearing.kind} · {hearing.when}
                </p>
                <p className="mt-1">{hearing.place || hearing.detail}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl font-medium">Docket</h2>
        <p className="mt-2 max-w-3xl text-sm text-muted">
          Newest action first. The sentence is a reading of that line. The gray text is the official wording. Dotted words are codes. Hover one on a computer, or tap it. The list under the docket spells out every code and phrase on this bill.
        </p>
        {bill.docket.length === 0 ? (
          <p className="mt-3 text-muted">No docket lines for this bill.</p>
        ) : (
          <>
            <ol className="mt-4 space-y-4">
              {bill.docket.map((entry, index) => (
                <li key={`${entry.when}-${index}`} className="border-l-2 border-line pl-4">
                  <p className="text-sm text-muted">
                    {entry.when || "Undated"} · {entry.body}
                  </p>
                  {entry.reading ? <p className="mt-1">{entry.reading}</p> : null}
                  <OfficialLine text={entry.text} muted={Boolean(entry.reading)} />
                </li>
              ))}
            </ol>
            <Shorthand texts={bill.docket.map((entry) => entry.text)} />
          </>
        )}
      </section>
    </article>
  );
}

function OfficialLine({ text, muted }: { text: string; muted: boolean }) {
  const parts = splitOfficial(text);
  return (
    <p className={muted ? "mt-1 text-sm text-muted" : "mt-1"}>
      {parts.map((part, index) =>
        part.kind === "text" ? (
          <span key={index}>{part.value}</span>
        ) : (
          <CodeMark key={index} code={part.code}>
            {part.value}
          </CodeMark>
        ),
      )}
    </p>
  );
}

function CodeMark({ code, children }: { code: Code; children: string }) {
  const [pinned, setPinned] = useState(false);
  const [hover, setHover] = useState(false);
  const open = pinned || hover;
  return (
    <span className="relative inline" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-label={`${children}, ${code.title}. ${code.plain}`}
        onClick={() => setPinned((value) => !value)}
        className="inline border-0 bg-transparent p-0 font-inherit text-ink underline decoration-faint decoration-dotted underline-offset-4"
      >
        {children}
      </button>
      {open ? (
        <span role="tooltip" className="absolute left-0 top-full z-20 mt-1 w-64 max-w-[70vw] rounded-lg border border-line bg-raised px-3 py-2 text-left text-sm font-normal text-ink">
          <span className="font-medium">{code.title}. </span>
          {code.plain}
        </span>
      ) : null}
    </span>
  );
}

function Shorthand({ texts }: { texts: string[] }) {
  const key = keyFor(texts);
  if (key.phrases.length === 0 && key.codes.length === 0) return null;
  return (
    <section className="mt-8 rounded-3xl border border-line bg-raised px-4 py-4 sm:px-5">
      <h3 className="font-serif text-xl font-medium">Shorthand on this bill</h3>
      <p className="mt-1 text-sm text-muted">The codes and phrases that appear in the official lines above.</p>
      {key.phrases.length ? (
        <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {key.phrases.map((phrase) => (
            <div key={phrase.id}>
              <dt className="font-medium">{phrase.label}</dt>
              <dd className="mt-1 text-sm text-muted">{phrase.plain}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {key.codes.length ? (
        <dl className="mt-4 grid grid-cols-1 gap-4 border-t border-line pt-4 sm:grid-cols-2">
          {key.codes.map((code) => (
            <div key={code.id}>
              <dt className="font-medium">
                {code.label}
                <span className="font-normal text-muted"> · {code.title}</span>
              </dt>
              <dd className="mt-1 text-sm text-muted">{code.plain}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </section>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-line bg-raised px-4 py-3">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 font-medium">{value}</dd>
    </div>
  );
}
