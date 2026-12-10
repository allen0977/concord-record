import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { M as SideMark, R as chipClass, V as lifeClass, g as BillNumber, v as ChamberWord } from "./router-BBM4HIiZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bill-row-BARPKejt.js
var import_jsx_runtime = require_jsx_runtime();
function BillRow({ bill, role }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/bill/$billId",
		params: { billId: bill.id },
		className: "block px-4 py-3 hover:bg-chip/70 sm:px-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex min-w-0 flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillNumber, {
						number: bill.number,
						label: false,
						className: "font-medium tracking-wide"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideMark, { side: bill.side })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChamberWord, { number: bill.number })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-lg leading-snug",
				children: bill.title
			}),
			role ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm font-medium text-ink",
				children: role
			}) : null,
			bill.leads.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm font-medium text-ink",
				children: [bill.leads.map((sponsor) => sponsor.name).join(", "), bill.extra > 0 ? ` and ${bill.extra} more` : ""]
			}) : null,
			bill.plain || bill.life !== "Still moving" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-ink",
				children: [
					bill.life !== "Still moving" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `font-medium ${lifeClass(bill.life)}`,
						children: bill.life
					}) : null,
					bill.life !== "Still moving" && bill.plain ? " · " : null,
					bill.plain
				]
			}) : null,
			bill.excerpt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-muted",
				children: [
					"“",
					bill.excerpt,
					"”"
				]
			}) : null,
			bill.subjectName || bill.committee || bill.topics.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2",
				children: [bill.subjectName || bill.committee ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						bill.subjectName ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block sm:inline",
							children: bill.subjectName
						}) : null,
						bill.subjectName && bill.committee ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden sm:inline",
							children: " · "
						}) : null,
						bill.committee ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-0.5 block sm:mt-0 sm:inline",
							children: bill.committee
						}) : null
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopicChips, { topics: bill.topics })]
			}) : null
		]
	});
}
function TopicChips({ topics }) {
	if (!topics.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "flex flex-wrap justify-end gap-2",
		children: topics.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: chipClass,
			children: topic
		}, topic))
	});
}
function BillList({ bills, roleFor }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]",
		children: bills.map((bill) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillRow, {
			bill,
			role: roleFor?.(bill)
		}) }, bill.id))
	});
}
//#endregion
export { TopicChips as n, BillList as t };
