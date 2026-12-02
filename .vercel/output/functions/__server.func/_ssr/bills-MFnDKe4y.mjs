import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, X as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as Pager, f as controlClass, l as Field, s as Route$5, u as PageIntro } from "./router-BC5nYOER.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bills-MFnDKe4y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var pageLink = "inline-flex h-11 items-center rounded-lg border border-line bg-raised px-3 font-medium";
var pageNext = "inline-flex h-11 items-center rounded-lg bg-accent px-3 font-medium text-accent-fg";
function BillsPage() {
	const search = Route$5.useSearch();
	const data = Route$5.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			kicker: "Bills",
			title: "One page for the bill, not six.",
			lede: "The list opens on bills that are still moving. Laws and bills that died are one switch away. The 2026 table has official titles. 2025 is still here as docket text."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillFilters, {
			search,
			facets: data.facets
		}, JSON.stringify({
			...search,
			page: 1
		})),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillsPager, {
				search,
				page: data.page,
				pages: data.pages,
				total: data.total
			})
		}),
		data.items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-8 text-muted",
			children: search.moving === "moving" ? "Nothing matched among bills still moving. Switch “Which bills” to everything on the record, or try a broader topic." : "Nothing matched. Try a broader topic, or switch the session year to both."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 divide-y divide-line rounded-3xl border border-line bg-raised",
			children: data.items.map((bill) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/bill/$billId",
				params: { billId: bill.id },
				className: "block px-4 py-4 hover:bg-paper sm:px-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-baseline justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium tracking-wide",
							children: bill.number
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: bill.life
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-lg leading-snug",
						children: bill.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-ink",
						children: bill.plain
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: [
							bill.chamber,
							bill.subjectName,
							bill.committee,
							bill.sponsors
						].filter(Boolean).join(" · ")
					}),
					bill.topics.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 flex flex-wrap gap-2",
						children: bill.topics.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-md bg-chip px-2 py-1 text-xs font-medium text-ink",
							children: topic
						}, topic))
					}) : null
				]
			}) }, bill.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillsPager, {
				search,
				page: data.page,
				pages: data.pages,
				total: data.total
			})
		})
	] });
}
function BillFilters({ search, facets }) {
	const [chamber, setChamber] = (0, import_react.useState)(search.chamber);
	const [committee, setCommittee] = (0, import_react.useState)(() => keptCommittee(facets.committees, search.chamber, search.committee));
	const groups = chamber === "H" ? ["House"] : chamber === "S" ? ["Senate"] : ["House", "Senate"];
	function changeChamber(next) {
		setChamber(next);
		setCommittee((current) => keptCommittee(facets.committees, next, current));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		action: "/bills",
		method: "get",
		className: "grid grid-cols-1 gap-3 rounded-3xl border border-line bg-raised p-4 sm:grid-cols-2 lg:grid-cols-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sm:col-span-2 lg:col-span-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Search",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "q",
						defaultValue: search.q,
						placeholder: "School funding, a bill number, a name",
						className: controlClass
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Topic",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					name: "topic",
					defaultValue: search.topic,
					className: controlClass,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Any topic"
					}), facets.topics.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: topic,
						children: topic
					}, topic))]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Chamber of origin",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					name: "chamber",
					value: chamber,
					onChange: (event) => changeChamber(event.target.value),
					className: controlClass,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Either"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "H",
							children: "House"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "S",
							children: "Senate"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Where it stands",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					name: "status",
					defaultValue: search.status,
					className: controlClass,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Any status"
					}), facets.statuses.map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: status.code,
						children: status.name
					}, status.code))]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Which bills",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					name: "moving",
					defaultValue: search.moving,
					className: controlClass,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "moving",
						children: "Still moving"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "all",
						children: "Everything on the record"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Session year",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					name: "year",
					defaultValue: search.year,
					className: controlClass,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "2026",
							children: "2026, with titles"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "2025",
							children: "2025, docket only"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "all",
							children: "Both years"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Committee",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					name: "committee",
					value: committee,
					onChange: (event) => setCommittee(event.target.value),
					className: controlClass,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Any committee"
					}), groups.map((group) => {
						const items = facets.committees.filter((item) => item.chamber === group);
						if (!items.length) return null;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
							label: group,
							children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item.code,
								children: item.name
							}, item.code))
						}, group);
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-end",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "inline-flex h-11 w-full items-center justify-center rounded-lg bg-accent px-4 font-medium text-accent-fg",
					children: "Apply"
				})
			})
		]
	});
}
function keptCommittee(committees, chamber, committee) {
	if (!committee) return "";
	const allowed = chamber === "H" ? "House" : chamber === "S" ? "Senate" : "";
	if (!allowed) return committee;
	return committees.some((item) => item.code === committee && item.chamber === allowed) ? committee : "";
}
function BillsPager({ search, page, pages, total }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, {
		page,
		pages,
		total,
		previous: page > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/bills",
			search: {
				...search,
				page: page - 1
			},
			className: pageLink,
			children: "Previous"
		}) : void 0,
		next: page < pages ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/bills",
			search: {
				...search,
				page: page + 1
			},
			className: pageNext,
			children: "Next"
		}) : void 0
	});
}
//#endregion
export { BillsPage as component };
