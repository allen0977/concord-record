# Decision log

Newest first. When you change one of these, add a new entry. Do not silently rewrite history.

The date is when the choice was made in this project, not the legislative date of a bill.

## 2026-12-18 — A current-session dump keeps prior years every night

After the first 2027 merge, live already had 2025, 2026, and 2027. The next nightly dump was still 2027-only. The merge had required the dump's newest year to be newer than live's, so it skipped, and the size gate refused the thin read again.

The dump is always the current session only. Whenever it omits years the live record already holds, those years stay on file beside the dump years — on the first rollover and on later nights with the same newest year. A shared year that shrinks hard is treated as a truncated dump and is refused without merging. Empty dumps are still refused. Mid-session floors stay for a full multi-year dump with nothing to merge.

## 2026-12-17 — A new session dump keeps the years it dropped

The General Court `dynamicdatadump` is the current session only. When it rolled from 2025/2026 to early 2027, the nightly read saw about 132 bills and about 237 legislators and the size gate refused it. That refusal was right: replacing the live record with the thin dump would have erased 2025 and 2026.

The refresh still refuses an empty or mid-session truncated dump. Prior years missing from the dump are kept from the live files and filed beside the dump years. The new roster is taken from the dump even while it is still filling in. Towns and a shrunken subject list still fall back to the last good file. Mid-session floors (about 800 bills, 380 legislators) stay for ordinary nights when nothing was merged. A read that merged prior years may promote a smaller roster once the bill count did not shrink.

## 2026-12-09 — Visits are counted, and the count is not a person

Phase 5 is built. A page view on the published host increments `hits`. A search is classified in the browser as a bill number, a topic, a town, other words, or withheld, then held in `sessionStorage` only until the next page so a navigation does not drop it. That key is not a cookie. An email, a phone number, and a street address are withheld and the text is not sent. `/visits` reads the last 28 days and is not in the menu. `robots.txt` disallows it. The preview does not write. The published host writes only when `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` are set in its environment. Those values are not in the repo.

## 2026-12-09 — A quiet fortnight does not wipe the visit counts

Turso archives a free group after 10 days without a query. The rows stay. Unarchive brings them back. A scheduled visit is not the way to prevent that. It would be a person who was not there. A `select 1` on a timer keeps the group awake and is not a count. No timer is also fine.

## 2026-12-09 — The visit counter does not reserve a bigger database

Neon would not make a later idea easier. An empty Postgres is not a second platform. The corpus stays in the JSON files. A login, or a search that does not read those files, would be its own phase and would pick a store then. The two tally tables can move off Turso in an afternoon. That is the whole migration this choice leaves behind.

## 2026-12-09 — Phase 5 counts visits, and it is not built yet

The count is a separate database, not a file in this repo. The plan is [PHASE5.md](PHASE5.md).

A sitemap does not count visitors. The beacon sends a path, the campaign marks, and phone or desk. It does not send an address or a user-agent. A search is stored as a kind: a bill number, a topic, a town, other words, or withheld. An email, a phone number, and a street number are withheld. A phrase is kept, because "property tax" is the cold visit this phase exists to see. The tally is not tied to a person.

The store is Turso, on its free tier, because it is SQLite and these are two small tables. GoatCounter is the alternative if the search table is given up. Neon, D1, Supabase, and Upstash are recorded in the plan and are not the default. Supabase is declined because it is an account system. The corpus stays in JSON. There is still no login.

## 2026-12-09 — A draft is reread when the docket moves

The wording job no longer stops at the first copy. `scripts/fetch-text.py` asks for a bill with no text, a bill with no hash, or a bill whose newest docket line is dated after the day the words were fetched. At most 40 a run. It stops if the state's site stops answering.

The same words update the day we checked. Different words replace the text, and the previous draft is kept once, on the bill, under "This replaced the earlier draft." Search reads the current words only.

The name on the page is read from the first lines of the text already stored: as introduced, as amended by the House or the Senate, the final version, or the chapter. The state's title is the fallback. If neither names it, the page says so. The 1,386 labels that say "Official text" do not have to be rewritten before the name shows.

One "this act shall take effect" sentence, ahead of the fiscal note, is shown. Two are not picked between. A signature that already says Effective is not repeated.

A text that is still clipped after it has a hash is not asked again until the docket moves. Otherwise one long bill would fill every batch. That is a narrower reading than "a clipped text stays in the queue."

## 2026-12-09 — Phase 4 is the wording, and it is not built yet

The wording job stores a bill once. It does not notice an amendment. The plan is [PHASE4.md](PHASE4.md).

The status page has one Bill Text link. The version is the title on that page, after the dash. An amendment number in the docket is not a separate file. The text page is the bill with the amendment already in it.

A stored text will keep the day it was fetched and a hash. The job asks again only when a docket line is newer than that day, at most 40 bills a run. The body is replaced only when the hash changes. The draft it replaced is kept once, on the bill, and is not searched. The first runs are a backfill, because 1,386 texts are labeled "Official text" and have no hash.

One effective date is shown when the wording states one. Two dates are not picked between. There is no generated diff, no model, and no floor calendar in this phase.

## 2026-12-07 — The sheet sits on a desk

One color for the page and the lists made the record look unfinished. The ground behind the page is now a darker warm desk. The record is a sheet on that desk, with a margin on a wide screen and none on a phone. Lists, search, and the story you opened sit on a lighter panel. A text field is the lightest of the three, so it still reads as something you type in. The spruce line under the name, and the spruce underline on the page you are on, are the only new color. Party marks, the type, and the double rule did not change.

## 2026-12-07 — Four joins, and the roster file for who sits where

A hearing that shares a time, a room, and a kind names the other bills on that notice. Six are listed, then a count. The page does not copy the notice.

A town with two House districts is told that the higher number is floterial. That is the order on the state's town page. A city listed as three or more districts is the wards together, and it is not called floterial. The 2022 district PDF is not ingested.

A docket line that cites `HJ` or `SJ` links that day's journal PDF. The PDF is not stored. A committee mark that says RC and names no journal stays a mark.

Bills that name a town are the ordinary bill search, every year, including ones that are done. The line says a hearing in that town matches too.

Who sits on a committee comes from `https://gc.nh.gov/downloads/members.txt`, refreshed with the dump (`python3 scripts/ingest-gc.py assignments` writes only that file). The match is the current roster. Former members are dropped. A home street and the gender code are not stored. A House seat is kept when the file has one. A committee name that matches ours links. Finance divisions do not, and the name is still shown. The state's committee page keeps the biography.

## 2026-12-06 — Follow is the word, and a vote names the bill

