import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/api-B1HehTp6.js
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
	const year = search.year === "2025" || search.year === "all" ? search.year : "2026";
	const moving = search.moving === "all" ? "all" : "moving";
	return {
		q: typeof search.q === "string" ? search.q.slice(0, 200) : "",
		topic: typeof search.topic === "string" ? search.topic.slice(0, 80) : "",
		chamber,
		status: typeof search.status === "string" ? search.status.slice(0, 8) : "",
		year,
		committee: typeof search.committee === "string" ? search.committee.slice(0, 12) : "",
		moving,
		page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1
	};
}
function hearingSearch(input) {
	const search = input ?? {};
	const page = Number(search.page);
	const kind = search.kind === "hearing" || search.kind === "executive" || search.kind === "work" ? search.kind : "";
	return {
		q: typeof search.q === "string" ? search.q.slice(0, 200) : "",
		topic: typeof search.topic === "string" ? search.topic.slice(0, 80) : "",
		kind,
		page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1
	};
}
var loadMeta_createServerFn_handler = createServerRpc({
	id: "a04730daedd6fb414ee487d11a30b4fe9c5f15774907219586fd3be75be7bf2d",
	name: "loadMeta",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadMeta.__executeServer(opts));
var loadMeta = createServerFn({ method: "GET" }).handler(loadMeta_createServerFn_handler, async () => {
	const { getMeta } = await import("./store.server-Bthh0ctn.mjs");
	return getMeta();
});
var loadHome_createServerFn_handler = createServerRpc({
	id: "b88dd0cfcd7e22223b3cb8fa10ffe96b792c6b3a3cce49d805a981ade767879e",
	name: "loadHome",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadHome.__executeServer(opts));
var loadHome = createServerFn({ method: "GET" }).handler(loadHome_createServerFn_handler, async () => {
	const { getHome } = await import("./store.server-Bthh0ctn.mjs");
	return getHome();
});
var loadBills_createServerFn_handler = createServerRpc({
	id: "6a03fd0a473a55f0002148d8e9491db808ef60b6d5c50b152f4e681ae2061213",
	name: "loadBills",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadBills.__executeServer(opts));
var loadBills = createServerFn({ method: "GET" }).validator(billSearch).handler(loadBills_createServerFn_handler, async ({ data }) => {
	const { searchBills } = await import("./store.server-Bthh0ctn.mjs");
	return searchBills(data);
});
var loadBill_createServerFn_handler = createServerRpc({
	id: "ae91f2ce501f058081d99e1b0a3fa6f586a5c39f74b512627754bff83ba07281",
	name: "loadBill",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadBill.__executeServer(opts));
var loadBill = createServerFn({ method: "GET" }).validator((id) => id).handler(loadBill_createServerFn_handler, async ({ data }) => {
	const { getBill } = await import("./store.server-Bthh0ctn.mjs");
	return getBill(data);
});
var loadSchedule_createServerFn_handler = createServerRpc({
	id: "dc902db055ce2ff524695f8b03455ecd503df0f6afba0e2b38944334397bb0af",
	name: "loadSchedule",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadSchedule.__executeServer(opts));
var loadSchedule = createServerFn({ method: "GET" }).handler(loadSchedule_createServerFn_handler, async () => {
	const { getSchedule } = await import("./store.server-Bthh0ctn.mjs");
	return getSchedule();
});
var loadHearings_createServerFn_handler = createServerRpc({
	id: "3c51febea0d3c84b60f17a6c7b68ad5fa32c55d8470db04bca402d29a94992be",
	name: "loadHearings",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadHearings.__executeServer(opts));
var loadHearings = createServerFn({ method: "GET" }).validator(hearingSearch).handler(loadHearings_createServerFn_handler, async ({ data }) => {
	const { searchHearings } = await import("./store.server-Bthh0ctn.mjs");
	return searchHearings(data);
});
var loadMembers_createServerFn_handler = createServerRpc({
	id: "8498f2bb971b99657e5358d17d8730166069a236c76a61ac876b4caa966853e1",
	name: "loadMembers",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadMembers.__executeServer(opts));
var loadMembers = createServerFn({ method: "GET" }).validator((q) => typeof q === "string" ? q.slice(0, 120) : "").handler(loadMembers_createServerFn_handler, async ({ data }) => {
	const { searchMembers } = await import("./store.server-Bthh0ctn.mjs");
	return searchMembers(data);
});
var loadMember_createServerFn_handler = createServerRpc({
	id: "39dc1b3a3c9ac07e8575ffd0470585c3c151a5bcb84c667b614a2119b12a21fe",
	name: "loadMember",
	filename: "src/lib/legislature/api.ts"
}, (opts) => loadMember.__executeServer(opts));
var loadMember = createServerFn({ method: "GET" }).validator((id) => id).handler(loadMember_createServerFn_handler, async ({ data }) => {
	const { getMember } = await import("./store.server-Bthh0ctn.mjs");
	return getMember(data);
});
//#endregion
export { loadBill_createServerFn_handler, loadBills_createServerFn_handler, loadHearings_createServerFn_handler, loadHome_createServerFn_handler, loadMember_createServerFn_handler, loadMembers_createServerFn_handler, loadMeta_createServerFn_handler, loadSchedule_createServerFn_handler };
