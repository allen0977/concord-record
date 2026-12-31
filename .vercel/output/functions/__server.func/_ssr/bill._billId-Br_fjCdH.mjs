import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Z as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as keptSession } from "./session-CQjkjCdw.mjs";
import { a as CHAPTERED, d as HOUSE_SIGN_IN, o as CITIZENS_TESTIFY, v as SENATE_SIGN_IN, x as VOTING_RECORDS } from "./civic-Cg2QFGj-.mjs";
import { o as formatWhen } from "./format-C4LcOBz2.mjs";
import { C as Offsite, M as SideMark, P as StaffLine, R as chipClass, S as MailLink, V as lifeClass, Y as sectionClass, a as Route$3, g as BillNumber, k as PhoneLink, v as ChamberWord, w as OnThisPage, y as CopyLink } from "./router-C4P5IQbe.mjs";
import { n as NamedVotes } from "./votes-DHjPo71j.mjs";
import { n as YourTown } from "./your-town-h2awJClQ.mjs";
import { t as AddToCalendar } from "./calendar-BahSQqmt.mjs";
import { t as WatchBill } from "./watch-DqJSstCD.mjs";
import { t as JsonLd } from "./json-ld-N4HxH_XA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bill._billId-Br_fjCdH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function billPath(entries) {
	const steps = [];
	for (const entry of [...entries].reverse()) {
		if (!entry.reading) continue;
		steps.push({
			side: sideOf(entry.body, entry.reading),
			when: entry.when,
			label: entry.reading
		});
	}
	return steps;
}
function sideOf(body, reading) {
	const low = reading.toLowerCase();
	if (/governor|enrolled|conference|both chambers/.test(low)) return "center";
	if (body === "Senate") return "senate";
	if (body === "House") return "house";
	return "center";
}
function BillPath({ entries }) {
	const steps = billPath(entries);
	if (steps.length < 2) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "path",
		className: "mt-10 scroll-mt-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: sectionClass,
				children: "The path"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-3xl text-sm text-muted",
				children: "A square is the House, on the left. A triangle is the Senate, on the right. A circle is both, or the Governor. Time runs down."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "relative mx-auto mt-6 max-w-3xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": true,
					className: "absolute top-1 bottom-1 left-3 w-px -translate-x-1/2 bg-ink sm:left-1/2"
				}), steps.map((step, index) => {
					const last = index === steps.length - 1;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "relative pb-6 pl-10 sm:pl-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PathMark, {
							side: step.side,
							filled: last,
							raised: step.side === "center"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: step.side === "senate" ? "sm:ml-[50%] sm:pl-6" : step.side === "house" ? "sm:w-1/2 sm:pr-6 sm:text-right" : "sm:px-16 sm:pt-5 sm:text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium tracking-wide text-muted uppercase",
								children: step.when || "Undated"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm leading-snug",
								children: step.label
							})]
						})]
					}, `${step.when}-${index}`);
				})]
			})
		]
	});
}
function PathMark({ side, filled, raised }) {
	const fill = filled ? "var(--color-ink)" : "var(--color-paper)";
	const stroke = "var(--color-ink)";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 12 12",
		"aria-hidden": true,
		className: `absolute top-1 left-3 h-2.5 w-2.5 -translate-x-1/2 sm:left-1/2 ${raised ? "sm:top-0" : ""}`,
		children: [
			side === "house" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "1.25",
				y: "1.25",
				width: "9.5",
				height: "9.5",
				fill,
				stroke,
				strokeWidth: "1.4"
			}) : null,
			side === "senate" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
				points: "6,1.2 11,10.8 1,10.8",
				fill,
				stroke,
				strokeWidth: "1.4",
				strokeLinejoin: "round"
			}) : null,
			side === "center" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "6",
				cy: "6",
				r: "4.4",
				fill,
				stroke,
				strokeWidth: "1.4"
			}) : null
		]
	});
}
/** Short codes that actually show up in General Court docket lines, longest first. */
var CODES = [
	{
		id: "ot3",
		label: "OT3rdg",
		title: "Ordered to third reading",
		plain: "Sent to the last vote in that chamber. Passage there sends the bill on.",
		re: /\bOT3rdg\b/gi
	},
	{
		id: "flam",
		label: "FLAM",
		title: "Floor amendment",
		plain: "A change offered during the chamber debate, not in committee.",
		re: /\bFLAM\b/g
	},
	{
		id: "ma",
		label: "MA",
		title: "Motion adopted",
		plain: "The vote passed. Whatever action is named on that line is what the chamber did.",
		re: /\bMA\b/g
	},
	{
		id: "mf",
		label: "MF",
		title: "Motion failed",
		plain: "The vote lost. The action named on that line did not happen.",
		re: /\bMF\b/g
	},
	{
		id: "vv",
		label: "VV",
		title: "Voice vote",
		plain: "Members called out aye or no. Individual votes were not recorded.",
		re: /\bVV\b/g
	},
	{
		id: "dv",
		label: "DV",
		title: "Division vote",
		plain: "Members stood or were counted. The count is recorded, not each name.",
		re: /\bDV\b/g
	},
	{
		id: "rc",
		label: "RC",
		title: "Roll call, or the regular calendar",
		plain: "If a count follows, such as RC 191–155, each member’s vote was recorded. Beside a committee vote, such as Vote 18–0; RC, it means the regular calendar rather than the consent list.",
		re: /\bRC\b/g
	},
	{
		id: "aa",
		label: "AA",
		title: "Amendment adopted",
		plain: "The chamber agreed to that change in the bill.",
		re: /\bAA\b/g
	},
	{
		id: "af",
		label: "AF",
		title: "Amendment failed",
		plain: "The chamber rejected that change. The bill text stayed as it was.",
		re: /\bAF\b/g
	},
	{
		id: "cc",
		label: "CC",
		title: "Consent calendar",
		plain: "A list of bills expected to pass without debate. A committee note of CC means they placed it on that list.",
		re: /\bCC\b/g
	},
	{
		id: "nt",
		label: "NT",
		title: "New title",
		plain: "The amendment changed the bill’s title, usually because the subject changed.",
		re: /\bNT\b/g
	},
	{
		id: "hj",
		label: "HJ",
		title: "House Journal",
		plain: "The official written record of a House session day. The number is the journal, and P. is the page.",
		re: /\bHJ\b/g
	},
	{
		id: "sj",
		label: "SJ",
		title: "Senate Journal",
		plain: "The official written record of a Senate session day. The number is the journal.",
		re: /\bSJ\b/g
	},
	{
		id: "hc",
		label: "HC",
		title: "House Calendar",
		plain: "The House notice of upcoming bills and committee reports. The number is the issue.",
		re: /\bHC\b/g
	},
	{
		id: "sc",
		label: "SC",
		title: "Senate Calendar",
		plain: "The Senate notice of upcoming bills and committee reports. The number is the issue.",
		re: /\bSC\b/g
	},
	{
		id: "page",
		label: "P.",
		title: "Page",
		plain: "The page in the journal or calendar just named.",
		re: /\bP\./g
	},
	{
		id: "lob",
		label: "LOB",
		title: "Legislative Office Building",
		plain: "The usual building for House committee rooms, at 33 North State Street. It was closed for renovation during this session.",
		re: /\bLOB\b/g
	},
	{
		id: "gp",
		label: "GP",
		title: "Granite Place",
		plain: "1 Granite Place in Concord. House committees are meeting there while the Legislative Office Building is closed. The number after GP is the room.",
		re: /\bGP\b/g
	},
	{
		id: "sh",
		label: "SH",
		title: "State House",
		plain: "The State House on Main Street. Senate committees are meeting there this session.",
		re: /\bSH\b/g
	},
	{
		id: "sl",
		label: "SL",
		title: "State Library",
		plain: "The State Library, across from the State House. Some hearings use its Map Room.",
		re: /\bSL\b/g
	},
	{
		id: "eff",
		label: "eff.",
		title: "Effective",
		plain: "The date the new law takes effect, if the bill is signed or otherwise becomes law.",
		re: /\beff\.?(?![a-z])/gi
	},
	{
		id: "fn",
		label: "FN",
		title: "Fiscal note",
		plain: "A bill marked FN has an official estimate of what it would cost or save.",
		re: /\bFN\b/g
	}
];
var PHRASES = [
	{
		id: "killed",
		label: "Bill killed",
		plain: "The chamber’s vote ended the bill.",
		test: (text) => text.includes("bill killed")
	},
	{
		id: "itl",
		label: "Inexpedient to legislate",
		plain: "A recommendation or vote to kill the bill. It does not mean the idea was studied and rejected forever. It means this bill stops.",
		test: (text) => text.includes("inexpedient to legislate")
	},
	{
		id: "otp",
		label: "Ought to pass",
		plain: "A recommendation or vote that the bill should pass. “With amendment” means pass it only with that change.",
		test: (text) => text.includes("ought to pass")
	},
	{
		id: "table",
		label: "Laid on the table",
		plain: "Set aside. It can be taken up again. If the session ends while it is still on the table, it dies.",
		test: (text) => /laid on (the )?table|lay (on )?(the )?table|on table/.test(text)
	},
	{
		id: "interim",
		label: "Interim study",
		plain: "Held for study instead of a pass or kill vote. The committee may later say whether a future bill is worth filing.",
		test: (text) => text.includes("interim study")
	},
	{
		id: "nonconcur",
		label: "Nonconcur",
		plain: "This chamber rejected the other chamber’s changes. A conference committee is the usual next try at a compromise.",
		test: (text) => text.includes("nonconcur")
	},
	{
		id: "concur",
		label: "Concur",
		plain: "This chamber accepted the other chamber’s changes. The bill then has one agreed text.",
		test: (text) => /(?<!non)concur/.test(text)
	},
	{
		id: "enrolled",
		label: "Enrolled",
		plain: "Both chambers passed the same text. The bill is checked for errors and sent on toward the governor.",
		test: (text) => text.includes("enrolled")
	},
	{
		id: "executive",
		label: "Executive session",
		plain: "The committee meets to vote on its recommendation. People may watch. It is not the public hearing.",
		test: (text) => text.includes("executive session")
	},
	{
		id: "conference",
		label: "Committee of conference",
		plain: "House and Senate members meet to write one compromise after the chambers passed different versions.",
		test: (text) => text.includes("conference")
	}
];
function splitOfficial(text) {
	const hits = [];
	for (const code of CODES) {
		const re = new RegExp(code.re.source, code.re.flags.includes("g") ? code.re.flags : `${code.re.flags}g`);
		for (const match of text.matchAll(re)) {
			if (match.index == null) continue;
			hits.push({
				start: match.index,
				end: match.index + match[0].length,
				code
			});
		}
	}
	hits.sort((a, b) => a.start - b.start || b.end - a.end);
	const parts = [];
	let cursor = 0;
	for (const hit of hits) {
		if (hit.start < cursor) continue;
		if (hit.start > cursor) parts.push({
			kind: "text",
			value: text.slice(cursor, hit.start)
		});
		parts.push({
			kind: "code",
			value: text.slice(hit.start, hit.end),
			code: hit.code
		});
		cursor = hit.end;
	}
	if (cursor < text.length) parts.push({
		kind: "text",
		value: text.slice(cursor)
	});
	return parts;
}
function keyFor(texts) {
	const blob = texts.join("\n").toLowerCase();
	const phrases = PHRASES.filter((phrase) => phrase.test(blob));
	const codes = [];
	const seen = /* @__PURE__ */ new Set();
	for (const part of texts.flatMap(splitOfficial)) {
		if (part.kind !== "code" || seen.has(part.code.id)) continue;
		seen.add(part.code.id);
		codes.push(part.code);
	}
	codes.sort((a, b) => CODES.findIndex((code) => code.id === a.id) - CODES.findIndex((code) => code.id === b.id));
	return {
		phrases,
		codes
	};
}
function BillPage() {
	const bill = Route$3.useLoaderData();
	const path = billPath(bill.docket);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JsonLd, { data: {
			"@context": "https://schema.org",
			"@type": "Legislation",
			legislationIdentifier: bill.number,
			name: bill.title,
			abstract: bill.plain,
			legislationJurisdiction: "US-NH",
			isPartOf: `New Hampshire General Court, ${bill.year}`
		} }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "lead rounded-md border-2 border-ink px-4 py-5 shadow-[0_1px_2px_rgba(28,25,22,0.06)] sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							bill.year,
							" session · LSR ",
							bill.lsrNo || bill.lsr
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyLink, {})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "flex flex-wrap items-center gap-x-3 gap-y-2 font-serif text-4xl font-medium tracking-tight",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillNumber, {
							number: bill.number,
							label: false
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideMark, {
							side: bill.side,
							large: true
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChamberWord, {
						number: bill.number,
						className: "text-2xl text-muted"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-3xl text-xl leading-snug text-ink",
					children: bill.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-3xl text-lg font-medium leading-snug",
					children: bill.plain
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: lifeClass(bill.life),
						children: bill.life
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-muted",
						children: [" · ", bill.status]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WatchBill, {
					id: bill.id,
					action: bill.action,
					plain: bill.plain
				}),
				bill.topics.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 flex flex-wrap gap-2",
					children: bill.topics.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/bills",
						search: {
							q: "",
							topic,
							chamber: "",
							status: "",
							year: "current",
							committee: "",
							moving: "moving",
							sort: "recent",
							page: 1
						},
						className: `inline-flex hover:bg-accent hover:text-accent-fg ${chipClass}`,
						children: topic
					}) }, topic))
				}) : null,
				bill.houseCommittee || bill.senateCommittee || bill.chapter || bill.nextHearing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-line pt-4 sm:grid-cols-2",
					children: [
						bill.houseCommittee ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
							label: "House committee",
							value: bill.houseCommittee,
							code: bill.houseCommitteeCode
						}) : null,
						bill.senateCommittee ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
							label: "Senate committee",
							value: bill.senateCommittee,
							code: bill.senateCommitteeCode
						}) : null,
						bill.chapter ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
							label: "Chapter",
							value: bill.chapter
						}) : null,
						bill.nextHearing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
							label: bill.hearingLabel,
							value: `${bill.nextHearing}${bill.nextPlace ? ` · ${bill.nextPlace}` : ""}`
						}) : null
					]
				}) : null,
				bill.nextHearingAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddToCalendar, { event: {
						uid: `bill-${bill.id}-${bill.nextHearingAt}`,
						title: `${bill.number} hearing`,
						start: bill.nextHearingAt,
						place: bill.nextPlace,
						description: bill.title
					} })
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-4 text-sm font-medium",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
							href: bill.officialUrl,
							className: "text-accent",
							children: "Official bill status"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
							href: VOTING_RECORDS,
							className: "text-accent",
							children: "Voting records"
						}),
						bill.life === "Became law" || bill.life === "Ended" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
							href: bill.citizensUrl,
							className: "text-accent",
							children: "Citizens Count"
						}) : null,
						bill.life === "Became law" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
							href: CHAPTERED,
							className: "text-accent",
							children: "Chaptered text"
						}) : null
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OnThisPage, { links: [
			{
				href: "#text",
				label: "The text"
			},
			...bill.life === "Became law" || bill.life === "Ended" ? [] : [{
				href: "#weigh-in",
				label: "Weigh in"
			}],
			...bill.fiscal ? [{
				href: "#estimate",
				label: "The estimate"
			}] : [],
			...bill.statutes.shown.length ? [{
				href: "#statutes",
				label: "Statutes cited"
			}] : [],
			{
				href: "#sponsors",
				label: "Sponsors"
			},
			{
				href: "#hearings",
				label: "Hearings"
			},
			...bill.namedVotes.length || bill.rollCalls.length ? [{
				href: "#how-they-voted",
				label: "How they voted"
			}] : [],
			...path.length >= 2 ? [{
				href: "#path",
				label: "The path"
			}] : [],
			...bill.docket.length ? [{
				href: "#docket",
				label: "Docket"
			}] : []
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YourTown, { votes: bill.namedVotes }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "text",
			className: "mt-8 max-w-3xl scroll-mt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: sectionClass,
				children: "The text"
			}), bill.text ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted",
					children: [
						bill.text.draft,
						" ",
						bill.text.fetchedAt ? `Taken ${formatWhen(bill.text.fetchedAt.slice(0, 10))}. ` : "",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
							href: bill.text.url,
							className: "font-medium text-accent",
							children: "Official copy"
						}),
						"."
					]
				}),
				bill.text.effect === "several" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "More than one date. They are in the wording."
				}) : bill.text.effect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm",
					children: bill.text.effect
				}) : null,
				bill.text.clipped ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "This record stops after the first part. The official copy has the rest."
				}) : null,
				bill.text.prior ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
					className: "mt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
						className: "cursor-pointer text-sm font-medium",
						children: bill.text.prior.at ? `This replaced the draft from ${formatWhen(bill.text.prior.at.slice(0, 10))}.` : "This replaced the earlier draft."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
						className: "mt-3 max-h-64 overflow-y-auto rounded-md border border-line bg-paper p-4 font-serif whitespace-pre-wrap text-sm leading-relaxed text-muted",
						children: bill.text.prior.text
					})]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
					className: "mt-4 max-h-[32rem] overflow-y-auto rounded-md border border-line bg-field p-4 font-serif whitespace-pre-wrap text-sm leading-relaxed text-ink shadow-[inset_0_1px_3px_rgba(28,25,22,0.05)]",
					children: bill.text.text
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-muted",
				children: [
					keptSession(bill.year) ? "The wording is not in this reading yet." : "This record keeps the wording from 2026 on. Earlier sessions are still on the state's page.",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
						href: bill.officialUrl,
						className: "font-medium text-accent",
						children: "Official bill status"
					}),
					"."
				]
			})]
		}),
		bill.fiscal ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "estimate",
			className: "mt-8 max-w-3xl scroll-mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: sectionClass,
					children: "The state's estimate"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted",
					children: [
						bill.fiscal.version ? `The Legislative Budget Assistant wrote this for the bill ${bill.fiscal.version}.` : "The Legislative Budget Assistant wrote this. The note does not say which version.",
						" ",
						"A cost is not a check. A later amendment can change the number."
					]
				}),
				bill.fiscal.unfunded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm",
					children: "This bill does not provide funding."
				}) : null,
				bill.fiscal.none ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm",
					children: "The note says this bill has no fiscal impact."
				}) : null,
				bill.fiscal.lines.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]",
					children: bill.fiscal.lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-1 px-4 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
							className: "text-sm text-muted",
							children: [
								line.who,
								" ",
								line.kind.toLowerCase()
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: line.value })]
					}, `${line.who}-${line.kind}`))
				}) : bill.fiscal.none ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "The table did not read cleanly. It is in the wording."
				})
			]
		}) : null,
		bill.statutes.shown.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "statutes",
			className: "mt-8 max-w-3xl scroll-mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: sectionClass,
					children: "Statutes cited"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "Named in this bill. The chapter opens on the state's site."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]",
					children: bill.statutes.shown.map((statute) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							statute.url ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Offsite, {
								href: statute.url,
								className: "font-medium text-accent",
								children: ["RSA ", statute.chapter]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-medium",
								children: ["RSA ", statute.chapter]
							}),
							statute.sections.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted",
								children: [":", statute.sections.join(", :")]
							}) : null,
							statute.name ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-sm font-normal text-muted",
								children: statute.name
							}) : null
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/statute/$chapter",
							params: { chapter: statute.chapter },
							className: "text-sm font-medium text-accent",
							children: statute.others === 0 ? "Only this bill" : `${statute.others} other ${statute.others === 1 ? "bill" : "bills"}`
						})]
					}, statute.chapter))
				}),
				bill.statutes.rest ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted",
					children: [bill.statutes.rest, " more chapters are in the wording."]
				}) : null
			]
		}) : null,
		bill.life === "Became law" || bill.life === "Ended" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "weigh-in",
			className: "mt-8 max-w-3xl scroll-mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: sectionClass,
					children: "Weigh in"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted",
					children: [
						"The sign-in form will not open on ",
						bill.number,
						". Pick the day, then the bill. The House asks you to make an account first. Citizens Count writes the plain-language summary."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
							href: HOUSE_SIGN_IN,
							className: "text-accent",
							children: "House sign-in"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
							href: SENATE_SIGN_IN,
							className: "text-accent",
							children: "Senate sign-in"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
							href: bill.citizensUrl,
							className: "text-accent",
							children: "Citizens Count"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
							href: CITIZENS_TESTIFY,
							className: "text-accent",
							children: "How a hearing works"
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "sponsors",
			className: "mt-10 scroll-mt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: sectionClass,
				children: "Sponsors"
			}), bill.sponsors.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted",
				children: "No sponsors on the current roster."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]",
				children: bill.sponsors.map((sponsor) => {
					const seat = [
						sponsor.chamber,
						sponsor.district ? `District ${sponsor.district}` : "",
						sponsor.county
					].filter(Boolean).join(" · ");
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "px-4 py-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex flex-wrap items-center gap-2",
										children: [sponsor.linked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/member/$personId",
											params: { personId: sponsor.id },
											search: { life: "" },
											className: "font-medium text-accent",
											children: sponsor.name
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium",
											children: sponsor.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideMark, { side: sponsor.party })]
									}),
									seat ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted",
										children: seat
									}) : null,
									sponsor.phone || sponsor.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5",
										children: [sponsor.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneLink, {
											phone: sponsor.phone,
											className: "text-sm font-medium text-accent"
										}) : null, sponsor.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailLink, {
											email: sponsor.email,
											className: "text-sm font-medium text-accent"
										}) : null]
									}) : null,
									sponsor.staff ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffLine, {
										name: sponsor.staff,
										className: "mt-1"
									}) : null
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "shrink-0 text-sm text-muted",
								children: sponsor.prime ? "Prime" : "Co-sponsor"
							})]
						})
					}, `${sponsor.id}-${sponsor.name}`);
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "hearings",
			className: "mt-10 scroll-mt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: sectionClass,
				children: "Hearings"
			}), bill.hearings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted",
				children: "No hearing on the record."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]",
				children: bill.hearings.map((hearing, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "px-4 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [
								hearing.kind,
								" · ",
								hearing.when
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1",
							children: hearing.place || hearing.detail
						}),
						hearing.start ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddToCalendar, { event: {
								uid: `hearing-${bill.id}-${hearing.start}-${index}`,
								title: `${bill.number} ${hearing.kind.toLowerCase()}`,
								start: hearing.start,
								place: hearing.place,
								description: bill.title
							} })
						}) : null,
						hearing.also.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: "Also on this notice"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-1 space-y-1",
									children: hearing.also.map((other) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/bill/$billId",
										params: { billId: other.id },
										className: "text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium text-accent",
											children: other.number
										}), other.title ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-ink",
											children: [" · ", other.title]
										}) : null]
									}) }, other.id))
								}),
								hearing.alsoMore ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-sm text-muted",
									children: [
										"and ",
										hearing.alsoMore,
										" more"
									]
								}) : null
							]
						}) : null
					]
				}, `${hearing.when}-${index}`))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NamedVotes, {
			votes: bill.namedVotes,
			journals: bill.rollCalls
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillPath, { entries: bill.docket }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "docket",
			className: "mt-10 scroll-mt-6",
			children: bill.docket.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted",
				children: "No docket lines for this bill."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
					className: `cursor-pointer ${sectionClass}`,
					children: "Docket"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-3xl text-sm text-muted",
					children: "Newest first. The sentence is ours. The gray line is Concord's. A dotted word is a code. Hover it, or tap it."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-4 space-y-4",
					children: bill.docket.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-l-2 border-line pl-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								children: [
									entry.when || "Undated",
									" · ",
									entry.body
								]
							}),
							entry.reading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1",
								children: entry.reading
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialLine, {
								text: entry.text,
								muted: Boolean(entry.reading)
							}),
							entry.journal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
									href: entry.journal.url,
									className: "font-medium text-accent",
									children: entry.journal.journal
								})
							}) : null
						]
					}, `${entry.when}-${index}`))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shorthand, { texts: bill.docket.map((entry) => entry.text) })
			] })
		})
	] });
}
function OfficialLine({ text, muted }) {
	const parts = splitOfficial(text);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: muted ? "mt-1 text-sm text-muted" : "mt-1",
		children: parts.map((part, index) => part.kind === "text" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part.value }, index) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeMark, {
			code: part.code,
			children: part.value
		}, index))
	});
}
function CodeMark({ code, children }) {
	const [pinned, setPinned] = (0, import_react.useState)(false);
	const [hover, setHover] = (0, import_react.useState)(false);
	const open = pinned || hover;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "relative inline",
		onMouseEnter: () => setHover(true),
		onMouseLeave: () => setHover(false),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-expanded": open,
			"aria-label": `${children}, ${code.title}. ${code.plain}`,
			onClick: () => setPinned((value) => !value),
			className: "inline border-0 bg-transparent p-0 font-inherit text-ink underline decoration-faint decoration-dotted underline-offset-4",
			children
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			role: "tooltip",
			className: "absolute left-0 top-full z-20 mt-1 w-64 max-w-[70vw] rounded-lg border border-line bg-raised px-3 py-2 text-left text-sm font-normal text-ink",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "font-medium",
				children: [code.title, ". "]
			}), code.plain]
		}) : null]
	});
}
function Shorthand({ texts }) {
	const key = keyFor(texts);
	if (key.phrases.length === 0 && key.codes.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-8 rounded-md border border-line bg-raised px-4 py-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] sm:px-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-serif text-xl font-medium",
				children: "Shorthand on this bill"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "The dotted words, spelled out."
			}),
			key.phrases.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2",
				children: key.phrases.map((phrase) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "font-medium",
					children: phrase.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "mt-1 text-sm text-muted",
					children: phrase.plain
				})] }, phrase.id))
			}) : null,
			key.codes.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "mt-4 grid grid-cols-1 gap-4 border-t border-line pt-4 sm:grid-cols-2",
				children: key.codes.map((code) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
					className: "font-medium",
					children: [code.label, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-normal text-muted",
						children: [" · ", code.title]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "mt-1 text-sm text-muted",
					children: code.plain
				})] }, code.id))
			}) : null
		]
	});
}
function Fact({ label, value, href, code }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-sm text-muted",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "font-medium",
		children: code ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/committee/$code",
			params: { code },
			className: "text-accent",
			children: value
		}) : href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
			href,
			className: "text-accent",
			children: value
		}) : value
	})] });
}
//#endregion
export { BillPage as component };