A visitor looked for a way to follow a bill and did not find one. The control said Watch, in the same size as the caption under it. The button now says Follow this bill, with a border, on the bill itself. Stop following is the same button once it is on. The list under the Bills title, and the footer, say Following. The address stays `/watching`, and the mark stays in `concord-record-watching`, so a bill already marked is not lost. It is still not the state's email list, and it is still not a menu item.

On a legislator's page, a roll call was a number and a motion. The number now sits on the title, and the line under the motion says where that bill stands now. Yea or nay is still the vote on that motion, not whether the bill passed.

## 2026-12-06 — Wording is filed by session, from 2026 on

A fiscal year is not the cut. One bill's note already names several of them. The cut is the legislative session, which is already the first half of the bill id.

Wording for 2026 lives in `src/data/legislature/texts/2026.json`. A 2027 bill is written to `texts/2027.json` and does not rewrite 2026. The server reads every file from the floor year forward as one map. The floor is `session.json`, and it is 2026. 2025 stays docket-only. A year before the floor is not asked for wording.

The lists open on the newest session that has bills. 2026 stays in the year menu after 2027 arrives. A shared link that names a year stays on that year. The Governor's desk still shows a bill from an earlier kept session if it is actually waiting. The morning list for a committee is the newest session only.

The wording job still does not read a bill twice. An amendment still does not replace the stored text on its own.

## 2026-12-06 — The 2026 wording is in, and it is four documents

Every titled bill from 2026 has wording. That is 1,387 bills. The file is not one kind of document. 786 are the bill as introduced, 227 are as amended, 344 are the chaptered law, and 25 vetoed bills are the final version. Five headers match none of those. The stored label is still "Official text" on 1,386 of them. We did not relabel this pass. The version is the header inside the wording.

The effective date was not pulled out. Most bills that name one date take effect 60 days after passage. 151 name more than one. A single line would be wrong for those.

A word count of "repealed" or "appropriation" is not a filter. Both words show up where they are not the point of the bill.

What is still not built: reading a bill again after the text changes, wording from 2025, a model, and a mailing list of our own.

## 2026-12-06 — Two bills were cut mid-word

The wording was stored up to 100,000 characters so one long bill could not swallow the file. HB 186 and SB 651, both the cannabis bills, ran past that and stopped mid-word. The full text of each is under 140,000 characters. The guard is now 200,000. A bill that is still longer stops, and the page says the official copy has the rest.

## 2026-12-06 — The other chamber was not absent

On a bill, the town list shows a vote only for the chamber that took the roll call. A senator is not "missing" from a House vote. They are not in the room. The other chamber appears when that chamber votes. Someone whose own chamber voted, and whose name is not on it, still reads as not on that roll call.

## 2026-12-06 — A chapter has a name, and a cost is not a check

A cited statute shows the name from the state's table of contents, read on this date. RSA 189 is a number. "School boards, superintendents, teachers, and truant officers" is the chapter. The official page is still the text.

A fiscal note is shown only when the wording contains one. It is the Legislative Budget Assistant's table, not a price we picked out of the bill. Cost, revenue, and appropriation stay on separate lines. Indeterminable stays indeterminable. A note that says there is no impact says that. A table that does not read cleanly is left in the wording, and the page says so. No dollar is put on a bill that has no note.

## 2026-12-06 — The bill does not link to the watching list

On a bill, the line is Watch this bill and the state's email list. The list of what this browser is watching stays under the title on Bills, and in the footer. Three links on the bill was the cumbersome one.

## 2026-12-06 — A committee is a morning list

The committee name on a bill opens that committee. Hearings still ahead come first, then the bills whose current committee is this one and that are not yet law or dead. A hearing counts only when the bill is still assigned here. Bills that already left are a count, and the count opens the ordinary bill list. The rows are the same rows as Speak and Bills.

Who sits on the committee stays on the state's page. We do not copy the roster. The committee is not a menu item. Bills stays underlined, because this is a slice of the bills.

The state's email list is not given a second sentence about searching for the bill after sign-in. Sign-in is the surprise. The search is their form.

## 2026-12-06 — Watch is not the state's list

Watch stays on this device. Beside it, on the bill, is the General Court's own bill list, labeled as their email. It asks the person to sign in over there. The page cannot open that form on one bill. The bare word Subscribe is gone from the row of official links, so the two are not mistaken for each other.

## 2026-12-05 — The desk lives with the bills

Governor is capitalized, the same way House and Senate are. The footer does not get another item. The link sits under the Bills title, next to Watching, and the home page names the count only when a bill is actually waiting.

An empty desk is not a blank page. It says the desk is clear, then lists the newest twelve that left: signed, or the veto was sustained or overridden. It does not become a second list of every law.

## 2026-12-05 — A cite is a door, and the desk can be empty

A bill lists the RSA chapters in its wording, at most eight, and links each one to the official contents page and to the other bills that cite it. The statute text stays on the state's site. The Analysis stays in the bill. It is not pulled out.

The governor's desk is enrollment without a signature, or a veto the chamber has not voted on. A signed bill stays off even when the House posts the enrollment line later. House resolutions that merely passed are not on it. The page is allowed to say nothing is waiting.

A town in the wording is the bills search. It does not get a second list.

## 2026-12-05 — Phase 3 is written down, and not started

The next phase is in [PHASE3.md](PHASE3.md). Finish the 2026 wording and re-read a bill whose text changed. Show the Legislature's Analysis as the short version. Then bills that name a town, the RSA a bill would change, the governor's desk, and a committee page. No model. No mailing list of our own. No second product for members.

## 2026-12-05 — Crawlers follow the General Court file

`https://gc.nh.gov/robots.txt` turns away AhrefsBot and asks every other crawler to wait 11 seconds. It names no AI crawler. This site does the same. Settings and Watching stay disallowed because they are not public records. The sitemap stays. Public law is left readable.

## 2026-12-05 — The pages say what they are, and the host decides who may index them

A search engine will not send anyone here while the host sends `noindex`. That header wins over a page that asks to be indexed. The pages still carry a title, a description, and a legislation or person description a crawler can read. `/sitemap.xml` lists the public addresses. `/llms.txt` is the short map for an agent. Settings and Watching stay out of both, because they are empty until this browser has something in them. Training crawlers are allowed. The text is public law.

## 2026-12-05 — A home town and a list, on this device

Settings holds two facts, both in `localStorage`. A home town is chosen on purpose, and a bill uses it instead of the last town someone searched. Bills in the menu opens on one topic or one chamber. A link to `/bills` stays the public list, so a shared address does not become personal. The home page names the town, and the list Bills opens on. There is still no account. The keys are in [THIS-DEVICE.md](THIS-DEVICE.md).

## 2026-12-05 — Watching lives with the bills

