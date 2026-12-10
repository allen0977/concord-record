import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
import { i as normalizeYear, t as asQuery } from "./session-CQjkjCdw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/api-BFMpJ7Qu.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function billSearch(input) {
	const search = input ?? {};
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
		page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1
	};
}
function hearingSearch(input) {
	const search = input ?? {};
	const page = Number(search.page);
	const kind = search.kind === "hearing" || search.kind === "executive" || search.kind === "work" ? search.kind : "";
	return {
		q: asQuery(search.q, 200),
		topic: typeof search.topic === "string" ? search.topic.slice(0, 80) : "",
		kind,
		page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1
	};
}
var loadWatched_createServerFn_handler = createServerRpc({
	id: "160828b1e29ad6f0e664675b8584208e0ca2e95452e7016b826fc92f64ea83bf",
	name: "loadWatched",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadWatched.__executeServer(opts));
var loadWatched = createServerFn({ method: "GET" }).validator((ids) => Array.isArray(ids) ? ids.filter((id) => typeof id === "string").map((id) => id.slice(0, 40)).slice(0, 40) : []).handler(loadWatched_createServerFn_handler, async ({ data }) => {
	const { watchedBills } = await import("./store.server-By-Mz5Kb.mjs");
	return watchedBills(data);
});
var loadTown_createServerFn_handler = createServerRpc({
	id: "ffac266c7eb91b53638c32e3e99f9679a17e9cf7ecd38fa29f5a4d87273ae9d6",
	name: "loadTown",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadTown.__executeServer(opts));
var loadTown = createServerFn({ method: "GET" }).validator((town) => typeof town === "string" ? town.slice(0, 80) : "").handler(loadTown_createServerFn_handler, async ({ data }) => {
	const { lookupTown } = await import("./store.server-By-Mz5Kb.mjs");
	return lookupTown(data);
});
var loadMeta_createServerFn_handler = createServerRpc({
	id: "a04730daedd6fb414ee487d11a30b4fe9c5f15774907219586fd3be75be7bf2d",
	name: "loadMeta",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadMeta.__executeServer(opts));
var loadMeta = createServerFn({ method: "GET" }).handler(loadMeta_createServerFn_handler, async () => {
	const { getMeta, preferenceChoices } = await import("./store.server-By-Mz5Kb.mjs");
	const { countingEnabled } = await import("./traffic.server-Ikaa7CUg.mjs");
	const choices = preferenceChoices();
	return {
		...getMeta(),
		counting: countingEnabled(),
		topics: choices.topics,
		towns: choices.towns
	};
});
var loadHome_createServerFn_handler = createServerRpc({
	id: "b88dd0cfcd7e22223b3cb8fa10ffe96b792c6b3a3cce49d805a981ade767879e",
	name: "loadHome",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadHome.__executeServer(opts));
var loadHome = createServerFn({ method: "GET" }).handler(loadHome_createServerFn_handler, async () => {
	const { getHome } = await import("./store.server-By-Mz5Kb.mjs");
	return getHome();
});
var loadBills_createServerFn_handler = createServerRpc({
	id: "6a03fd0a473a55f0002148d8e9491db808ef60b6d5c50b152f4e681ae2061213",
	name: "loadBills",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadBills.__executeServer(opts));
var loadBills = createServerFn({ method: "GET" }).validator(billSearch).handler(loadBills_createServerFn_handler, async ({ data }) => {
	const { searchBills } = await import("./store.server-By-Mz5Kb.mjs");
	return searchBills(data);
});
var loadBill_createServerFn_handler = createServerRpc({
	id: "ae91f2ce501f058081d99e1b0a3fa6f586a5c39f74b512627754bff83ba07281",
	name: "loadBill",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadBill.__executeServer(opts));
var loadBill = createServerFn({ method: "GET" }).validator((id) => id).handler(loadBill_createServerFn_handler, async ({ data }) => {
	const { getBill } = await import("./store.server-By-Mz5Kb.mjs");
	return getBill(data);
});
var loadDesk_createServerFn_handler = createServerRpc({
	id: "bfc5d06885d5bfa6bde8f873235206414785e3f98f8554aeff9e5351bd9efab1",
	name: "loadDesk",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadDesk.__executeServer(opts));
var loadDesk = createServerFn({ method: "GET" }).handler(loadDesk_createServerFn_handler, async () => {
	const { getDesk } = await import("./store.server-By-Mz5Kb.mjs");
	return getDesk();
});
var loadCommittee_createServerFn_handler = createServerRpc({
	id: "99f19ff51889b8465db1214f2fe16a961fd5d8c12cb039618c0d1204b278038e",
	name: "loadCommittee",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadCommittee.__executeServer(opts));
var loadCommittee = createServerFn({ method: "GET" }).validator((code) => code).handler(loadCommittee_createServerFn_handler, async ({ data }) => {
	const { getCommittee } = await import("./store.server-By-Mz5Kb.mjs");
	return getCommittee(data);
});
var loadStatute_createServerFn_handler = createServerRpc({
	id: "57d91184763ac9947ba8aedf6b6d72c178fb22d2115f65fcb05ba263b0baee3a",
	name: "loadStatute",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadStatute.__executeServer(opts));
var loadStatute = createServerFn({ method: "GET" }).validator((chapter) => chapter).handler(loadStatute_createServerFn_handler, async ({ data }) => {
	const { getStatute } = await import("./store.server-By-Mz5Kb.mjs");
	return getStatute(data);
});
var loadSchedule_createServerFn_handler = createServerRpc({
	id: "dc902db055ce2ff524695f8b03455ecd503df0f6afba0e2b38944334397bb0af",
	name: "loadSchedule",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadSchedule.__executeServer(opts));
var loadSchedule = createServerFn({ method: "GET" }).handler(loadSchedule_createServerFn_handler, async () => {
	const { getSchedule } = await import("./store.server-By-Mz5Kb.mjs");
	return getSchedule();
});
var loadHearings_createServerFn_handler = createServerRpc({
	id: "3c51febea0d3c84b60f17a6c7b68ad5fa32c55d8470db04bca402d29a94992be",
	name: "loadHearings",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadHearings.__executeServer(opts));
var loadHearings = createServerFn({ method: "GET" }).validator(hearingSearch).handler(loadHearings_createServerFn_handler, async ({ data }) => {
	const { searchHearings } = await import("./store.server-By-Mz5Kb.mjs");
	return searchHearings(data);
});
var loadUpcoming_createServerFn_handler = createServerRpc({
	id: "69183ba63cf4e8a593d01341b7093774dd43191657744532c97bd71e96087c76",
	name: "loadUpcoming",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadUpcoming.__executeServer(opts));
var loadUpcoming = createServerFn({ method: "GET" }).handler(loadUpcoming_createServerFn_handler, async () => {
	const { getUpcoming } = await import("./store.server-By-Mz5Kb.mjs");
	return getUpcoming();
});
var loadWeek_createServerFn_handler = createServerRpc({
	id: "c6217f7a35e4ff62f494828e598ccd74f590dda2d49f77fa6118d8e543ab4f74",
	name: "loadWeek",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadWeek.__executeServer(opts));
var loadWeek = createServerFn({ method: "GET" }).handler(loadWeek_createServerFn_handler, async () => {
	const { getWeek } = await import("./store.server-By-Mz5Kb.mjs");
	return getWeek();
});
var loadMembers_createServerFn_handler = createServerRpc({
	id: "8498f2bb971b99657e5358d17d8730166069a236c76a61ac876b4caa966853e1",
	name: "loadMembers",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadMembers.__executeServer(opts));
var loadMembers = createServerFn({ method: "GET" }).validator((input) => {
	const search = input ?? {};
	const page = Number(search.page);
	const party = search.party === "R" || search.party === "D" || search.party === "I" ? search.party : "";
	return {
		q: asQuery(search.q, 120),
		chamber: search.chamber === "H" || search.chamber === "S" ? search.chamber : "",
		county: typeof search.county === "string" ? search.county.slice(0, 40) : "",
		party,
		page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1
	};
}).handler(loadMembers_createServerFn_handler, async ({ data }) => {
	const { searchMembers } = await import("./store.server-By-Mz5Kb.mjs");
	return searchMembers(data);
});
var loadMember_createServerFn_handler = createServerRpc({
	id: "39dc1b3a3c9ac07e8575ffd0470585c3c151a5bcb84c667b614a2119b12a21fe",
	name: "loadMember",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadMember.__executeServer(opts));
var loadMember = createServerFn({ method: "GET" }).validator((id) => id).handler(loadMember_createServerFn_handler, async ({ data }) => {
	const { getMember } = await import("./store.server-By-Mz5Kb.mjs");
	return getMember(data);
});
var loadPreferences_createServerFn_handler = createServerRpc({
	id: "6f406f8dc5f170a575fd18767d726b90ffebe948bbb5d9fa3a5e58e332798d1b",
	name: "loadPreferences",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadPreferences.__executeServer(opts));
var loadPreferences = createServerFn({ method: "GET" }).handler(loadPreferences_createServerFn_handler, async () => {
	const { preferenceChoices } = await import("./store.server-By-Mz5Kb.mjs");
	return preferenceChoices();
});
var recordHit_createServerFn_handler = createServerRpc({
	id: "38c9fda19d5092c3605292ad5796bc01098894a1d88cf1e4b0a9a31e2a4d08e0",
	name: "recordHit",
	filename: "src/lib/legislature/api.ts"
}, (opts) => recordHit.__executeServer(opts));
var recordHit = createServerFn({ method: "POST" }).validator((input) => input).handler(recordHit_createServerFn_handler, async ({ data }) => {
	const { writeHit } = await import("./traffic.server-Ikaa7CUg.mjs");
	await writeHit(data);
	return { ok: true };
});
var recordSearch_createServerFn_handler = createServerRpc({
	id: "6d7dcba87ccdfd22032b74948c46c3a9a4dad911ba87f657d8ee63d9bbb2583f",
	name: "recordSearch",
	filename: "src/lib/legislature/api.ts"
}, (opts) => recordSearch.__executeServer(opts));
var recordSearch = createServerFn({ method: "POST" }).validator((input) => input).handler(recordSearch_createServerFn_handler, async ({ data }) => {
	const { writeSearch } = await import("./traffic.server-Ikaa7CUg.mjs");
	await writeSearch(data);
	return { ok: true };
});
var loadVisits_createServerFn_handler = createServerRpc({
	id: "ad2765687cda2a8ab19cb010e0ac790bbbe00c0cb4d4f47c716a719390af6dbd",
	name: "loadVisits",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadVisits.__executeServer(opts));
var loadVisits = createServerFn({ method: "GET" }).handler(loadVisits_createServerFn_handler, async () => {
	const { readVisits } = await import("./traffic.server-Ikaa7CUg.mjs");
	return readVisits();
});
//#endregion
export { loadBill_createServerFn_handler, loadBills_createServerFn_handler, loadCommittee_createServerFn_handler, loadDesk_createServerFn_handler, loadHearings_createServerFn_handler, loadHome_createServerFn_handler, loadMember_createServerFn_handler, loadMembers_createServerFn_handler, loadMeta_createServerFn_handler, loadPreferences_createServerFn_handler, loadSchedule_createServerFn_handler, loadStatute_createServerFn_handler, loadTown_createServerFn_handler, loadUpcoming_createServerFn_handler, loadVisits_createServerFn_handler, loadWatched_createServerFn_handler, loadWeek_createServerFn_handler, recordHit_createServerFn_handler, recordSearch_createServerFn_handler };
