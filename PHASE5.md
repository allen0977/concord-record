# Phase 5

Count the visits. This is built.

The site does not know how many people came, which door they used, or what they typed. A sitemap cannot answer that. `/sitemap.xml` is a list of addresses for a crawler. The count has to exist before the first post on a New Hampshire forum, or that post has no quiet week to compare against.

The count is not a record of a person. No account. No name. No address. The bill files stay the public record. The count lives in Turso, and the site still runs if that database is not connected. `/visits` is the tally. It is not in the menu. A search is classified in the browser, held for the next page in `sessionStorage` under `concord-record-search`, and then removed. That is not a cookie. An email never leaves the browser.

## What this phase builds

**A beacon.** After a page is shown, the browser tells the server the path, the campaign marks on the address, and whether the screen is a phone. It does not send the query string, the user-agent, or an address. The script runs only on the public host. A preview and a laptop do not fill the chart.

**A search, classified.** The search box reports what was typed, in one of five kinds.

| Kind | Kept | Who it usually is |
|---|---|---|
| `number` | The kind, and the bill number (`HB 112`) | Someone who already has a bill. |
| `topic` | The kind, and a topic this site already lists | Someone browsing an issue. |
| `town` | The kind, and a town this site already lists | Someone looking for home. |
| `words` | The kind, and the words, cut at 80 characters | Someone who does not know the number. This is the cold visit. |
| `withheld` | The kind only | An email, a phone number, or a street address. Counted, not stored. |

A lowercase phrase is kept. "Property tax" is the search this phase exists to see. The check does not try to guess that two words are a person, because that guess would hide the phrase. An email, a phone number, and a street number never land. A name that was typed in lowercase can land in the tally. It is a phrase in a count, not a profile, and it is not tied to a visitor.

**A page the owner can read.** `/visits` shows the last 28 days. How many visits. How many by campaign. Which doors. Which bills. The five search kinds, and the phrases under `words`. It is not in the menu. The footer says the site counts visits and does not keep a name or an address. The sentence is not a link.

**Campaign links.** A post uses an address that names itself, because Reddit and Facebook often do not say where the visitor came from.

- Speak, from Reddit: `/upcoming?utm_source=reddit&utm_medium=post&utm_campaign=launch`
- The same door, from Facebook: `/upcoming?utm_source=facebook&utm_medium=post&utm_campaign=launch`

Put the counter up, leave it for a few days, and then post. Those days are the baseline. The first week after is the campaign.

## How the numbers are stored

One row is a day in Concord, plus the thing being counted, plus how many times. The day is `America/New_York`, so an evening post is not split across midnight in UTC.

```sql
create table hits (
  day text not null,
  path text not null,
  source text not null default '',
  campaign text not null default '',
  screen text not null default '',
  n integer not null default 0,
  primary key (day, path, source, campaign, screen)
);

create table searches (
  day text not null,
  kind text not null,
  value text not null default '',
  source text not null default '',
  n integer not null default 0,
  primary key (day, kind, value, source)
);
```

`path` is the pathname only. A bill is already its own address, so the most-opened bills are the most-opened paths under `/bill/`. `screen` is `phone` or `desk`. `source` and `campaign` are the `utm_source` and `utm_campaign` values, or empty. The server accepts only the five kinds, a value of at most 80 characters, and a path that starts with `/`. Anything else is dropped.

The endpoint increments. It does not answer with the tables. `/visits` reads them. If the database variables are missing, the beacon does nothing and `/visits` says the counter is not connected. Publishing the site does not require the database.

## Which free database

The corpus stays in the JSON files. This is a second store, and it is small: a few hundred rows a day once people arrive, and almost none before that.

**Use Turso.** It is SQLite, which is the shape this project already trusts, and the free tier needs no credit card. As published in late 2026 that tier is 100 databases, 5 GB, 500 million row reads a month, and 10 million row writes a month. A visit is one write. The variables are `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`. They are not committed.

Ten days with no queries archives the free group. The rows stay. The next query fails until the group is unarchived, which is one call to Turso's API, or the same call from the Turso CLI. It is not a delete. Do not keep it awake with a pretend visit. That visit would sit in `hits` beside a real person. A scheduled `select 1` every few days keeps the group awake and writes nothing we count. Doing nothing is also fine: unarchive on the morning you want the report. The baseline is still in the tables. Deleting the database is the thing that loses it, and the free plan does not promise to bring a deleted database back.

The others, and why they are not the default:

| Service | Free, late 2026 | Why it is not the one |
|---|---|---|
| GoatCounter | Hosted counts for a public site, no database to run | The right tool if the search table is given up. It will not hold the five kinds cleanly. |
| Neon | Postgres, about 1 GB, compute sleeps after 5 minutes | More database than these two tables. An empty Postgres is not a second platform. Moving the corpus into it later is a different project, and these two tables do not make that move cheaper. |
| Cloudflare D1 | SQLite, 5 GB across the account, 500 MB on one database, 5 million reads a day | Only pays off if the site itself runs on Cloudflare Workers. This one does not. |
| Supabase | Postgres, 500 MB, pauses after 7 days idle | It is an account system beside a database. This phase does not grow a login. |
| Upstash | Redis, a small daily command cap | A counter fits. A list of phrases over 28 days does not, without inventing a second store. |

GoatCounter remains the escape if a token and a table are more than the launch is worth. Page views and campaign links would still answer "did anyone come." They would not answer "number or words."

Do not pick a larger database now so that a later idea has somewhere to live. The later idea is not chosen. A login, a live corpus, and a search that does not read the JSON are each a phase of their own, and each would pick a store for the job in front of it. Two tally tables move off Turso in an afternoon if that day comes. The bill files are the part that would be hard to move, and they are not going into this database.

## What the reading is for

Mostly `number` means the people who arrived already speak the legislature's language. The next push is depth: a hearing, a vote, Follow. Mostly `words` and `topic` means the posts are reaching people who do not have a number. The next push is the front door: Speak, a town, a plain topic. The Reddit row and the Facebook row can disagree. That is the point of naming the link.

## Not this phase

A login. Google and Facebook stay out. Follow stays on this device.

A chart on the home page. `/visits` is for the owner.

Storing an IP address, a user-agent, or the raw query beside a person. The host's own request log is not this table. The beacon's body is the classified fields only.

Putting the rows in git, or in `texts/`, or in any file the daily job commits.

## When it is done

A visit on the public host adds one to a day. A search for `HB 112` lands as `number`. A search for `property tax` lands as `words`. A search that is an email lands as `withheld`, with no value. `/visits` shows those totals for 28 days. The site still loads when the database variables are empty. No name is in the table.