The top menu is the public record. A private list was sitting in it. The list is a link under the title on Bills, next to the button on a bill, and in the footer. Bills stays underlined on that page. A count shows on the Bills link only when this browser has at least one. No dropdown. A Settings footer item waits. One remembered town is not a panel, and a panel with one field looks like an account. The town is still set by a search on Legislators and cleared on the bill.

## 2026-12-05 — One drawer for anything this browser should remember

A watched bill and a remembered town both use `localStorage`. The keys, the shapes, and the rule for the next one are in [THIS-DEVICE.md](THIS-DEVICE.md). Do not add a cookie, a second store, or an account for the same job.

## 2026-12-05 — The text stays first, and Watching is a menu item

On a bill, the wording is the first section. "On this page" now lists it first too. Moving the wording down would hide the thing the page is for. A watched bill is stored in this browser's localStorage, under `concord-record-watching`, not in a cookie and not on a server. It survives a refresh on this device and disappears in another browser. The list lives at Watching, in the main menu and next to the button. The footer link stays.

## 2026-12-05 — One click reads many batches, still one bill at a time

About a thousand 2026 bills have wording, and twenty per click was an evening of button pressing. The pause between bills stays. A hand run now does ten batches of forty, and commits after each batch so a later failure keeps what already landed. Type 25 in the run box for about a thousand. Sunday still does one batch, because a week does not add a thousand bills. The same pause is what keeps the state's site answering.

## 2026-12-05 — Do not commit a skip file that was not written

A wording run that stores text and skips nothing has no `text-skipped.json`. `git add` of a missing path fails the job, which is what happened after the first 20 bills were read. The workflow adds that file only when it exists. Those 20 bills were not pushed, so the next run reads them again.

## 2026-12-05 — A job rebases before it pushes

Two jobs can finish in the same minute. A plain push then loses, which is what happened to the first wording run. Both workflows fetch the whole branch and rebase onto main before pushing. The wording of a bill is inside `main.bill-text`, not a `div`. The first run treated that as "no text." That note never landed, so those bills are still unread.

## 2026-12-05 — A dropped town list does not throw out the rest

The town list is one page, `wml.aspx`. When that page does not answer, or more than a tenth of the town pages do not, the refresh keeps the previous `towns.json` and still accepts the bills, the docket, and the roll calls. A first read, with no previous town file, still stops. The last good towns stay on the site until a later read replaces them.

## 2026-12-05 — The wording has its own weekly job

The daily job, Refresh the record, still reads the dumps only. A second workflow, Read new bill wording, runs Sunday morning and can be started by hand. It calls `scripts/fetch-text.py`, asks for at most 20 bills that are not already stored, and commits `texts.json` only when something new arrived. It is not the same button as Refresh the record. Neither job publishes the grok.me site.

## 2026-12-05 — Ask for a bill's wording only once

The published text does not move the way a docket line does. `scripts/fetch-text.py` skips any bill already in `texts.json`. It also skips a bill it already found with no published text (`data/raw/text-skipped.json`). One run asks for at most 20 new bills, one at a time, with a pause between them, and stops at the first silence from the state's site. It does not look again for a later amendment. To reread one bill, delete its entry and run the script.

## 2026-12-05 — What an accessibility pass can honestly claim

Checked against WCAG 2.2 AA, the bar used by federal sites. Body text, party letters, and the green and red numbers already cleared 4.5 to 1. The pale borders did not, so the line is darker. The sand hearing slice did not, so it is darker too. A link in a sentence is underlined, not colored only. A coming day says in text whether you can speak. The session ring's slices have names, and the picture is not marked as one image with links trapped inside. Focus stays visible in Windows high contrast. This is not a certification. A full pass still wants a screen reader and a keyboard, on the published pages.

## 2026-12-05 — Quote the bill, do not retell it

Search already had the title, the sponsors, and the docket. It now also has the published wording of a 2026 bill. The bill page shows that wording, labeled with the version the state printed, and links the official copy. A search that hits only inside the wording shows a short quote on the row. There is no summary. Earlier sessions are not in this file yet. The read is `scripts/fetch-text.py`, and it waits if the state's site stops answering.

## 2026-12-05 — Leave with the hearing, and keep the bill

A hearing or a meeting still ahead offers one calendar file, in Concord time, with a small calendar mark beside the words. The same control is on Speak, on a bill's hearing list, on the meeting schedule, and on the meetings shown at home. A date that already passed stays a date. A bill can be marked as watched. The mark stays in this browser, with the docket line it had then. The watching page says when that line has moved. No account, and no email. It is not a menu item. The footer link and the bill itself are the doors.

## 2026-12-05 — A bad read does not replace the record

The refresh writes into a staging folder. It replaces the live files only if the new read is about the size of the last good one, and still has the towns. A failed read leaves the bills alone and says so at the top of the page. A daily job runs the refresh. A town looked up on Legislators is remembered on the device, and a bill shows those people and their yea or nay. It is not an account. Calendar files, a watched list, and the statutory text are written down in PHASE2.md and are not built yet.

## 2026-12-05 — Borrow the source, not the paint

The General Court site uses color without a meaning. This site does not take that palette, or the seal, because both would make it look official. Their names stay on their things: docket, LSR, journal, meeting schedule. The footer link is the way back. The timestamp does not repeat it.

## 2026-12-05 — A slice opens the list

A bar is clickable when the slice is a list. The address is the filter. House Republicans stay on Legislators. A hearing kind stays on Past hearings and keeps the rest of the search. A legislator's bills stay on that person. Clicking the same slice again clears it. Yea or nay on one roll call opens the names and does not leave the vote.

## 2026-12-05 — Legislators gets a menu

The page grew a roster and a picture of both chambers. The menu names them. When a town is on the page, that card is the first jump. The list is headed The roster, so the menu word is on the page.

## 2026-12-05 — The job comes before the picture

On a phone, bills by topic come before the session ring. On Legislators, the search comes before the party bars, and the bars sit under the list. The home card for the week names the dates when the record is older than seven days. A vote says to look up the town if you do not know the name. The five menu words stick. The masthead does not. On a phone, Copy link opens the system share sheet when the phone has one.

## 2026-12-05 — A vote is not a party

Yea and nay were a black bar and a gray bar. That does not say which side is which. They now use the same bar as the rest of the site: a gap, a stripe on the second color, and the counts underneath. Yea is green, the same green as a bill that was signed, because both are the yes and the word says which. Nay is brown. It is not the Republican red, and not the red of a bill that ended.

## 2026-12-05 — A sliver is allowed to be a little wide

One independent is too thin to see if the bar is exact. The sliver is drawn a little wider than the count, so it can be seen. The numbers underneath stay exact. Red against blue is still the shape of the chamber.

