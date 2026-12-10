import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Offsite, T as PageIntro, Y as sectionClass, u as Route$9, w as OnThisPage } from "./router-BBM4HIiZ.mjs";
import { t as AddToCalendar } from "./calendar-BahSQqmt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/schedule-DYAm3w32.js
var import_jsx_runtime = require_jsx_runtime();
function SchedulePage() {
	const data = Route$9.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			kicker: "Meeting schedule",
			title: "The short official calendar.",
			lede: "The House and Senate call this the meeting schedule. Most of it is a board, a commission, or a council. Useful, and rarely the reason you came."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OnThisPage, { links: [{
			href: "#upcoming",
			label: "Upcoming"
		}, {
			href: "#past",
			label: "Already past"
		}] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MeetingList, {
			id: "upcoming",
			title: "Upcoming",
			meetings: data.upcoming,
			empty: "Nothing on the schedule from today on.",
			calendar: true
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MeetingList, {
				id: "past",
				title: "Already published, now past",
				meetings: data.earlier,
				empty: "Nothing earlier was in the last reading."
			})
		})
	] });
}
function MeetingList({ id, title, meetings, empty, calendar = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id,
		className: "scroll-mt-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: sectionClass,
			children: title
		}), meetings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-muted",
			children: empty
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]",
			children: meetings.map((meeting) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "px-4 py-4 sm:px-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							meeting.kind,
							meeting.cancelled ? " · Cancelled" : "",
							" · ",
							meeting.when
						]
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
						}), calendar && !meeting.cancelled && meeting.start ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddToCalendar, { event: {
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
		})]
	});
}
//#endregion
export { SchedulePage as component };
