import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as PageIntro, Y as sectionClass, p as Route$13 } from "./router-BBM4HIiZ.mjs";
import { t as BillList } from "./bill-row-BARPKejt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/desk-Bj29qtVC.js
var import_jsx_runtime = require_jsx_runtime();
function DeskPage() {
	const data = Route$13.useLoaderData();
	const total = data.waiting.length + data.vetoes.length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			kicker: "The Governor",
			title: "On the Governor's desk",
			lede: "Both chambers said yes. The Governor has not had the last word. A veto stays here until the chamber votes on it."
		}),
		total === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 max-w-3xl",
			children: "The desk is clear. Enjoy the quiet. It does not keep."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8 space-y-10",
			children: [data.waiting.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: sectionClass,
					children: "Waiting on a signature"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "Enrolled. No signature on the docket yet."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillList, { bills: data.waiting })
				})
			] }) : null, data.vetoes.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: sectionClass,
					children: "Vetoed, not finished"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "The Governor sent it back. The chamber has not sustained that veto, or overridden it."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillList, { bills: data.vetoes })
				})
			] }) : null]
		}),
		data.recent.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: sectionClass,
					children: "What left lately"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-3xl text-sm text-muted",
					children: "The newest twelve. Signed, or the veto was already voted. The rest of the laws are under Bills."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillList, {
						bills: data.recent,
						roleFor: (bill) => bill.left
					})
				})
			]
		}) : null
	] });
}
//#endregion
export { DeskPage as component };