## 2026-12-05 — A seat too thin to draw

The party bar was three dark colors. The Democrat side is a lighter blue with a stripe, so the difference is not hue alone. A gap sits between the sides.

## 2026-12-05 — Color only means one thing

Green is a bill that was signed. Red is a bill that was vetoed or ended. This week no longer paints the mixed count red. A hearing bar is black, blue, and sand, because the old black, navy, and gray sat too close. The caption names the public hearing. It does not narrate which slice is dark.

## 2026-12-05 — A picture only where the page has a number

The session ring and the bill path stay the only ones of their kind. Legislators get the party split of each chamber, for the whole roster. This week gets two figures, finished and still moving. Speak gets the days you can still show up, black if you can speak and gray if you can only watch. A person's bills, and the past-hearings search, get a bar in the colors of what they are counting. Bills, the schedule, and the official record stay words. A chart there would only repeat a list.

## 2026-12-05 — Don't announce a sort you can't change

The legislator list said "by last name." There is no other order. The line now says how many, and which page.

## 2026-12-05 — A number gets a noun

The roster showed 56 and never said 56 of what. A screen reader was told. A person looking at the page was not. It now says 56 bills. A roll call says 192 yea and 164 nay, not 192–164. The list of legislators says it is sorted by last name, not just "last name."

## 2026-12-05 — A menu word is a heading

Speak listed Hearings in the menu and never printed the word. The dates started immediately. The heading is there now, including when the list is empty. An empty section stays linked. The sentence under it is the thing the menu is for. Greying it would hide the only explanation on the page.

## 2026-12-05 — A heading rule is as wide as the title

The black rule over a section was the width of whatever box the heading sat in. Still in motion stretched across the page. Bills by topic stopped at the words. Every section heading now uses one rule, and that rule stops at the end of the title. The menu rule over On this page stays the width of the page. It is a menu, not a heading.

## 2026-12-05 — The ring is a door

The session picture sits under On this page, with the words on the left and the ring on the right. Each color opens the bills it counts. Became law, waiting, and ended are their own lists. Still moving on the ring leaves waiting out, because waiting is its own slice. The older Still moving switch on Bills still includes waiting.

## 2026-12-05 — A square is the House

There is no mark a reader already knows for the House against the Senate. The state seal is one picture for both. On the path, a square is the House and a triangle is the Senate. The circle stays for a step that belongs to both, or to the governor. The sentence above the line says so. The shapes matter on a phone, where left and right collapse.

## 2026-12-05 — Two pictures, and no pie of topics

A bill can sit in two topics, so a pie of topics would count it twice. The session ring counts each bill once: became law, still moving, waiting, or ended. The number in the middle is the share that became law. A roll call is a bar, not a circle. Ink is yea. The gray is nay. A legislator's bar is the same, and it is how they voted, not whether the bill passed.

## 2026-12-05 — The path is the story, not every docket line

A bill page draws the lines we already translate, oldest first. The House sits on the left of one rule, the Senate on the right. The governor, enrollment, and a conference sit on the rule. The last step is the filled dot. A bill with fewer than two such lines gets no drawing. The docket underneath is still every official line.

## 2026-12-05 — A committee name opens the committee

The code in the dump is not the id in the address. House Commerce is H43 in the file and id=29 on the site. The link is matched by chamber and name. A special committee, a conference, or a renamed committee such as the old Education committee stays plain text. The name in a bill row stays plain too, because that whole row already opens the bill.

## 2026-12-05 — One official page, on the legislator

A House member links to member.aspx?pid= with the roster id. A senator links to the district biography, district08.aspx, which is the page the town search already calls a biography. The link sits on that person's page. A name in a list still opens our page, not the state's, because a row of sponsors should not grow a second destination.

## 2026-12-05 — Say what the page is, in a person's voice

The introductions were describing the files: a published window, a roster file, a session table, a snapshot. A page now says what you are looking at. A dry line stays where it earns it: the scavenger hunt, you do not have to be a lawyer, the calendar forgets, the paper trail stops, useful and rarely why you came. A warning stays plain. No joke on a date, a bill number, or a sign-in form.

## 2026-12-05 — A vote heading is not a side

"The count is the tally" repeated itself, and "open a side" named nothing on the page. The line now says the number is the published count, a heading opens the names, and the journal is the official record of that day.

## 2026-12-05 — A sponsor row is a seat, not only a name

The bill lists the seat under the name: chamber, district, and county. Phone and email share the next line. Staff is there when the town page named one. Prime or co-sponsor stays on the right. The city is left off, because that line is often the State House.

## 2026-12-05 — A bill row leads with the sentence

Still moving beside "interim study did not recommend bringing it back" said two different things. The sentence is the status. Still moving is left off, because it only means the bill is not a law and has not ended. Became law, Ended, and Waiting stay, and they keep their color. The official subject and the committee stay, on the same line as the topic chip, so the right side of the row is not empty. The chip is our word. The gray text is Concord's.

## 2026-12-05 — The meeting schedule keeps its name

The General Court calls the list the House Meeting Schedule and the Senate Meeting Schedule. Boards and commissions was our description. This snapshot is 20 commissions, 7 boards, 6 councils, and 11 committees, so that name left part of the list out. The heading is Meeting schedule. One sentence still says most of it is not a hearing on a bill.

## 2026-12-05 — Bills by topic says what the number is

The home grid is a door, and it is not the loud one. Speak stays that. Each box is bills still moving this session, under a word we chose, such as Education. The number is how many. A bill can be in more than one. The official subject on the bill can be narrower. The link beside the heading is All bills, not Still moving, because the grid is already only those.

## 2026-12-05 — A committee tally is not a link

`(Vote 11-0; )` is the committee's count on that report. The blank after the semicolon is where `RC` would sit. Even a committee line marked `RC` is skipped, because those names are not in the floor roll-call file. There is no 11–0, and nothing dated that day, in the file. Linking it to How they voted would open a different vote, or nothing. The plain sentence says the outcome. The count stays in the gray official wording.

## 2026-12-05 — What still holds

Newest first. These older lines are no longer how the page works.

- The menu says Legislators, not Who's mine. The three marks sit on the home doors, not in the menu.
- Only Speak gets the screen and the accent edge. This week and Who represents you do not.
- The contents line is a labeled rule. It is not a row of dotted accent links.
- A legislator's phone and staff sit inside the same frame as the name, not in a second card. The towns that page was read from are not listed.
- Copy link is the top line of a bill. House is centered with the number, not set on the baseline under it.
- The home page does not repeat the Subscribe sentence. The bill frame keeps the link.
- Speak, Past hearings, and the board calendar do not point at each other in the introduction. The menu does that.
- Floor votes name each member on the bill. The journal link stays. The older line that left the names only in the journal is out of date.
- A phone can come from the town page. The older line that the dump has no phones, so none are shown, is out of date.
- Search, an outside link, and email were the only icons. The doors, the phone, and the staff mark are the later exceptions.

