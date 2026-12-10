//#region node_modules/.nitro/vite/services/ssr/assets/traffic-t5VJgQOa.js
var BILL = /^(CACR|HCR|HJR|HR|HB|SB|SR)\s*-?\s*(\d+)(?:\s*-\s*[A-Za-z0-9]+)?$/i;
var SEARCH_KINDS = [
	"number",
	"topic",
	"town",
	"words",
	"withheld"
];
function words(value) {
	return value.replace(/\s+/g, " ").trim();
}
function same(left, right) {
	return words(left).toLowerCase() === words(right).toLowerCase();
}
/** An email, a phone number, or a street address. A year and a phrase is not a street. */
function isWithheld(value) {
	const text = words(value);
	if (!text) return false;
	const at = text.indexOf("@");
	if (at > 0 && text.slice(at + 1).includes(".")) return true;
	const digits = text.replace(/\D/g, "");
	if (digits.length >= 10 && digits.length <= 11 && /^[\d\s().+-]+$/.test(text)) return true;
	return /^\d{1,5}\s+\S+\s+\S+/.test(text);
}
function classifySearch(raw, topics, towns) {
	const text = words(raw);
	if (!text) return null;
	if (isWithheld(text)) return {
		kind: "withheld",
		value: ""
	};
	const bill = text.match(BILL);
	if (bill) return {
		kind: "number",
		value: `${bill[1].toUpperCase()} ${bill[2]}`
	};
	const topic = topics.find((item) => same(item, text));
	if (topic) return {
		kind: "topic",
		value: topic
	};
	const town = towns.find((item) => same(item, text));
	if (town) return {
		kind: "town",
		value: town
	};
	return {
		kind: "words",
		value: text.slice(0, 80)
	};
}
function acceptSearch(kind, value) {
	if (typeof kind !== "string" || !SEARCH_KINDS.includes(kind)) return null;
	if (kind === "withheld") return {
		kind: "withheld",
		value: ""
	};
	if (typeof value !== "string") return null;
	const text = words(value);
	if (!text || text.length > 80) return null;
	if (isWithheld(text)) return {
		kind: "withheld",
		value: ""
	};
	return {
		kind,
		value: text
	};
}
function cleanPath(input) {
	if (typeof input !== "string") return null;
	const path = input.split("?")[0].split("#")[0];
	if (!/^\/[A-Za-z0-9._~/-]*$/.test(path) || path.startsWith("//") || path.length > 120) return null;
	if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
	return path;
}
function cleanMark(input) {
	if (typeof input !== "string") return "";
	return input.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);
}
function cleanScreen(input) {
	return input === "phone" || input === "desk" ? input : "";
}
function concordDay(now = /* @__PURE__ */ new Date()) {
	return new Intl.DateTimeFormat("en-CA", {
		timeZone: "America/New_York",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).format(now);
}
/** First day of a window that includes today. 28 days means today and the 27 before it. */
function windowStart(days = 28, now = /* @__PURE__ */ new Date()) {
	const [year, month, day] = concordDay(now).split("-").map(Number);
	return new Date(Date.UTC(year, month - 1, day - (days - 1))).toISOString().slice(0, 10);
}
function doorLabel(path) {
	if (path === "/") return "Home";
	if (path === "/bills") return "Bills";
	if (path === "/upcoming") return "Speak";
	if (path === "/week") return "This week";
	if (path === "/hearings") return "Past hearings";
	if (path === "/members") return "Legislators";
	if (path === "/schedule") return "Meeting schedule";
	if (path === "/desk") return "Governor's desk";
	if (path === "/official") return "The official record";
	if (path === "/visits") return "Visits";
	if (path.startsWith("/bill/")) return "A bill";
	if (path.startsWith("/member/")) return "A legislator";
	if (path.startsWith("/committee/")) return "A committee";
	if (path.startsWith("/statute/")) return "A statute";
	return "Somewhere else";
}
function cell(value) {
	if (value && typeof value === "object" && "value" in value && value.value != null) return String(value.value);
	return "";
}
function tablesFrom(body) {
	if (!body || typeof body !== "object" || !Array.isArray(body.results)) return [];
	return body.results.flatMap((item) => {
		if (!item || typeof item !== "object") return [];
		const row = item;
		if (row.type === "error") return [];
		const rows = row.response?.result?.rows;
		if (!Array.isArray(rows)) return [];
		return [rows.map((line) => Array.isArray(line) ? line.map(cell) : [])];
	});
}
function tally(rows) {
	const map = /* @__PURE__ */ new Map();
	for (const [key, n] of rows) map.set(key, (map.get(key) ?? 0) + n);
	return [...map.entries()].map(([key, n]) => ({
		key,
		n
	})).sort((a, b) => b.n - a.n || a.key.localeCompare(b.key));
}
function reportFrom(hits, searches, since, error = "") {
	const campaignMap = /* @__PURE__ */ new Map();
	for (const row of hits) {
		const key = `${row.source}\n${row.campaign}`;
		const current = campaignMap.get(key) ?? {
			source: row.source,
			campaign: row.campaign,
			n: 0
		};
		current.n += row.n;
		campaignMap.set(key, current);
	}
	return {
		connected: true,
		error,
		since,
		visits: hits.reduce((sum, row) => sum + row.n, 0),
		phone: hits.filter((row) => row.screen === "phone").reduce((sum, row) => sum + row.n, 0),
		desk: hits.filter((row) => row.screen === "desk").reduce((sum, row) => sum + row.n, 0),
		campaigns: [...campaignMap.values()].sort((a, b) => b.n - a.n),
		doors: tally(hits.map((row) => [doorLabel(row.path), row.n])).map((row) => ({
			label: row.key,
			n: row.n
		})),
		bills: tally(hits.filter((row) => row.path.startsWith("/bill/")).map((row) => [row.path, row.n])).slice(0, 15).map((row) => ({
			path: row.key,
			n: row.n
		})),
		kinds: SEARCH_KINDS.map((kind) => ({
			kind,
			n: searches.filter((row) => row.kind === kind).reduce((sum, row) => sum + row.n, 0)
		})),
		words: tally(searches.filter((row) => row.kind === "words" && row.value).map((row) => [row.value, row.n])).slice(0, 20).map((row) => ({
			value: row.key,
			n: row.n
		}))
	};
}
//#endregion
export { cleanScreen as a, tablesFrom as c, cleanPath as i, windowStart as l, classifySearch as n, concordDay as o, cleanMark as r, reportFrom as s, acceptSearch as t };
