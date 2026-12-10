import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, S as useRouter, X as notFound, Z as require_react, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, v as createFileRoute, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { a as parseSearch, i as normalizeYear, s as stringifySearch, t as asQuery } from "./session-CQjkjCdw.mjs";
import { i as formatRead } from "./format-C4LcOBz2.mjs";
import { n as classifySearch, r as cleanMark } from "./traffic-t5VJgQOa.mjs";
import { t as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-K7A5Zieg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var HOME_TOWN_KEY = "concord-record-home-town";
var SEARCHED_TOWN_KEY = "concord-record-town";
var FOCUS_KEY = "concord-record-focus";
function storage() {
	if (typeof localStorage === "undefined") return null;
	return localStorage;
}
function parseFocus(raw) {
	if (!raw) return null;
	try {
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed !== "object") return null;
		const row = parsed;
		if (row.kind === "topic" && typeof row.value === "string" && row.value.trim()) return {
			kind: "topic",
			value: row.value.trim()
		};
		if (row.kind === "chamber" && (row.value === "H" || row.value === "S")) return {
			kind: "chamber",
			value: row.value
		};
		return null;
	} catch {
		return null;
	}
}
function readHomeTown() {
	return (storage()?.getItem("concord-record-home-town") ?? "").trim();
}
function writeHomeTown(town) {
	const box = storage();
	if (!box) return;
	const name = town.trim();
	if (!name) box.removeItem(HOME_TOWN_KEY);
	else box.setItem(HOME_TOWN_KEY, name);
}
function readFocus() {
	return parseFocus(storage()?.getItem("concord-record-focus") ?? null);
}
function writeFocus(focus) {
	const box = storage();
	if (!box) return;
	if (!focus) box.removeItem(FOCUS_KEY);
	else box.setItem(FOCUS_KEY, JSON.stringify(focus));
}
function billsSearchFor(focus) {
	const search = {
		q: "",
		topic: "",
		chamber: "",
		status: "",
		year: "current",
		committee: "",
		moving: "moving",
		sort: "recent",
		page: 1
	};
	if (!focus) return search;
	if (focus.kind === "topic") return {
		...search,
		topic: focus.value
	};
	return {
		...search,
		chamber: focus.value
	};
}
function focusLabel(focus) {
	if (focus.kind === "topic") return focus.value;
	return focus.value === "H" ? "the House" : "the Senate";
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function billSearch(input) {
	const search = input ?? {};
	const chamber = search.chamber === "H" || search.chamber === "S" ? search.chamber : "";
	const page = Number(search.page);
	const year = normalizeYear(search.year);
	const token = search.moving;
	const moving = token === "all" || token === "law" || token === "waiting" || token === "ended" || token === "live" ? token : "moving";
	return {
		q: asQuery(search.q, 200),
		topic: typeof search.topic === "string" ? search.topic.slice(0, 80) : "",
		chamber,
		status: typeof search.status === "string" ? search.status.slice(0, 8) : "",
		year,
		committee: typeof search.committee === "string" ? search.committee.slice(0, 12) : "",
		moving,
		sort: search.sort === "number" ? "number" : "recent",
		page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1
	};
}
function hearingSearch(input) {
	const search = input ?? {};
	const page = Number(search.page);
	const kind = search.kind === "hearing" || search.kind === "executive" || search.kind === "work" ? search.kind : "";
	return {
		q: asQuery(search.q, 200),
		topic: typeof search.topic === "string" ? search.topic.slice(0, 80) : "",
		kind,
		page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1
	};
}
var loadWatched = createServerFn({ method: "GET" }).validator((ids) => Array.isArray(ids) ? ids.filter((id) => typeof id === "string").map((id) => id.slice(0, 40)).slice(0, 40) : []).handler(createSsrRpc("160828b1e29ad6f0e664675b8584208e0ca2e95452e7016b826fc92f64ea83bf"));
var loadTown = createServerFn({ method: "GET" }).validator((town) => typeof town === "string" ? town.slice(0, 80) : "").handler(createSsrRpc("ffac266c7eb91b53638c32e3e99f9679a17e9cf7ecd38fa29f5a4d87273ae9d6"));
var loadMeta = createServerFn({ method: "GET" }).handler(createSsrRpc("a04730daedd6fb414ee487d11a30b4fe9c5f15774907219586fd3be75be7bf2d"));
var loadHome = createServerFn({ method: "GET" }).handler(createSsrRpc("b88dd0cfcd7e22223b3cb8fa10ffe96b792c6b3a3cce49d805a981ade767879e"));
var loadBills = createServerFn({ method: "GET" }).validator(billSearch).handler(createSsrRpc("6a03fd0a473a55f0002148d8e9491db808ef60b6d5c50b152f4e681ae2061213"));
var loadBill = createServerFn({ method: "GET" }).validator((id) => id).handler(createSsrRpc("ae91f2ce501f058081d99e1b0a3fa6f586a5c39f74b512627754bff83ba07281"));
var loadDesk = createServerFn({ method: "GET" }).handler(createSsrRpc("bfc5d06885d5bfa6bde8f873235206414785e3f98f8554aeff9e5351bd9efab1"));
var loadCommittee = createServerFn({ method: "GET" }).validator((code) => code).handler(createSsrRpc("99f19ff51889b8465db1214f2fe16a961fd5d8c12cb039618c0d1204b278038e"));
var loadStatute = createServerFn({ method: "GET" }).validator((chapter) => chapter).handler(createSsrRpc("57d91184763ac9947ba8aedf6b6d72c178fb22d2115f65fcb05ba263b0baee3a"));
var loadSchedule = createServerFn({ method: "GET" }).handler(createSsrRpc("dc902db055ce2ff524695f8b03455ecd503df0f6afba0e2b38944334397bb0af"));
var loadHearings = createServerFn({ method: "GET" }).validator(hearingSearch).handler(createSsrRpc("3c51febea0d3c84b60f17a6c7b68ad5fa32c55d8470db04bca402d29a94992be"));
var loadUpcoming = createServerFn({ method: "GET" }).handler(createSsrRpc("69183ba63cf4e8a593d01341b7093774dd43191657744532c97bd71e96087c76"));
var loadWeek = createServerFn({ method: "GET" }).handler(createSsrRpc("c6217f7a35e4ff62f494828e598ccd74f590dda2d49f77fa6118d8e543ab4f74"));
var loadMembers = createServerFn({ method: "GET" }).validator((input) => {
	const search = input ?? {};
	const page = Number(search.page);
	const party = search.party === "R" || search.party === "D" || search.party === "I" ? search.party : "";
	return {
		q: asQuery(search.q, 120),
		chamber: search.chamber === "H" || search.chamber === "S" ? search.chamber : "",
		county: typeof search.county === "string" ? search.county.slice(0, 40) : "",
		party,
		page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1
	};
}).handler(createSsrRpc("8498f2bb971b99657e5358d17d8730166069a236c76a61ac876b4caa966853e1"));
var loadMember = createServerFn({ method: "GET" }).validator((id) => id).handler(createSsrRpc("39dc1b3a3c9ac07e8575ffd0470585c3c151a5bcb84c667b614a2119b12a21fe"));
var loadPreferences = createServerFn({ method: "GET" }).handler(createSsrRpc("6f406f8dc5f170a575fd18767d726b90ffebe948bbb5d9fa3a5e58e332798d1b"));
var recordHit = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("38c9fda19d5092c3605292ad5796bc01098894a1d88cf1e4b0a9a31e2a4d08e0"));
var recordSearch = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("6d7dcba87ccdfd22032b74948c46c3a9a4dad911ba87f657d8ee63d9bbb2583f"));
var loadVisits = createServerFn({ method: "GET" }).handler(createSsrRpc("ad2765687cda2a8ab19cb010e0ac790bbbe00c0cb4d4f47c716a719390af6dbd"));
var KEY = "concord-record-search";
var lists = {
	counting: false,
	topics: [],
	towns: []
};
function configureTraffic(next) {
	lists = next;
}
function marks() {
	const params = new URLSearchParams(window.location.search);
	return {
		source: cleanMark(params.get("utm_source") ?? ""),
		campaign: cleanMark(params.get("utm_campaign") ?? "")
	};
}
function rememberSearch(form) {
	if (!lists.counting || typeof sessionStorage === "undefined") return;
	const query = new FormData(form).get("q");
	const classified = classifySearch(typeof query === "string" ? query : "", lists.topics, lists.towns);
	if (!classified) return;
	const pending = {
		...classified,
		...marks()
	};
	try {
		sessionStorage.setItem(KEY, JSON.stringify(pending));
	} catch {}
}
function sendVisit(path) {
	if (!lists.counting) return;
	const screen = window.matchMedia("(max-width: 640px)").matches ? "phone" : "desk";
	recordHit({ data: {
		path,
		...marks(),
		screen
	} }).catch(() => void 0);
	let pending = null;
	try {
		const raw = sessionStorage.getItem(KEY);
		sessionStorage.removeItem(KEY);
		pending = raw ? JSON.parse(raw) : null;
	} catch {
		pending = null;
	}
	if (!pending?.kind) return;
	recordSearch({ data: {
		kind: pending.kind,
		value: pending.value,
		source: pending.source ?? ""
	} }).catch(() => void 0);
}
var LINKS = [
	{
		to: "/week",
		label: "This week",
		also: []
	},
	{
		to: "/upcoming",
		label: "Speak",
		also: []
	},
	{
		to: "/bills",
		label: "Bills",
		also: [
			"/bill",
			"/watching",
			"/committee"
		]
	},
	{
		to: "/hearings",
		label: "Past hearings",
		also: []
	},
	{
		to: "/members",
		label: "Legislators",
		also: ["/member"]
	}
];
function SideMark({ side, large = false }) {
	if (side !== "R" && side !== "D" && side !== "both" && side !== "I") return null;
	const label = side === "both" ? "Both" : side;
	const tone = side === "R" ? "border border-gop bg-gop/30 text-gop" : side === "D" ? "border border-dem bg-dem/30 text-dem" : side === "both" ? "border border-mix bg-mix/30 text-mix" : "border border-line bg-ink/8 text-ink";
	const name = side === "R" ? "Republican" : side === "D" ? "Democrat" : side === "both" ? "Sponsors from both parties" : "Independent";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `inline-flex items-center rounded-md font-medium ${large ? "px-2.5 py-1 text-lg" : "px-1.5 text-xs leading-5"} ${tone}`,
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "sr-only",
			children: [", ", name]
		})]
	});
}
function lifeClass(life) {
	if (life === "Became law") return "text-law";
	if (life === "Ended") return "text-ended";
	return "";
}
function CopyLink() {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [share, setShare] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const coarse = window.matchMedia("(pointer: coarse)").matches;
		setShare(coarse && typeof navigator.share === "function");
	}, []);
	function copy() {
		navigator.clipboard.writeText(window.location.href).then(() => {
			setCopied(true);
			window.setTimeout(() => setCopied(false), 2e3);
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: "text-sm font-medium text-accent",
		onClick: () => {
			if (!share) {
				copy();
				return;
			}
			navigator.share({
				title: document.title,
				url: window.location.href
			}).catch((error) => {
				if (error instanceof DOMException && error.name === "AbortError") return;
				copy();
			});
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-live": "polite",
			children: copied ? "Link copied" : share ? "Share" : "Copy link"
		})
	});
}
function Shell({ generatedAt, readOk = true, readError = "", lastSuccess = "", counting = false, topics = [], towns = [], children }) {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const [billFocus, setBillFocus] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		configureTraffic({
			counting,
			topics,
			towns
		});
	}, [
		counting,
		topics,
		towns
	]);
	(0, import_react.useEffect)(() => {
		if (!counting) return;
		sendVisit(pathname);
	}, [pathname, counting]);
	(0, import_react.useEffect)(() => {
		setBillFocus(readFocus());
	}, [pathname]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-desk sm:px-4 sm:py-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: "#content",
			className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:rounded-lg focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-fg",
			children: "Skip to content"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sheet mx-auto flex min-h-screen w-full max-w-6xl flex-col sm:min-h-[calc(100vh-3rem)] sm:rounded-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 pt-5 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium tracking-[0.18em] text-accent uppercase",
								children: "The Unofficial NH General Court"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 font-serif text-4xl font-medium tracking-tight text-ink hover:text-accent",
								children: "Concord Record"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-3 h-0.5 bg-ink" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-0.5 h-px bg-accent" })
					]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "sticky top-0 z-20 border-b border-line/70 bg-paper/95 backdrop-blur-sm",
					"aria-label": "Primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex w-full flex-wrap px-2 sm:px-4",
						children: LINKS.map((link) => {
							const active = pathname === link.to || pathname.startsWith(`${link.to}/`) || link.also.some((path) => pathname === path || pathname.startsWith(`${path}/`));
							return link.to === "/bills" && billFocus ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/bills",
								search: billsSearchFor(billFocus),
								"aria-current": active ? "page" : void 0,
								className: active ? "inline-flex h-11 items-center px-3 text-sm font-medium whitespace-nowrap text-ink underline decoration-accent decoration-2 underline-offset-8" : "inline-flex h-11 items-center px-3 text-sm font-medium whitespace-nowrap text-muted hover:text-ink",
								children: link.label
							}, link.to) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: link.to,
								"aria-current": active ? "page" : void 0,
								className: active ? "inline-flex h-11 items-center px-3 text-sm font-medium whitespace-nowrap text-ink underline decoration-accent decoration-2 underline-offset-8" : "inline-flex h-11 items-center px-3 text-sm font-medium whitespace-nowrap text-muted hover:text-ink",
								children: link.label
							}, link.to);
						})
					})
				}),
				readOk ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "border-b border-line bg-raised",
					role: "status",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "block w-full px-4 py-3 text-sm text-ink sm:px-6",
						children: [
							"The last read failed. This is the previous record",
							lastSuccess ? `, from ${formatRead(lastSuccess)}` : "",
							". ",
							readError
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					id: "content",
					className: "w-full flex-1 px-4 py-8 sm:px-6",
					children
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
					className: "mt-auto border-t-2 border-ink",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full px-4 py-6 text-sm text-muted sm:px-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Public legislative data, rearranged. Not an official General Court site." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1",
								children: "This site counts visits. It does not keep a name or an address."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
									"aria-label": "Also on the record",
									className: "flex flex-wrap gap-x-4 gap-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
											href: "https://gc.nh.gov",
											className: "font-medium text-accent",
											children: "General Court"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/official",
											className: "font-medium text-accent",
											children: "The official record"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/schedule",
											className: "font-medium text-accent",
											children: "Meeting schedule"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/watching",
											className: "font-medium text-accent",
											children: "Following"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/settings",
											className: "font-medium text-accent",
											children: "Settings"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Record read ",
									formatRead(generatedAt),
									"."
								] })]
							})
						]
					})
				})
			]
		})]
	});
}
function PageIntro({ kicker, title, lede, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "mb-8 max-w-3xl",
		children: [
			kicker ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-xs font-medium tracking-[0.16em] text-muted uppercase",
				children: kicker
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "border-b border-ink pb-3 font-serif text-4xl font-medium tracking-tight text-ink",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-lg text-muted",
				children: lede
			}),
			children
		]
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-sm font-medium text-ink",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-1",
			children
		})]
	});
}
var sectionClass = "w-fit border-t-2 border-ink pt-2 font-serif text-2xl font-medium tracking-tight scroll-mt-6";
function OnThisPage({ links }) {
	if (links.length < 2) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		"aria-label": "On this page",
		className: "mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t-2 border-ink pt-3 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs font-medium tracking-wide text-muted uppercase",
			children: "On this page"
		}), links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: link.href,
			className: "text-ink underline decoration-line underline-offset-4 hover:text-accent",
			children: link.label
		}, link.href))]
	});
}
var chipClass = "rounded-md border border-line bg-chip px-2 py-1 text-xs font-medium text-ink";
var buttonClass = "inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-accent px-4 font-medium text-accent-fg";
var pageLinkClass = "inline-flex h-11 items-center rounded-md border border-line bg-raised px-3 font-medium shadow-[0_1px_2px_rgba(28,25,22,0.05)]";
var pageNextClass = "inline-flex h-11 items-center rounded-md bg-accent px-3 font-medium text-accent-fg";
var controlClass = "h-11 w-full rounded-md border border-line bg-field px-3 text-base text-ink shadow-[inset_0_1px_2px_rgba(28,25,22,0.04)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
function Pager({ page, pages, total, unit = "records", note, aside, previous, next }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-muted",
			children: [
				total.toLocaleString(),
				" ",
				unit,
				note ? ` · ${note}` : "",
				pages > 1 ? ` · page ${page} of ${pages}` : ""
			]
		}), aside || pages > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-nowrap items-center gap-2",
			children: [aside, pages > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [previous ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "inline-flex h-11 items-center rounded-md px-3 text-faint",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageWord, {
					direction: "back",
					children: "Previous"
				})
			}), next ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "inline-flex h-11 items-center rounded-md px-3 text-faint",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageWord, {
					direction: "forward",
					children: "Next"
				})
			})] }) : null]
		}) : null]
	});
}
function BillNumber({ number, className, label = true, labelClassName = "text-sm" }) {
	const match = /^([A-Za-z]+)\s*(.*)$/.exec(number.trim());
	const kind = match ? BILL_KINDS[match[1].toUpperCase()] : void 0;
	if (!kind) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className,
		children: number
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: ["inline-flex items-baseline gap-3", className].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": "true",
			children: number
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "sr-only",
			children: [
				kind.spoken,
				" ",
				match?.[2]
			]
		})] }), label ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": "true",
			className: `font-sans font-normal text-muted ${labelClassName}`,
			children: kind.label
		}) : null]
	});
}
function ChamberWord({ number, className = "shrink-0 text-sm text-muted" }) {
	const match = /^([A-Za-z]+)/.exec(number.trim());
	const label = match ? BILL_KINDS[match[1].toUpperCase()]?.label : "";
	if (!label) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": "true",
		className,
		children: label
	});
}
var BILL_KINDS = {
	HB: {
		spoken: "House bill",
		label: "House"
	},
	SB: {
		spoken: "Senate bill",
		label: "Senate"
	},
	HR: {
		spoken: "House resolution",
		label: "Resolution"
	},
	HCR: {
		spoken: "House concurrent resolution",
		label: "Resolution"
	},
	CACR: {
		spoken: "Constitutional amendment",
		label: "Amendment"
	}
};
function Mark({ children, className = "h-4 w-4" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 16 16",
		"aria-hidden": "true",
		className: `inline-block shrink-0 ${className}`,
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.6",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		children
	});
}
function SearchMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Mark, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "7",
		cy: "7",
		r: "4.25"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10.5 10.5 13.5 13.5" })] });
}
function CalendarMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Mark, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "2.25",
		y: "3.25",
		width: "11.5",
		height: "10.5",
		rx: "1.25"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2.25 6.75h11.5M5.25 2v2.5M10.75 2v2.5" })] });
}
function SpeakMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, {
		className: "h-5 w-5 text-muted",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2.75 3.25h7.5a1 1 0 0 1 1 1V8.5a1 1 0 0 1-1 1H6.25L4 12.25V9.5H2.75a1 1 0 0 1-1-1V4.25a1 1 0 0 1 1-1z" })
	});
}
function WeekMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Mark, {
		className: "h-5 w-5 text-muted",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "2.5",
			y: "3.5",
			width: "11",
			height: "10",
			rx: "1.25"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2.5 6.5h11M5.5 2.5v2M10.5 2.5v2" })]
	});
}
function PersonMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Mark, {
		className: "h-5 w-5 text-muted",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "8",
			cy: "5",
			r: "2"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.75 13.25v-.4A3.25 3.25 0 0 1 7 9.6h2a3.25 3.25 0 0 1 3.25 3.25v.4" })]
	});
}
function ExternalMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Mark, {
		className: "h-3.5 w-3.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6.5 3.5H3.75A1.25 1.25 0 0 0 2.5 4.75v7.5c0 .69.56 1.25 1.25 1.25h7.5c.69 0 1.25-.56 1.25-1.25V9.5" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 2.5h4.5V7" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13.5 2.5 7.5 8.5" })
		]
	});
}
function MailMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Mark, {
		className: "h-3.5 w-3.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "2",
			y: "3.5",
			width: "12",
			height: "9",
			rx: "1.25"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m3 5 5 4 5-4" })]
	});
}
function PhoneMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, {
		className: "h-3.5 w-3.5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.25 2.75h1.6c.28 0 .5.18.58.44l.55 1.7a.6.6 0 0 1-.16.6l-.9.7a6.4 6.4 0 0 0 3.04 3.04l.7-.9a.6.6 0 0 1 .6-.16l1.7.55c.26.08.44.3.44.58v1.6a1.15 1.15 0 0 1-1.22 1.15A9.15 9.15 0 0 1 3.1 3.97a1.15 1.15 0 0 1 1.15-1.22z" })
	});
}
function StaffMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Mark, {
		className: "h-3.5 w-3.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "8",
			cy: "5",
			r: "2"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.75 13.25v-.4A3.25 3.25 0 0 1 7 9.6h2a3.25 3.25 0 0 1 3.25 3.25v.4" })]
	});
}
function PageWord({ direction, children }) {
	const mark = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, {
		className: "h-4 w-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: direction === "back" ? "M10 3.5 5.5 8 10 12.5" : "M6 3.5 10.5 8 6 12.5" })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-1",
		children: [
			direction === "back" ? mark : null,
			children,
			direction === "forward" ? mark : null
		]
	});
}
function Offsite({ href, className, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href,
		className: ["inline-flex items-center gap-1 underline decoration-line underline-offset-4", className].filter(Boolean).join(" "),
		target: "_blank",
		rel: "noreferrer",
		children: [
			children,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalMark, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: " (opens another site)"
			})
		]
	});
}
function MailLink({ email, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: `mailto:${email}`,
		className: ["inline-flex items-center gap-1.5 underline decoration-line underline-offset-4", className].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailMark, {}), email]
	});
}
function PhoneLink({ phone, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: `tel:${phone.replace(/[^\d+]/g, "")}`,
		className: ["inline-flex items-center gap-1.5 underline decoration-line underline-offset-4", className].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneMark, {}), phone]
	});
}
function StaffLine({ name, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: ["inline-flex items-center gap-1.5 text-sm text-muted", className].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffMark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
			"Staff",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: " member"
			}),
			": ",
			name
		] })]
	});
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/page-head-Bc3PMFke.js
function clipWords(value, max) {
	const text = value.replace(/\s+/g, " ").trim();
	if (text.length <= max) return text;
	return `${text.slice(0, max - 1).trimEnd()}…`;
}
function pageHead(title, description) {
	return { meta: [{ title: title.includes("Concord Record") ? title : `${title} · Concord Record` }, {
		name: "description",
		content: clipWords(description, 160)
	}] };
}
function privateHead(title) {
	return { meta: [{ title: title.includes("Concord Record") ? title : `${title} · Concord Record` }, {
		name: "robots",
		content: "noindex"
	}] };
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-BBM4HIiZ.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-ended",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-DQtT_J2v.css";
var APP_NAME = "Concord Record";
var Route$16 = createRootRoute({
	loader: () => loadMeta(),
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "A readable archive of the New Hampshire House and Senate. Bills, hearings, and who represents your town. Not an official General Court site."
			},
			{
				name: "theme-color",
				content: "#f3f0e8"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg?v=4"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Source+Sans+3:ital,wght@0,400;0,500;0,600;1,400&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&display=swap"
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/apple-touch-icon.png"
			}
		]
	}),
	component: Root
});
function Root() {
	const meta = Route$16.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
				generatedAt: meta.generatedAt,
				readOk: meta.readOk,
				readError: meta.readError,
				lastSuccess: meta.lastSuccess,
				counting: meta.counting,
				topics: meta.topics,
				towns: meta.towns,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
var $$splitComponentImporter$15 = () => import("./routes-IHfD_AO2.mjs");
var Route$15 = createFileRoute("/")({
	loader: () => loadHome(),
	head: () => pageHead("Concord Record", "What the New Hampshire House and Senate are meeting about. Bills, hearings, and who represents your town. Not an official General Court site."),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./bills-CUyED1Gw.mjs");
var Route$14 = createFileRoute("/bills")({
	validateSearch: (search) => ({
		q: asQuery(search.q, 200),
		topic: typeof search.topic === "string" ? search.topic : "",
		chamber: search.chamber === "H" || search.chamber === "S" ? search.chamber : "",
		status: typeof search.status === "string" ? search.status : "",
		year: normalizeYear(search.year),
		committee: typeof search.committee === "string" ? search.committee : "",
		moving: search.moving === "all" || search.moving === "law" || search.moving === "waiting" || search.moving === "ended" || search.moving === "live" ? search.moving : "moving",
		sort: search.sort === "number" ? "number" : "recent",
		page: Math.max(1, Math.floor(Number(search.page)) || 1)
	}),
	loaderDeps: ({ search }) => search,
	loader: ({ deps }) => loadBills({ data: deps }),
	head: () => pageHead("Bills", "New Hampshire bills still moving, one sentence each. Search a number, a topic, or a sponsor."),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./desk-Bj29qtVC.mjs");
var Route$13 = createFileRoute("/desk")({
	loader: () => loadDesk(),
	head: () => pageHead("On the Governor's desk", "Bills that passed both chambers and are not yet law. A veto stays here until the chamber sustains it or overrides it."),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./hearings-BRFx6af4.mjs");
var Route$12 = createFileRoute("/hearings")({
	validateSearch: (search) => ({
		q: asQuery(search.q, 200),
		topic: typeof search.topic === "string" ? search.topic : "",
		kind: search.kind === "hearing" || search.kind === "executive" || search.kind === "work" ? search.kind : "",
		page: Math.max(1, Math.floor(Number(search.page)) || 1)
	}),
	loaderDeps: ({ search }) => search,
	loader: ({ deps }) => loadHearings({ data: deps }),
	head: () => pageHead("Past hearings", "Hearings that already happened. They stay here after the official calendar moves on."),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./members-2aGKr9-p.mjs");
var Route$11 = createFileRoute("/members")({
	validateSearch: (search) => ({
		q: asQuery(search.q, 120),
		chamber: search.chamber === "H" || search.chamber === "S" ? search.chamber : "",
		county: typeof search.county === "string" ? search.county : "",
		party: search.party === "R" || search.party === "D" || search.party === "I" ? search.party : "",
		page: Math.max(1, Math.floor(Number(search.page)) || 1)
	}),
	loaderDeps: ({ search }) => search,
	loader: ({ deps }) => loadMembers({ data: deps }),
	head: () => pageHead("Legislators", "New Hampshire senators and representatives. Search a name, a town, or a district."),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./official-CHjMf8rz.mjs");
var Route$10 = createFileRoute("/official")({
	head: () => pageHead("The official record", "Links to the New Hampshire General Court for the calendar, the statutes, the journals, and testimony. This site is not that site."),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./schedule-DYAm3w32.mjs");
var Route$9 = createFileRoute("/schedule")({
	loader: () => loadSchedule(),
	head: () => pageHead("Meeting schedule", "Boards and commissions on the General Court calendar. Not the hearing where you testify on a bill."),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./settings-DHC8Xm02.mjs");
var Route$8 = createFileRoute("/settings")({
	loader: () => loadPreferences(),
	head: () => privateHead("Settings"),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./upcoming-ynDjcYmO.mjs");
var Route$7 = createFileRoute("/upcoming")({
	loader: () => loadUpcoming(),
	head: () => pageHead("Speak", "Hearings you can still attend. A public hearing is where you testify. An executive session is where the committee votes."),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./visits-04b0slxl.mjs");
var Route$6 = createFileRoute("/visits")({
	loader: () => loadVisits(),
	head: () => privateHead("Visits"),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./watching-BXn1Erpu.mjs");
var Route$5 = createFileRoute("/watching")({
	head: () => privateHead("Following"),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./week-higzFWCh.mjs");
var Route$4 = createFileRoute("/week")({
	loader: () => loadWeek(),
	head: () => pageHead("This week", "What the New Hampshire House and Senate did in the last seven days. Signed, vetoed, and ended bills are listed first."),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./bill._billId-Cl1uxX99.mjs");
var $$splitNotFoundComponentImporter$3 = () => import("./bill._billId-D7fzAp0x.mjs");
var Route$3 = createFileRoute("/bill/$billId")({
	loader: async ({ params }) => {
		const bill = await loadBill({ data: params.billId });
		if (!bill) throw notFound();
		return bill;
	},
	head: ({ loaderData }) => loaderData ? pageHead(loaderData.title ? `${loaderData.number}: ${clipWords(loaderData.title, 80)}` : loaderData.number, loaderData.plain || `${loaderData.number}, in the New Hampshire General Court.`) : pageHead("Bill", "That bill is not in this record."),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$3, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./committee._code-2nvjcJX3.mjs");
var $$splitNotFoundComponentImporter$2 = () => import("./committee._code-D1aCqgXd.mjs");
var Route$2 = createFileRoute("/committee/$code")({
	loader: async ({ params }) => {
		const committee = await loadCommittee({ data: params.code });
		if (!committee) throw notFound();
		return committee;
	},
	head: ({ loaderData }) => pageHead(loaderData ? `${loaderData.chamber} ${loaderData.name}` : "Committee", loaderData ? `Hearings still ahead for the ${loaderData.chamber} ${loaderData.name} committee, and the bills that have not left it.` : "That committee is not in this record."),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$2, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./member._personId-DCmEcTNi.mjs");
var $$splitNotFoundComponentImporter$1 = () => import("./member._personId-DKvLyGm8.mjs");
var Route$1 = createFileRoute("/member/$personId")({
	validateSearch: (search) => ({ life: search.life === "law" || search.life === "live" || search.life === "waiting" || search.life === "ended" ? search.life : "" }),
	loader: async ({ params }) => {
		const member = await loadMember({ data: params.personId });
		if (!member) throw notFound();
		return member;
	},
	head: ({ loaderData }) => loaderData ? pageHead(loaderData.name, `${loaderData.name}, ${loaderData.chamber}${loaderData.district ? `, district ${loaderData.district}` : ""}. Bills they filed, and votes on the record.`) : pageHead("Legislator", "That person is not on the current roster."),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$1, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./statute._chapter-CZIGFu3N.mjs");
var $$splitNotFoundComponentImporter = () => import("./statute._chapter-ucEUmnca.mjs");
var Route = createFileRoute("/statute/$chapter")({
	loader: async ({ params }) => {
		const statute = await loadStatute({ data: params.chapter });
		if (!statute) throw notFound();
		return statute;
	},
	head: ({ loaderData }) => pageHead(loaderData ? loaderData.name ? `RSA ${loaderData.chapter}, ${loaderData.name}` : `RSA ${loaderData.chapter}` : "Statute", loaderData ? `Bills from 2026 on that cite RSA ${loaderData.chapter}. The statute itself stays on the state's site.` : "That statute is not cited in this session."),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$15.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$16
	}),
	BillsRoute: Route$14.update({
		id: "/bills",
		path: "/bills",
		getParentRoute: () => Route$16
	}),
	DeskRoute: Route$13.update({
		id: "/desk",
		path: "/desk",
		getParentRoute: () => Route$16
	}),
	HearingsRoute: Route$12.update({
		id: "/hearings",
		path: "/hearings",
		getParentRoute: () => Route$16
	}),
	MembersRoute: Route$11.update({
		id: "/members",
		path: "/members",
		getParentRoute: () => Route$16
	}),
	OfficialRoute: Route$10.update({
		id: "/official",
		path: "/official",
		getParentRoute: () => Route$16
	}),
	ScheduleRoute: Route$9.update({
		id: "/schedule",
		path: "/schedule",
		getParentRoute: () => Route$16
	}),
	SettingsRoute: Route$8.update({
		id: "/settings",
		path: "/settings",
		getParentRoute: () => Route$16
	}),
	UpcomingRoute: Route$7.update({
		id: "/upcoming",
		path: "/upcoming",
		getParentRoute: () => Route$16
	}),
	VisitsRoute: Route$6.update({
		id: "/visits",
		path: "/visits",
		getParentRoute: () => Route$16
	}),
	WatchingRoute: Route$5.update({
		id: "/watching",
		path: "/watching",
		getParentRoute: () => Route$16
	}),
	WeekRoute: Route$4.update({
		id: "/week",
		path: "/week",
		getParentRoute: () => Route$16
	}),
	BillBillIdRoute: Route$3.update({
		id: "/bill/$billId",
		path: "/bill/$billId",
		getParentRoute: () => Route$16
	}),
	CommitteeCodeRoute: Route$2.update({
		id: "/committee/$code",
		path: "/committee/$code",
		getParentRoute: () => Route$16
	}),
	MemberPersonIdRoute: Route$1.update({
		id: "/member/$personId",
		path: "/member/$personId",
		getParentRoute: () => Route$16
	}),
	StatuteChapterRoute: Route.update({
		id: "/statute/$chapter",
		path: "/statute/$chapter",
		getParentRoute: () => Route$16
	})
};
var routeTree = Route$16._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		parseSearch,
		stringifySearch,
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { SEARCHED_TOWN_KEY as A, focusLabel as B, Offsite as C, Pager as D, PageWord as E, WeekMark as F, pageNextClass as G, loadTown as H, billsSearchFor as I, rememberSearch as J, readFocus as K, buttonClass as L, SideMark as M, SpeakMark as N, PersonMark as O, StaffLine as P, chipClass as R, MailLink as S, PageIntro as T, loadWatched as U, lifeClass as V, pageLinkClass as W, writeFocus as X, sectionClass as Y, writeHomeTown as Z, CalendarMark as _, Route$3 as a, ExternalMark as b, Route$7 as c, Route$11 as d, Route$12 as f, BillNumber as g, Route$15 as h, Route$2 as i, SearchMark as j, PhoneLink as k, Route$8 as l, Route$14 as m, Route as n, Route$4 as o, Route$13 as p, readHomeTown as q, Route$1 as r, Route$6 as s, router_exports as t, Route$9 as u, ChamberWord as v, OnThisPage as w, Field as x, CopyLink as y, controlClass as z };
