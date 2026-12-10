//#region node_modules/.nitro/vite/services/ssr/assets/watch-DZOYnQQG.js
var KEY = "concord-record-watching";
function moved(saved, current) {
	return saved.action !== current.action || saved.plain !== current.plain;
}
function readWatch() {
	if (typeof localStorage === "undefined") return {};
	try {
		const parsed = JSON.parse(localStorage.getItem(KEY) || "{}");
		if (!parsed || typeof parsed !== "object") return {};
		const marks = {};
		for (const [id, value] of Object.entries(parsed)) {
			if (!value || typeof value !== "object") continue;
			const mark = value;
			if (typeof mark.action !== "string" || typeof mark.plain !== "string") continue;
			marks[id] = {
				action: mark.action,
				plain: mark.plain
			};
		}
		return marks;
	} catch {
		return {};
	}
}
function writeWatch(marks) {
	localStorage.setItem(KEY, JSON.stringify(marks));
}
//#endregion
export { readWatch as n, writeWatch as r, moved as t };
