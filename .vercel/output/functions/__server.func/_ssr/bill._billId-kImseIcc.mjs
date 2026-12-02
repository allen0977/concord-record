import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, X as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Route$1 } from "./router-BC5nYOER.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bill._billId-kImseIcc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
	const bill = Route$1.useLoaderData();
	const year = bill.year === 2025 ? "2025" : "2026";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm font-medium text-muted",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/bills",
					search: {
						q: "",
						topic: "",
						chamber: "",
						status: "",
						year,
						committee: "",
						moving: "moving",
						page: 1
					},
					className: "text-accent",
					children: "Bills"
				}),
				" · ",
				bill.year,
				" session · LSR ",
				bill.lsrNo || bill.lsr
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-3 font-serif text-4xl font-medium tracking-tight",
			children: bill.number
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 max-w-3xl text-xl leading-snug text-ink",
			children: bill.title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 max-w-3xl text-lg font-medium leading-snug",
			children: bill.plain
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-1 text-sm font-medium text-muted",
			children: [
				bill.life,
				" · ",
				bill.status
			]
		}),
		bill.topics.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 flex flex-wrap gap-2",
			children: bill.topics.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/bills",
				search: {
					q: "",
					topic,
					chamber: "",
					status: "",
					year: "2026",
					committee: "",
					moving: "moving",
					page: 1
				},
				className: "inline-flex rounded-md bg-chip px-2 py-1 text-sm font-medium hover:bg-accent hover:text-accent-fg",
				children: topic
			}) }, topic))
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
					label: "Chamber of origin",
					value: bill.chamber
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
					label: "Subject",
					value: bill.subjectName || "Not coded"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
					label: "House committee",
					value: bill.houseCommittee || "None listed"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
					label: "Senate committee",
					value: bill.senateCommittee || "None listed"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
					label: "House status",
					value: bill.houseStatus || "Not listed"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
					label: "Senate status",
					value: bill.senateStatus || "Not listed"
				}),
				bill.chapter ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
					label: "Chapter",
					value: bill.chapter
				}) : null,
				bill.nextHearing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
					label: bill.hearingLabel,
					value: `${bill.nextHearing}${bill.nextPlace ? ` · ${bill.nextPlace}` : ""}`
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: bill.officialUrl,
				className: "text-sm font-medium text-accent",
				target: "_blank",
				rel: "noreferrer",
				children: "Open the official bill status page"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-serif text-2xl font-medium",
				children: "Sponsors"
			}), bill.sponsors.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted",
				children: "No sponsors in the current roster file."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 divide-y divide-line rounded-3xl border border-line bg-raised",
				children: bill.sponsors.map((sponsor) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-baseline justify-between gap-3 px-4 py-3",
					children: [sponsor.linked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/member/$personId",
						params: { personId: sponsor.id },
						className: "font-medium text-accent",
						children: sponsor.name
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sponsor.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted",
						children: [sponsor.prime ? "Prime" : "Co-sponsor", sponsor.party].filter(Boolean).join(" · ")
					})]
				}, `${sponsor.id}-${sponsor.name}`))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-serif text-2xl font-medium",
				children: "Hearings"
			}), bill.hearings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted",
				children: "No hearing, executive session, or work session line was found."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 divide-y divide-line rounded-3xl border border-line bg-raised",
				children: bill.hearings.map((hearing, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							hearing.kind,
							" · ",
							hearing.when
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1",
						children: hearing.place || hearing.detail
					})]
				}, `${hearing.when}-${index}`))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl font-medium",
					children: "Docket"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-3xl text-sm text-muted",
					children: "Newest action first. The sentence is a reading of that line. The gray text is the official wording. Dotted words are codes. Hover one on a computer, or tap it. The list under the docket spells out every code and phrase on this bill."
				}),
				bill.docket.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-muted",
					children: "No docket lines for this bill."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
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
							})
						]
					}, `${entry.when}-${index}`))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shorthand, { texts: bill.docket.map((entry) => entry.text) })] })
			]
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
		className: "mt-8 rounded-3xl border border-line bg-raised px-4 py-4 sm:px-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-serif text-xl font-medium",
				children: "Shorthand on this bill"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "The codes and phrases that appear in the official lines above."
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
function Fact({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl border border-line bg-raised px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-sm text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "mt-1 font-medium",
			children: value
		})]
	});
}
//#endregion
export { BillPage as component };
