import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as Pager, f as controlClass, l as Field, o as Route$4, u as PageIntro } from "./router-BC5nYOER.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hearings-CsBQrf64.js
var import_jsx_runtime = require_jsx_runtime();
function HearingsPage() {
	const search = Route$4.useSearch();
	const data = Route$4.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			kicker: "Hearings",
			title: "What the committees actually took up.",
			lede: "Each line was pulled out of the docket, so it stays after the official calendar rolls forward. Search a topic, a bill number, or a room."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			action: "/hearings",
			method: "get",
			className: "grid grid-cols-1 gap-3 rounded-3xl border border-line bg-raised p-4 sm:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "sm:col-span-3",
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
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "inline-flex h-11 w-full items-center justify-center rounded-lg bg-accent px-4 font-medium text-accent-fg",
						children: "Apply"
					})
				})
			]
		}, JSON.stringify(search)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, {
				page: data.page,
				pages: data.pages,
				total: data.total,
				previous: data.page > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/hearings",
					search: {
						...search,
						page: data.page - 1
					},
					className: "inline-flex h-11 items-center rounded-lg border border-line bg-raised px-3 font-medium",
					children: "Previous"
				}) : void 0,
				next: data.page < data.pages ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/hearings",
					search: {
						...search,
						page: data.page + 1
					},
					className: "inline-flex h-11 items-center rounded-lg bg-accent px-3 font-medium text-accent-fg",
					children: "Next"
				}) : void 0
			})
		}),
		data.items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-8 text-muted",
			children: "No hearing lines matched."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 divide-y divide-line rounded-3xl border border-line bg-raised",
			children: data.items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/bill/$billId",
				params: { billId: item.billId },
				className: "block px-4 py-4 hover:bg-paper sm:px-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex flex-wrap items-baseline gap-x-4 gap-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: item.kind
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "ml-auto text-right text-sm text-muted",
							children: [item.when, item.place ? ` · ${item.place}` : ""]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 font-medium",
						children: [
							item.number,
							" · ",
							item.title
						]
					}),
					item.topics.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 flex flex-wrap gap-2",
						children: item.topics.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-md bg-chip px-2 py-1 text-xs font-medium text-ink",
							children: topic
						}, topic))
					}) : null
				]
			}) }, `${item.billId}-${item.when}-${index}`))
		})
	] });
}
//#endregion
export { HearingsPage as component };
