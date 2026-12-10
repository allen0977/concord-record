import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as stringifySearch } from "./session-CQjkjCdw.mjs";
import { C as Offsite, M as SideMark, P as StaffLine, S as MailLink, Y as sectionClass, k as PhoneLink, r as Route$1, w as OnThisPage, y as CopyLink } from "./router-BBM4HIiZ.mjs";
import { r as ShareBar } from "./figures-8j4jup7-.mjs";
import { t as MemberVotes } from "./votes-CJObzNtj.mjs";
import { t as JsonLd } from "./json-ld-N4HxH_XA.mjs";
import { t as BillList } from "./bill-row-BARPKejt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/member._personId-DCmEcTNi.js
var import_jsx_runtime = require_jsx_runtime();
var LIFE = [
	{
		key: "law",
		life: "Became law",
		label: "became law",
		className: "bg-law"
	},
	{
		key: "live",
		life: "Still moving",
		label: "still moving",
		className: "bg-accent"
	},
	{
		key: "waiting",
		life: "Waiting",
		label: "waiting",
		className: "bg-faint"
	},
	{
		key: "ended",
		life: "Ended",
		label: "ended",
		className: "bg-ended"
	}
];
function lifeKey(life) {
	return LIFE.find((part) => part.life === life)?.key ?? "";
}
function MemberPage() {
	const member = Route$1.useLoaderData();
	const { life } = Route$1.useSearch();
	const bills = life ? member.bills.filter((bill) => lifeKey(bill.life) === life) : member.bills;
	const place = [member.city, member.county].filter(Boolean).join(", ");
	const seat = [member.district ? `District ${member.district}` : "", place].filter(Boolean).join(" · ");
	const hasContact = Boolean(member.phone || member.email || member.staff);
	const officialPage = member.chamber === "Senate" && member.district ? `https://gc.nh.gov/senate/members/webpages/district${member.district.padStart(2, "0")}.aspx` : member.chamber === "House" ? `https://gc.nh.gov/house/members/member.aspx?pid=${member.id}` : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JsonLd, { data: {
			"@context": "https://schema.org",
			"@type": "Person",
			name: member.name,
			jobTitle: member.chamber === "Senate" ? "New Hampshire State Senator" : "New Hampshire State Representative"
		} }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "lead rounded-md border-2 border-ink px-4 py-5 shadow-[0_1px_2px_rgba(28,25,22,0.06)] sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "flex flex-wrap items-center gap-x-3 gap-y-2 font-serif text-4xl font-medium tracking-tight",
						children: [member.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideMark, {
							side: member.partyCode,
							large: true
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shrink-0 text-right",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-2xl text-muted",
								children: member.chamber
							}),
							member.seat ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								children: ["Seat ", member.seat]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyLink, {})
							})
						]
					})]
				}),
				seat ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-muted",
					children: seat
				}) : null,
				officialPage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm font-medium",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
						href: officialPage,
						className: "text-accent",
						children: "Official page"
					})
				}) : null,
				hasContact ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-col gap-2 border-t border-line pt-4",
					children: [member.phone || member.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6",
						children: [member.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneLink, {
							phone: member.phone,
							className: "text-sm font-medium text-accent"
						}) : null, member.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailLink, {
							email: member.email,
							className: "text-sm font-medium text-accent"
						}) : null]
					}) : null, member.staff ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffLine, { name: member.staff }) : null]
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OnThisPage, { links: [
			...member.committees.length ? [{
				href: "#committees",
				label: "Committees"
			}] : [],
			...member.votes.length ? [{
				href: "#how-they-voted",
				label: "How they voted"
			}] : [],
			{
				href: "#sponsored-bills",
				label: "Sponsored bills"
			}
		] }),
		member.committees.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "committees",
			className: "mt-10 scroll-mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: sectionClass,
					children: "Committees"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-3xl text-sm text-muted",
					children: "Where they sit. The phone is the committee's, not theirs."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]",
					children: member.committees.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3",
						children: [post.code ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/committee/$code",
							params: { code: post.code },
							className: "font-medium text-accent",
							children: post.name
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: post.name
						}), post.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneLink, {
							phone: post.phone,
							className: "text-sm font-medium text-accent"
						}) : null]
					}, `${post.name}-${post.code}`))
				})
			]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemberVotes, { votes: member.votes }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
			id: "sponsored-bills",
			className: `mt-10 scroll-mt-6 ${sectionClass}`,
			children: ["Sponsored bills", member.bills.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "ml-2 text-lg text-muted tabular-nums",
				children: life ? bills.length : member.bills.length
			}) : null]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareBar, {
			caption: "Bills with their name on them, including the ones they only co-sponsored.",
			parts: LIFE.map((part) => ({
				label: part.label,
				count: member.bills.filter((bill) => bill.life === part.life).length,
				className: part.className,
				href: `/member/${member.id}${stringifySearch({ life: life === part.key ? "" : part.key })}`,
				current: life === part.key
			}))
		}),
		member.bills.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-muted",
			children: "No bills sponsored this session."
		}) : bills.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-muted",
			children: "None of their bills are in that slice."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillList, {
				bills,
				roleFor: (bill) => bill.prime ? "Prime sponsor" : "Co-sponsor"
			})
		})
	] });
}
//#endregion
export { MemberPage as component };
