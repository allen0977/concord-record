export const HOUSE_SIGN_IN = "https://gc.nh.gov/house/committees/remotetestimony";
export const SENATE_SIGN_IN = "https://gc.nh.gov/remotecommittee/senate.aspx";
export const CITIZENS_TESTIFY = "https://www.citizenscount.org/how-to/advocate/how-do-i-testify-person-public-hearing";
export const CITIZENS_TOWN = "https://www.citizenscount.org/elected-officials";

export function citizensCountUrl(number: string, entries: { text: string }[], fallbackYear: number): string {
  const intro = entries.find((entry) => /^introduced\b/i.test(entry.text));
  const found = intro ? /introduced\b[\s\S]*?\d{1,2}\/\d{1,2}\/(\d{4})/i.exec(intro.text) : null;
  const year = found?.[1] ?? String(fallbackYear);
  const slug = number.trim().toLowerCase().replace(/\s+/g, "-");
  return `https://www.citizenscount.org/bills/${slug}-${year}`;
}
