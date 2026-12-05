export const HOUSE_SIGN_IN = "https://gc.nh.gov/house/committees/remotetestimony";
export const SENATE_SIGN_IN = "https://gc.nh.gov/remotecommittee/senate.aspx";
export const CITIZENS_TESTIFY = "https://www.citizenscount.org/how-to/advocate/how-do-i-testify-person-public-hearing";
export const CITIZENS_TOWN = "https://www.citizenscount.org/elected-officials";
export const GC_HOME = "https://gc.nh.gov";
export const VOTING_RECORDS = "https://gc.nh.gov/nhgcrollcalls/";
export const WHO_IS_MY_SENATOR = "https://gc.nh.gov/senate/members/wml.aspx";
export const SUBSCRIBE = "https://gc.nh.gov/subscribe/billManagement.aspx";
export const CHAPTERED = "https://gc.nh.gov/bill_status/misc/chaptered_final_version.aspx";
export const RSA_HOME = "https://gc.nh.gov/rsa/html/indexes/default.aspx";
export const CONSTITUTION = "https://www.nh.gov/glance/state-constitution";
export const HOUSE_CALENDAR = "https://gc.nh.gov/house/calendars_journals/";
export const SENATE_CALENDAR = "https://gc.nh.gov/senate/calendars_journals/";
export const HOUSE_VIDEO = "https://www.youtube.com/channel/UCxqjz56akoWRL_5vyaQDtvQ/videos";
export const SENATE_VIDEO = "https://www.youtube.com/channel/UCjBZdtrjRnQdmg-2MPMiWrA/videos";
export const CALENDAR_SUBSCRIBE = "https://gc.nh.gov/subscribe";
export const HOUSE_TESTIMONY = "https://gc.nh.gov/house/committees/remotetestimony/submitted_testimony.aspx";
export const LSR_2027 = "https://gc.nh.gov/lsr_search/LSR_Results.aspx";
export const CONFERENCE = "https://gc.nh.gov/committee_of_conference/";
export const AMENDED_BY_SENATE = "https://gc.nh.gov/bill_status/amendedbills.aspx?b=";
export const AMENDED_BY_HOUSE = "https://gc.nh.gov/bill_status/amendedbills.aspx?b=1";
export const ADMIN_RULES = "https://gc.nh.gov/rules/";
export const HOW_TO_READ = "https://gc.nh.gov/memberportal/help/How%20to%20Read%20a%20NH%20Bill%20Draft%20-%20Part%20I.pdf";

export function citizensCountUrl(number: string, entries: { text: string }[], fallbackYear: number): string {
  const intro = entries.find((entry) => /^introduced\b/i.test(entry.text));
  const found = intro ? /introduced\b[\s\S]*?\d{1,2}\/\d{1,2}\/(\d{4})/i.exec(intro.text) : null;
  const year = found?.[1] ?? String(fallbackYear);
  const slug = number.trim().toLowerCase().replace(/\s+/g, "-");
  return `https://www.citizenscount.org/bills/${slug}-${year}`;
}
