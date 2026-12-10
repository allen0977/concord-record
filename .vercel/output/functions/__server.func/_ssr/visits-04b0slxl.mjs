import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as PageIntro, Y as sectionClass, s as Route$6 } from "./router-BBM4HIiZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/visits-04b0slxl.js
var import_jsx_runtime = require_jsx_runtime();
var KIND_LABEL = {
	number: "A bill number",
	topic: "A topic",
	town: "A town",
	words: "Other words",
	withheld: "Left out"
};
function Count({ label, n }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex items-baseline justify-between gap-4 border-b border-line py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "tabular-nums text-ink",
			children: n
		})]
	});
}
function VisitsPage() {
	const data = Route$6.useLoaderData();
	const marked = data.campaigns.filter((row) => row.source || row.campaign);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		title: "Who came, not who they are.",
		lede: "The last 28 days. Which door, which campaign, and whether the search was a number or a phrase. A name is not in this tally."
	}), !data.connected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-muted",
		children: "The counter is not connected. Nothing is being counted."
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid max-w-3xl gap-10",
		children: [
			data.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted",
				children: data.error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-muted",
				children: [
					"Since ",
					data.since,
					". ",
					data.visits,
					" ",
					data.visits === 1 ? "visit" : "visits",
					". ",
					data.phone,
					" on a phone, ",
					data.desk,
					" on a larger screen. A campaign is counted on the address that carried it."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: sectionClass,
				children: "Doors"
			}), data.doors.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted",
				children: "No one has opened a page in this window."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3",
				children: data.doors.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Count, {
					label: row.label,
					n: row.n
				}, row.label))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: sectionClass,
				children: "Campaigns"
			}), marked.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted",
				children: "No marked link yet. A post has to name itself, or it looks like someone typed the address."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3",
				children: marked.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Count, {
					label: [row.source, row.campaign].filter(Boolean).join(" · "),
					n: row.n
				}, `${row.source}-${row.campaign}`))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: sectionClass,
				children: "Bills opened"
			}), data.bills.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted",
				children: "No bill page in this window."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3",
				children: data.bills.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-baseline justify-between gap-4 border-b border-line py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/bill/$billId",
						params: { billId: decodeURIComponent(row.path.slice(6)) },
						className: "font-medium text-accent",
						children: decodeURIComponent(row.path.slice(6))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular-nums text-ink",
						children: row.n
					})]
				}, row.path))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: sectionClass,
					children: "Searches"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3",
					children: data.kinds.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Count, {
						label: KIND_LABEL[row.kind],
						n: row.n
					}, row.kind))
				}),
				data.words.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4",
					children: data.words.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Count, {
						label: row.value,
						n: row.n
					}, row.value))
				}) : null
			] })
		]
	})] });
}
//#endregion
export { VisitsPage as component };
