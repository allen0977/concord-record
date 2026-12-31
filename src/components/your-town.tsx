import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { SideMark, sectionClass } from "@/components/shell";
import { loadTown } from "@/lib/legislature/api";
import { SEARCHED_TOWN_KEY, readHomeTown, writeHomeTown } from "@/lib/legislature/device";
import { voteWord } from "@/lib/legislature/votes";

export function RememberTown({ town }: { town: string }) {
  useEffect(() => {
    localStorage.setItem(SEARCHED_TOWN_KEY, town);
  }, [town]);
  return null;
}

type Person = { name: string; party: string; memberId: string; roster: string };
type Town = {
  town: string;
  disagree: boolean;
  senator: Person | null;
  representatives: Person[];
};
type Vote = { when: string; motion: string; chamber: string; groups: { vote: string; people: { id: string }[] }[] };

function latest(memberId: string, votes: Vote[]) {
  if (!memberId) return null;
  for (const vote of votes) {
    for (const group of vote.groups) {
      if (group.people.some((person) => person.id === memberId)) {
        return { word: voteWord(group.vote), when: vote.when, motion: vote.motion };
      }
    }
  }
  return null;
}

export function YourTown({ votes }: { votes: Vote[] }) {
  const [town, setTown] = useState<string | null>(null);
  const [chosen, setChosen] = useState(false);
  const [record, setRecord] = useState<Town | null | undefined>(undefined);

  useEffect(() => {
    const home = readHomeTown();
    const searched = localStorage.getItem(SEARCHED_TOWN_KEY) || "";
    const name = home || searched;
    if (!name) return;
    setChosen(Boolean(home));
    setTown(name);
    void loadTown({ data: name }).then((found) => setRecord(found));
  }, []);

  if (!town || record === undefined) return null;

  function forget() {
    if (chosen) writeHomeTown("");
    else localStorage.removeItem(SEARCHED_TOWN_KEY);
    const home = readHomeTown();
    const searched = localStorage.getItem(SEARCHED_TOWN_KEY) || "";
    const name = home || searched;
    if (!name) {
      setTown(null);
      setRecord(undefined);
      return;
    }
    setChosen(Boolean(home));
    setTown(name);
    setRecord(undefined);
    void loadTown({ data: name }).then((found) => setRecord(found));
  }

  function claim() {
    writeHomeTown(town || "");
    setChosen(true);
  }

  const houseVoted = votes.some((vote) => vote.chamber === "House");
  const senateVoted = votes.some((vote) => vote.chamber === "Senate");
  const people = (record
    ? [record.senator ? { ...record.senator, role: "Senator" } : null, ...record.representatives.map((person) => ({ ...person, role: "Representative" }))].filter((person) => person !== null)
    : []
  ).filter((person) => (person.role === "Senator" ? senateVoted : houseVoted));

  return (
    <section className="mt-8 max-w-3xl" id="your-town">
      <h2 className={sectionClass}>For {town}</h2>
      <p className="mt-2 max-w-3xl text-sm text-muted">
        {chosen ? "Your town, chosen in Settings. It stays in this browser." : "Saved on this device when you looked the town up. It is a guess, not an account."}{" "}
        {chosen ? null : (
          <>
            <button type="button" onClick={claim} className="font-medium text-accent">
              This is my town
            </button>
            {" · "}
          </>
        )}
        <button type="button" onClick={forget} className="font-medium text-accent">
          Forget it
        </button>
        {" · "}
        {chosen ? (
          <Link to="/settings" className="font-medium text-accent">
            Settings
          </Link>
        ) : (
          <Link to="/members" search={{ q: "", chamber: "", county: "", party: "", page: 1 }} className="font-medium text-accent">
            Change town
          </Link>
        )}
        .
      </p>
      {!record ? (
        <p className="mt-3 text-muted">That town is not in this record anymore.</p>
      ) : (
        <>
          {record.disagree ? <p className="mt-3 text-sm text-muted">A name here may not match the roster. Use the town page on Legislators before you rely on it.</p> : null}
          {people.length === 0 ? (
            <p className="mt-3 text-muted">No roll call from their chamber on this bill yet.</p>
          ) : (
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {people.map((person) => {
              const hit = latest(person.memberId, votes);
              return (
                <li key={`${person.role}-${person.name}`} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2">
                  <span className="flex flex-wrap items-center gap-2">
                    {person.memberId ? (
                      <Link to="/member/$personId" params={{ personId: person.memberId }} search={{ life: "" }} className="font-medium text-ink hover:text-accent">
                        {person.name}
                      </Link>
                    ) : (
                      <span className="font-medium">{person.name}</span>
                    )}
                    {person.party ? <SideMark side={person.party} /> : null}
                    <span className="text-sm text-muted">{person.role}</span>
                  </span>
                  <span className="text-sm text-muted">
                    {hit ? (
                      <>
                        <span className="font-medium text-ink">{hit.word}</span>
                        {hit.when ? ` · ${hit.when}` : ""}
                      </>
                    ) : (
                      "Not on a roll call for this bill"
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
          )}
        </>
      )}
    </section>
  );
}
