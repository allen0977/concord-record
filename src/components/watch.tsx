import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Offsite } from "@/components/shell";
import { SUBSCRIBE } from "@/lib/legislature/civic";
import { readWatch, writeWatch } from "@/lib/legislature/watch";

export function WatchingLink() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    setCount(Object.keys(readWatch()).length);
  }, []);

  return (
    <Link to="/watching" className="font-medium text-accent">
      Bills you're following
      {count > 0 ? <span className="font-normal text-muted"> · {count}</span> : null}
    </Link>
  );
}

export function WatchBill({ id, action, plain }: { id: string; action: string; plain: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(Boolean(readWatch()[id]));
  }, [id]);

  function toggle() {
    const marks = readWatch();
    if (marks[id]) delete marks[id];
    else marks[id] = { action, plain };
    writeWatch(marks);
    setOn(Boolean(marks[id]));
  }

  return (
    <div className="mt-4 text-sm">
      <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="button"
          onClick={toggle}
          aria-pressed={on}
          className="inline-flex h-11 items-center rounded-md border-2 border-ink px-4 font-medium"
        >
          {on ? "Stop following" : "Follow this bill"}
        </button>
        <Offsite href={SUBSCRIBE} className="font-medium text-accent">
          State's email list
        </Offsite>
      </p>
      <p className="mt-2 text-muted">Follow stays on this device. The state's list is an email, and it asks you to sign in.</p>
    </div>
  );
}
