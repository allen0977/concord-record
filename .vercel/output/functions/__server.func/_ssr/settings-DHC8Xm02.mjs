import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Z as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { K as readFocus, T as PageIntro, X as writeFocus, Z as writeHomeTown, l as Route$8, q as readHomeTown, x as Field, z as controlClass } from "./router-BBM4HIiZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-DHC8Xm02.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function focusValue(focus) {
	if (!focus) return "";
	return `${focus.kind}:${focus.value}`;
}
function focusFrom(value, topics) {
	if (value === "chamber:H" || value === "chamber:S") return {
		kind: "chamber",
		value: value === "chamber:H" ? "H" : "S"
	};
	if (value.startsWith("topic:")) {
		const topic = value.slice(6);
		if (topics.includes(topic)) return {
			kind: "topic",
			value: topic
		};
	}
	return null;
}
function SettingsPage() {
	const choices = Route$8.useLoaderData();
	const [ready, setReady] = (0, import_react.useState)(false);
	const [home, setHome] = (0, import_react.useState)("");
	const [focus, setFocus] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setHome(readHomeTown());
		setFocus(focusValue(readFocus()));
		setReady(true);
	}, []);
	const towns = home && !choices.towns.includes(home) ? [home, ...choices.towns] : choices.towns;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		title: "On this device.",
		lede: "A home town, and the list Bills opens on. Saved in this browser. Not an account."
	}), !ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-muted",
		children: "Reading what this browser has saved."
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "grid max-w-xl grid-cols-1 gap-4 rounded-md border border-line bg-raised p-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] sm:p-5",
		onSubmit: (event) => event.preventDefault(),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Home town",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: home,
					className: controlClass,
					onChange: (event) => {
						writeHomeTown(event.target.value);
						setHome(event.target.value);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "No home town"
					}), towns.map((town) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: town,
						children: town
					}, town))]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "-mt-2 text-sm text-muted",
				children: "Shown on a bill, with who represents you. You can also choose it from a town on Legislators."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Bills open on",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: focus,
					className: controlClass,
					onChange: (event) => {
						const next = focusFrom(event.target.value, choices.topics);
						writeFocus(next);
						setFocus(focusValue(next));
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Either chamber, every topic"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("optgroup", {
							label: "A chamber",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "chamber:H",
								children: "The House"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "chamber:S",
								children: "The Senate"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
							label: "A topic",
							children: choices.topics.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: `topic:${topic}`,
								children: topic
							}, topic))
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "-mt-2 text-sm text-muted",
				children: "The Bills item in the menu opens this list. A link someone sent you does not."
			})
		]
	})] });
}
//#endregion
export { SettingsPage as component };
