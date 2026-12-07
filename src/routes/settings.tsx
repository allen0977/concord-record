import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Field, PageIntro, controlClass } from "@/components/shell";
import { loadPreferences } from "@/lib/legislature/api";
import { readFocus, readHomeTown, writeFocus, writeHomeTown, type Focus } from "@/lib/legislature/device";
import { privateHead } from "@/lib/legislature/page-head";

export const Route = createFileRoute("/settings")({
  loader: () => loadPreferences(),
  head: () => privateHead("Settings"),
  component: SettingsPage,
});

function focusValue(focus: Focus | null): string {
  if (!focus) return "";
  return `${focus.kind}:${focus.value}`;
}

function focusFrom(value: string, topics: string[]): Focus | null {
  if (value === "chamber:H" || value === "chamber:S") return { kind: "chamber", value: value === "chamber:H" ? "H" : "S" };
  if (value.startsWith("topic:")) {
    const topic = value.slice("topic:".length);
    if (topics.includes(topic)) return { kind: "topic", value: topic };
  }
  return null;
}

function SettingsPage() {
  const choices = Route.useLoaderData();
  const [ready, setReady] = useState(false);
  const [home, setHome] = useState("");
  const [focus, setFocus] = useState("");

  useEffect(() => {
    setHome(readHomeTown());
    setFocus(focusValue(readFocus()));
    setReady(true);
  }, []);

  const towns = home && !choices.towns.includes(home) ? [home, ...choices.towns] : choices.towns;

  return (
    <div>
      <PageIntro
        title="On this device."
        lede="A home town, and the list Bills opens on. Saved in this browser. Not an account."
      />
      {!ready ? (
        <p className="text-muted">Reading what this browser has saved.</p>
      ) : (
        <form className="grid max-w-xl grid-cols-1 gap-4 rounded-md border border-line bg-raised p-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] sm:p-5" onSubmit={(event) => event.preventDefault()}>
          <Field label="Home town">
            <select
              value={home}
              className={controlClass}
              onChange={(event) => {
                writeHomeTown(event.target.value);
                setHome(event.target.value);
              }}
            >
              <option value="">No home town</option>
              {towns.map((town) => (
                <option key={town} value={town}>
                  {town}
                </option>
              ))}
            </select>
          </Field>
          <p className="-mt-2 text-sm text-muted">Shown on a bill, with who represents you. You can also choose it from a town on Legislators.</p>
          <Field label="Bills open on">
            <select
              value={focus}
              className={controlClass}
              onChange={(event) => {
                const next = focusFrom(event.target.value, choices.topics);
                writeFocus(next);
                setFocus(focusValue(next));
              }}
            >
              <option value="">Either chamber, every topic</option>
              <optgroup label="A chamber">
                <option value="chamber:H">The House</option>
                <option value="chamber:S">The Senate</option>
              </optgroup>
              <optgroup label="A topic">
                {choices.topics.map((topic: string) => (
                  <option key={topic} value={`topic:${topic}`}>
                    {topic}
                  </option>
                ))}
              </optgroup>
            </select>
          </Field>
          <p className="-mt-2 text-sm text-muted">The Bills item in the menu opens this list. A link someone sent you does not.</p>
        </form>
      )}
    </div>
  );
}