What did not move: the header says unofficial. The type is a record, and the job is a tool. Party is a border and a wash, and the row stays paper. A bill is one row everywhere. The history of a bill is the docket. Each fact has one source, and the files are JSON. The page does not narrate the import. Yea and nay stay words. A finished bill does not ask you to weigh in. Search pages stay one list.

## 2026-12-05 — Speak is the only loud door

The home page has one call to action. Where you can still speak keeps the screen and the accent edge. This week and Who represents you are a quiet rule and quieter type. A thick rule on all three made them the same weight.

## 2026-12-05 — Weight, not a second color

A flat sheet made the lead and the lists the same. A newspaper separates them by weight. The story you opened, and the three doors on the home page, get an ink rule and a short screen that is darker at the top and fades into the paper. Section names get a thick rule above them. The hairlines between rows are darker, so a list can be read without a white card. The white fill is still only a text field and a tooltip.

## 2026-12-05 — One sheet of paper

A newspaper is one color. The rule is the box, not a second sheet. The near-white fill stays on a text field, and on a tooltip, because those have to sit on top of the type. Lists, the bill frame, and the home cards are the paper with a line around them.

## 2026-12-05 — The bill is one framed block

The number, the plain sentence, the status, the topics, and the committees share one ink border. Empty committee boxes are not shown. Chamber of origin is not repeated, because House or Senate is already in the corner. The links at the bottom of the frame are the actions. The explanation of those links is gone.

## 2026-12-05 — Topics sit with the bill, not under the contents line

Energy and Environment say what the bill is. They belong with the title and the status. The "On this page" line is the start of the rest of the page, so the chips come before it.

## 2026-12-05 — A bill still means Bills

The menu matches the section, not only the list. Opening one bill underlines Bills. Opening one legislator underlines Legislators.

## 2026-12-05 — The menu is the section name

The underline on the menu already says This week, Speak, Bills, Past hearings, or Legislators. Printing that word again above the title was a second label. Those lines are gone. Boards and the official-record page stay labeled, because they are not in the menu.

## 2026-12-05 — A record, not an app and not a broadsheet

The name is a newspaper. The job is a tool: search, filters, a phone number. A broadsheet layout loses on a phone. The app look, the filled menu pills and the very round cards, fought the name. The choice is the record. Serif for the name and the titles. Sans for anything you operate. A double rule under the name. Section links are words with an underline, not buttons. Panels have a small corner, not a bubble. Search stays a filled button, because that is an action.

## 2026-12-05 — The bill history is the docket

On a bill, that list of actions is labeled Docket. That is the word on the General Court button. The footer page called The official record is a different thing: the statute, the calendars, and the forms that stayed on the state's site.

## 2026-12-05 — Icons on the doors, not the menu

The menu icons competed with the words. The three home cards carry them instead: a speech mark, a calendar, and a person. The section is Legislators again. Who's mine did not say what the page was.

## 2026-12-05 — One name, one vote, a contents line

Who represents you is the same place in the menu, on the home page, and on the page itself. The menu calls it Who's mine. Latest action means the bills with the newest action, not a hearing. The contents line says "On this page" and sits under the doors, so it is not a second menu. A bill has one vote section: the tally, the names, and the journal. Menu icons are the same stroke as search and mail. Speak keeps the only accent edge.

## 2026-12-04 — A line of jumps, not a table of contents

Pages with more than one section get a single line under the introduction: the section names, separated by dots, linking to those headings. It is hidden when a page has only one place to go. Search pages stay as they are. They already have a pager, and they are one list.

## 2026-12-04 — A member page matches a bill page

The name and the party chip are the title. The chamber sits at the right, the way House sits on a bill, so it is not also written in the line under the name. District and county stay. Phone, email, and staff share one card. Votes come before the sponsored bills, because the bill list is long. A vote row does not repeat the chamber.

## 2026-12-04 — Do not narrate the import on a member

The phone and the staff name belong on the member page. A sentence about which town pages were read does not. Atkinson was the only town fetched for that senator, and saying so looked like the district. The page shows the number. It does not explain the file.

## 2026-12-04 — The phone is on the member, not only the town

The town page is still the source. A confirmed phone and staff name are shown on that member's page. A representative whose town page publishes no phone stays without one. The towns listed are only the pages this import actually read.

## 2026-12-04 — One source for each fact

The General Court does not publish one file. This record trusts the office that owns the fact, and it says so when two of them disagree.

- A bill and what happened to it come from the docket dump. The live bill page wins if they ever disagree.
- Who holds a seat comes from the roster, `legislators.txt`.
- Which town that person represents comes from the town page, `wmlResults.aspx?town=`. `HouseDistricts.txt` is not used. It put Bow in House district 23 while the town page and the roster say district 9.
- The phone and the staff come from the town page. The dump has no phone. Street addresses on that page are not copied.
- Yea and nay come from `RollCallSummary.txt` and `RollCallHistory.txt`. The member number matches the roster. A vote whose member is gone stays, labeled not on the current roster. If the published count and the names disagree, both are shown.
- The Secretary of State is the check after an election, not the daily record.

The town pages and the roll calls are fetched with the same import as the bills. They are JSON files, not a database.

## 2026-12-04 — Yea or nay stays on the official roll call

The docket has the count. The name beside yea or nay is in the General Court's voting-record search, which opens on a session year and will not take a bill number in the address. Who's my senator is a town list, not a street address, and it does not name the House seats. Both are linked from the footer page, the bill, and the roster. The statutes, the floor calendar, the video, and the chaptered text stay links too. They are not copied here.

## 2026-12-04 — The record is drawn heavier

The first disc sat in the same slate as the tile, and the grooves disappeared at tab size. The mark is now a gold ring, a black disc, and a larger paper label.

## 2026-12-04 — The favicon is a record

The dome was a capitol, and it did not say Concord Record. The icon is now a disc: slate, a gold groove, and a paper label. A bound book was the other candidate, and it looked like any document.

## 2026-12-04 — The favicon is the gold dome

The old mark was three bars, which read as a menu. The icon is now the State House dome: slate, paper, and a gold roof. It is a symbol, not an illustration on the page.

## 2026-12-02 — The header is The Unofficial NH General Court

"An unofficial record" was accurate and too long. The kicker is now "The Unofficial NH General Court." Unofficial is part of the name, so a visitor does not have to read a sentence to see it.

## 2026-12-02 — The header says unofficial, not rearranged

