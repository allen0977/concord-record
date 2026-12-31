import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ShareBar } from "@/components/figures";
import { SideMark, controlClass, lifeClass, sectionClass, Offsite } from "@/components/shell";
import { VOTE_ORDER, voteWord } from "@/lib/legislature/votes";

type Person = { id: string; name: string; party: string; linked: boolean };
type Group = { vote: string; people: Person[] };

export type NamedVote = {
  id: string;
  when: string;
  chamber: string;
  motion: string;
  question: string;
  yea: number;
  nay: number;
  namedYea: number;
  namedNay: number;
  disagree: boolean;
  groups: Group[];
};

export type MemberVote = {
  id: string;
  when: string;
  chamber: string;
  number: string;
  billId: string;
  title: string;
  plain: string;
  life: string;
  motion: string;
  vote: string;
};

function PersonName({ person }: { person: Person }) {
  const name = person.linked ? (
    <Link to="/member/$personId" params={{ personId: person.id }} search={{ life: "" }} className="font-medium text-ink hover:text-accent">
      {person.name}
    </Link>
  ) : (
    <span className={person.name === "Not on the current roster" ? "text-muted" : "font-medium"}>{person.name}</span>
  );
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      {name}
      {person.party ? <SideMark side={person.party} /> : null}
    </span>
  );
}

export function NamedVotes({
  votes,
  journals = [],
}: {
  votes: NamedVote[];
  journals?: { url: string; journal: string; chamber: string; when: string; yeas: number; nays: number; motion: string; result: string }[];
}) {
  if (!votes.length && !journals.length) return null;
  return (
    <section id="how-they-voted" className="mt-10 scroll-mt-6">
      <h2 className={sectionClass}>How they voted</h2>
      {votes.length ? (
        <p className="mt-2 max-w-3xl text-sm text-muted">Open a heading for the names. The journal is the official record of that day.</p>
      ) : (
        <p className="mt-2 max-w-3xl text-sm text-muted">The docket records the count. The journal is the official record of that day.</p>
      )}
      {votes.length ? (
        <div className="mt-4 space-y-4">
          {votes.map((vote) => (
            <VoteCard key={vote.id} vote={vote} />
          ))}
        </div>
      ) : (
        <ul className="mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]">
          {journals.map((call) => (
            <li key={`${call.url}-${call.motion}`} className="px-4 py-4 sm:px-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="text-sm text-muted">
                  {call.chamber} · {call.when}
                  {call.result ? ` · ${call.result}` : ""}
                </p>
                <p className="font-medium tabular-nums">
                  {call.yeas} yea · {call.nays} nay
                </p>
              </div>
              <p className="mt-1">{call.motion}</p>
              <Offsite href={call.url} className="mt-2 text-sm font-medium text-accent">
                {call.journal}
              </Offsite>
            </li>
          ))}
        </ul>
      )}
      {votes.length && journals.length ? (
        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium">
          {journals.map((call) => (
            <Offsite key={`${call.url}-${call.motion}`} href={call.url} className="text-accent">
              {call.journal}
            </Offsite>
          ))}
        </p>
      ) : null}
    </section>
  );
}

const nayStripe = { backgroundImage: "repeating-linear-gradient(135deg, transparent 0 3px, rgba(255,255,255,0.45) 3px 4px)" };

function VoteBar({
  yea,
  nay,
  other = 0,
  onPick,
  open,
}: {
  yea: number;
  nay: number;
  other?: number;
  onPick?: (vote: string) => void;
  open?: string | null;
}) {
  return (
    <ShareBar
      allowSingle
      parts={[
        { label: "yea", count: yea, className: "bg-law", onSelect: onPick ? () => onPick("Yea") : undefined, current: open === "Yea" },
        { label: "nay", count: nay, className: "bg-nay", style: nayStripe, onSelect: onPick ? () => onPick("Nay") : undefined, current: open === "Nay" },
        { label: "other", count: other, className: "bg-faint" },
      ]}
    />
  );
}

