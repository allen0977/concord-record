import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/member._personId--reBHdKO.js
var import_jsx_runtime = require_jsx_runtime();
var SplitNotFoundComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
	className: "font-serif text-3xl font-medium",
	children: "That member is not on the current roster."
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
	to: "/members",
	search: { q: "" },
	className: "mt-4 inline-block text-accent",
	children: "Back to members"
})] });
//#endregion
export { SplitNotFoundComponent as notFoundComponent };
