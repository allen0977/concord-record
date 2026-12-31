import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Z as require_react, b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as searchAction } from "./session-CQjkjCdw.mjs";
import { D as Pager, E as PageWord, G as pageNextClass, J as rememberSearch, L as buttonClass, T as PageIntro, W as pageLinkClass, j as SearchMark, m as Route$14, x as Field, z as controlClass } from "./router-C4P5IQbe.mjs";
import { n as WatchingLink } from "./watch-DqJSstCD.mjs";
import { t as BillList } from "./bill-row-BARPKejt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bills-ilvAqTPf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var pageLink = pageLinkClass;
var pageNext = pageNextClass;
function BillsPage() {
	const search = Route$14.useSearch();
	const data = Route$14.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			title: "One page for the bill, not six.",
			lede: search.moving === "law" ? "Bills that became law." : search.moving === "ended" ? "Bills that ended." : search.moving === "waiting" ? "Bills waiting on the other chamber, or on the Governor." : search.moving === "live" ? "Bills still moving. Waiting is its own list." : "Still in play. Not the ones that became law, and not the ones that died.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WatchingLink, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/desk",
					className: "font-medium text-accent",
					children: ["On the Governor's desk", data.desk > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-normal text-muted",
						children: [" · ", data.desk]
					}) : null]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillFilters, {
			search: {
				...search,
				year: data.year
			},
			facets: data.facets
		}, JSON.stringify({
			...search,
			year: data.year,
			page: 1
		})),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillsPager, {
				search,
				page: data.page,
				pages: data.pages,
				total: data.total,
				showSort: true
			})
		}),
		data.items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-8 text-muted",
			children: search.moving === "moving" ? "Nothing still moving matched. Set Which bills to everything, or try a broader word." : "Nothing matched. Try a broader word, or every session."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillList, { bills: data.items })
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
		const chamber = next === "H" || next === "S" ? next : "";
		setChamber(chamber);
		setCommittee((current) => keptCommittee(facets.committees, chamber, current));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		action: "/bills",
		method: "get",
		className: "grid grid-cols-1 gap-3 rounded-md border border-line bg-raised p-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] sm:grid-cols-2 lg:grid-cols-3",
		onSubmit: (event) => {
			event.preventDefault();
			rememberSearch(event.currentTarget);
			window.location.assign(searchAction(event.currentTarget));
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "hidden",
				name: "sort",
				value: search.sort
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sm:col-span-2 lg:col-span-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Search",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "q",
						defaultValue: search.q,
						placeholder: "A phrase from the bill, a number, a name",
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
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "moving",
							children: "Still moving"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "live",
							children: "Still moving, not waiting"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "waiting",
							children: "Waiting"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "law",
							children: "Became law"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "ended",
							children: "Ended"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "all",
							children: "Everything on the record"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Session year",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					name: "year",
					defaultValue: search.year,
					className: controlClass,
					children: [
						facets.sessions.map((year) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: String(year),
							children: year
						}, year)),
						facets.docket ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "2025",
							children: "2025, docket only"
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "all",
							children: "Every session"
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
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "submit",
					className: buttonClass,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchMark, {}), "Search"]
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
function BillsPager({ search, page, pages, total, showSort }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, {
		page,
		pages,
		total,
		unit: "bills",
		aside: showSort ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortControl, { search }) : void 0,
		previous: page > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/bills",
			search: {
				...search,
				page: page - 1
			},
			"aria-label": "Previous page",
			className: pageLink,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageWord, {
				direction: "back",
				children: "Previous"
			})
		}) : void 0,
		next: page < pages ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/bills",
			search: {
				...search,
				page: page + 1
			},
			"aria-label": "Next page",
			className: pageNext,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageWord, {
				direction: "forward",
				children: "Next"
			})
		}) : void 0
	});
}
function SortControl({ search }) {
	const navigate = useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex items-center text-sm text-muted",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Sort"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
			"aria-label": "Sort",
			className: `${controlClass} w-auto text-sm`,
			value: search.sort,
			onChange: (event) => {
				const sort = event.target.value === "number" ? "number" : "recent";
				navigate({
					to: "/bills",
					search: {
						...search,
						sort,
						page: 1
					}
				});
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
				value: "recent",
				children: "Latest action"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
				value: "number",
				children: "Bill number"
			})]
		})]
	});
}
//#endregion
export { BillsPage as component };
