//#region node_modules/.nitro/vite/services/ssr/assets/session-CQjkjCdw.js
function asQuery(value, max) {
	return (typeof value === "string" ? value : typeof value === "number" && Number.isFinite(value) ? String(value) : "").slice(0, max);
}
var SEARCH_DEFAULTS = {
	year: "current",
	moving: "moving",
	sort: "recent",
	page: "1"
};
function omitSearchValue(key, value) {
	if (value == null || value === "") return true;
	return SEARCH_DEFAULTS[key] === String(value);
}
function parseSearch(searchStr) {
	const params = new URLSearchParams(searchStr.startsWith("?") ? searchStr.slice(1) : searchStr);
	const search = {};
	for (const [key, value] of params) search[key] = unquote(value);
	return search;
}
function stringifySearch(search) {
	const params = new URLSearchParams();
	for (const [key, value] of Object.entries(search)) {
		if (omitSearchValue(key, value)) continue;
		params.set(key, String(value));
	}
	const rendered = params.toString();
	return rendered ? `?${rendered}` : "";
}
function searchAction(form) {
	const params = new URLSearchParams();
	for (const [key, value] of new FormData(form)) if (typeof value === "string" && !omitSearchValue(key, value)) params.set(key, value);
	const action = form.getAttribute("action") || "";
	const rendered = params.toString();
	return rendered ? `${action}?${rendered}` : action;
}
function unquote(value) {
	if (value.length >= 2 && value.startsWith("\"") && value.endsWith("\"")) try {
		const parsed = JSON.parse(value);
		if (typeof parsed === "string" || typeof parsed === "number") return String(parsed);
	} catch {
		return value;
	}
	return value;
}
/** First session whose wording we keep. Earlier years stay docket-only. */
var SESSION_FLOOR = Number(JSON.parse("{\n  \"floor\": 2026\n}\n").floor) || 2026;
/** The search default. The server turns it into the newest session on file. */
var CURRENT_SESSION = "current";
function keptSession(year) {
	return year >= SESSION_FLOOR && year <= SESSION_FLOOR + 20;
}
function normalizeYear(value) {
	if (value === "all" || value === "2025") return String(value);
	if (value === "current" || value == null || value === "") return CURRENT_SESSION;
	const text = typeof value === "number" && Number.isFinite(value) ? String(value) : typeof value === "string" ? value : "";
	if (/^\d{4}$/.test(text) && keptSession(Number(text))) return text;
	return CURRENT_SESSION;
}
function currentSession(years) {
	let latest = SESSION_FLOOR;
	for (const year of years) if (keptSession(year) && year > latest) latest = year;
	return latest;
}
//#endregion
export { parseSearch as a, normalizeYear as i, currentSession as n, searchAction as o, keptSession as r, stringifySearch as s, asQuery as t };
