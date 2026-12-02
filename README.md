# record

The public track record of THE SIMPLIFIER. Gold, silver and platinum.

**Live record: https://thesimplifier7.com/**

<!-- 24 Sep 2026, note 33, reached by note 35. This read: "Every call is named before the week opens and graded after the week closes." -->
Every call is named in advance and graded after the week closes. The wins and the misses sit in the same place. Nothing is ever removed.

The file only grows. The commit history of this repository is the proof. If a call was wrong, it is still here.

## How a call is graded

Every claim is published with the exact weekly close that would prove it wrong. That number goes out with the call, before the move.

On Friday at the weekly close, every open claim is graded in public. Held, wrong, or never reached.

A level that was never reached is marked no test. It counts for neither side. It is never banked as a win.

The page states counts only. It does not publish a strike rate in headline type, because a percentage on a small base becomes an argument about the denominator instead of a record. The rate is written beside its base in the note under the tally, and a reader who does the division will find the count was already honest.

Grades are not restamped to fit a rulebook written after them. The standard tightened on 3 July 2026. Earlier entries are marked pre-standard and left exactly as they were graded.

Corrections are published on the page as numbered notes. Notes are never renumbered. Replaced copy is kept in the source beside the line that replaced it. That includes the corrections against me.

## Cadence

<!-- 24 Sep 2026, note 33. This read: "A call is named on Sunday night, before the market opens, and written into this file open, so the commit timestamp sits hours before the tape exists." -->
<!-- 12 Nov 2026, note 69. This read: "A call is named on Monday evening, on the week's own opening box after it freezes and before the first 8h close after that, and written into this file open, so the commit timestamp sits before any close through the box. Until 20 September 2026 calls were named on Sunday night, before the market opened (note 33). It is graded on Friday at the weekly close, 23:00 in Spain, and nothing is graded before the candle closes." -->
The weekly series ran from June 2026 to the close of Friday 6 November 2026 (note 69). In it a call was named on Monday evening, on the week's own opening box after it froze and before the first 8h close after that, and written into this file open, so the commit timestamp sat before any close through the box. Until 20 September 2026 calls were named on Sunday night, before the market opened (note 33). Each was graded on Friday at the weekly close, 23:00 in Spain, and nothing was graded before the candle closed. Its rows, closes, grades and count stay as they are.

## The daily series

From 12 November 2026 (note 69) a level is named for gold, silver and platinum on every trading day, posted on X at 08:00 CET. Each level is a floor or a ceiling, and each has one Exit: a daily close through it. A floor exits on a close below it. A ceiling exits on a close above it. A close exactly on the level counts as held. Held means the day closed on the side I named; it is not a trade result. The close is 17:00 New York, 23:00 Madrid in most weeks, read off my own chart. The page is https://thesimplifier7.com/levels.html.

The days are in daily.json, one entry a day. In the morning:

    { "date": "2026-11-12", "post": "https://x.com/TheSimplifier7/status/<the post>", "levels": [ { "metal": "Gold", "level": "<the level>", "side": "floor" }, { "metal": "Silver", "level": "<the level>", "side": "ceiling" }, { "metal": "Platinum", "level": "<the level>", "side": "floor" } ] }

After that day's close the same entry gains "closes": { "Gold": "<the close>", "Silver": "<the close>", "Platinum": "<the close>" } and "read": "23:05 CET". A day on which none is named is { "date": "<the day>", "none": true }, and a day the market is shut goes in "closed". A level carries its metal, its figure and its side and nothing else: no odds, no target, no words. No grade is typed. daily.js works each one out from the side, the level and the close, in the build and in the page alike, and the page reads daily.json when it opens, so a day added to daily.json shows at once. After any edit to daily.json:

    node make_daily.js && node make_home.js && node verify_daily.js

