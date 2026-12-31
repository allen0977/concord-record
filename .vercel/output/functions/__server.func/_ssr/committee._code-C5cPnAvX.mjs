import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Offsite, M as SideMark, T as PageIntro, Y as sectionClass, i as Route$2, w as OnThisPage } from "./router-C4P5IQbe.mjs";
import { t as AddToCalendar } from "./calendar-BahSQqmt.mjs";
import { t as BillList } from "./bill-row-BARPKejt.mjs";
import { t as SessionRow } from "./session-row-Dbo--tU7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/committee._code-C5cPnAvX.js
var import_jsx_runtime = require_jsx_runtime();
function CommitteePage() {
	const committee = Route$2.useLoaderData();
	const hearings = committee.hearings.reduce((sum, day) => sum + day.items.length, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			kicker: `${committee.chamber} committee`,
			title: committee.name,
			lede: "Hearings you can still attend, then the bills that have not left. Who sits here is listed. The biography stayed on the state's page."
		}),
		committee.officialUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm font-medium",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
				href: committee.officialUrl,
				className: "text-accent",
				children: "Official committee page"
			})
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OnThisPage, { links: [
			{
				href: "#hearings",
				label: "Hearings"
			},
			{
				href: "#here",
				label: "Still here"
			},
			{
				href: "#members",
				label: "Who sits here"
			}
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "hearings",
			className: "scroll-mt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: sectionClass,
				children: "Hearings"
			}), hearings === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-3xl text-muted",
				children: "Nothing is dated from today on. The pile below has not gone anywhere."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 space-y-8",
				children: committee.hearings.map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-medium",
					children: day.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]",
					children: day.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionRow, { item: {
						billId: item.billId,
						kind: item.note,
						when: item.time,
						place: item.place,
						number: item.number,
						side: item.side,
						title: item.title,
						plain: item.plain,
						topics: item.topics
					} }), item.start ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-4 pb-3 sm:px-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddToCalendar, { event: {
							uid: `hearing-${item.billId}-${item.start}`,
							title: `${item.number} hearing`,
							start: item.start,
							place: item.place,
							description: `${item.note} ${item.title}`
						} })
					}) : null] }, `${item.billId}-${item.start}`))
				})] }, day.day))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "here",
			className: "mt-10 scroll-mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: sectionClass,
					children: ["Still here", committee.bills.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-2 text-base font-normal text-muted",
						children: committee.bills.length
					}) : null]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-3xl text-sm text-muted",
					children: "Assigned here, and not yet law or dead."
				}),
				committee.bills.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-muted",
					children: "Nothing is still in front of this committee."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillList, { bills: committee.bills })
				}),
				committee.named > committee.bills.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/bills",
						search: {
							q: "",
							topic: "",
							chamber: "",
							status: "",
							year: String(committee.session),
							committee: committee.code,
							moving: "all",
							sort: "recent",
							page: 1
						},
						className: "font-medium text-accent",
						children: [committee.named - committee.bills.length, " already left"]
					})
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "members",
			className: "mt-10 scroll-mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: sectionClass,
					children: ["Who sits here", committee.members.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-2 text-base font-normal text-muted",
						children: committee.members.length
					}) : null]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-3xl text-sm text-muted",
					children: "From the posted roster. A home street is not copied."
				}),
				committee.members.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-muted",
					children: "No one in that roster is listed here. The state's page has the names."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]",
					children: committee.members.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-center gap-2 px-4 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/member/$personId",
								params: { personId: person.id },
								search: { life: "" },
								className: "font-medium text-accent",
								children: person.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideMark, { side: person.party }),
							person.district ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm text-muted",
								children: ["District ", person.district]
							}) : null
						]
					}, person.id))
				})
			]
		})
	] });
}
//#endregion
export { CommitteePage as component };
