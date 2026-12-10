import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { M as SideMark, g as BillNumber, v as ChamberWord } from "./router-BBM4HIiZ.mjs";
import { n as TopicChips } from "./bill-row-BARPKejt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/session-row-Dbo--tU7.js
var import_jsx_runtime = require_jsx_runtime();
function SessionRow({ item }) {
	const where = [item.when, item.place].filter(Boolean).join(" · ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/bill/$billId",
		params: { billId: item.billId },
		className: "block px-4 py-4 hover:bg-chip/70 sm:px-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: item.kind
				}), where ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: where
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-1 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex min-w-0 flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillNumber, {
						number: item.number,
						label: false,
						className: "font-medium tracking-wide"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideMark, { side: item.side })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChamberWord, { number: item.number })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-lg leading-snug",
				children: item.title
			}),
			item.plain ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-ink",
				children: item.plain
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopicChips, { topics: item.topics })
		]
	});
}
//#endregion
export { SessionRow as t };
