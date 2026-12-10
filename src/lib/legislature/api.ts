import { createServerFn } from "@tanstack/react-start";
import { asQuery } from "./query";
import { normalizeYear } from "./session";
import type { BillSearch, HearingSearch } from "./types";

function billSearch(input: unknown): BillSearch {
  const search = (input ?? {}) as Partial<BillSearch>;
  const chamber = search.chamber === "H" || search.chamber === "S" ? search.chamber : "";
  const page = Number(search.page);
  const year = normalizeYear(search.year);
  const token = search.moving;
  const moving = token === "all" || token === "law" || token === "waiting" || token === "ended" || token === "live" ? token : "moving";
  return {
    q: asQuery(search.q, 200),
    topic: typeof search.topic === "string" ? search.topic.slice(0, 80) : "",
    chamber,
    status: typeof search.status === "string" ? search.status.slice(0, 8) : "",
    year,
    committee: typeof search.committee === "string" ? search.committee.slice(0, 12) : "",
    moving,
    sort: search.sort === "number" ? "number" : "recent",
    page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1,
  };
}

function hearingSearch(input: unknown): HearingSearch {
  const search = (input ?? {}) as Partial<HearingSearch>;
  const page = Number(search.page);
  const kind = search.kind === "hearing" || search.kind === "executive" || search.kind === "work" ? search.kind : "";
  return {
    q: asQuery(search.q, 200),
    topic: typeof search.topic === "string" ? search.topic.slice(0, 80) : "",
    kind,
    page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1,
  };
}

export const loadWatched = createServerFn({ method: "GET" })
  .validator((ids: unknown) => (Array.isArray(ids) ? ids.filter((id): id is string => typeof id === "string").map((id) => id.slice(0, 40)).slice(0, 40) : []))
  .handler(async ({ data }) => {
    const { watchedBills } = await import("./store.server");
    return watchedBills(data);
  });

export const loadTown = createServerFn({ method: "GET" })
  .validator((town: string) => (typeof town === "string" ? town.slice(0, 80) : ""))
  .handler(async ({ data }) => {
    const { lookupTown } = await import("./store.server");
    return lookupTown(data);
  });

export const loadMeta = createServerFn({ method: "GET" }).handler(async () => {
  const { getMeta, preferenceChoices } = await import("./store.server");
  const { countingEnabled } = await import("./traffic.server");
  const choices = preferenceChoices();
  return { ...getMeta(), counting: countingEnabled(), topics: choices.topics, towns: choices.towns };
});

export const loadHome = createServerFn({ method: "GET" }).handler(async () => {
  const { getHome } = await import("./store.server");
  return getHome();
});

export const loadBills = createServerFn({ method: "GET" })
  .validator(billSearch)
  .handler(async ({ data }) => {
    const { searchBills } = await import("./store.server");
    return searchBills(data);
  });

export const loadBill = createServerFn({ method: "GET" })
  .validator((id: string) => id)
  .handler(async ({ data }) => {
    const { getBill } = await import("./store.server");
    return getBill(data);
  });

export const loadDesk = createServerFn({ method: "GET" }).handler(async () => {
  const { getDesk } = await import("./store.server");
  return getDesk();
});

export const loadCommittee = createServerFn({ method: "GET" })
  .validator((code: string) => code)
  .handler(async ({ data }) => {
    const { getCommittee } = await import("./store.server");
    return getCommittee(data);
  });

export const loadStatute = createServerFn({ method: "GET" })
  .validator((chapter: string) => chapter)
  .handler(async ({ data }) => {
    const { getStatute } = await import("./store.server");
    return getStatute(data);
  });

export const loadSchedule = createServerFn({ method: "GET" }).handler(async () => {
  const { getSchedule } = await import("./store.server");
  return getSchedule();
});

export const loadHearings = createServerFn({ method: "GET" })
  .validator(hearingSearch)
  .handler(async ({ data }) => {
    const { searchHearings } = await import("./store.server");
    return searchHearings(data);
  });

export const loadUpcoming = createServerFn({ method: "GET" }).handler(async () => {
  const { getUpcoming } = await import("./store.server");
  return getUpcoming();
});

export const loadWeek = createServerFn({ method: "GET" }).handler(async () => {
  const { getWeek } = await import("./store.server");
  return getWeek();
});

export const loadMembers = createServerFn({ method: "GET" })
  .validator((input: unknown) => {
    const search = (input ?? {}) as { q?: unknown; chamber?: unknown; county?: unknown; party?: unknown; page?: unknown };
    const page = Number(search.page);
    const party = search.party === "R" || search.party === "D" || search.party === "I" ? search.party : "";
    return {
      q: asQuery(search.q, 120),
      chamber: search.chamber === "H" || search.chamber === "S" ? search.chamber : "",
      county: typeof search.county === "string" ? search.county.slice(0, 40) : "",
      party,
      page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1,
    };
  })
  .handler(async ({ data }) => {
    const { searchMembers } = await import("./store.server");
    return searchMembers(data);
  });

export const loadMember = createServerFn({ method: "GET" })
  .validator((id: string) => id)
  .handler(async ({ data }) => {
    const { getMember } = await import("./store.server");
    return getMember(data);
  });

export const loadPreferences = createServerFn({ method: "GET" }).handler(async () => {
  const { preferenceChoices } = await import("./store.server");
  return preferenceChoices();
});

export const recordHit = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }) => {
    const { writeHit } = await import("./traffic.server");
    await writeHit(data);
    return { ok: true };
  });

export const recordSearch = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }) => {
    const { writeSearch } = await import("./traffic.server");
    await writeSearch(data);
    return { ok: true };
  });

export const loadVisits = createServerFn({ method: "GET" }).handler(async () => {
  const { readVisits } = await import("./traffic.server");
  return readVisits();
});
