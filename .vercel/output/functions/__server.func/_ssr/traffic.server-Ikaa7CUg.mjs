import { a as cleanScreen, c as tablesFrom, i as cleanPath, l as windowStart, o as concordDay, r as cleanMark, s as reportFrom, t as acceptSearch } from "./traffic-t5VJgQOa.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/traffic.server-Ikaa7CUg.js
function env(key) {
	return process.env[key]?.trim() || void 0;
}
function configured() {
	return Boolean(env("TURSO_DATABASE_URL") && env("TURSO_AUTH_TOKEN"));
}
/**
* True on a published host that can receive Turso secrets.
* - Grok deployer sets `GROK_PROJECT_ID`
* - Cursor apps hosting sets `CURSOR_APP_ID`
* Sandbox preview and a laptop have neither, so they do not fill the chart
* even if someone points local env at Turso.
*/
function onPublishedHost() {
	return Boolean(env("GROK_PROJECT_ID") || env("CURSOR_APP_ID"));
}
/** Writes happen on the published host only. A preview and a laptop do not fill the chart. */
function countingEnabled() {
	return configured() && onPublishedHost();
}
async function query(statements) {
	const database = env("TURSO_DATABASE_URL");
	const token = env("TURSO_AUTH_TOKEN");
	if (!database || !token) throw new Error("The counter is not connected.");
	const http = database.replace(/^libsql:\/\//, "https://").replace(/\/$/, "");
	const response = await fetch(`${http}/v2/pipeline`, {
		method: "POST",
		headers: {
			authorization: `Bearer ${token}`,
			"content-type": "application/json"
		},
		body: JSON.stringify({ requests: [...statements.map((statement) => ({
			type: "execute",
			stmt: {
				sql: statement.sql,
				args: statement.args.map((value) => ({
					type: "text",
					value
				}))
			}
		})), { type: "close" }] })
	});
	if (!response.ok) throw new Error("The counter did not answer.");
	const body = await response.json();
	if (body.results?.some((item) => item?.type === "error")) throw new Error("The counter did not answer.");
	return tablesFrom(body);
}
async function writeHit(input) {
	if (!countingEnabled() || !input || typeof input !== "object") return;
	const row = input;
	const path = cleanPath(row.path);
	if (!path) return;
	try {
		await query([{
			sql: `insert into hits (day, path, source, campaign, screen, n) values (?, ?, ?, ?, ?, 1)
        on conflict (day, path, source, campaign, screen) do update set n = n + 1`,
			args: [
				concordDay(),
				path,
				cleanMark(row.source),
				cleanMark(row.campaign),
				cleanScreen(row.screen)
			]
		}]);
	} catch {}
}
async function writeSearch(input) {
	if (!countingEnabled() || !input || typeof input !== "object") return;
	const row = input;
	const search = acceptSearch(row.kind, row.value);
	if (!search) return;
	try {
		await query([{
			sql: `insert into searches (day, kind, value, source, n) values (?, ?, ?, ?, 1)
        on conflict (day, kind, value, source) do update set n = n + 1`,
			args: [
				concordDay(),
				search.kind,
				search.value,
				cleanMark(row.source)
			]
		}]);
	} catch {}
}
function numberAt(row, index) {
	const value = Number(row[index] || 0);
	return Number.isFinite(value) ? value : 0;
}
var empty = (since, error = "") => ({
	connected: false,
	error,
	since,
	visits: 0,
	phone: 0,
	desk: 0,
	campaigns: [],
	doors: [],
	bills: [],
	kinds: [],
	words: []
});
async function readVisits() {
	const since = windowStart();
	if (!configured()) return empty(since);
	try {
		const [hitRows, searchRows] = await query([{
			sql: "select path, source, campaign, screen, sum(n) from hits where day >= ? group by path, source, campaign, screen",
			args: [since]
		}, {
			sql: "select kind, value, source, sum(n) from searches where day >= ? group by kind, value, source",
			args: [since]
		}]);
		const hits = (hitRows ?? []).map((row) => ({
			path: row[0] || "",
			source: row[1] || "",
			campaign: row[2] || "",
			screen: row[3] || "",
			n: numberAt(row, 4)
		}));
		const searches = (searchRows ?? []).map((row) => ({
			kind: row[0] || "",
			value: row[1] || "",
			source: row[2] || "",
			n: numberAt(row, 3)
		}));
		return reportFrom(hits, searches, since);
	} catch (error) {
		return {
			...empty(since, error instanceof Error ? error.message : "The counter did not answer."),
			connected: true
		};
	}
}
//#endregion
export { countingEnabled, readVisits, writeHit, writeSearch };
