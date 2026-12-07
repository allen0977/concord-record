# What stays on this device

Some facts belong to the person using the browser, not to the record. A watched bill and a remembered town are those facts. They live in `localStorage` on this browser. They are not cookies, not an account, and not rows in a database.

Read this before adding another thing the site should remember. Use this mechanism. Do not invent a second one.

## The rule

- One concern, one key. The key starts with `concord-record-`.
- The value is small. A town name, or a short mark per bill. Never a bill's wording, the docket, or the roster.
- Write it from the browser, after the person does the thing. Do not write it from the server.
- Read it in the browser. If a page needs the corpus, send only the key's contents to a server function and let the server look the rest up.
- Missing, empty, or corrupt storage means "nothing saved." Do not throw.
- Another browser, another device, or cleared site data starts empty. Say that on the page. Do not promise it will follow them.
- Do not add a login to make it follow them. That choice is already made in [DECISIONS.md](DECISIONS.md).
- Do not store a secret, an email, or anything the person did not just choose.

## What is stored now

| Key | Written by | Shape | Read by |
|---|---|---|---|
| `concord-record-town` | `RememberTown` in [src/components/your-town.tsx](src/components/your-town.tsx), after a town search on Legislators | One string, the town name | `YourTown` on a bill, only when no home town is set. **Forget it** removes the key. |
| `concord-record-home-town` | Settings, or **This is my town** on a town card or a bill | One string, the town name, chosen on purpose | `YourTown` prefers this over the last search. Settings changes it. **Forget it** on a bill removes it and falls back to the last search. |
| `concord-record-focus` | Settings | `{ kind: "topic", value }` or `{ kind: "chamber", value: "H" or "S" }` | The Bills item in the menu. A shared link to `/bills` does not use it. The home page names the town, and the list, under the doors. |
| `concord-record-watching` | `WatchBill` in [src/components/watch.tsx](src/components/watch.tsx) | An object keyed by bill id. Each value is `{ action, plain }`, the docket line and the sentence at the moment they marked it. | `/watching`, through `readWatch` in [src/lib/legislature/watch.ts](src/lib/legislature/watch.ts). `loadWatched` looks the ids up. `moved` is true when today's action or sentence differs from the saved one. |

The list of followed bills is a link under the title on Bills, and a footer link that says Following. The button on the bill says Follow this bill. The address is still `/watching`, and the key is still `concord-record-watching`. It is not a second link on the bill. Bills stays underlined while that list is open. The home town and the list Bills opens on are set in Settings, linked from the footer. A searched town is not a home town until the person says so.

## Adding another one

1. Pick a key, `concord-record-` plus a short name. Do not reuse the two above.
2. Put the read and write next to the control that needs them, the way `watch.ts` does, or next to the component if it is a single string, the way the town is.
3. Tolerate a missing `localStorage` (the server render has none) and a value that is not the shape you wrote.
4. Say on the page that it stays on this device, and give a way to clear it.
5. Add the key to the table above, and a line in [DECISIONS.md](DECISIONS.md) if the new fact changes what a visitor can expect.
