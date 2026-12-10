import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Offsite, T as PageIntro, n as Route } from "./router-BBM4HIiZ.mjs";
import { t as BillList } from "./bill-row-BARPKejt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/statute._chapter-CZIGFu3N.js
var import_jsx_runtime = require_jsx_runtime();
function StatutePage() {
	const statute = Route.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			kicker: statute.name ? `RSA ${statute.chapter}` : "Revised statutes",
			title: statute.name || `RSA ${statute.chapter}`,
			lede: statute.bills.length ? `${statute.bills.length} ${statute.bills.length === 1 ? "bill cites" : "bills cite"} this chapter. The statute did not move in with them.` : "No bill in this reading cites this chapter."
		}),
		statute.url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm font-medium",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
				href: statute.url,
				className: "text-accent",
				children: "Official chapter"
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-muted",
			children: "This chapter is not in the official table of contents this record has."
		}),
		statute.bills.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillList, { bills: statute.bills })
		}) : null
	] });
}
//#endregion
export { StatutePage as component };
