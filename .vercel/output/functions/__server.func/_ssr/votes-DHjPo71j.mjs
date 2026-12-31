import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Z as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Offsite, M as SideMark, V as lifeClass, Y as sectionClass, z as controlClass } from "./router-C4P5IQbe.mjs";
import { i as voteWord, t as VOTE_ORDER } from "./votes-98DP-TkQ.mjs";
import { r as ShareBar } from "./figures-8j4jup7-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/votes-DHjPo71j.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PersonName({ person }) {
	const name = person.linked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/member/$personId",
		params: { personId: person.id },
		search: { life: "" },
		className: "font-medium text-ink hover:text-accent",
		children: person.name
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: person.name === "Not on the current roster" ? "text-muted" : "font-medium",
		children: person.name
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex flex-wrap items-center gap-2",
		children: [name, person.party ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideMark, { side: person.party }) : null]
	});
}
function NamedVotes({ votes, journals = [] }) {
	if (!votes.length && !journals.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "how-they-voted",
		className: "mt-10 scroll-mt-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: sectionClass,
				children: "How they voted"
			}),
			votes.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-3xl text-sm text-muted",
				children: "Open a heading for the names. The journal is the official record of that day."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-3xl text-sm text-muted",
				children: "The docket records the count. The journal is the official record of that day."
			}),
			votes.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 space-y-4",
				children: votes.map((vote) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoteCard, { vote }, vote.id))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]",
				children: journals.map((call) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "px-4 py-4 sm:px-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								children: [
									call.chamber,
									" · ",
									call.when,
									call.result ? ` · ${call.result}` : ""
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-medium tabular-nums",
								children: [
									call.yeas,
									" yea · ",
									call.nays,
									" nay"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1",
							children: call.motion
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
							href: call.url,
							className: "mt-2 text-sm font-medium text-accent",
							children: call.journal
						})
					]
				}, `${call.url}-${call.motion}`))
			}),
			votes.length && journals.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium",
				children: journals.map((call) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
					href: call.url,
					className: "text-accent",
					children: call.journal
				}, `${call.url}-${call.motion}`))
			}) : null
		]
	});
}
var nayStripe = { backgroundImage: "repeating-linear-gradient(135deg, transparent 0 3px, rgba(255,255,255,0.45) 3px 4px)" };
function VoteBar({ yea, nay, other = 0, onPick, open }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareBar, {
		allowSingle: true,
		parts: [
			{
				label: "yea",
				count: yea,
				className: "bg-law",
				onSelect: onPick ? () => onPick("Yea") : void 0,
				current: open === "Yea"
			},
			{
				label: "nay",
				count: nay,
				className: "bg-nay",
				style: nayStripe,
				onSelect: onPick ? () => onPick("Nay") : void 0,
				current: open === "Nay"
			},
			{
				label: "other",
				count: other,
				className: "bg-faint"
			}
		]
	});
}
function VoteCard({ vote }) {
	const [q, setQ] = (0, import_react.useState)("");
	const [openVote, setOpenVote] = (0, import_react.useState)(null);
	const query = q.trim().toLowerCase();
	const groups = [...vote.groups].sort((a, b) => VOTE_ORDER.indexOf(a.vote) - VOTE_ORDER.indexOf(b.vote));
	const found = query ? groups.flatMap((group) => group.people.filter((person) => person.name.toLowerCase().includes(query)).map((person) => ({
		...person,
		vote: group.vote
	}))) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-md border border-line bg-raised px-4 py-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] sm:px-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [vote.chamber, vote.when ? ` · ${vote.when}` : ""]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoteBar, {
				yea: vote.yea,
				nay: vote.nay,
				open: openVote,
				onPick: (key) => {
					setQ("");
					setOpenVote((current) => current === key ? null : key);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1",
				children: vote.motion
			}),
			vote.question ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: vote.question
			}) : null,
			vote.disagree ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 max-w-3xl text-sm text-muted",
				children: [
					"The published count is ",
					vote.yea,
					"–",
					vote.nay,
					". The names add up to ",
					vote.namedYea,
					"–",
					vote.namedNay,
					". Both are shown. The names are what the file lists."
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-3 block max-w-sm text-sm font-medium",
				children: ["Find a legislator on this vote", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: q,
					onChange: (event) => setQ(event.target.value),
					placeholder: "A name",
					className: `${controlClass} mt-1`
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-muted",
				children: [
					"Don't know the name?",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/members",
						search: {
							q: "",
							chamber: "",
							county: "",
							party: "",
							page: 1
						},
						className: "font-medium text-accent",
						children: "See who represents your town."
					})
				]
			}),
			query ? found.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 divide-y divide-line",
				children: found.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-baseline justify-between gap-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PersonName, { person }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "shrink-0 text-sm",
						children: voteWord(person.vote)
					})]
				}, person.id))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: "No one on this vote matches."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 space-y-2",
				children: groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
					id: `names-${vote.id}-${group.vote}`,
					className: "rounded-md border border-line bg-paper px-3 py-2",
					open: openVote === group.vote,
					onToggle: (event) => setOpenVote(event.currentTarget.open ? group.vote : null),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
						className: "cursor-pointer text-sm font-medium",
						children: [
							voteWord(group.vote),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tabular-nums text-muted",
								children: group.people.length
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 columns-1 gap-x-6 sm:columns-2",
						children: group.people.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "break-inside-avoid py-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PersonName, { person })
						}, person.id))
					})]
				}, group.vote))
			})
		]
	});
}
function MemberVotes({ votes }) {
	if (!votes.length) return null;
	const yea = votes.filter((vote) => vote.vote === "Yea").length;
	const nay = votes.filter((vote) => vote.vote === "Nay").length;
	const other = votes.length - yea - nay;
	const preview = votes.slice(0, 8);
	const rest = votes.slice(8);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "how-they-voted",
		className: "mt-10 scroll-mt-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: sectionClass,
				children: ["How they voted", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "ml-2 text-lg text-muted tabular-nums",
					children: votes.length
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-3xl text-sm text-muted",
				children: "Yea or nay is how they voted on that motion. It is not whether the bill passed."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoteBar, {
				yea,
				nay,
				other
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoteRows, { votes: preview }),
			rest.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "mt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
					className: "cursor-pointer text-sm font-medium text-accent",
					children: ["Show the other ", rest.length]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoteRows, { votes: rest })]
			}) : null
		]
	});
}
function VoteRows({ votes }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]",
		children: votes.map((vote) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex items-start justify-between gap-3 px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm text-muted",
						children: vote.when
					}),
					vote.billId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/bill/$billId",
						params: { billId: vote.billId },
						className: "font-medium text-accent",
						children: vote.number
					}) : vote.number ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: vote.number
					}) : null,
					vote.title ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-0.5 line-clamp-2 block text-sm leading-snug text-ink",
						children: vote.title
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-0.5 block text-sm",
						children: vote.motion
					}),
					vote.life ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-0.5 line-clamp-2 block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `font-medium ${lifeClass(vote.life)}`,
							children: vote.life
						}), vote.plain ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted",
							children: [" · ", vote.plain]
						}) : null]
					}) : null
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "shrink-0 text-sm font-medium",
				children: voteWord(vote.vote)
			})]
		}, vote.id))
	});
}
//#endregion
export { NamedVotes as n, MemberVotes as t };
