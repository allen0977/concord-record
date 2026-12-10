import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as WHO_IS_MY_SENATOR, _ as SENATE_CALENDAR, a as CHAPTERED, c as CONFERENCE, f as HOUSE_TESTIMONY, g as RSA_HOME, h as LSR_2027, i as CALENDAR_SUBSCRIBE, l as CONSTITUTION, m as HOW_TO_READ, n as AMENDED_BY_HOUSE, p as HOUSE_VIDEO, r as AMENDED_BY_SENATE, t as ADMIN_RULES, u as HOUSE_CALENDAR, x as VOTING_RECORDS, y as SENATE_VIDEO } from "./civic-Cg2QFGj-.mjs";
import { C as Offsite, T as PageIntro, Y as sectionClass, w as OnThisPage } from "./router-BBM4HIiZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/official-CHjMf8rz.js
var import_jsx_runtime = require_jsx_runtime();
var GROUPS = [
	{
		id: "senator",
		title: "Your senator, and the vote",
		note: "The state's own town search, in case you want to check the names on Legislators.",
		links: [{
			href: WHO_IS_MY_SENATOR,
			label: "Who's my senator"
		}, {
			href: VOTING_RECORDS,
			label: "Voting records"
		}]
	},
	{
		id: "law",
		title: "The law",
		note: "A bill is a proposal. These are the texts it would change.",
		links: [
			{
				href: RSA_HOME,
				label: "Revised statutes"
			},
			{
				href: CONSTITUTION,
				label: "Constitution"
			},
			{
				href: ADMIN_RULES,
				label: "Administrative rules"
			},
			{
				href: CHAPTERED,
				label: "Chaptered final versions"
			}
		]
	},
	{
		id: "session",
		title: "The session day",
		note: "The floor calendar is a PDF. The video is the session itself.",
		links: [
			{
				href: HOUSE_CALENDAR,
				label: "House calendar"
			},
			{
				href: SENATE_CALENDAR,
				label: "Senate calendar"
			},
			{
				href: HOUSE_VIDEO,
				label: "House video"
			},
			{
				href: SENATE_VIDEO,
				label: "Senate video"
			}
		]
	},
	{
		id: "around",
		title: "What happens around a bill",
		note: "Testimony already filed, the other chamber's amendments, and a disagreement sent to conference.",
		links: [
			{
				href: HOUSE_TESTIMONY,
				label: "House testimony on file"
			},
			{
				href: AMENDED_BY_SENATE,
				label: "House bills the Senate amended"
			},
			{
				href: AMENDED_BY_HOUSE,
				label: "Senate bills the House amended"
			},
			{
				href: CONFERENCE,
				label: "Committees of conference"
			},
			{
				href: CALENDAR_SUBSCRIBE,
				label: "Subscribe to calendars and journals"
			},
			{
				href: HOW_TO_READ,
				label: "How to read a bill draft"
			},
			{
				href: LSR_2027,
				label: "Requests for the 2027 session"
			}
		]
	}
];
function OfficialPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			kicker: "The official site",
			title: "What stayed over there.",
			lede: "The statute, the floor calendar, and the forms stayed on the state's site. Who represents a town, and how they voted, are here."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OnThisPage, { links: [
			{
				href: "#senator",
				label: "Senator and the vote"
			},
			{
				href: "#law",
				label: "The law"
			},
			{
				href: "#session",
				label: "The session day"
			},
			{
				href: "#around",
				label: "Around a bill"
			}
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-10",
			children: GROUPS.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: group.id,
				className: "scroll-mt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: sectionClass,
						children: group.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-3xl text-sm text-muted",
						children: group.note
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]",
						children: group.links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
								href: link.href,
								className: "font-medium text-accent",
								children: link.label
							})
						}, link.href))
					})
				]
			}, group.title))
		})
	] });
}
//#endregion
export { OfficialPage as component };
