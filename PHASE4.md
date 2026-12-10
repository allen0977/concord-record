# Phase 4

The wording keeps up with the bill. This is built.

The daily job refreshes the docket. The wording job asks again when a docket line is dated after the day the words were fetched. A bill with no hash is asked once, so the draft can be named. The body is replaced only when the words changed, and the draft it replaced is kept once. One run still asks for at most 40, and stops when the state's site stops answering.

The status page has one Bill Text link. An amendment is not a second file there. The docket names the amendment (`Amendment # 2025-1934h`, and the Senate form of the same). The text page is the bill with that amendment already folded in. There is no redline to download.

## What this phase builds

**The draft has a name.** The line on the bill comes from the title the state prints, after the dash. "As introduced." "As amended by the House." "As amended by the Senate." If the title does not say, the line says the state did not name the draft. It does not guess.

**A bill is read again only when the docket has moved.** Each stored text keeps the day it was fetched and a hash of the words. The nightly wording job asks for a bill when it has no text, or when a docket line is newer than that day. One run still asks for at most 40, one at a time, and stops when the state's site stops answering. A bill whose docket has not moved is not asked.

**The body is replaced only when the words changed.** The page is fetched. The hash is compared. The same words update the day we checked, and nothing else. Different words replace the text. The draft they replaced stays, once. The page names it: "This replaced the draft from March 12." Search reads the current words only. The previous draft is on the bill, not in the search.

**The first pass is a backfill, not a crawl.** The queue starts as every titled bill from the floor year on, because the labels are wrong and we have no hash yet. Forty a run, Sundays and by hand, the same as now. After a bill has a hash, it leaves that queue and returns only when its docket moves. A clipped text with no hash is in that first queue. Once it has a hash, it waits for a new docket line, so one long bill does not fill every batch.

**The day it would take effect, when the bill states one.** Read from the wording, ahead of the fiscal note, the way that note is already read. One date is shown. More than one date is not picked between. The line says they are in the wording. A signed bill already has the date on the docket. That sentence is not replaced by a second one.

## How a change is noticed

The signal is a docket line we do not have a text for yet.

- No stored text, and the bill is titled. This is the job that already runs.
- Any docket line dated after the text was fetched. An amendment, an enrollment, and a chapter all arrive as lines. The date on the line is the signal. The word "amendment" is not required, because a new draft can land without that word, and 984 bills already mention an amendment somewhere in their history.
- A bill in `text-skipped.json` whose docket grew. It may have a text now. It is asked once more, then skipped again if the page is still empty.

The amendment number stays in the docket. It is not fetched as its own document. The House and Senate publish that slip inside the calendar, not as a stable page on the bill.

## What the page shows

No new menu. The text block gains three facts, in this order.

1. The name of the draft, and the day we read it.
2. The previous draft, collapsed, only when one was replaced.
3. The effective date, or an honest refusal to pick one.

The official link stays. Citizens Count stays the staff summary. Follow stays on this device.

## Not this phase

A generated diff. Two drafts on the page are enough. A summary of what changed would be a second opinion.

A model. The Legislature's analysis stays inside the wording.

The floor calendar. It is the next hole after this one, and it is a PDF. It does not belong in the same pass as the wording.

The 2027 request list. Those are titles, not bills. They are fetched by this same job on the day the dump gives them a text. The link already on The official record is enough until then.

Testimony, an email list of our own, wording from 2025, and a database. The dump is still the source. 2025 stays docket-only.

## When it is done

A bill amended after we stored it shows the new name without anyone deleting its entry. A bill that did not change is not downloaded again. The previous draft is still on the page. A bill with two effective dates does not pretend there is one.
