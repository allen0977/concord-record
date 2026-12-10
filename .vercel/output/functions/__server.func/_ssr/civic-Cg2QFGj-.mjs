//#region node_modules/.nitro/vite/services/ssr/assets/civic-Cg2QFGj-.js
var HOUSE_SIGN_IN = "https://gc.nh.gov/house/committees/remotetestimony";
var SENATE_SIGN_IN = "https://gc.nh.gov/remotecommittee/senate.aspx";
var CITIZENS_TESTIFY = "https://www.citizenscount.org/how-to/advocate/how-do-i-testify-person-public-hearing";
var CITIZENS_TOWN = "https://www.citizenscount.org/elected-officials";
var VOTING_RECORDS = "https://gc.nh.gov/nhgcrollcalls/";
var WHO_IS_MY_SENATOR = "https://gc.nh.gov/senate/members/wml.aspx";
var SUBSCRIBE = "https://gc.nh.gov/subscribe/billManagement.aspx";
var CHAPTERED = "https://gc.nh.gov/bill_status/misc/chaptered_final_version.aspx";
var RSA_HOME = "https://gc.nh.gov/rsa/html/indexes/default.aspx";
var CONSTITUTION = "https://www.nh.gov/glance/state-constitution";
var HOUSE_CALENDAR = "https://gc.nh.gov/house/calendars_journals/";
var SENATE_CALENDAR = "https://gc.nh.gov/senate/calendars_journals/";
var HOUSE_VIDEO = "https://www.youtube.com/channel/UCxqjz56akoWRL_5vyaQDtvQ/videos";
var SENATE_VIDEO = "https://www.youtube.com/channel/UCjBZdtrjRnQdmg-2MPMiWrA/videos";
var CALENDAR_SUBSCRIBE = "https://gc.nh.gov/subscribe";
var HOUSE_TESTIMONY = "https://gc.nh.gov/house/committees/remotetestimony/submitted_testimony.aspx";
var LSR_2027 = "https://gc.nh.gov/lsr_search/LSR_Results.aspx";
var CONFERENCE = "https://gc.nh.gov/committee_of_conference/";
var AMENDED_BY_SENATE = "https://gc.nh.gov/bill_status/amendedbills.aspx?b=";
var AMENDED_BY_HOUSE = "https://gc.nh.gov/bill_status/amendedbills.aspx?b=1";
var ADMIN_RULES = "https://gc.nh.gov/rules/";
var HOW_TO_READ = "https://gc.nh.gov/memberportal/help/How%20to%20Read%20a%20NH%20Bill%20Draft%20-%20Part%20I.pdf";
function citizensCountUrl(number, entries, fallbackYear) {
	const intro = entries.find((entry) => /^introduced\b/i.test(entry.text));
	const year = (intro ? /introduced\b[\s\S]*?\d{1,2}\/\d{1,2}\/(\d{4})/i.exec(intro.text) : null)?.[1] ?? String(fallbackYear);
	return `https://www.citizenscount.org/bills/${number.trim().toLowerCase().replace(/\s+/g, "-")}-${year}`;
}
//#endregion
export { citizensCountUrl as C, WHO_IS_MY_SENATOR as S, SENATE_CALENDAR as _, CHAPTERED as a, SUBSCRIBE as b, CONFERENCE as c, HOUSE_SIGN_IN as d, HOUSE_TESTIMONY as f, RSA_HOME as g, LSR_2027 as h, CALENDAR_SUBSCRIBE as i, CONSTITUTION as l, HOW_TO_READ as m, AMENDED_BY_HOUSE as n, CITIZENS_TESTIFY as o, HOUSE_VIDEO as p, AMENDED_BY_SENATE as r, CITIZENS_TOWN as s, ADMIN_RULES as t, HOUSE_CALENDAR as u, SENATE_SIGN_IN as v, VOTING_RECORDS as x, SENATE_VIDEO as y };