and upload daily.json, levels.html and index.html together. verify_daily.js refuses an upload whose pages are not the ones daily.json draws, a day dated after today in Madrid, or a close on file before the close has printed. A weekday with nothing on file is drawn as not on file, never left out. The 08:00 post on X is the original; if the page and the post ever differ, the post stands and the difference goes in "corrections". The daily series is counted on its own and is not added to the weekly count.

## The standing calls

Two directional calls run on their own clocks, one for the year and one for the swing, and they are never counted in the tally. Each one carries the condition that would end it. Since the ruling of 29 August 2026 a swing clock turns on structure crossing structure, not on a price close, and the board under each call shows where every metal closed against its own line as confirmation, not as the trigger.

## What else is here

The wrong ones, in full, at https://thesimplifier7.com/misses.html. The banks' gold, silver and platinum targets, graded on the close, at https://thesimplifier7.com/targets.html. The indicator the record is read from, at https://thesimplifier7.com/method.html. Guest rows, graded by the same rule, at https://thesimplifier7.com/guest.html. The live tally on any page, one script tag, at https://thesimplifier7.com/embed.html.

The lab, from 21 November 2026: make_lab.js writes lab.html, the indicator lab's cards. Every concept the crowd swears by, counted on his broker's one minute gold from January 2013 against a baseline named before the run, with a verdict: holds, does not hold, or a lead. Every figure on a card is typed from a count's own output in the lab, named in the script beside it; the desk's line on a card is his and shows only once he has written it. The band carries The lab, and the foot's first link is the lab, where it read The record (his word, 21 November 2026: "i don't use the record anymore"). record.html stays whole. After a new card: node make_lab.js && node make_sitemap.js.

The bin and the caliper, from 2 December 2026: make_bin.js writes bin.json, the data /bin reads, from lab_desk.json, the lab's one desk file. Every entry carries a permanent slug, locked in bin_slugs.lock: a slug is never renamed and never removed, and a bin entry keeps its date. Slugs held back for entries the lab has not cleared sit in the lock as SHA-256 hashes, and nothing may take one until the upload that clears it. The optional figures (sample size, date span, timeframe) appear only where the lab's records verify them, and a timeframe under 30 minutes fails the build. caliper.json holds /caliper's layers; a layer shows only once it is published on lab.html with that date, and a row needs its count and interval. An entry counted before the 30 minute floor carries one label, "Counted before the 30 minute floor (no current verdict)", and no timeframe. From 3 December 2026 a new bin entry is one idea, its headline naming the habit tested. The public files name no internal card or run; the lab runs its own leak check before every upload. After any edit to lab_desk.json or caliper.json: node make_bin.js && node verify_bin.js (a new entry: node make_bin.js --append).

The pages, from 2 December 2026: make_bin_page.js writes bin.html from bin.json alone, filtered All, In the bin, On the bench and Shipped, each entry under its slug as its anchor; an entry with a floor_note prints that note as the lab wrote it, never a timeframe. make_caliper.js writes caliper.html from caliper_contracts.json (CME contract sizes, each with its source, read 2 December 2026) and caliper.json, and shows a published layer only once lab.html carries its headline figure. caliper.js holds the Caliper's arithmetic and runs the page; the share link after # carries risk, metal and stops, never the account size, which stays in the reader's own browser storage. test_caliper.js checks the arithmetic, the link and the page. After either data file changes: node make_bin_page.js && node make_caliper.js && node test_caliper.js && node make_sitemap.js.

The page is dark since 6 September 2026. The switch in the masthead that turned the paper ground on was taken off on 10 November 2026 (note 68).

The look, from 12 November 2026 (note 70): every page is set by one last layer, brand.css, in ASSAY. Barlow at 400 and 500 for words, IBM Plex Mono for figures, hairlines and square ivory buttons, sentence case, gold for a line and nothing else, red for a line that broke. The front page and levels.html load brand.css alone; the other pages load it last, over their older layers. house_parts.js holds the band, the bar on a phone and the foot; make_house.js and make_band.js renew them on the pages written by hand, and make_band.js is run after make_house.js whenever house_parts.js changes.

