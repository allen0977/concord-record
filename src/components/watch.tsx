import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { readWatch, writeWatch } from "@/lib/legislature/watch";

export function WatchingLink() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    setCount(Object.keys(readWatch()).length);
  }, []);

  return (
    <Link to="/watching" className="font-medium text-accent">
      Bills you're watching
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
    <p className="mt-3 text-sm">
      <button type="button" onClick={toggle} className="font-medium text-accent">
        {on ? "Stop watching" : "Watch this bill"}
      </button>
      {" · "}
      <Link to="/watching" className="font-medium text-accent">
        Bills you're watching
      </Link>
    </p>
  );
}
