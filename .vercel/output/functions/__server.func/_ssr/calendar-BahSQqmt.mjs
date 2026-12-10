import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as CalendarMark } from "./router-BBM4HIiZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/calendar-BahSQqmt.js
var import_jsx_runtime = require_jsx_runtime();
function pad(value) {
	return String(value).padStart(2, "0");
}
function parts(iso) {
	const match = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(iso);
	if (!match) return null;
	return {
		year: Number(match[1]),
		month: Number(match[2]),
		day: Number(match[3]),
		hour: match[4] ? Number(match[4]) : 0,
		minute: match[5] ? Number(match[5]) : 0,
		timed: Boolean(match[4]) && !(match[4] === "00" && match[5] === "00")
	};
}
function stamp(iso) {
	const clock = parts(iso);
	if (!clock) return "";
	return `${clock.year}${pad(clock.month)}${pad(clock.day)}T${pad(clock.hour)}${pad(clock.minute)}00`;
}
function dayStamp(iso, plusDays = 0) {
	const clock = parts(iso);
	if (!clock) return "";
	const date = new Date(Date.UTC(clock.year, clock.month - 1, clock.day + plusDays));
	return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}`;
}
function shiftHours(iso, hours) {
	const clock = parts(iso);
	if (!clock) return iso;
	const date = new Date(Date.UTC(clock.year, clock.month - 1, clock.day, clock.hour, clock.minute));
	date.setUTCHours(date.getUTCHours() + hours);
	return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}T${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:00`;
}
function icsText(value) {
	return value.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}
function icsEvent(event) {
	const timed = parts(event.start)?.timed;
	const end = event.end && parts(event.end)?.timed ? event.end : shiftHours(event.start, 1);
	const lines = [
		"BEGIN:VCALENDAR",
		"VERSION:2.0",
		"PRODID:-//Concord Record//EN",
		"BEGIN:VEVENT",
		`UID:${icsText(event.uid)}@concordrecord`,
		`DTSTAMP:${(/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z")}`,
		timed ? `DTSTART;TZID=America/New_York:${stamp(event.start)}` : `DTSTART;VALUE=DATE:${dayStamp(event.start)}`,
		timed ? `DTEND;TZID=America/New_York:${stamp(end)}` : `DTEND;VALUE=DATE:${dayStamp(event.start, 1)}`,
		`SUMMARY:${icsText(event.title)}`
	];
	if (event.place) lines.push(`LOCATION:${icsText(event.place)}`);
	if (event.description) lines.push(`DESCRIPTION:${icsText(event.description)}`);
	lines.push("END:VEVENT", "END:VCALENDAR");
	return `${lines.join("\r\n")}\r\n`;
}
function filename(title) {
	return `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "concord-record"}.ics`;
}
function AddToCalendar({ event }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: "inline-flex items-center gap-1.5 text-sm font-medium text-accent",
		"aria-label": `Add ${event.title} to calendar`,
		onClick: () => {
			const blob = new Blob([icsEvent(event)], { type: "text/calendar;charset=utf-8" });
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = filename(event.title);
			link.click();
			URL.revokeObjectURL(url);
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarMark, {}), "Add to calendar"]
	});
}
//#endregion
export { AddToCalendar as t };
