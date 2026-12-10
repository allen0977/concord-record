//#region node_modules/.nitro/vite/services/ssr/assets/votes-98DP-TkQ.js
var VOTE_ORDER = [
	"Yea",
	"Nay",
	"Not Voting/Excused",
	"Not Voting/Not Excused",
	"Presiding"
];
function voteWord(vote) {
	if (vote === "Not Voting/Excused") return "Excused";
	if (vote === "Not Voting/Not Excused") return "Not voting";
	return vote;
}
function findTown(towns, q) {
	const key = q.trim().toLowerCase().replace(/\s+/g, " ");
	if (!key) return null;
	return towns.find((town) => town.town.toLowerCase().replace(/\s+/g, " ") === key) ?? null;
}
function countsDisagree(call) {
	return call.yea !== call.namedYea || call.nay !== call.namedNay;
}
//#endregion
export { voteWord as i, countsDisagree as n, findTown as r, VOTE_ORDER as t };