The plate, from 12 November 2026 (note 70): plate.js draws the record's rosette under the levels on the front page and levels.html and behind the last lines on the record, from the record's seal, the SHA-256 of every row as assay-core.js keys it. The seal is written into each page as data-seal when the page is built (make_home.js, make_daily.js, make_scene.js), so plate.js asks the network for nothing, and make_scene.js --check fails on a seal that is not the one record.json gives. After any change to a row, run the routine and the seal follows. make_daily_card.js draws card_daily.jpg, the card under a link to the front page, the record, levels.html and the mentorship page, in ASSAY, with the record's seal struck as a coin; run it after any change to a row.

## The files

index.html is the record. Every row, note, standing call and provenance line lives in it, as data the page renders. record.json is the same ledger as JSON, written by make_record_json.js and never edited by hand. misses.html is written by make_misses.js. The tally cards, the first frame of every video, are written by make_tally_card.js. The share card that timelines show for the link is written by make_share_card.js from one graded row, so it can never claim a count the ledger does not hold. verify_record.js is run before every upload and refuses the upload if the page disagrees with itself.

After any edit to index.html:

    node make_record_json.js && node make_bank_pages.js && node make_tally_card.js && node make_misses.js && node make_link_cards.js && node verify_record.js

THE DAY'S LINE, from Tuesday 20 October 2026 (note 47). After each close from Tuesday to Thursday, read the same 8h chart on the bar that closes at 23:00 Madrid time and add one line at the foot of days.txt, in the GitHub editor, then commit it. The line is the date, then each metal named that week with its close and the two odds The Fan prints on the week's row, CLOSES ABOVE and BELOW, as printed, then the word chart and the snapshot: the link TradingView gives a snapshot, or an image uploaded beside the record, one for the line or one for each metal in the order the line reads them. For example, with your own figures in place of the capitals:

    YYYY-MM-DD gold CLOSE above N below N silver CLOSE above N below N platinum CLOSE above N below N chart https://www.tradingview.com/x/XXXXXXXX/

A day with no reading is the date and the words no reading. A line is never edited or removed. If the page says a line could not be read as typed, type the day again on the next line and commit it; both stay. A figure found wrong against its snapshot stays as typed, and the desk writes a note. verify_record.js check 22 reads every line, and the page shows each one the moment it is committed.

<!-- 24 Sep 2026, note 37. This read:
    node make_record_json.js && node make_tally_card.js && node make_misses.js && node verify_record.js
make_bank_pages.js joined the routine with note 35, and make_link_cards.js with note 37. -->
make_bank_pages.js writes a page and a link card for every bank row. make_link_cards.js draws the link card of every other page beside the record, from record.json, and verify_record.js refuses an upload whose cards are older than the record. Every page but the embed and the seal counts its visits with GoatCounter: no cookies, no personal data.

<!-- 10 Oct 2026, note 48. -->
The cards, from 10 October 2026 (note 48), are drawn in the record's navy and in Barlow and Barlow Condensed, the faces the page has worn since note 47: the week card, the link cards, the bank cards and the tally cards. On a machine that cannot reach Google Fonts, set CARD_FONTS (or BANK_FONTS) to a folder of the @fontsource woff2 files, Barlow latin 400, 500, 600 and 700 and Barlow Condensed latin 600, 700 and 800 beside the IBM Plex Mono and Newsreader files, or a card renders in a stand-in face. The week card's og:image line carries ?v= and its fingerprint, as the other cards' lines do.

<!-- 28 Oct 2026, note 61. -->
The cards, from 28 October 2026 (note 61), are drawn in ASSAY, the record's design system: assay_build.js draws them from record.json with assay-core.js and assay.css beside it, and make_week_card.js runs it for the link card. Every card carries a seal whose rosette is drawn from the SHA-256 of the rows it shows, one line per row, oldest first, `number|date|metal|level|side|grade|close`, so anyone can recompute it from record.json. The tally cards, the bank cards and the other pages' link cards keep their drawing until they are redrawn, each with a note.

