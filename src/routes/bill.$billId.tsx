import { useState } from "react";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { BillNumber, ChamberWord, CopyLink, MailLink, Offsite, OnThisPage, PhoneLink, SideMark, StaffLine, chipClass, lifeClass, sectionClass } from "@/components/shell";
import { BillPath } from "@/components/bill-path";
import { NamedVotes } from "@/components/votes";
import { YourTown } from "@/components/your-town";
import { AddToCalendar } from "@/components/calendar";
import { WatchBill } from "@/components/watch";
import { loadBill } from "@/lib/legislature/api";
import { CHAPTERED, CITIZENS_TESTIFY, HOUSE_SIGN_IN, SENATE_SIGN_IN, VOTING_RECORDS } from "@/lib/legislature/civic";
import { billPath } from "@/lib/legislature/path";
import { clipWords, pageHead } from "@/lib/legislature/page-head";
import { keptSession } from "@/lib/legislature/session";
import { formatWhen } from "@/lib/legislature/format";
import { keyFor, splitOfficial, type Code } from "@/lib/legislature/shorthand";
import { JsonLd } from "@/components/json-ld";

export const Route = createFileRoute("/bill/$billId")({
  loader: async ({ params }) => {
    const bill = await loadBill({ data: params.billId });
    if (!bill) throw notFound();
    return bill;
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(
          loaderData.title ? `${loaderData.number}: ${clipWords(loaderData.title, 80)}` : loaderData.number,
          loaderData.plain || `${loaderData.number}, in the New Hampshire General Court.`,
        )
      : pageHead("Bill", "That bill is not in this record."),
  notFoundComponent: () => (
    <div>
      <h1 className="font-serif text-3xl font-medium">That bill is not in the record.</h1>
      <Link to="/bills" search={{ q: "", topic: "", chamber: "", status: "", year: "current", committee: "", moving: "moving", sort: "recent", page: 1 }} className="mt-4 inline-flex h-11 items-center text-accent">
        Back to bills
      </Link>
    </div>
  ),
  component: BillPage,
});

function BillPage() {
  const bill = Route.useLoaderData();
  const path = billPath(bill.docket);

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Legislation",
          legislationIdentifier: bill.number,
          name: bill.title,
          abstract: bill.plain,
          legislationJurisdiction: "US-NH",
          isPartOf: `New Hampshire General Court, ${bill.year}`,
        }}
      />
      <header className="lead rounded-md border-2 border-ink px-4 py-5 shadow-[0_1px_2px_rgba(28,25,22,0.06)] sm:px-6">
        <div className="flex items-start justify-between gap-4">
          <p className="text-sm text-muted">
            {bill.year} session · LSR {bill.lsrNo || bill.lsr}
          </p>
          <CopyLink />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h1 className="flex flex-wrap items-center gap-x-3 gap-y-2 font-serif text-4xl font-medium tracking-tight">
            <BillNumber number={bill.number} label={false} />
            <SideMark side={bill.side} large />
          </h1>
          <ChamberWord number={bill.number} className="text-2xl text-muted" />
        </div>
        <p className="mt-3 max-w-3xl text-xl leading-snug text-ink">{bill.title}</p>
        <p className="mt-3 max-w-3xl text-lg font-medium leading-snug">{bill.plain}</p>
        <p className="mt-3 text-sm font-medium">
          <span className={lifeClass(bill.life)}>{bill.life}</span>
          <span className="text-muted"> · {bill.status}</span>
        </p>
        <WatchBill id={bill.id} action={bill.action} plain={bill.plain} />
        {bill.topics.length ? (
          <ul className="mt-3 flex flex-wrap gap-2">
            {bill.topics.map((topic) => (
              <li key={topic}>
                <Link
                  to="/bills"
                  search={{ q: "", topic, chamber: "", status: "", year: "current", committee: "", moving: "moving", sort: "recent", page: 1 }}
                  className={`inline-flex hover:bg-accent hover:text-accent-fg ${chipClass}`}
                >
                  {topic}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
        {bill.houseCommittee || bill.senateCommittee || bill.chapter || bill.nextHearing ? (
          <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-line pt-4 sm:grid-cols-2">
            {bill.houseCommittee ? <Fact label="House committee" value={bill.houseCommittee} code={bill.houseCommitteeCode} /> : null}
            {bill.senateCommittee ? <Fact label="Senate committee" value={bill.senateCommittee} code={bill.senateCommitteeCode} /> : null}
            {bill.chapter ? <Fact label="Chapter" value={bill.chapter} /> : null}
            {bill.nextHearing ? (
              <Fact label={bill.hearingLabel} value={`${bill.nextHearing}${bill.nextPlace ? ` · ${bill.nextPlace}` : ""}`} />
            ) : null}
          </dl>
        ) : null}
        {bill.nextHearingAt ? (
          <p className="mt-3">
            <AddToCalendar
              event={{
                uid: `bill-${bill.id}-${bill.nextHearingAt}`,
                title: `${bill.number} hearing`,
                start: bill.nextHearingAt,
                place: bill.nextPlace,
                description: bill.title,
              }}
            />
          </p>
        ) : null}
        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-4 text-sm font-medium">
          <Offsite href={bill.officialUrl} className="text-accent">
            Official bill status
          </Offsite>
          <Offsite href={VOTING_RECORDS} className="text-accent">
            Voting records
          </Offsite>
          {bill.life === "Became law" || bill.life === "Ended" ? (
            <Offsite href={bill.citizensUrl} className="text-accent">
              Citizens Count
            </Offsite>
          ) : null}
          {bill.life === "Became law" ? (
            <Offsite href={CHAPTERED} className="text-accent">
              Chaptered text
            </Offsite>
          ) : null}
        </p>
      </header>
      <OnThisPage
        links={[
          { href: "#text", label: "The text" },
          ...(bill.life === "Became law" || bill.life === "Ended" ? [] : [{ href: "#weigh-in", label: "Weigh in" }]),
          ...(bill.fiscal ? [{ href: "#estimate", label: "The estimate" }] : []),
          ...(bill.statutes.shown.length ? [{ href: "#statutes", label: "Statutes cited" }] : []),
          { href: "#sponsors", label: "Sponsors" },
          { href: "#hearings", label: "Hearings" },
          ...(bill.namedVotes.length || bill.rollCalls.length ? [{ href: "#how-they-voted", label: "How they voted" }] : []),
          ...(path.length >= 2 ? [{ href: "#path", label: "The path" }] : []),
          ...(bill.docket.length ? [{ href: "#docket", label: "Docket" }] : []),
        ]}
      />

      <YourTown votes={bill.namedVotes} />

      <section id="text" className="mt-8 max-w-3xl scroll-mt-6">
        <h2 className={sectionClass}>The text</h2>
        {bill.text ? (
          <>
            <p className="mt-2 text-sm text-muted">
              {bill.text.draft}{" "}
              {bill.text.fetchedAt ? `Taken ${formatWhen(bill.text.fetchedAt.slice(0, 10))}. ` : ""}
              <Offsite href={bill.text.url} className="font-medium text-accent">
                Official copy
              </Offsite>
              .
            </p>
            {bill.text.effect === "several" ? (
              <p className="mt-2 text-sm text-muted">More than one date. They are in the wording.</p>
            ) : bill.text.effect ? (
              <p className="mt-2 text-sm">{bill.text.effect}</p>
            ) : null}
            {bill.text.clipped ? <p className="mt-2 text-sm text-muted">This record stops after the first part. The official copy has the rest.</p> : null}
            {bill.text.prior ? (
              <details className="mt-3">
                <summary className="cursor-pointer text-sm font-medium">
                  {bill.text.prior.at ? `This replaced the draft from ${formatWhen(bill.text.prior.at.slice(0, 10))}.` : "This replaced the earlier draft."}
                </summary>
                <blockquote className="mt-3 max-h-64 overflow-y-auto rounded-md border border-line bg-paper p-4 font-serif whitespace-pre-wrap text-sm leading-relaxed text-muted">
                  {bill.text.prior.text}
                </blockquote>
              </details>
            ) : null}
            <blockquote className="mt-4 max-h-[32rem] overflow-y-auto rounded-md border border-line bg-field p-4 font-serif whitespace-pre-wrap text-sm leading-relaxed text-ink shadow-[inset_0_1px_3px_rgba(28,25,22,0.05)]">
              {bill.text.text}
            </blockquote>
          </>
        ) : (
          <p className="mt-2 text-sm text-muted">
            {keptSession(bill.year)
              ? "The wording is not in this reading yet."
              : "This record keeps the wording from 2026 on. Earlier sessions are still on the state's page."}{" "}
            <Offsite href={bill.officialUrl} className="font-medium text-accent">
              Official bill status
            </Offsite>
            .
          </p>
        )}
      </section>

      {bill.fiscal ? (
        <section id="estimate" className="mt-8 max-w-3xl scroll-mt-6">
          <h2 className={sectionClass}>The state's estimate</h2>
          <p className="mt-2 text-sm text-muted">
            {bill.fiscal.version
              ? `The Legislative Budget Assistant wrote this for the bill ${bill.fiscal.version}.`
              : "The Legislative Budget Assistant wrote this. The note does not say which version."}{" "}
            A cost is not a check. A later amendment can change the number.
          </p>
          {bill.fiscal.unfunded ? <p className="mt-2 text-sm">This bill does not provide funding.</p> : null}
          {bill.fiscal.none ? <p className="mt-2 text-sm">The note says this bill has no fiscal impact.</p> : null}
          {bill.fiscal.lines.length ? (
            <dl className="mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]">
              {bill.fiscal.lines.map((line) => (
                <div key={`${line.who}-${line.kind}`} className="grid gap-1 px-4 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="text-sm text-muted">
                    {line.who} {line.kind.toLowerCase()}
                  </dt>
                  <dd>{line.value}</dd>
                </div>
              ))}
            </dl>
          ) : bill.fiscal.none ? null : (
            <p className="mt-2 text-sm text-muted">The table did not read cleanly. It is in the wording.</p>
          )}
        </section>
      ) : null}

      {bill.statutes.shown.length ? (
        <section id="statutes" className="mt-8 max-w-3xl scroll-mt-6">
          <h2 className={sectionClass}>Statutes cited</h2>
          <p className="mt-2 text-sm text-muted">Named in this bill. The chapter opens on the state's site.</p>
          <ul className="mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]">
            {bill.statutes.shown.map((statute) => (
              <li key={statute.chapter} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3">
                <p>
                  {statute.url ? (
                    <Offsite href={statute.url} className="font-medium text-accent">
                      RSA {statute.chapter}
                    </Offsite>
                  ) : (
                    <span className="font-medium">RSA {statute.chapter}</span>
                  )}
                  {statute.sections.length ? <span className="text-muted">:{statute.sections.join(", :")}</span> : null}
                  {statute.name ? <span className="mt-1 block text-sm font-normal text-muted">{statute.name}</span> : null}
                </p>
                <Link to="/statute/$chapter" params={{ chapter: statute.chapter }} className="text-sm font-medium text-accent">
                  {statute.others === 0 ? "Only this bill" : `${statute.others} other ${statute.others === 1 ? "bill" : "bills"}`}
                </Link>
              </li>
            ))}
          </ul>
          {bill.statutes.rest ? <p className="mt-2 text-sm text-muted">{bill.statutes.rest} more chapters are in the wording.</p> : null}
        </section>
      ) : null}

      {bill.life === "Became law" || bill.life === "Ended" ? null : (
      <section id="weigh-in" className="mt-8 max-w-3xl scroll-mt-6">
        <h2 className={sectionClass}>Weigh in</h2>
        <p className="mt-2 text-sm text-muted">
          The sign-in form will not open on {bill.number}. Pick the day, then the bill. The House asks you to make an account first. Citizens Count writes the plain-language summary.
        </p>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium">
          <Offsite href={HOUSE_SIGN_IN} className="text-accent">House sign-in</Offsite>
          <Offsite href={SENATE_SIGN_IN} className="text-accent">Senate sign-in</Offsite>
          <Offsite href={bill.citizensUrl} className="text-accent">Citizens Count</Offsite>
          <Offsite href={CITIZENS_TESTIFY} className="text-accent">How a hearing works</Offsite>
        </p>
      </section>
      )}

      <section id="sponsors" className="mt-10 scroll-mt-6">
        <h2 className={sectionClass}>Sponsors</h2>
        {bill.sponsors.length === 0 ? (
          <p className="mt-3 text-muted">No sponsors on the current roster.</p>
        ) : (
          <ul className="mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]">
            {bill.sponsors.map((sponsor) => {
              const seat = [sponsor.chamber, sponsor.district ? `District ${sponsor.district}` : "", sponsor.county].filter(Boolean).join(" · ");
              return (
                <li key={`${sponsor.id}-${sponsor.name}`} className="px-4 py-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-2">
                        {sponsor.linked ? (
                          <Link to="/member/$personId" params={{ personId: sponsor.id }} search={{ life: "" }} className="font-medium text-accent">
                            {sponsor.name}
                          </Link>
                        ) : (
                          <span className="font-medium">{sponsor.name}</span>
                        )}
                        <SideMark side={sponsor.party} />
                      </p>
                      {seat ? <p className="mt-1 text-sm text-muted">{seat}</p> : null}
                      {sponsor.phone || sponsor.email ? (
                        <p className="mt-2 flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
                          {sponsor.phone ? <PhoneLink phone={sponsor.phone} className="text-sm font-medium text-accent" /> : null}
                          {sponsor.email ? <MailLink email={sponsor.email} className="text-sm font-medium text-accent" /> : null}
                        </p>
                      ) : null}
                      {sponsor.staff ? <StaffLine name={sponsor.staff} className="mt-1" /> : null}
                    </div>
                    <span className="shrink-0 text-sm text-muted">{sponsor.prime ? "Prime" : "Co-sponsor"}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section id="hearings" className="mt-10 scroll-mt-6">
        <h2 className={sectionClass}>Hearings</h2>
        {bill.hearings.length === 0 ? (
          <p className="mt-3 text-muted">No hearing on the record.</p>
        ) : (
          <ul className="mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]">
            {bill.hearings.map((hearing, index) => (
              <li key={`${hearing.when}-${index}`} className="px-4 py-3">
                <p className="text-sm text-muted">
                  {hearing.kind} · {hearing.when}
                </p>
                <p className="mt-1">{hearing.place || hearing.detail}</p>
                {hearing.start ? (
                  <p className="mt-2">
                    <AddToCalendar
                      event={{
                        uid: `hearing-${bill.id}-${hearing.start}-${index}`,
                        title: `${bill.number} ${hearing.kind.toLowerCase()}`,
                        start: hearing.start,
                        place: hearing.place,
                        description: bill.title,
                      }}
                    />
                  </p>
                ) : null}
                {hearing.also.length ? (
                  <div className="mt-3">
                    <p className="text-sm text-muted">Also on this notice</p>
                    <ul className="mt-1 space-y-1">
                      {hearing.also.map((other) => (
                        <li key={other.id}>
                          <Link to="/bill/$billId" params={{ billId: other.id }} className="text-sm">
                            <span className="font-medium text-accent">{other.number}</span>
                            {other.title ? <span className="text-ink"> · {other.title}</span> : null}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    {hearing.alsoMore ? <p className="mt-1 text-sm text-muted">and {hearing.alsoMore} more</p> : null}
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </section>

      <NamedVotes votes={bill.namedVotes} journals={bill.rollCalls} />

      <BillPath entries={bill.docket} />

      <section id="docket" className="mt-10 scroll-mt-6">
        {bill.docket.length === 0 ? (
          <p className="text-muted">No docket lines for this bill.</p>
        ) : (
          <details>
            <summary className={`cursor-pointer ${sectionClass}`}>Docket</summary>
            <p className="mt-3 max-w-3xl text-sm text-muted">
              Newest first. The sentence is ours. The gray line is Concord's. A dotted word is a code. Hover it, or tap it.
            </p>
            <ol className="mt-4 space-y-4">
              {bill.docket.map((entry, index) => (
                <li key={`${entry.when}-${index}`} className="border-l-2 border-line pl-4">
                  <p className="text-sm text-muted">
                    {entry.when || "Undated"} · {entry.body}
                  </p>
                  {entry.reading ? <p className="mt-1">{entry.reading}</p> : null}
                  <OfficialLine text={entry.text} muted={Boolean(entry.reading)} />
                  {entry.journal ? (
                    <p className="mt-1 text-sm">
                      <Offsite href={entry.journal.url} className="font-medium text-accent">
                        {entry.journal.journal}
                      </Offsite>
                    </p>
                  ) : null}
                </li>
              ))}
            </ol>
            <Shorthand texts={bill.docket.map((entry) => entry.text)} />
          </details>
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
    <section className="mt-8 rounded-md border border-line bg-raised px-4 py-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] sm:px-5">
      <h3 className="font-serif text-xl font-medium">Shorthand on this bill</h3>
      <p className="mt-1 text-sm text-muted">The dotted words, spelled out.</p>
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

function Fact({ label, value, href, code }: { label: string; value: string; href?: string; code?: string }) {
  return (
    <div>
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="font-medium">
        {code ? (
          <Link to="/committee/$code" params={{ code }} className="text-accent">
            {value}
          </Link>
        ) : href ? (
          <Offsite href={href} className="text-accent">
            {value}
          </Offsite>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}
