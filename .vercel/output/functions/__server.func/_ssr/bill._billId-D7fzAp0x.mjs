import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bill._billId-D7fzAp0x.js
var import_jsx_runtime = require_jsx_runtime();
var SplitNotFoundComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
	className: "font-serif text-3xl font-medium",
	children: "That bill is not in the record."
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
	className: "mt-4 inline-flex h-11 items-center text-accent",
	children: "Back to bills"
})] });
//#endregion
export { SplitNotFoundComponent as notFoundComponent };