"Rearranged" still led with the official name, so it read as their subtitle. The kicker is now "An unofficial record of the General Court." The footer keeps "rearranged."

## 2026-12-02 — The header says rearranged

"New Hampshire General Court" alone could be read as the official site. The header now says it is rearranged, which is the same word as the footer. The line may wrap on a narrow screen.

## 2026-12-02 — Both stays purple, and the list mark is smaller

The plum wash read as brown. Both is a clearer purple, in the same border-and-wash treatment as the red and the blue. On a bill row and a sponsor, the mark is a size smaller, so it is a cue and not the thing you came to read. The title-sized mark is unchanged.

## 2026-12-02 — The party wash is the same color, mostly clear

A border alone was hard to see. The mark now has a wash of its own red, blue, or plum, mostly clear, so the paper shows through.

## 2026-12-02 — A party mark is a border, not a pastel

The pink and blue fills were the only bright patches on the paper. Republican, Democrat, and both parties are now a darker red, blue, or plum border with the same color for the letter. Independent stays a plain line.

## 2026-12-02 — A roll call shows the count, and the journal has the names

The docket records a floor tally, such as 192–164, and not how each member voted. Committee lines marked RC are the regular calendar, not a roll call, and they are left out. The count is on the bill. The link opens the House or Senate journal, which lists the names. Following a bill by email stays on the official page. The home page and the bill say to use Subscribe there.

## 2026-12-02 — A busy week says motion is not a result

Each front door already had one dry line. This week was the exception when the week had actions. The finishes stay listed first. The new clause only says the other bills have not finished. No new line on a bill, a person, a search that missed, or a sign-in.

## 2026-12-02 — Past hearings says the calendar forgets

The page still says these hearings already happened, and that a hearing you can attend is on Speak. The new clause is only that the official calendar moves on and this page does not.

## 2026-12-02 — A week section hides a count of zero or one

"Signed, vetoed, or ended" followed by 0 repeated the sentence underneath. One bill is already visible. The number appears only when there are two or more.

## 2026-12-02 — A blank week gets one clause

When nothing is dated in the last seven days, the page says the paper trail stops, then names the week it shows instead. It does not claim the legislature went home. The dates stay.

## 2026-12-02 — One dry clause on the board calendar

The title stays "The short official calendar." The new sentence is that a board meeting is useful and rarely why you came, then the page still points to Speak and Past hearings. No joke on a date, a bill, or a sign-in.

## 2026-12-02 — A finished bill does not ask you to weigh in

Sign-in forms and "how a hearing works" are for a bill that is still moving. A law, or a bill that ended, keeps the official page and Citizens Count. It does not invite testimony.

## 2026-12-02 — House stays on the right of a bill, including the title

The list puts the chamber on the right and the party mark by the number. The bill page had put House back beside the number. It is on the right again, at title size, with Copy link under it.

## 2026-12-02 — A title-sized bill number needs a title-sized chamber

On the bill page the number is the page title. House and the party mark were still the list size, so they looked pasted on. They sit on the same baseline, at a size that belongs with the title. A legislator's party mark does the same next to the name. Lists stay small.

## 2026-12-02 — The pages use one set of parts

Search buttons, page buttons, section titles, and topic chips are the same objects everywhere. Speak and Past hearings use one meeting row, and that row uses the same bill number, party mark, and chamber as a bill. The current page in the menu is marked for a screen reader. A keyboard outline is the same accent on every link and button. Counts say bills or hearings, not records.

## 2026-12-02 — The party mark stays on the bill, not the name under it

A bill row already shows R, D, or Both beside the number. Repeating it beside Jay D. Markell was the same fact twice. The names under the title are names only. On the bill's own sponsor list, each person still has the mark, because that row has no bill number.

## 2026-12-02 — A sponsor's party sits next to the name

The colored mark is the same one used on a bill and on a legislator. On the list it sits beside the one or two names that fit, and "and 5 more" stays words. On the bill, Prime or Co-sponsor stays on the right, and the letter is no longer repeated there. The default bills address is /bills. Year, still moving, and latest action are left off unless they were changed.

## 2026-12-02 — A hover stays inside the rounded card

The row highlight was a square, so it covered the round corners of the first and last bill. The list clips that highlight. The same clip is on legislators, past hearings, and the speak list.

## 2026-12-02 — A bill is one row, wherever it is shown

The bill list, a legislator's bills, the home page, and This week all use the same row. A person's own page adds one line the others do not: Prime sponsor or Co-sponsor. Hearings stay a meeting, not a bill. A copied search is a plain address, such as /members?q=Lino+M.+Avellani, with the blanks and the page number left off.

## 2026-12-02 — A number in the search box is still text

The address bar reads a bare 6 as a number, and the page was throwing that away. The search then showed everyone, which is why Abbas appeared for a district he is not in. A typed number is kept, on legislators, bills, and past hearings.

## 2026-12-02 — A district number has to match exactly

"6" used to match district 16 and district 60. "District 6" matched nobody, because the word district is not stored. A number now matches that district only, and the word district is ignored. House district numbers start over in each county, so the page says to choose the county too.

## 2026-12-02 — Legislators use the same kind of search as bills

The form is a labeled search, a chamber, and a county, then Search. County is a list because Rockingham and Belknap are counties, and a person will not guess that word. A district number goes in the search box, and it stays a box because House district 22 and Senate district 22 are different. A single-letter middle name is shown with a period. The roster is not consistent about that, and the page is.

## 2026-12-02 — Legislators are a directory, not a second bill list

The list is last name, and it says so. There is no Sort control. A directory has one order people look for, and a menu would only crowd the page buttons. The party chip sits beside the name, in the same colors as a bill. An independent gets the chip and no new color. County and district stay on the left. The bill count stays on the right, with House or Senate under it. The list pages like the others, twenty at a time.

## 2026-12-02 — A bill row reads title, people, status, topic

The number stays on top, because that is how the bills are told apart. On the bill list the party mark sits beside the number, and House, Senate, Resolution, or Amendment sits on the right. Under that line: the title, the sponsor names, then where it stands, then the official subject and the committee. The topic chips are last.

## 2026-12-02 — Sort does not say Sort on a narrow screen

The menu already says Latest action or Bill number, so the word Sort is there for a screen reader and not on the page. The page buttons stay full height. On a phone the count sits on its own line, and Sort, Previous, and Next stay on one line instead of wrapping.

## 2026-12-02 — Sponsor names are a line of their own

On a bill row, the subject and the committee stay quiet. The sponsor names are the normal dark type, on their own line, so they are not read as another topic. They are not links. The row opens the bill, and that page is where each name goes to the person. On a narrow screen the subject and the committee stack instead of wrapping into one dotted line.

