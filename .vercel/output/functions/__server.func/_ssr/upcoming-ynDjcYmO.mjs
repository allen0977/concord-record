import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as HOUSE_SIGN_IN, o as CITIZENS_TESTIFY, v as SENATE_SIGN_IN } from "./civic-Cg2QFGj-.mjs";
import { C as Offsite, T as PageIntro, Y as sectionClass, c as Route$7, w as OnThisPage } from "./router-BBM4HIiZ.mjs";
import { t as DayStrip } from "./figures-8j4jup7-.mjs";
import { t as AddToCalendar } from "./calendar-BahSQqmt.mjs";
import { t as SessionRow } from "./session-row-Dbo--tU7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/upcoming-ynDjcYmO.js
var import_jsx_runtime = require_jsx_runtime();
function comingDays(hearings, calendar) {
	const days = /* @__PURE__ */ new Map();
	for (const day of hearings) days.set(day.day, {
		day: day.day,
		label: day.label,
		items: day.items.map((item) => ({ speak: item.speak }))
	});
	for (const day of calendar) {
		const existing = days.get(day.day);
		const extra = day.items.map(() => ({ speak: false }));
		if (existing) existing.items.push(...extra);
		else days.set(day.day, {
			day: day.day,
			label: day.label,
			items: extra
		});
	}
	return [...days.values()].sort((a, b) => a.day.localeCompare(b.day));
}
function UpcomingPage() {
	const data = Route$7.useLoaderData();
	const hearingCount = data.days.reduce((sum, day) => sum + day.items.length, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			title: "Where you can still speak.",
			lede: "Bill hearings dated today or later. You do not have to be a lawyer. You do have to be brief. A public hearing is where you testify. An executive session is where the committee votes, and you can watch."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-8 max-w-3xl text-sm text-muted",
			children: [
				"To say you are for it or against it, use the ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
					href: HOUSE_SIGN_IN,
					className: "font-medium text-accent",
					children: "House sign-in form"
				}),
				" or the",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
					href: SENATE_SIGN_IN,
					className: "font-medium text-accent",
					children: "Senate sign-in form"
				}),
				". The form will not open on a bill number. Pick the date, then the bill.",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
					href: CITIZENS_TESTIFY,
					className: "font-medium text-accent",
					children: "Citizens Count explains how a hearing works"
				}),
				"."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OnThisPage, { links: [{
			href: "#hearings",
			label: "Hearings"
		}, {
			href: "#calendar",
			label: "Meeting schedule"
		}] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DayStrip, { days: comingDays(data.days, data.calendar) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "hearings",
			className: "scroll-mt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: sectionClass,
				children: "Hearings"
			}), hearingCount === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 max-w-3xl text-muted",
				children: ["No bill hearing is on the calendar. Concord is quiet, which is not the same as finished.", data.newestHearing ? ` The newest one we have is ${data.newestHearing}.` : ""]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 space-y-8",
				children: data.days.map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-medium",
					children: day.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]",
					children: day.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionRow, { item: {
						billId: item.billId,
						kind: item.note,
						when: item.time,
						place: item.place,
						number: item.number,
						side: item.side,
						title: item.title,
						plain: item.plain,
						topics: item.topics
					} }), item.start ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-4 pb-3 sm:px-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddToCalendar, { event: {
							uid: `hearing-${item.billId}-${item.start}`,
							title: `${item.number} hearing`,
							start: item.start,
							place: item.place,
							description: `${item.note} ${item.title}`
						} })
					}) : null] }, `${item.billId}-${item.time}-${item.note}`))
				})] }, day.day))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "calendar",
			className: "mt-10 scroll-mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: sectionClass,
					children: "Meeting schedule"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-3xl text-sm text-muted",
					children: "Boards, commissions, and councils. You can sit in. You do not testify on a bill."
				}),
				data.calendar.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-muted",
					children: "Nothing else on the schedule from today on."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 space-y-8",
					children: data.calendar.map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-medium",
						children: day.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]",
						children: day.items.map((meeting) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "px-4 py-4 sm:px-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: meeting.time
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-medium",
									children: meeting.title
								}),
								meeting.place ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: meeting.place
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 flex flex-wrap gap-x-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
										href: meeting.officialUrl,
										className: "text-sm font-medium text-accent",
										children: "Official details"
									}), meeting.start ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddToCalendar, { event: {
										uid: `meeting-${meeting.id}-${meeting.start}`,
										title: meeting.title,
										start: meeting.start,
										end: meeting.end,
										place: meeting.place,
										description: "On the General Court meeting schedule."
									} }) : null]
								})
							]
						}, meeting.id))
					})] }, day.day))
				})
			]
		})
	] });
}
//#endregion
export { UpcomingPage as component };