From 31 October 2026 (note 64) the engraving that lay behind the chart is no longer loaded (lamp.js stays in the repository), and sharp.css, loaded last on every page, takes off the frosted glass, the drift of the chart and the light cones, and sets the small labels in plain case. The gold button offers The Fan's trial through Stripe.

The head of the page, from 29 October 2026 (note 63), has one light that the reader holds: lamp.js and lamp.css, loaded after the scene. Under the scene's chart lies the record's seal, engraved, drawn from the SHA-256 of every row in record.json by the same key as the cards; it shows only where the light falls. With scripts off, or without WebGL, the scene shows as before, without the engraving. lamp.css also draws the page in ASSAY: the band, the buttons, the sections and their spacing, the foot and the bar at the foot of a phone, with open drawn in ivory instead of blue. The ground is dark for everyone (dark_ground.py, the same note). It moves no figure and types none.

<!-- 10 Oct 2026, note 49. -->
The archive, from 10 October 2026 (note 49): .github/workflows/archive.yml runs on every upload to main. It waits until GitHub Pages serves the upload, checked byte for byte, then keeps a copy with the Internet Archive of the record and record.json under the upload's own commit (?commit= and the full hash), the commit's page on GitHub, the record, record.json and days.txt at their plain addresses and the pages the upload changed, reads each copy back, and asks Software Heritage to take the whole history. It writes nothing back and its permission is read only. A web upload flattens folders (note 36), so the file is made on GitHub with Add file, Create new file, and its name typed with the slashes. A red run on the Actions tab is run again with Re-run jobs. Every copy: https://web.archive.org/web/*/thesimplifier7.github.io/record*. verify_record.js check 24 refuses a clone without the workflow.

The read's own line, from 10 October 2026 (note 49): READ_LINE in index.html fixes the rows it counts (every row named with its odds, from the week of 28 September 2026 to the week of 20 September 2027), the one close it is graded on (Friday 24 September 2027), its arithmetic (the holds expected plus 1.645 times the square root of twice the sum of odds times one less odds) and its three words: ahead of the odds, level with the odds, behind the odds. The odds board draws it, record.json carries it as grammar.read_line, and verify_record.js check 23 recomputes it from the rows and refuses any change to the ruling.

<!-- 11 Oct 2026, note 50. The paragraph under this comment read "the animation under The Chart and on the Method page" and "read from index.html on the record and from record.json on the Method page", and its last sentence "whose pages stop loading it". -->
descent.js, from 25 September 2026 (note 41), is the animation under The Chart on the record, and was on the Method page until 11 October 2026: the record's closes and levels, read from index.html, then an illustration of the last week, its trades and its orders, the people and the machines behind them, the matching engine and the metal in the vault, the source of every fact in its words named on screen and in the file's header. It changes no row and needs no step in the routine. verify_record.js check 19 refuses an upload whose record stops loading it, whose captions break the brand law, or whose animation asks the network for anything but record.json.

<!-- 12 Nov 2026, note 70. This read: "The emails: after the routine, node make_email.js monday writes the Monday Level from the rows named that day, and node make_email.js friday the Friday grade from the rows graded on that close, into mail/, which is not part of the site. Every figure in them comes from record.json." -->
The film and the tick book, 12 November 2026 (note 71): movement.js, the film of The Fan's inner workings, is removed. The tick book is retired: ticks.js, seal.html, seal_tick.js, grade_tick.js, grade_week.js and verify_ticks.js are removed, tick.html says the book is retired, and record.json no longer carries it. verify_record.js refuses an upload that has any of those files beside the record.

The emails: The Monday Level closed on 12 November 2026 (note 70). The forms are off every page, the people on the list are told once and the list is deleted. make_email.js stays in the folder and is no longer run.

---

I name the line. I do not forecast. I grade in public.

**Named before. Graded after. Nothing deleted.**

Posted first on X: https://x.com/TheSimplifier7