## 2026-12-02 — The list does not say House twice

The word beside the number is the chamber. The gray line under a bill no longer repeats it. That line keeps the official subject, the committee, and the sponsors. The topic chip is a separate browse label, so it can still say Health when the official subject is narrower.

## 2026-12-02 — The chamber is a word, not a louder abbreviation

HB, SB, and the rest are not bolded. A louder prefix still has to be decoded. The number stays as Concord writes it, and a small word sits beside it: House, Senate, Resolution, or Amendment. A screen reader hears "House bill 112" and does not also hear the letters. The word is not colored. Previous and Next still say that, and are announced as the previous or next page.

## 2026-12-02 — Three marks, and the page buttons keep their words

A magnifying glass sits on Search. A small arrow marks a link that leaves the site. An envelope marks an email. Nothing else gets an icon. Previous and Next keep the words and gain a chevron. The brackets alone look like code, and the words are how this site talks.

## 2026-12-02 — The words are Sort and Search

Sort is the word people already know from other lists. Order sounds like a court order. The filter button says Search, not Apply or Submit. Apply sounds like an application, and Submit sounds like sending one. The same button on Past hearings says Search. Home and Legislators already did.

## 2026-12-02 — Order sits with the page buttons, not in the filter

Changing the sort is not a search. The control is on the same row as Previous and Next, and it takes effect as soon as it changes. Search keeps whatever sort is already chosen. The bottom of a long list has the page buttons only.

## 2026-12-02 — Bills can be ordered two ways

The bill list defaults to the latest docket line. The count says so. The other order is bill number, so a committee list reads HB 2 before HB 10. An exact bill number still comes first either way. Past hearings, Speak, and This week stay in time order and have no sort control.

## 2026-12-02 — A sponsor mark is a small chip, not a painted row

A bill list shows R, D, or Both from the parties already stored on the sponsors. Lower case is treated as the same party. A blank party is ignored. An independent alone gets no chip. An independent alongside Republicans or Democrats counts as Both.

The chip is letters plus a color, so it still reads without the color. Republican red is not the brick used for Ended. Democratic blue is not the spruce used for links. The row itself stays paper. The chip is inside the link, so it opens the bill. The sponsor list on that page includes the email. The public dump has no phone numbers, so none are shown.

## 2026-12-02 — Color means a bill's life, and the archive steps back

The home page no longer leads with counts of the archive. Those numbers described the files, not a job. The kicker "House and Senate, kept" is gone for the same reason.

On a bill, the sentence is the page. House status, Senate status, and the subject box are gone. The topic chip already names the subject. What remains is the chamber, the committees, the chapter, and the hearing.

The official docket is closed until someone opens "Official record." The glossary stays inside it, so the codes appear when the official lines do.

Color is used in two places only. "Became law" is green and "Ended" is brick, on that word alone, in lists and on the bill. Still moving and waiting stay in the existing ink. The Speak card on the home page has a spruce edge. Topics are not colored.

## 2026-12-02 — Copy link is on a bill and on a legislator only

The address is already the shareable link, and people do not copy it, especially on a phone. A bill page and a legislator's page each have one **Copy link** control. It copies the address of that page and says "Link copied." There is no row of social icons. Speak, This week, the home page, and the lists do not get the control.

## 2026-12-02 — A bad import fails at startup, and the sentence has tests

The JSON used to be parsed and asserted into a type. A missing field or a broken file would surface as a crash on whichever page touched it first. `corpus.ts` now checks the fields a page will read, and throws `CorpusError` with the file name and the record. The server does not start on a half-loaded corpus.

`npm test` includes `src/lib/legislature/*.test.ts`. Those tests lock the status sentence, the glossary, the Eastern clock, the Citizens Count year, and the current snapshot, including HB 112. The app-template tests are still there and are not about this product.

The product was already DRY where it counts: one `describeBill`, one glossary, one place that builds the outside links. Repeated link markup in the pages is a few lines and was left alone. Pulling it into a component would not remove a rule, only a line of JSX.

## 2026-12-02 — Speak keeps one dry sentence, even when the list is full

The empty calendar already says Concord is quiet, which is not the same as finished. That line disappears once hearings are scheduled. The page then needs its own sentence, because that is when someone is about to stand up.

The sentence is: "You do not have to be a lawyer. You do have to be brief." It is the citizen-legislature fact, not a joke about a bill, a member, or a vote. Do not add a second line of voice on this page.

## 2026-12-02 — The footer holds the official site, and the clock is Eastern

The General Court site and the board calendar are not jobs a newcomer starts with, so they stay out of the menu. Both are in the footer: a link to gc.nh.gov, and Boards and commissions, which is still `/schedule`.

"Record read" was printing the clock digits as stored. The ingest ran in UTC and did not say so, so 03:39 UTC was shown as 3:39 AM. The stamp is now UTC with a Z. The footer formats it in America/New_York and includes EST or EDT. Hearing dates are already Eastern wall times and still use `formatWhen`, which does not shift the clock.

## 2026-12-02 — The menu names the job, and Schedule leaves it

The home cards already said "Where you can still speak" and "What happened this week." The menu said Upcoming, Hearings, Schedule, and Members. A newcomer cannot tell Hearings from Schedule, and Members does not mean "who represents my town."

The menu is now Speak, This week, Bills, Past hearings, and Legislators. The routes did not move. Speak is still `/upcoming`. Past hearings is still `/hearings`. Legislators is still `/members`.

Schedule stays at `/schedule` and is linked from the home page as "Boards and commissions." It is not in the menu, because it is mostly boards and it sat beside Hearings as if it were the same list. Citizens Count and GovTrack do not put two calendars in the top menu. A hearing you can attend is Speak. A hearing that already happened is Past hearings.

Each of those pages says, in one or two sentences, what the list is and what it is not. Speak points at Past hearings. Past hearings points at Speak. Legislators says a town search matches a mailing address. The home page has a card, "Who represents my town," that leaves the site for Citizens Count.

Do not put Schedule back in the menu, and do not rename these to the filing-cabinet words.

## 2026-12-02 — Sign-in forms are links, not prefilled forms

The House remote testimony page requires an account before it shows a bill. The Senate form is an ASP.NET postback. Its bill dropdown stays disabled until a hearing date is chosen. Sending `?bill=HB112` does not select a bill.

We link both forms from the bill page and from Upcoming, and we tell the reader to pick the date and then the bill number. We do not post into either form.

## 2026-12-02 — Citizens Count is a link, not a data source

