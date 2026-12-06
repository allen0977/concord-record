import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { billsSearchFor, focusLabel, readFocus, readHomeTown, writeHomeTown, type Focus } from "@/lib/legislature/device";

export function ForYou() {
  const [ready, setReady] = useState(false);
  const [home, setHome] = useState("");
  const [focus, setFocus] = useState<Focus | null>(null);

  useEffect(() => {
    setHome(readHomeTown());
    setFocus(readFocus());
    setReady(true);
  }, []);

  if (!ready || (!home && !focus)) return null;

  return (
    <p className="mt-4 max-w-3xl text-sm">
      {home ? (
        <>
          Your town is{" "}
          <Link to="/members" search={{ q: home, chamber: "", county: "", party: "", page: 1 }} className="font-medium text-accent">
            {home}
          </Link>
          .{focus ? " " : null}
        </>
      ) : null}
      {focus ? (
        <>
          Bills open on{" "}
          <Link to="/bills" search={billsSearchFor(focus)} className="font-medium text-accent">
            {focusLabel(focus)}
          </Link>
          .{" "}
        </>
      ) : (
        " "
      )}
      <Link to="/settings" className="font-medium text-accent">
        Settings
      </Link>
    </p>
  );
}

export function MakeHomeTown({ town }: { town: string }) {
  const [home, setHome] = useState("");

  useEffect(() => {
    setHome(readHomeTown());
  }, [town]);

  if (home === town) {
    return (
      <p className="mt-3 text-sm">
        This is your town.{" "}
        <Link to="/settings" className="font-medium text-accent">
          Settings
        </Link>
      </p>
    );
  }

  return (
    <p className="mt-3 text-sm">
      <button
        type="button"
        className="font-medium text-accent"
        onClick={() => {
          writeHomeTown(town);
          setHome(town);
        }}
      >
        This is my town
      </button>
    </p>
  );
}
