import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as searchAction, s as stringifySearch } from "./session-CQjkjCdw.mjs";
import { s as CITIZENS_TOWN } from "./civic-Cg2QFGj-.mjs";
import { C as Offsite, D as Pager, E as PageWord, G as pageNextClass, J as rememberSearch, L as buttonClass, M as SideMark, P as StaffLine, S as MailLink, T as PageIntro, W as pageLinkClass, Y as sectionClass, d as Route$11, j as SearchMark, k as PhoneLink, w as OnThisPage, x as Field, z as controlClass } from "./router-C4P5IQbe.mjs";
import { r as ShareBar } from "./figures-8j4jup7-.mjs";
import { t as RememberTown } from "./your-town-h2awJClQ.mjs";
import { n as MakeHomeTown } from "./preferences-BkATrAN_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/members-4jVokA7G.js
var import_jsx_runtime = require_jsx_runtime();
/** The town page lists the regular district first. A second, higher number is the floterial. */
function houseSeats(districts) {
	const ordered = [];
	for (const district of districts) {
		const value = district.trim();
		if (value && !ordered.includes(value)) ordered.push(value);
	}
	if (ordered.length === 0) return { kind: "none" };
	if (ordered.length === 1) return {
		kind: "single",
		district: ordered[0]
	};
	if (ordered.length === 2) {
		const base = Number(ordered[0]);
		const extra = Number(ordered[1]);
		if (Number.isFinite(base) && Number.isFinite(extra) && extra > base) return {
			kind: "floterial",
			base: ordered[0],
			extra: ordered[1]
		};
	}
	return {
		kind: "several",
		districts: ordered
	};
}
var pageLink = pageLinkClass;
var pageNext = pageNextClass;
function MembersPage() {
	const search = Route$11.useSearch();
	const data = Route$11.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			title: "Who represents you.",
			lede: "Search a town for the senator, the representatives, and the phone. Search a name for the bills they filed."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-6 max-w-3xl text-sm text-muted",
			children: [
				"House districts start over in every county. District 6 in Belknap is not district 6 in Cheshire. Pick the county, then the number. A city split into wards is still easier on",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
					href: CITIZENS_TOWN,
					className: "font-medium text-accent",
					children: "Citizens Count"
				}),
				"."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			action: "/members",
			method: "get",
			className: "grid grid-cols-1 gap-3 rounded-md border border-line bg-raised p-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] sm:grid-cols-2 lg:grid-cols-3",
			onSubmit: (event) => {
				event.preventDefault();
				rememberSearch(event.currentTarget);
				window.location.assign(searchAction(event.currentTarget));
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "sm:col-span-2 lg:col-span-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Search",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "q",
							defaultValue: search.q,
							placeholder: "A name, a district, or a town",
							className: controlClass
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Chamber",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						name: "chamber",
						defaultValue: search.chamber,
						className: controlClass,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Either"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "H",
								children: "House"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "S",
								children: "Senate"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Party",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						name: "party",
						defaultValue: search.party,
						className: controlClass,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Any party"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "R",
								children: "Republican"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "D",
								children: "Democrat"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "I",
								children: "Independent"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "County",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						name: "county",
						defaultValue: search.county,
						className: controlClass,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Any county"
						}), data.facets.counties.map((county) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: county,
							children: county
						}, county))]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						className: buttonClass,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchMark, {}), "Search"]
					})
				})
			]
		}, `${search.q}|${search.chamber}|${search.county}|${search.party}`),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OnThisPage, { links: [
			...data.town ? [{
				href: "#town",
				label: `Who represents ${data.town.town}`
			}] : [],
			{
				href: "#roster",
				label: "The roster"
			},
			{
				href: "#sits",
				label: "Who sits there"
			}
		] }),
		data.town ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RememberTown, { town: data.town.town }) : null,
		data.town ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TownCard, { town: data.town }) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "roster",
			className: "scroll-mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: `mt-8 ${sectionClass}`,
					children: "The roster"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MembersPager, {
						search,
						page: data.page,
						pages: data.pages,
						total: data.total
					})
				}),
				data.items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 text-muted",
					children: data.town ? "No one on the roster uses this as a mailing address. The card above is who represents the town." : "No legislator matched. Try a last name, a town, or set the chamber back to either."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 divide-y divide-line overflow-hidden rounded-md border border-line bg-raised shadow-[0_1px_2px_rgba(28,25,22,0.05)]",
					children: data.items.map((member) => {
						const place = [member.county, member.district ? `District ${member.district}` : ""].filter(Boolean).join(" · ");
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/member/$personId",
							params: { personId: member.id },
							search: { life: "" },
							className: "flex items-start justify-between gap-3 px-4 py-3 hover:bg-chip/70",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: member.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideMark, { side: member.party })]
								}), place ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-sm text-muted",
									children: place
								}) : null]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "shrink-0 text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block text-sm tabular-nums text-muted",
									children: [
										member.billCount,
										" ",
										member.billCount === 1 ? "bill" : "bills"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-sm text-muted",
									children: member.chamber
								})]
							})]
						}) }, member.id);
					})
				}),
				data.pages > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MembersPager, {
						search,
						page: data.page,
						pages: data.pages,
						total: data.total
					})
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "sits",
			className: "mt-10 scroll-mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: sectionClass,
					children: "Who sits there"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-xl text-sm text-muted",
					children: "The whole roster, not this search. An empty seat is not in the file."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChamberBalance, {
					name: "House",
					chamber: "H",
					tally: data.body.house,
					search
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChamberBalance, {
					name: "Senate",
					chamber: "S",
					tally: data.body.senate,
					search
				})
			]
		})
	] });
}
function ChamberBalance({ name, chamber, tally, search }) {
	const href = (party) => {
		const on = search.chamber === chamber && search.party === party;
		return `/members${stringifySearch({
			chamber,
			party: on ? "" : party
		})}`;
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium",
			children: name
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareBar, { parts: [
			{
				label: "Republican",
				count: tally.r,
				className: "bg-gop",
				href: href("R"),
				current: search.chamber === chamber && search.party === "R"
			},
			{
				label: "Democrat",
				count: tally.d,
				className: "bg-[#3e7eb5]",
				style: { backgroundImage: "repeating-linear-gradient(135deg, transparent 0 3px, rgba(255,255,255,0.45) 3px 4px)" },
				href: href("D"),
				current: search.chamber === chamber && search.party === "D"
			},
			{
				label: "Independent",
				count: tally.i,
				className: "bg-mix",
				href: href("I"),
				current: search.chamber === chamber && search.party === "I"
			}
		] })]
	});
}
function MembersPager({ search, page, pages, total }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, {
		page,
		pages,
		total,
		unit: "members",
		previous: page > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/members",
			search: {
				q: search.q,
				chamber: search.chamber,
				county: search.county,
				party: search.party,
				page: page - 1
			},
			"aria-label": "Previous page",
			className: pageLink,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageWord, {
				direction: "back",
				children: "Previous"
			})
		}) : void 0,
		next: page < pages ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/members",
			search: {
				q: search.q,
				chamber: search.chamber,
				county: search.county,
				party: search.party,
				page: page + 1
			},
			"aria-label": "Next page",
			className: pageNext,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageWord, {
				direction: "forward",
				children: "Next"
			})
		}) : void 0
	});
}
function TownCard({ town }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "town",
		className: "mt-6 scroll-mt-6 rounded-md border border-line bg-raised p-4 shadow-[0_1px_2px_rgba(28,25,22,0.05)] sm:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: sectionClass,
				children: ["Who represents ", town.town]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 max-w-3xl text-sm text-muted",
				children: [
					"From the state's town page, as of ",
					town.read,
					". The phone is theirs. A street address is not copied.",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Offsite, {
						href: town.url,
						className: "font-medium text-accent",
						children: "Official town page"
					}),
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MakeHomeTown, { town: town.town }),
			town.unread ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-3xl text-sm text-muted",
				children: "This town was not in the last reading. Use the official page until the next one."
			}) : town.disagree ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-3xl text-sm text-muted",
				children: town.error ? "The town page did not name a senator. Use the official page before you rely on this." : "A name below is on the town page and not confirmed by the roster. The roster is who holds the seat. Use the official page before you rely on the unconfirmed name."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-3xl text-sm text-muted",
				children: "The roster agrees."
			}),
			town.senator ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TownPersonRow, {
				person: town.senator,
				role: "Senator"
			}) : null,
			town.representatives.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-medium text-muted",
						children: "Representatives"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HouseDistrictNote, {
						districts: town.representatives.map((person) => person.district),
						town: town.town
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 divide-y divide-line",
						children: town.representatives.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TownPersonRow, {
							person,
							role: "Representative"
						}) }, `${person.name}-${person.district}`))
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/bills",
					search: {
						q: town.town,
						topic: "",
						chamber: "",
						status: "",
						year: "all",
						committee: "",
						moving: "all",
						sort: "recent",
						page: 1
					},
					className: "font-medium text-accent",
					children: ["Bills that name ", town.town]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 max-w-3xl text-sm text-muted",
				children: [
					"The wording and the docket both count. A hearing in ",
					town.town,
					" matches too."
				]
			})
		]
	});
}
function HouseDistrictNote({ districts, town }) {
	const seats = houseSeats(districts);
	if (seats.kind === "floterial") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "mt-2 max-w-3xl text-sm text-muted",
		children: [
			"District ",
			seats.extra,
			" is floterial. It sits on top of District ",
			seats.base,
			"."
		]
	});
	if (seats.kind === "several") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "mt-2 max-w-3xl text-sm text-muted",
		children: [town, " is listed as more than one House district. The wards are together here. The official page separates them."]
	});
	return null;
}
function TownPersonRow({ person, role }) {
	const name = person.memberId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/member/$personId",
		params: { personId: person.memberId },
		search: { life: "" },
		className: "font-medium text-ink hover:text-accent",
		children: person.name
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "font-medium",
		children: person.name
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "py-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					name,
					person.party ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideMark, { side: person.party }) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm text-muted",
						children: [
							role,
							person.district ? ` · District ${person.district}` : "",
							person.place ? ` · ${person.place}` : "",
							person.roster !== "matched" ? " · Not confirmed by the roster" : ""
						]
					})
				]
			}),
			person.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneLink, {
				phone: person.phone,
				className: "mt-1 text-sm font-medium text-accent"
			}) : null,
			person.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailLink, {
				email: person.email,
				className: "mt-1 text-sm font-medium text-accent"
			}) : null,
			person.staff ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffLine, {
				name: person.staff,
				className: "mt-1"
			}) : null
		]
	});
}
//#endregion
export { MembersPage as component };
