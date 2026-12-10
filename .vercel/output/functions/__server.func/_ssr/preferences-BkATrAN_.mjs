import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Z as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as focusLabel, I as billsSearchFor, K as readFocus, Z as writeHomeTown, q as readHomeTown } from "./router-BBM4HIiZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/preferences-BkATrAN_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ForYou() {
	const [ready, setReady] = (0, import_react.useState)(false);
	const [home, setHome] = (0, import_react.useState)("");
	const [focus, setFocus] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setHome(readHomeTown());
		setFocus(readFocus());
		setReady(true);
	}, []);
	if (!ready || !home && !focus) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "mt-4 max-w-3xl text-sm",
		children: [
			home ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"Your town is",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/members",
					search: {
						q: home,
						chamber: "",
						county: "",
						party: "",
						page: 1
					},
					className: "font-medium text-accent",
					children: home
				}),
				".",
				focus ? " " : null
			] }) : null,
			focus ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"Bills open on",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/bills",
					search: billsSearchFor(focus),
					className: "font-medium text-accent",
					children: focusLabel(focus)
				}),
				".",
				" "
			] }) : " ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/settings",
				className: "font-medium text-accent",
				children: "Settings"
			})
		]
	});
}
function MakeHomeTown({ town }) {
	const [home, setHome] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setHome(readHomeTown());
	}, [town]);
	if (home === town) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "mt-3 text-sm",
		children: [
			"This is your town.",
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/settings",
				className: "font-medium text-accent",
				children: "Settings"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-3 text-sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "font-medium text-accent",
			onClick: () => {
				writeHomeTown(town);
				setHome(town);
			},
			children: "This is my town"
		})
	});
}
//#endregion
export { MakeHomeTown as n, ForYou as t };