function VoteCard({ vote }: { vote: NamedVote }) {
  const [q, setQ] = useState("");
  const [openVote, setOpenVote] = useState<string | null>(null);
  const query = q.trim().toLowerCase();
  const groups = [...vote.groups].sort((a, b) => VOTE_ORDER.indexOf(a.vote as (typeof VOTE_ORDER)[number]) - VOTE_ORDER.indexOf(b.vote as (typeof VOTE_ORDER)[number]));
  const found = query
    ? groups.flatMap((group) => group.people.filter((person) => person.name.toLowerCase().includes(query)).map((person) => ({ ...person, vote: group.vote })))
    : [];
  return (
    <div className="rounded-md border border-line bg-raised px-4 py-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] sm:px-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-sm text-muted">
          {vote.chamber}
          {vote.when ? ` · ${vote.when}` : ""}
        </p>
      </div>
      <VoteBar
        yea={vote.yea}
        nay={vote.nay}
        open={openVote}
        onPick={(key) => {
          setQ("");
          setOpenVote((current) => (current === key ? null : key));
        }}
      />
      <p className="mt-1">{vote.motion}</p>
      {vote.question ? <p className="mt-1 text-sm text-muted">{vote.question}</p> : null}
      {vote.disagree ? (
        <p className="mt-3 max-w-3xl text-sm text-muted">
          The published count is {vote.yea}–{vote.nay}. The names add up to {vote.namedYea}–{vote.namedNay}. Both are shown. The names are what the file lists.
        </p>
      ) : null}
      <label className="mt-3 block max-w-sm text-sm font-medium">
        Find a legislator on this vote
        <input value={q} onChange={(event) => setQ(event.target.value)} placeholder="A name" className={`${controlClass} mt-1`} />
      </label>
      <p className="mt-2 text-sm text-muted">
        Don't know the name?{" "}
        <Link to="/members" search={{ q: "", chamber: "", county: "", party: "", page: 1 }} className="font-medium text-accent">
          See who represents your town.
        </Link>
      </p>
      {query ? (
        found.length ? (
          <ul className="mt-3 divide-y divide-line">
            {found.map((person) => (
              <li key={person.id} className="flex items-baseline justify-between gap-3 py-2">
                <PersonName person={person} />
                <span className="shrink-0 text-sm">{voteWord(person.vote)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-muted">No one on this vote matches.</p>
        )
      ) : (
        <div className="mt-3 space-y-2">
          {groups.map((group) => (
            <details
              key={group.vote}
              id={`names-${vote.id}-${group.vote}`}
              className="rounded-md border border-line bg-paper px-3 py-2"
              open={openVote === group.vote}
              onToggle={(event) => setOpenVote(event.currentTarget.open ? group.vote : null)}
            >
              <summary className="cursor-pointer text-sm font-medium">
                {voteWord(group.vote)} <span className="tabular-nums text-muted">{group.people.length}</span>
              </summary>
              <ul className="mt-2 columns-1 gap-x-6 sm:columns-2">
                {group.people.map((person) => (
                  <li key={person.id} className="break-inside-avoid py-1">
                    <PersonName person={person} />
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}

export function MemberVotes({ votes }: { votes: MemberVote[] }) {
  if (!votes.length) return null;
  const yea = votes.filter((vote) => vote.vote === "Yea").length;
  const nay = votes.filter((vote) => vote.vote === "Nay").length;
  const other = votes.length - yea - nay;
  const preview = votes.slice(0, 8);
  const rest = votes.slice(8);
  return (
    <section id="how-they-voted" className="mt-10 scroll-mt-6">
      <h2 className={sectionClass}>
        How they voted
        <span className="ml-2 text-lg text-muted tabular-nums">{votes.length}</span>
      </h2>
      <p className="mt-2 max-w-3xl text-sm text-muted">Yea or nay is how they voted on that motion. It is not whether the bill passed.</p>
      <VoteBar yea={yea} nay={nay} other={other} />
      <VoteRows votes={preview} />
      {rest.length ? (
        <details className="mt-3">
          <summary className="cursor-pointer text-sm font-medium text-accent">Show the other {rest.length}</summary>
          <VoteRows votes={rest} />
        </details>
      ) : null}
    </section>
  );
}

function VoteRows({ votes }: { votes: MemberVote[] }) {
  return (
    <ul className="mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]">
      {votes.map((vote) => (
        <li key={vote.id} className="flex items-start justify-between gap-3 px-4 py-3">
          <span className="min-w-0">
            <span className="block text-sm text-muted">{vote.when}</span>
            {vote.billId ? (
              <Link to="/bill/$billId" params={{ billId: vote.billId }} className="font-medium text-accent">
                {vote.number}
              </Link>
            ) : vote.number ? (
              <span className="font-medium">{vote.number}</span>
            ) : null}
            {vote.title ? <span className="mt-0.5 line-clamp-2 block text-sm leading-snug text-ink">{vote.title}</span> : null}
            <span className="mt-0.5 block text-sm">{vote.motion}</span>
            {vote.life ? (
              <span className="mt-0.5 line-clamp-2 block text-sm">
                <span className={`font-medium ${lifeClass(vote.life)}`}>{vote.life}</span>
                {vote.plain ? <span className="text-muted"> · {vote.plain}</span> : null}
              </span>
            ) : null}
          </span>
          <span className="shrink-0 text-sm font-medium">{voteWord(vote.vote)}</span>
        </li>
      ))}
    </ul>
  );
}
