import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as PageIntro, Y as sectionClass, o as Route$4, w as OnThisPage } from "./router-BBM4HIiZ.mjs";
import { i as WeekFigure } from "./figures-8j4jup7-.mjs";
import { t as BillList } from "./bill-row-BARPKejt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/week-higzFWCh.js
var import_jsx_runtime = require_jsx_runtime();
function WeekPage() {
	const data = Route$4.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			title: "What happened this week.",
			lede: data.usingLatest ? `Nothing is dated in the last seven days. The paper trail stops at ${data.newestAction}, so here is ${data.span}.` : `Signed, vetoed, or ended comes first. The rest only moved, which is not the same as finished.`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeekFigure, {
			signed: data.signedCount,
			stopped: data.stoppedCount,
			moved: data.movedCount
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OnThisPage, { links: [{
			href: "#ended",
			label: "Signed, vetoed, or ended"
		}, {
			href: "#motion",
			label: "Still in motion"
		}] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionList, {
			id: "ended",
			title: "Signed, vetoed, or ended",
			count: data.endedCount,
			days: data.ended,
			empty: `Nothing was signed, vetoed, or ended ${data.span}.`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionList, {
				id: "motion",
				title: "Still in motion",
				count: data.movedCount,
				days: data.moved,
				empty: `Nothing else moved ${data.span}.`
			})
		})
	] });
}
function ActionList({ id, title, count, days, empty }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id,
		className: "scroll-mt-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
			className: sectionClass,
			children: [title, count > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "ml-2 text-base font-normal text-muted",
				children: count
			}) : null]
		}), count === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-muted",
			children: empty
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 space-y-8",
			children: days.map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-medium",
				children: day.label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillList, { bills: day.items })
			})] }, day.day))
		})]
	});
}
//#endregion
export { WeekPage as component };
