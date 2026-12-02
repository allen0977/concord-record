import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Route$3, f as controlClass, u as PageIntro } from "./router-BC5nYOER.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/members-BlZ8EPpC.js
var import_jsx_runtime = require_jsx_runtime();
function MembersPage() {
	const search = Route$3.useSearch();
	const data = Route$3.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			kicker: "Members",
			title: "Who filed it.",
			lede: "The current House and Senate roster, joined to the bills they sponsored. Search a name, town, or county."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			action: "/members",
			method: "get",
			className: "flex flex-col gap-2 rounded-3xl border border-line bg-raised p-4 sm:flex-row",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "sr-only",
					htmlFor: "member-q",
					children: "Search members"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "member-q",
					name: "q",
					defaultValue: search.q,
					placeholder: "Name, town, or county",
					className: controlClass
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "inline-flex h-11 items-center justify-center rounded-lg bg-accent px-5 font-medium text-accent-fg",
					children: "Search"
				})
			]
		}, search.q),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-4 text-sm text-muted",
			children: [
				data.total.toLocaleString(),
				" members",
				data.total > data.items.length ? `, showing the first ${data.items.length}` : "",
				"."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-3 divide-y divide-line rounded-3xl border border-line bg-raised",
			children: data.items.map((member) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/member/$personId",
				params: { personId: member.id },
				className: "flex items-baseline justify-between gap-3 px-4 py-3 hover:bg-paper",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium",
					children: member.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-1 block text-sm text-muted",
					children: [
						member.chamber,
						member.party,
						member.county,
						member.district ? `District ${member.district}` : ""
					].filter(Boolean).join(" · ")
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm tabular-nums text-muted",
					children: member.billCount
				})]
			}) }, member.id))
		})
	] });
}
//#endregion
export { MembersPage as component };
