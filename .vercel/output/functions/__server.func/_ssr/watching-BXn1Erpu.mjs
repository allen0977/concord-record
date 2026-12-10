import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Z as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as SUBSCRIBE } from "./civic-Cg2QFGj-.mjs";
import { C as Offsite, T as PageIntro, U as loadWatched, V as lifeClass, Y as sectionClass, g as BillNumber } from "./router-BBM4HIiZ.mjs";
import { n as readWatch, r as writeWatch, t as moved } from "./watch-DZOYnQQG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/watching-BXn1Erpu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function WatchingPage() {
	const [ready, setReady] = (0, import_react.useState)(false);
	const [marks, setMarks] = (0, import_react.useState)({});
	const [rows, setRows] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		const saved = readWatch();
		setMarks(saved);
		const ids = Object.keys(saved);
		if (!ids.length) {
			setReady(true);
			return;
		}
		loadWatched({ data: ids }).then((found) => {
			setRows(found);
			setReady(true);
		});
	}, []);
	function update(next) {
		writeWatch(next);
		setMarks(next);
		setRows((current) => current.filter((row) => next[row.id]));
	}
	const listed = rows.filter((row) => marks[row.id]);
	const changed = listed.filter((row) => !row.missing && moved(marks[row.id], {
		action: row.action || "",
		plain: row.plain || ""
	}));
	const same = listed.filter((row) => row.missing || !changed.includes(row));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			title: "Bills you're following.",
			lede: "Marked on this device. When the docket moves, it shows up here. No account, and no email."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-6 max-w-3xl text-sm text-muted",
			children: [
				"This is not the General Court's list.",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
					href: SUBSCRIBE,
					className: "font-medium text-accent",
					children: "That one emails you"
				}),
				", and it asks you to sign in over there."
			]
		}),
		!ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted",
			children: "Looking up the ones you marked."
		}) : listed.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "max-w-3xl text-muted",
			children: [
				"None yet. Open a bill and follow it. The list stays in this browser.",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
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
					className: "font-medium text-accent",
					children: "Browse bills"
				}),
				"."
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			changed.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-3xl text-muted",
				children: "Nothing new since you marked them."
			}) : null,
			changed.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: sectionClass,
					children: "Moved"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WatchList, {
					rows: changed,
					marks,
					onCatchUp: (row) => update({
						...marks,
						[row.id]: {
							action: row.action || "",
							plain: row.plain || ""
						}
					}),
					onStop: (id) => {
						const next = { ...marks };
						delete next[id];
						update(next);
					}
				})]
			}) : null,
			same.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: sectionClass,
					children: changed.length ? "Still the same" : "Following"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WatchList, {
					rows: same,
					marks,
					onStop: (id) => {
						const next = { ...marks };
						delete next[id];
						update(next);
					}
				})]
			}) : null
		] })
	] });
}
function WatchList({ rows, marks, onStop, onCatchUp }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-4 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]",
		children: rows.map((row) => {
			const mark = marks[row.id];
			const didMove = !row.missing && mark && moved(mark, {
				action: row.action || "",
				plain: row.plain || ""
			});
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "px-4 py-4 sm:px-5",
				children: [
					row.missing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: "That bill is no longer in this record."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/bill/$billId",
						params: { billId: row.id },
						className: "block hover:text-accent",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillNumber, {
								number: row.number || "",
								label: false,
								className: "font-medium tracking-wide"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-lg leading-snug text-ink",
								children: row.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-ink",
								children: [
									row.life && row.life !== "Still moving" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `font-medium ${lifeClass(row.life)}`,
										children: row.life
									}) : null,
									row.life && row.life !== "Still moving" && row.plain ? " · " : null,
									row.plain
								]
							})
						]
					}),
					didMove ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted",
						children: [
							"New since you marked it",
							row.when ? ` · ${row.when}` : "",
							"."
						]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 flex flex-wrap gap-x-4 text-sm",
						children: [didMove && onCatchUp ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onCatchUp(row),
							className: "font-medium text-accent",
							children: "Caught up"
						}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onStop(row.id),
							className: "font-medium text-accent",
							children: "Stop following"
						})]
					})
				]
			}, row.id);
		})
	});
}
//#endregion
export { WatchingPage as component };
