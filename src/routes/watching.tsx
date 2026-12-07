import { useEffect, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { BillNumber, Offsite, PageIntro, lifeClass, sectionClass } from "@/components/shell";
import { loadWatched } from "@/lib/legislature/api";
import { SUBSCRIBE } from "@/lib/legislature/civic";
import { moved, readWatch, writeWatch, type WatchMark } from "@/lib/legislature/watch";
import { privateHead } from "@/lib/legislature/page-head";

export const Route = createFileRoute("/watching")({
  head: () => privateHead("Following"),
  component: WatchingPage,
});

type Row = {
  id: string;
  missing: boolean;
  number?: string;
  title?: string;
  plain?: string;
  life?: string;
  action?: string;
  when?: string;
};

function WatchingPage() {
  const [ready, setReady] = useState(false);
  const [marks, setMarks] = useState<Record<string, WatchMark>>({});
  const [rows, setRows] = useState<Row[]>([]);

  useEffect(() => {
    const saved = readWatch();
    setMarks(saved);
    const ids = Object.keys(saved);
    if (!ids.length) {
      setReady(true);
      return;
    }
    void loadWatched({ data: ids }).then((found) => {
      setRows(found);
      setReady(true);
    });
  }, []);

  function update(next: Record<string, WatchMark>) {
    writeWatch(next);
    setMarks(next);
    setRows((current) => current.filter((row) => next[row.id]));
  }

  const listed = rows.filter((row) => marks[row.id]);
  const changed = listed.filter((row) => !row.missing && moved(marks[row.id], { action: row.action || "", plain: row.plain || "" }));
  const same = listed.filter((row) => row.missing || !changed.includes(row));

  return (
    <div>
      <PageIntro
        title="Bills you're following."
        lede="Marked on this device. When the docket moves, it shows up here. No account, and no email."
      />
      <p className="mb-6 max-w-3xl text-sm text-muted">
        This is not the General Court's list.{" "}
        <Offsite href={SUBSCRIBE} className="font-medium text-accent">
          That one emails you
        </Offsite>
        , and it asks you to sign in over there.
      </p>
      {!ready ? (
        <p className="text-muted">Looking up the ones you marked.</p>
      ) : listed.length === 0 ? (
        <p className="max-w-3xl text-muted">
          None yet. Open a bill and follow it. The list stays in this browser.{" "}
          <Link to="/bills" search={{ q: "", topic: "", chamber: "", status: "", year: "current", committee: "", moving: "moving", sort: "recent", page: 1 }} className="font-medium text-accent">
            Browse bills
          </Link>
          .
        </p>
      ) : (
        <>
          {changed.length === 0 ? <p className="max-w-3xl text-muted">Nothing new since you marked them.</p> : null}
          {changed.length ? (
            <section className="mt-8">
              <h2 className={sectionClass}>Moved</h2>
              <WatchList
                rows={changed}
                marks={marks}
                onCatchUp={(row) => update({ ...marks, [row.id]: { action: row.action || "", plain: row.plain || "" } })}
                onStop={(id) => {
                  const next = { ...marks };
                  delete next[id];
                  update(next);
                }}
              />
            </section>
          ) : null}
          {same.length ? (
            <section className="mt-10">
              <h2 className={sectionClass}>{changed.length ? "Still the same" : "Following"}</h2>
              <WatchList
                rows={same}
                marks={marks}
                onStop={(id) => {
                  const next = { ...marks };
                  delete next[id];
                  update(next);
                }}
              />
            </section>
          ) : null}
        </>
      )}
    </div>
  );
}

function WatchList({
  rows,
  marks,
  onStop,
  onCatchUp,
}: {
  rows: Row[];
  marks: Record<string, WatchMark>;
  onStop: (id: string) => void;
  onCatchUp?: (row: Row) => void;
}) {
  return (
    <ul className="mt-4 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]">
      {rows.map((row) => {
        const mark = marks[row.id];
        const didMove = !row.missing && mark && moved(mark, { action: row.action || "", plain: row.plain || "" });
        return (
          <li key={row.id} className="px-4 py-4 sm:px-5">
            {row.missing ? (
              <p className="font-medium">That bill is no longer in this record.</p>
            ) : (
              <Link to="/bill/$billId" params={{ billId: row.id }} className="block hover:text-accent">
                <BillNumber number={row.number || ""} label={false} className="font-medium tracking-wide" />
                <p className="mt-1 text-lg leading-snug text-ink">{row.title}</p>
                <p className="mt-1 text-sm text-ink">
                  {row.life && row.life !== "Still moving" ? <span className={`font-medium ${lifeClass(row.life)}`}>{row.life}</span> : null}
                  {row.life && row.life !== "Still moving" && row.plain ? " · " : null}
                  {row.plain}
                </p>
              </Link>
            )}
            {didMove ? <p className="mt-2 text-sm text-muted">New since you marked it{row.when ? ` · ${row.when}` : ""}.</p> : null}
            <p className="mt-2 flex flex-wrap gap-x-4 text-sm">
              {didMove && onCatchUp ? (
                <button type="button" onClick={() => onCatchUp(row)} className="font-medium text-accent">
                  Caught up
                </button>
              ) : null}
              <button type="button" onClick={() => onStop(row.id)} className="font-medium text-accent">
                Stop following
              </button>
            </p>
          </li>
        );
      })}
    </ul>
  );
}
