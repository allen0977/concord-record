//#region node_modules/.nitro/vite/services/ssr/assets/format-Br1kgLWB.js
var MONTHS = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
var GENERAL_LABEL = {
	"01": "In Legislative Services",
	"02": "In the House",
	"03": "In the Senate",
	"04": "Passed",
	"05": "Signed by the governor",
	"06": "Law without signature",
	"07": "Vetoed by the governor",
	"08": "Pocket veto",
	"09": "Veto overridden",
	"10": "Miscellaneous"
};
function generalLabel(code, fallback) {
	return GENERAL_LABEL[code] || fallback || "Status not listed";
}
function formatWhen(iso) {
	const match = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(iso);
	if (!match) return "";
	const year = match[1];
	const date = `${MONTHS[Number(match[2]) - 1] ?? match[2]} ${Number(match[3])}, ${year}`;
	if (!match[4] || match[4] === "00" && match[5] === "00") return date;
	let hour = Number(match[4]);
	const ap = hour >= 12 ? "PM" : "AM";
	hour = hour % 12 || 12;
	return `${date} · ${hour}:${match[5]} ${ap}`;
}
function roomOnly(place) {
	return place.replace(/\b\d{1,2}:\d{2}\s*(?:am|pm)\b/gi, "").replace(/\s+,/g, ",").replace(/,\s*,/g, ",").replace(/^[\s,]+|[\s,]+$/g, "").replace(/\s{2,}/g, " ").trim();
}
function chamberName(code) {
	if (code === "H") return "House";
	if (code === "S") return "Senate";
	return "General Court";
}
function kindLabel(kind) {
	switch (kind) {
		case "hearing": return "Hearing";
		case "executive": return "Executive session";
		case "work": return "Work session";
		case "meeting": return "Meeting";
		case "conference": return "Committee of conference";
		case "standing": return "Standing committee";
		case "session": return "Session day";
		default: return "Meeting";
	}
}
function todayInConcord() {
	return new Intl.DateTimeFormat("en-CA", {
		timeZone: "America/New_York",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).format(/* @__PURE__ */ new Date());
}
//#endregion
export { roomOnly as a, kindLabel as i, formatWhen as n, todayInConcord as o, generalLabel as r, chamberName as t };
