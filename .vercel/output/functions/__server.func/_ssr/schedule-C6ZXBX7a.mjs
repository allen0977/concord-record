import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Route$2, u as PageIntro } from "./router-BC5nYOER.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/schedule-C6ZXBX7a.js
var import_jsx_runtime = require_jsx_runtime();
function SchedulePage() {
	const data = Route$2.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			kicker: "Schedule",
			title: "The published calendar, with the room still attached.",
			lede: "House and Senate calendars only keep a short window, and right now that window is mostly statutory commissions rather than standing-committee bill hearings. Rooms and buildings are saved with each entry. Older bill hearings live in the hearing archive."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MeetingList, {
			title: "Upcoming",
			meetings: data.upcoming,
			empty: "Nothing dated today or later in the published window."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MeetingList, {
				title: "Already published, now past",
				meetings: data.earlier,
				empty: "No earlier entries were in this snapshot."
			})
		})
	] });
}
function MeetingList({ title, meetings, empty }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "font-serif text-2xl font-medium tracking-tight",
		children: title
	}), meetings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-3 text-muted",
		children: empty
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-4 divide-y divide-line rounded-3xl border border-line bg-raised",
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
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: meeting.officialUrl,
					className: "mt-2 inline-flex text-sm font-medium text-accent",
					target: "_blank",
					rel: "noreferrer",
					children: "Official details"
				})
			]
		}, meeting.id))
	})] });
}
//#endregion
export { SchedulePage as component };
