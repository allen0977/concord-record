import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as searchAction } from "./session-CQjkjCdw.mjs";
import { s as CITIZENS_TOWN } from "./civic-Cg2QFGj-.mjs";
import { F as WeekMark, J as rememberSearch, L as buttonClass, N as SpeakMark, O as PersonMark, T as PageIntro, Y as sectionClass, b as ExternalMark, h as Route$15, j as SearchMark, w as OnThisPage, x as Field, z as controlClass } from "./router-BBM4HIiZ.mjs";
import { n as SessionRing } from "./figures-8j4jup7-.mjs";
import { t as AddToCalendar } from "./calendar-BahSQqmt.mjs";
import { t as JsonLd } from "./json-ld-N4HxH_XA.mjs";
import { t as BillList } from "./bill-row-BARPKejt.mjs";
import { t as ForYou } from "./preferences-BkATrAN_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-IHfD_AO2.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const data = Route$15.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JsonLd, { data: {
			"@context": "https://schema.org",
			"@type": "WebSite",
			name: "Concord Record",
			description: "A readable archive of the New Hampshire House and Senate. Not an official General Court site."
		} }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			title: "What they are meeting about, without the scavenger hunt.",
			lede: "The official site keeps about a week, then the scavenger hunt begins. The rest of the session is here."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			action: "/bills",
			method: "get",
			className: "rounded-md border border-line bg-raised p-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] sm:p-5",
			onSubmit: (event) => {
				event.preventDefault();
				rememberSearch(event.currentTarget);
				window.location.assign(searchAction(event.currentTarget));
			},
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
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2 sm:flex-row sm:items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "min-w-0 flex-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Search a bill, a topic, or a name",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "q",
								placeholder: "Education, HB 112, a sponsor's name",
								className: controlClass
							})
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						className: `${buttonClass} sm:w-auto`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchMark, {}), "Search"]
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/upcoming",
					className: "lead rounded-md border border-line border-l-4 border-l-accent px-4 py-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] hover:border-accent",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakMark, {}), "Where you can still speak"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Hearings you can still make. A public hearing is where you testify."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/week",
					className: "rounded-md border border-line bg-raised px-4 py-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] hover:border-accent",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeekMark, {}), "What happened this week"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: data.week.usingLatest ? `Nothing in the last seven days. This is ${data.week.span}.` : "The last seven days."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/members",
					search: {
						q: "",
						chamber: "",
						county: "",
						party: "",
						page: 1
					},
					className: "rounded-md border border-line bg-raised px-4 py-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] hover:border-accent sm:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PersonMark, {}), "Who represents you"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "A town, then the senator, the representatives, and a phone."
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ForYou, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-3 text-sm text-muted",
			children: [
				"A city split into wards is still easier on",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: CITIZENS_TOWN,
					className: "font-medium text-accent",
					target: "_blank",
					rel: "noreferrer",
					children: [
						"Citizens Count",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalMark, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: " (opens another site)"
						})
					]
				}),
				"."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OnThisPage, { links: [
			{
				href: "#topics",
				label: "Bills by topic"
			},
			{
				href: "#session",
				label: "The session"
			},
			{
				href: "#boards",
				label: "Meeting schedule"
			},
			{
				href: "#recent",
				label: "Latest action"
			}
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "topics",
				className: "order-1 mt-10 scroll-mt-6 lg:order-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: sectionClass,
							children: "Bills by topic"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/bills",
							search: {
								q: "",
								topic: "",
								chamber: "",
								status: "",
								year: "current",
								committee: "",
								moving: "moving",
								sort: "recent",
								page: 1
							},
							className: "text-sm font-medium text-accent",
							children: "All bills"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-4 max-w-3xl text-sm text-muted",
						children: "Bills still moving, under a plain word. The number is how many. One bill can sit in two, and Concord's own subject can be narrower."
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
								year: "current",
								committee: "",
								moving: "moving",
								sort: "recent",
								page: 1
							},
							className: "flex h-full items-center justify-between rounded-md border border-line bg-raised px-4 py-4 shadow-[0_1px_2px_rgba(28,25,22,0.04)] hover:border-accent",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: topic.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-md bg-chip px-2 py-1 text-sm tabular-nums text-muted",
								children: topic.count
							})]
						}) }, topic.name))
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "order-2 lg:order-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionRing, { ...data.session }), data.desk > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/desk",
						className: "font-medium text-accent",
						children: [data.desk, " on the Governor's desk"]
					})
				}) : null]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "boards",
				className: "scroll-mt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-end justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: sectionClass,
							children: "Meeting schedule"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/schedule",
							className: "text-sm font-medium text-accent",
							children: "Full list"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-4 max-w-3xl text-sm text-muted",
						children: "The House and Senate call this the meeting schedule. Mostly boards, commissions, and councils. Not where you testify on a bill."
					}),
					data.upcoming.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted",
						children: "Nothing on the schedule from today on."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]",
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
								}) : null,
								meeting.start ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddToCalendar, { event: {
										uid: `meeting-${meeting.id}-${meeting.start}`,
										title: meeting.title,
										start: meeting.start,
										end: meeting.end,
										place: meeting.place,
										description: "On the General Court meeting schedule."
									} })
								}) : null
							]
						}, meeting.id))
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "recent",
				className: "scroll-mt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-end justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: sectionClass,
							children: "Latest action"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/week",
							className: "text-sm font-medium text-accent",
							children: "This week"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-4 text-sm text-muted",
						children: "The five bills with the newest line on the docket."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillList, { bills: data.recent })
				]
			})]
		})
	] });
}
//#endregion
export { Home as component };