[Citizens Count](https://www.citizenscount.org/) already writes a staff summary of every bill, lists who represents a town (including city wards), and explains how to testify. They do not publish an API we found.

We link to their bill page, their testify guide, and their elected-officials list. We do not copy their summaries into our JSON. A copied summary would go stale and would hide whose words they are.

Their bill URL is `/bills/{number}-{year}`, lowercased, for example `/bills/hb-112-2025`. The year is the year on the docket's "Introduced" line, not the session year stored on the bill. Many bills in the current table are stored as 2026 and were introduced in 2025. A bare `/bills/hb-112` resolves to an older session and is the wrong bill. Their search page is fuzzy and has returned a different bill number, so we do not link the search.

A few resolutions still 404 because Citizens Count filed them under a later year than the introduction line. We accept that rather than guess a second year and risk the wrong bill.

## 2026-12-02 — Other legislative products stay outside

FastDemocracy, LegiScan, Bill Commons, and USLege also cover New Hampshire. The first three are account or API products. USLege is a paid hearing-video product. None of them is a drop-in civic layer.

LegiScan remains a possible future source for roll calls and bill text. It is not wired in. Do not scrape it, Citizens Count, or USLege to "complete" a page.

## 2026-12-02 — No State House drawing

A single-stroke capitol under the name was tried. At the size that fits the header it read as a sketch, and on a mid-width screen it crowded a title that was already wrapping. It was removed.

Do not replace it with a moose, a covered bridge, the state seal, or a photograph. The New Hampshire part of the design is the paper color and the spruce accent, not a picture.

## 2026-12-02 — The menu does not sit beside the title until 840px

At 640px the header became one row too early. "Concord Record" split across two lines, and the last nav item dropped onto its own row. Labels such as "This week" must stay on one line (`whitespace-nowrap`). The brand and the nav share a row only at `min-[840px]`. Below that, the nav is a left-aligned wrapping row under the title.

## 2026-12-02 — One dry line, and only when the page would be empty

The empty Upcoming page says Concord is quiet, which is not the same as finished, and then gives the date of the newest hearing. That is the allowed humor.

Do not add jokes to bill titles, votes, members, or the status sentence. People use those sentences to decide whether to show up.

## 2026-12-01 — Upcoming and This week are the two doors

A person trying to take part needs two lists the archive did not have:

1. Hearings dated today or later, with public hearings marked as the place to testify and executive sessions marked as the meeting where the committee votes.
2. Bills touched in the last seven days, with signed, vetoed, or ended bills separated from the ones still moving.

The official calendar cannot do the first list. Its short window is mostly boards and commissions, so those stay on Upcoming under a heading that says they are not bill hearings.

This week falls back to the newest week in the record when the last seven days are empty, and the page has to say it is doing that. In December 2026 the newest action in the snapshot was 23 October.

## 2026-12-01 — A town search is not "who represents my town"

Member search matches name, county, and the city on the mailing address. About 130 members use the State House in Concord as that address. Dunbarton is nobody's mailing city, so a search for Dunbarton correctly returns nothing and still does not mean the town has no representatives.

We do not infer a district from the town a legislator lives in. Merrimack 9 includes Bow and Hopkinton. Two of those representatives live in Bow, one in Hopkinton, one in Contoocook. Dunbarton is Merrimack 10 plus the floterial Merrimack 27, and its senator is not the person whose street happens to say Dunbarton.

Who represents a town, including wards, is Citizens Count's lookup. We link there from the members page.

## 2026-12-01 — Hearing rows show every topic, under the title

Topics are useful in the hearing list. Full names, not color codes or abbreviations. They sit on the bottom of the row so they can wrap. Time and place sit on the top right. The topic menu is alphabetical. One topic does not get a special layout. Several topics use the same chips.

## 2026-12-01 — Committees are grouped by chamber

The same committee name exists in the House and the Senate. A flat dropdown looked like duplicates. Options are grouped. Choosing a chamber of origin clears and filters the committee list on the client, without a new request, because the full list is already on the page.

## 2026-12-01 — Shorthand has a key, not only a tooltip

Docket lines use codes such as OTP, ITL, MA, VV, and room abbreviations. A tooltip alone fails on a phone. The bill page shows a key for the codes that appear on that bill, and a dotted word can be hovered or tapped. Matching is longest-first so a short code does not fire inside a longer word. "eff." must not match inside "effective."

## 2026-12-01 — One status sentence, from the whole docket

The sentence on the bill page, the lists, and a member's bills is the same sentence, produced by `describeBill`. It describes the action that decides the bill, not whichever line was written last.

The scanner walks the docket and keeps the highest rank: law, then dead (inexpedient to legislate, veto, died on the table), then tabled, then interim study, then an ought-to-pass vote. A committee report is a recommendation, not the chamber's vote. A pending motion and a minority report do not replace a later or higher outcome.

Do not add a second, friendlier summary beside it. Two sentences will drift.

## 2026-12-01 — Still moving is the default list

Most bills in a session are already finished. The bill list and the home topic counts default to bills `describeBill` still calls moving. A control switches to all. A search by bill number is not hidden by that filter.

## 2026-12-01 — A past hearing is not the next hearing

`nextHearing` on a bill is the latest hearing date we parsed, which is often in the past. The label is "Next hearing" only when that date is today or later in America/New_York. Otherwise it is "Last hearing on the record."

## 2026-12-01 — JSON files, not SQLite

The corpus is a snapshot that a refresh replaces: about 2,200 bills, 25,000 docket lines, and 8,600 hearing lines. SQLite, MySQL, and the template's Postgres (Neon or PGLite) would add a migration and a write path for data that is thrown away and rewritten.

The template's database and auth code stay in the repo because the app builder put them there. The product does not import them for bills. Do not start writing the corpus through `src/lib/db.ts`.

Search is an in-memory scan in `store.server.ts`. That is fine at this size. Revisit a database only if people need to save their own notes, or if many years of history are stored and queried together.

## 2026-12-01 — History stays in the General Court dump until we choose a second source

The dump we ingest is the current session tables, not the 1989-to-present archive. The official advanced bill status search goes back to 1989. LegiScan publishes New Hampshire datasets for recent years. Neither is ingested.

Do not add a second scraper because a page looks sparse in the off-session. Say the record's newest date instead.

## 2026-12-01 — The published site does not follow the workspace

A refresh rewrites JSON in this project. The site on grok.me stays on the last publish until someone publishes again. A scheduled refresh cannot press publish.

## 2026-12-01 — Topics are a small fixed list, not a model

`scripts/ingest-gc.py` assigns topics from subject codes and title words: Education, Housing, Criminal justice, and the rest of the list in that file. The labels are ordinary words a neighbor would type. We did not install Ollama. A local model can wait until someone wants a summary of the bill text itself. The status sentence is not that summary. It is a reading of the docket.
