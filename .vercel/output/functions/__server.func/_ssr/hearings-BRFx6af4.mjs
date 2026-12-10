import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as searchAction, s as stringifySearch } from "./session-CQjkjCdw.mjs";
import { D as Pager, E as PageWord, G as pageNextClass, J as rememberSearch, L as buttonClass, T as PageIntro, W as pageLinkClass, f as Route$12, j as SearchMark, x as Field, z as controlClass } from "./router-BBM4HIiZ.mjs";
import { r as ShareBar } from "./figures-8j4jup7-.mjs";
import { t as SessionRow } from "./session-row-Dbo--tU7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hearings-BRFx6af4.js
var import_jsx_runtime = require_jsx_runtime();
function kindHref(search, kind) {
	return `/hearings${stringifySearch({
		q: search.q,
		topic: search.topic,
		kind: search.kind === kind ? "" : kind
	})}`;
}
function HearingsPage() {
	const search = Route$12.useSearch();
	const data = Route$12.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			title: "What committees already heard.",
			lede: "These hearings already happened. The calendar forgets. This page does not."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			action: "/hearings",
			method: "get",
			className: "grid grid-cols-1 gap-3 rounded-md border border-line bg-raised p-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] sm:grid-cols-2 lg:grid-cols-3",
			onSubmit: (event) => {
				event.preventDefault();
				rememberSearch(event.currentTarget);
				window.location.assign(searchAction(event.currentTarget));
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "sm:col-span-2 lg:col-span-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Search",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "q",
							defaultValue: search.q,
							placeholder: "Education, Room 100, HB 112",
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
						}), data.topics.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: topic,
							children: topic
						}, topic))]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Kind",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						name: "kind",
						defaultValue: search.kind,
						className: controlClass,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Any"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "hearing",
								children: "Hearing"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "executive",
								children: "Executive session"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "work",
								children: "Work session"
							})
						]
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
		}, JSON.stringify(search)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareBar, {
			caption: "Choose a kind to narrow the list. A public hearing is the one where you could have spoken.",
			parts: [
				{
					label: "public hearings",
					count: data.kinds.hearing,
					className: "bg-ink",
					href: kindHref(search, "hearing"),
					current: search.kind === "hearing"
				},
				{
					label: "executive sessions",
					count: data.kinds.executive,
					className: "bg-exec",
					href: kindHref(search, "executive"),
					current: search.kind === "executive"
				},
				{
					label: "work sessions",
					count: data.kinds.work,
					className: "bg-work",
					href: kindHref(search, "work"),
					current: search.kind === "work"
				}
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, {
				page: data.page,
				pages: data.pages,
				total: data.total,
				unit: "hearings",
				previous: data.page > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/hearings",
					search: {
						...search,
						page: data.page - 1
					},
					"aria-label": "Previous page",
					className: pageLinkClass,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageWord, {
						direction: "back",
						children: "Previous"
					})
				}) : void 0,
				next: data.page < data.pages ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/hearings",
					search: {
						...search,
						page: data.page + 1
					},
					"aria-label": "Next page",
					className: pageNextClass,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageWord, {
						direction: "forward",
						children: "Next"
					})
				}) : void 0
			})
		}),
		data.items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-8 text-muted",
			children: "No hearing lines matched."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]",
			children: data.items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionRow, { item: {
				billId: item.billId,
				kind: item.kind,
				when: item.when,
				place: item.place,
				number: item.number,
				side: item.side,
				title: item.title,
				topics: item.topics
			} }) }, `${item.billId}-${item.when}-${index}`))
		})
	] });
}
//#endregion
export { HearingsPage as component };
