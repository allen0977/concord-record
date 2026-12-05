import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { SideMark, controlClass, sectionClass } from "@/components/shell";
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
  motion: string;
  vote: string;
};

function PersonName({ person }: { person: Person }) {
  const name = person.linked ? (
    <Link to="/member/$personId" params={{ personId: person.id }} className="font-medium text-ink hover:text-accent">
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

export function NamedVotes({ votes }: { votes: NamedVote[] }) {
  if (!votes.length) return null;
  return (
    <section className="mt-10">
      <h2 className={sectionClass}>How they voted</h2>
      <p className="mt-2 max-w-3xl text-sm text-muted">
        Each name is from the roll-call file. Someone who has left the roster is marked that way. Find a name if you only need one person. The journal above is the official narrative of that day.
      </p>
      <div className="mt-4 space-y-4">
        {votes.map((vote) => (
          <VoteCard key={vote.id} vote={vote} />
        ))}
      </div>
    </section>
  );
}

function VoteCard({ vote }: { vote: NamedVote }) {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const groups = [...vote.groups].sort((a, b) => VOTE_ORDER.indexOf(a.vote as (typeof VOTE_ORDER)[number]) - VOTE_ORDER.indexOf(b.vote as (typeof VOTE_ORDER)[number]));
  const found = query
    ? groups.flatMap((group) => group.people.filter((person) => person.name.toLowerCase().includes(query)).map((person) => ({ ...person, vote: group.vote })))
    : [];
  return (
    <div className="rounded-3xl border border-line bg-raised px-4 py-4 sm:px-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-sm text-muted">
          {vote.chamber}
          {vote.when ? ` · ${vote.when}` : ""}
        </p>
        <p className="font-medium tabular-nums">
          {vote.yea}–{vote.nay}
        </p>
      </div>
      <p className="mt-1">{vote.motion}</p>
      {vote.question ? <p className="mt-1 text-sm text-muted">{vote.question}</p> : null}
      {vote.disagree ? (
        <p className="mt-3 max-w-3xl text-sm text-muted">
          The published count is {vote.yea}–{vote.nay}. The names add up to {vote.namedYea}–{vote.namedNay}. Both are shown. The names are what the file lists.
        </p>
      ) : null}
      <label className="mt-3 block max-w-sm">
        <span className="sr-only">Find a legislator on this vote</span>
        <input value={q} onChange={(event) => setQ(event.target.value)} placeholder="Find a name" className={controlClass} />
      </label>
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
            <details key={group.vote} className="rounded-2xl border border-line px-3 py-2">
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
  const preview = votes.slice(0, 8);
  const rest = votes.slice(8);
  return (
    <section className="mt-10">
      <h2 className={sectionClass}>How they voted</h2>
      <p className="mt-2 max-w-3xl text-sm text-muted">
        From the roll-call file for this session. Yea or nay is this person's vote, not whether the bill passed.
      </p>
      <VoteRows votes={preview} />
      {rest.length ? (
        <details className="mt-3">
          <summary className="cursor-pointer text-sm font-medium text-accent">The other {rest.length}</summary>
          <VoteRows votes={rest} />
        </details>
      ) : null}
    </section>
  );
}

function VoteRows({ votes }: { votes: MemberVote[] }) {
  return (
    <ul className="mt-3 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-raised">
      {votes.map((vote) => (
        <li key={vote.id} className="flex items-start justify-between gap-3 px-4 py-3">
          <span className="min-w-0">
            <span className="block text-sm text-muted">
              {vote.chamber}
              {vote.when ? ` · ${vote.when}` : ""}
            </span>
            {vote.billId ? (
              <Link to="/bill/$billId" params={{ billId: vote.billId }} className="font-medium text-accent">
                {vote.number}
              </Link>
            ) : vote.number ? (
              <span className="font-medium">{vote.number}</span>
            ) : null}
            <span className="mt-0.5 block text-sm">{vote.motion}</span>
          </span>
          <span className="shrink-0 text-sm font-medium">{voteWord(vote.vote)}</span>
        </li>
      ))}
    </ul>
  );
}
