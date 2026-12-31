import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Z as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as SEARCHED_TOWN_KEY, H as loadTown, M as SideMark, Y as sectionClass, Z as writeHomeTown, q as readHomeTown } from "./router-C4P5IQbe.mjs";
import { i as voteWord } from "./votes-98DP-TkQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/your-town-h2awJClQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RememberTown({ town }) {
	(0, import_react.useEffect)(() => {
		localStorage.setItem(SEARCHED_TOWN_KEY, town);
	}, [town]);
	return null;
}
function latest(memberId, votes) {
	if (!memberId) return null;
	for (const vote of votes) for (const group of vote.groups) if (group.people.some((person) => person.id === memberId)) return {
		word: voteWord(group.vote),
		when: vote.when,
		motion: vote.motion
	};
	return null;
}
function YourTown({ votes }) {
	const [town, setTown] = (0, import_react.useState)(null);
	const [chosen, setChosen] = (0, import_react.useState)(false);
	const [record, setRecord] = (0, import_react.useState)(void 0);
	(0, import_react.useEffect)(() => {
		const home = readHomeTown();
		const searched = localStorage.getItem("concord-record-town") || "";
		const name = home || searched;
		if (!name) return;
		setChosen(Boolean(home));
		setTown(name);
		loadTown({ data: name }).then((found) => setRecord(found));
	}, []);
	if (!town || record === void 0) return null;
	function forget() {
		if (chosen) writeHomeTown("");
		else localStorage.removeItem(SEARCHED_TOWN_KEY);
		const home = readHomeTown();
		const searched = localStorage.getItem("concord-record-town") || "";
		const name = home || searched;
		if (!name) {
			setTown(null);
			setRecord(void 0);
			return;
		}
		setChosen(Boolean(home));
		setTown(name);
		setRecord(void 0);
		loadTown({ data: name }).then((found) => setRecord(found));
	}
	function claim() {
		writeHomeTown(town || "");
		setChosen(true);
	}
	const houseVoted = votes.some((vote) => vote.chamber === "House");
	const senateVoted = votes.some((vote) => vote.chamber === "Senate");
	const people = (record ? [record.senator ? {
		...record.senator,
		role: "Senator"
	} : null, ...record.representatives.map((person) => ({
		...person,
		role: "Representative"
	}))].filter((person) => person !== null) : []).filter((person) => person.role === "Senator" ? senateVoted : houseVoted);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-8 max-w-3xl",
		id: "your-town",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: sectionClass,
				children: ["For ", town]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 max-w-3xl text-sm text-muted",
				children: [
					chosen ? "Your town, chosen in Settings. It stays in this browser." : "Saved on this device when you looked the town up. It is a guess, not an account.",
					" ",
					chosen ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: claim,
						className: "font-medium text-accent",
						children: "This is my town"
					}), " · "] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: forget,
						className: "font-medium text-accent",
						children: "Forget it"
					}),
					" · ",
					chosen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/settings",
						className: "font-medium text-accent",
						children: "Settings"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/members",
						search: {
							q: "",
							chamber: "",
							county: "",
							party: "",
							page: 1
						},
						className: "font-medium text-accent",
						children: "Change town"
					}),
					"."
				]
			}),
			!record ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted",
				children: "That town is not in this record anymore."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [record.disagree ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: "A name here may not match the roster. Use the town page on Legislators before you rely on it."
			}) : null, people.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted",
				children: "No roll call from their chamber on this bill yet."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 divide-y divide-line border-y border-line",
				children: people.map((person) => {
					const hit = latest(person.memberId, votes);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								person.memberId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/member/$personId",
									params: { personId: person.memberId },
									search: { life: "" },
									className: "font-medium text-ink hover:text-accent",
									children: person.name
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium",
									children: person.name
								}),
								person.party ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideMark, { side: person.party }) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-muted",
									children: person.role
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted",
							children: hit ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium text-ink",
								children: hit.word
							}), hit.when ? ` · ${hit.when}` : ""] }) : "Not on a roll call for this bill"
						})]
					}, `${person.role}-${person.name}`);
				})
			})] })
		]
	});
}
//#endregion
export { YourTown as n, RememberTown as t };
