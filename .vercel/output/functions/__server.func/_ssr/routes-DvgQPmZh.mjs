import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Route$6, f as controlClass, u as PageIntro } from "./router-BC5nYOER.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DvgQPmZh.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const data = Route$6.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			kicker: "House and Senate, kept",
			title: "What they are meeting about, without the scavenger hunt.",
			lede: "The General Court site shows about a week of the calendar and hides the docket behind another click. This record keeps the bills, the hearing lines, and the published schedule in one place."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			action: "/bills",
			method: "get",
			className: "rounded-3xl border border-line bg-raised p-4 sm:p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "hidden",
					name: "year",
					value: "all"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "hidden",
					name: "moving",
					value: "all"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-sm font-medium",
					htmlFor: "home-q",
					children: "Search bills, sponsors, or docket text"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex flex-col gap-2 sm:flex-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "home-q",
						name: "q",
						placeholder: "Education, HB 112, a sponsor's name",
						className: controlClass
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "inline-flex h-11 items-center justify-center rounded-lg bg-accent px-5 font-medium text-accent-fg",
						children: "Search"
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Bills with titles",
					value: data.meta.titledBillCount.toLocaleString(),
					note: "2026 session table"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Hearings kept",
					value: data.meta.hearingCount.toLocaleString(),
					note: "Parsed from the docket"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Still on the calendar",
					value: data.upcomingCount.toLocaleString(),
					note: "Official short window"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex items-end justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-2xl font-medium tracking-tight",
						children: "Browse by topic"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/bills",
						search: {
							q: "",
							topic: "",
							chamber: "",
							status: "",
							year: "2026",
							committee: "",
							moving: "moving",
							page: 1
						},
						className: "text-sm font-medium text-accent",
						children: "Still moving"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3",
					children: data.topicCounts.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/bills",
						search: {
							q: "",
							topic: topic.name,
							chamber: "",
							status: "",
							year: "2026",
							committee: "",
							moving: "moving",
							page: 1
						},
						className: "flex h-full items-center justify-between rounded-3xl border border-line bg-raised px-4 py-4 hover:border-accent",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: topic.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-md bg-chip px-2 py-1 text-sm tabular-nums text-muted",
							children: topic.count
						})]
					}) }, topic.name))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted",
					children: "Counts are 2026 bills still moving. Finished laws and killed bills stay in the list if you switch “Which bills” to everything. A bill can sit in more than one topic."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-end justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl font-medium tracking-tight",
					children: "On the calendar"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/schedule",
					className: "text-sm font-medium text-accent",
					children: "Full schedule"
				})]
			}), data.upcoming.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted",
				children: "Nothing upcoming in the published window."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-line rounded-3xl border border-line bg-raised",
				children: data.upcoming.map((meeting) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "px-4 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [
								meeting.kind,
								" · ",
								meeting.when
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-medium",
							children: meeting.title
						}),
						meeting.place ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: meeting.place
						}) : null
					]
				}, meeting.id))
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-end justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl font-medium tracking-tight",
					children: "Recently touched"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/hearings",
					search: {
						q: "",
						topic: "",
						kind: "",
						page: 1
					},
					className: "text-sm font-medium text-accent",
					children: "Hearing archive"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-line rounded-3xl border border-line bg-raised",
				children: data.recent.map((bill) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/bill/$billId",
					params: { billId: bill.id },
					className: "block px-4 py-4 hover:bg-paper",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [
								bill.number,
								" · ",
								bill.life
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-medium",
							children: bill.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: bill.plain
						})
					]
				}) }, bill.id))
			})] })]
		})
	] });
}
function Stat({ label, value, note }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl border border-line bg-raised px-4 py-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
				className: "text-sm text-muted",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
				className: "mt-1 font-serif text-3xl font-medium tabular-nums tracking-tight",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
				className: "text-sm text-faint",
				children: note
			})
		]
	});
}
//#endregion
export { Home as component };
