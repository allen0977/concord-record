import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Z as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as SUBSCRIBE } from "./civic-Cg2QFGj-.mjs";
import { C as Offsite } from "./router-BBM4HIiZ.mjs";
import { n as readWatch, r as writeWatch } from "./watch-DZOYnQQG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/watch-DqJSstCD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function WatchingLink() {
	const [count, setCount] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		setCount(Object.keys(readWatch()).length);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/watching",
		className: "font-medium text-accent",
		children: ["Bills you're following", count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "font-normal text-muted",
			children: [" · ", count]
		}) : null]
	});
}
function WatchBill({ id, action, plain }) {
	const [on, setOn] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setOn(Boolean(readWatch()[id]));
	}, [id]);
	function toggle() {
		const marks = readWatch();
		if (marks[id]) delete marks[id];
		else marks[id] = {
			action,
			plain
		};
		writeWatch(marks);
		setOn(Boolean(marks[id]));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "flex flex-wrap items-center gap-x-4 gap-y-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: toggle,
				"aria-pressed": on,
				className: "inline-flex h-11 items-center rounded-md border-2 border-ink px-4 font-medium",
				children: on ? "Stop following" : "Follow this bill"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
				href: SUBSCRIBE,
				className: "font-medium text-accent",
				children: "State's email list"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-muted",
			children: "Follow stays on this device. The state's list is an email, and it asks you to sign in."
		})]
	});
}
//#endregion
export { WatchingLink as n, WatchBill as t };
