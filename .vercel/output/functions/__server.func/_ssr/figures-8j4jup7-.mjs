import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Y as sectionClass } from "./router-BBM4HIiZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/figures-8j4jup7-.js
var import_jsx_runtime = require_jsx_runtime();
var RING = 2 * Math.PI * 40;
var billSearch = {
	q: "",
	topic: "",
	chamber: "",
	status: "",
	committee: "",
	sort: "recent",
	page: 1
};
function SessionRing({ year, law, moving, waiting, ended }) {
	const parts = [
		{
			label: "Became law",
			count: law,
			stroke: "var(--color-law)",
			moving: "law"
		},
		{
			label: "Still moving",
			count: moving,
			stroke: "var(--color-accent)",
			moving: "live"
		},
		{
			label: "Waiting",
			count: waiting,
			stroke: "var(--color-faint)",
			moving: "waiting"
		},
		{
			label: "Ended",
			count: ended,
			stroke: "var(--color-ended)",
			moving: "ended"
		}
	].filter((part) => part.count > 0);
	const total = parts.reduce((sum, part) => sum + part.count, 0);
	if (!total) return null;
	const lawShare = Math.round(law / total * 100);
	let cursor = 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "session",
		className: "mt-10 flex scroll-mt-6 flex-col gap-6 sm:flex-row sm:items-center sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
			className: sectionClass,
			children: [
				"The ",
				year,
				" session, so far"
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-3 space-y-1 text-sm",
			children: parts.map((part) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/bills",
				search: {
					...billSearch,
					year: String(year),
					moving: part.moving
				},
				className: "inline-flex items-baseline gap-2 hover:text-accent",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": true,
						className: "inline-block h-2.5 w-2.5 rounded-full",
						style: { background: part.stroke }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular-nums",
						children: part.count.toLocaleString("en-US")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part.label })
				]
			}) }, part.label))
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 100 100",
			className: "h-36 w-36 shrink-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("title", { children: [lawShare, " percent became law"] }),
				parts.map((part) => {
					const length = part.count / total * RING;
					const dash = `${Math.max(length - (length > 4 ? 1.5 : 0), 0)} ${RING}`;
					const offset = -cursor;
					cursor += length;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `/bills?year=${year}&moving=${part.moving}`,
						"aria-label": `${part.count} ${part.label}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "50",
							cy: "50",
							r: "40",
							fill: "none",
							stroke: part.stroke,
							strokeWidth: "12",
							strokeDasharray: dash,
							strokeDashoffset: offset,
							transform: "rotate(-90 50 50)",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("title", { children: [
								part.count,
								" ",
								part.label
							] })
						})
					}, part.label);
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
					x: "50",
					y: "48",
					textAnchor: "middle",
					fill: "var(--color-ink)",
					style: {
						fontFamily: "Georgia, serif",
						fontSize: "16px"
					},
					children: [lawShare, "%"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "50",
					y: "60",
					textAnchor: "middle",
					fill: "var(--color-muted)",
					style: { fontSize: "7px" },
					children: "became law"
				})
			]
		})]
	});
}
function barName(part) {
	return `${part.count} ${part.label}`;
}
function ShareBar({ parts, caption, allowSingle = false }) {
	const shown = parts.filter((part) => part.count > 0);
	const total = shown.reduce((sum, part) => sum + part.count, 0);
	if (!total || shown.length < (allowSingle ? 1 : 2)) return null;
	const weights = shown.map((part) => Math.max(part.count / total, .025));
	const weightTotal = weights.reduce((sum, weight) => sum + weight, 0);
	const label = shown.map((part) => barName(part)).join(", ");
	const interactive = shown.some((part) => part.href || part.onSelect);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "mt-4 max-w-xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-3 gap-1",
				role: interactive ? void 0 : "img",
				"aria-label": interactive ? void 0 : label,
				children: shown.map((part, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarSegment, {
					part,
					width: `${weights[index] / weightTotal * 100}%`
				}, part.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: shown.map((part) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarLegend, { part }, part.label))
			}),
			caption ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: caption
			}) : null
		]
	});
}
function BarSegment({ part, width }) {
	const style = {
		width,
		...part.style
	};
	const className = `relative block h-3 rounded-full ${part.className} before:absolute before:-inset-y-3 before:inset-x-0`;
	if (part.href) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: part.href,
		"aria-label": barName(part),
		"aria-current": part.current ? "true" : void 0,
		className,
		style
	});
	if (part.onSelect) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": barName(part),
		"aria-pressed": part.current || void 0,
		onClick: part.onSelect,
		className,
		style
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className,
		style
	});
}
function BarLegend({ part }) {
	const body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": true,
			className: `inline-block h-2.5 w-2.5 rounded-full ${part.className}`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "tabular-nums text-ink",
			children: part.count
		}),
		part.label
	] });
	const className = `mr-3 inline-flex items-baseline gap-1.5 ${part.href || part.onSelect ? "hover:text-accent" : ""} ${part.current ? "underline decoration-2 underline-offset-4" : ""}`;
	if (part.href) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: part.href,
		"aria-current": part.current ? "true" : void 0,
		className,
		children: body
	});
	if (part.onSelect) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-pressed": part.current || void 0,
		onClick: part.onSelect,
		className,
		children: body
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className,
		children: body
	});
}
function WeekFigure({ signed, stopped, moved }) {
	if (signed + stopped + moved === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "mt-8 flex flex-wrap gap-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-serif text-5xl font-medium text-law tabular-nums",
				children: signed
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 max-w-40 text-sm text-muted",
				children: "Signed"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-serif text-5xl font-medium text-ended tabular-nums",
				children: stopped
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 max-w-40 text-sm text-muted",
				children: "Vetoed or ended"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-serif text-5xl font-medium tabular-nums",
				children: moved
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 max-w-40 text-sm text-muted",
				children: "Still in motion"
			})] })
		]
	});
}
function DayStrip({ days }) {
	const cells = days.slice(0, 8).map((day) => {
		const speak = day.items.some((item) => item.speak);
		const watch = day.items.some((item) => !item.speak);
		const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(day.day);
		const month = match ? [
			"Jan",
			"Feb",
			"Mar",
			"Apr",
			"May",
			"Jun",
			"Jul",
			"Aug",
			"Sep",
			"Oct",
			"Nov",
			"Dec"
		][Number(match[2]) - 1] : "";
		const date = match ? String(Number(match[3])) : "";
		return {
			day: day.day,
			name: day.label.split(",")[0] ?? day.label,
			date: month ? `${month} ${date}` : day.day,
			speak,
			watch
		};
	});
	if (!cells.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "mt-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "grid max-w-3xl grid-cols-4 gap-2 sm:grid-cols-8",
			children: cells.map((cell) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs text-muted",
						children: cell.name.slice(0, 3)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `mt-1 block h-8 rounded-md border ${cell.speak ? "border-ink bg-ink" : "border-ink/40 bg-chip"}` }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: cell.speak ? "Hearing you can speak at." : "Board or commission."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-xs text-muted tabular-nums",
						children: cell.date
					})
				]
			}, cell.day))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted",
			children: "A solid mark is a hearing you can speak at, and a pale mark is a board or a commission you can only sit in on."
		})]
	});
}
//#endregion
export { WeekFigure as i, SessionRing as n, ShareBar as r, DayStrip as t };
