import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Route } from "./router-BC5nYOER.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/member._personId-CMjyRCW7.js
var import_jsx_runtime = require_jsx_runtime();
function MemberPage() {
	const member = Route.useLoaderData();
	const place = [member.city, member.county].filter(Boolean).join(", ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/members",
				search: { q: "" },
				className: "font-medium text-accent",
				children: "Members"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-3 font-serif text-4xl font-medium tracking-tight",
			children: member.name
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-muted",
			children: [
				member.chamber,
				member.party,
				member.district ? `District ${member.district}` : "",
				place
			].filter(Boolean).join(" · ")
		}),
		member.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "text-sm font-medium text-accent",
				href: `mailto:${member.email}`,
				children: member.email
			})
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-10 font-serif text-2xl font-medium",
			children: "Sponsored bills"
		}),
		member.bills.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-muted",
			children: "No sponsored bills in this session table."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-3 divide-y divide-line rounded-3xl border border-line bg-raised",
			children: member.bills.map((bill) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/bill/$billId",
				params: { billId: bill.id },
				className: "block px-4 py-3 hover:bg-paper",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							bill.number,
							" · ",
							bill.prime ? "Prime sponsor" : "Co-sponsor",
							" · ",
							bill.life
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1",
						children: bill.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: bill.status
					})
				]
			}) }, bill.id))
		})
	] });
}
//#endregion
export { MemberPage as component };
