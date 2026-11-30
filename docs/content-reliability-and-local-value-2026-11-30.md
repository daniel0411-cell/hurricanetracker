# Alert reliability and local content value — 2026-11-30

## Baselines and scope

Freshly fetched origin default main; detached HEAD, no upstream. HEAD and origin/main both `3f02a520513968c54dc88ac9b622504ba20b4515` (0/0). Existing untracked files excluded. Production independently identified through Cloudflare deployments: deployment `55e671e9-5013-4ca9-98c9-bf033e518f8e`, Worker version `2cb179d8-3917-4305-9065-58c7111ce9f0`, Git annotation `9dfe5715efee9263653bdd4150af069a9f9cfba8`; the later baseline commit only adds a receipt.

No evidence establishes the actual AdSense rejection cause. No minimum-traffic threshold, domain-extension penalty, reviewer location, or guaranteed proxy cure is asserted. No account, robots, security, core route, sitemap or dependency changes.

## Observations and changes

At approximately 11:06 UTC, two rounds from this workstation returned HTTP 200 for NWS direct FL alerts and the site's FL/point proxy. FL returned 9 records; Miami point returned zero. The second proxy round was a cache hit. Browser production Florida state page also rendered nine returned records. These are limited client observations, not evidence of Google requests or all-region reliability. Returned records can include recently expired entries; consult individual official issue/expiry times.

`LocalRiskWidget` had confirmed code defects: empty geolocation results could access the first nonexistent feature; malformed data could become an apparent empty result; old requests could overwrite new queries; requests lacked timeouts. Added strict feature/coordinate checks, 8-second ZIP and 12-second NWS timeouts, request generation guards covering geolocation and input edits, honest empty/error messages, check time and point-lookup scope. Direct browser NWS source retained because neither tested route showed a universal outage. No automatic retry loop or claim of complete warning coverage.

Homepage now exposes three existing household tasks near the top even if live feeds fail. Official weather context and the separate outlook remain available; zero named systems does not imply zero hazards. Only homepage editorial revision date changes. A pre-existing stale November 9 disturbance-date expectation in two regressions was corrected to its existing November 24 revision; disturbance content/date itself was not changed.

Six city pages reorder their existing local actions before general hazards: Orlando, New Orleans, Jacksonville, Charleston, Mobile and Pensacola. All city records were compared against HEAD after sorting hazard lists: facts, URLs, source checks and dates remain identical. This improves answer location, not the depth or freshness of the facts.

## City inventory and follow-up

This is a structural/editorial screen of all 33 records, not 33 fresh primary-source investigations. Shared templates alone do not prove doorway abuse. Existing local tasks and reading exercises supply distinct information; quality must be assessed from the actual rendered answer and source support. No bulk deletion/noindex recommendation is justified by this screen.

| City | Existing local task / exercise evidence | Decision |
| --- | --- | --- |
| orlando | Check the County for Shelter Activation; Orlando Reading Task: Is Registration a Confirmed Ride? | Move existing local tasks before general hazards |
| miami | Look Up the Miami-Dade Planning Zone; Confirm Assistance Before Travel | Keep; verify official instructions before next substantive update |
| tampa | Start With the Correct County's Address Map; Check Transport and Shelter Instructions Separately | Keep; verify official instructions before next substantive update |
| houston | Separate Coastal Evacuation From Inland Flood Decisions; Save Three Different Official Checks | Keep; verify official instructions before next substantive update |
| new-orleans | Plan City-Assisted Evacuation Before Activation; Confirm Medical and Mobility Transport Separately; Read Street Flood Reports Without Assuming a Clear Route; Make an Orleans Parish Decision Record | Move existing local tasks before general hazards |
| virginia-beach | Exercise: Two Bridge-Tunnels, One Wrong Assumption | Keep; verify official instructions before next substantive update |
| fort-myers | Read the City's April 30, 2026 ROE Notice; Fort Myers Reading Task: Whose Entry Is Authorized?; Keep the Address and Jurisdiction With the Notice; Separate Four Recovery Confirmations | Keep; verify official instructions before next substantive update |
| key-west | Exercise: Departure Zone and Return Sticker | Keep; verify official instructions before next substantive update |
| jacksonville | Look Up the Duval Address Before Reading an Order; Check JTA Shelter Transport and Its Cutoff; Renew Special Medical Needs Registration Each Year; Keep River Risk Separate From Route Availability | Move existing local tasks before general hazards |
| galveston | Keep Zip Zone Coastal Beside the Actual Order; Connect the Mainland Destination With a Receiving Person; Ask 211 About Assistance, Then Confirm the Operator; Galveston Exercise: Which Part of the Trip Changed? | Keep; verify official instructions before next substantive update |
| corpus-christi | Update STEAR and Identify the Remaining Arrangements; Choose the Right Resource Before Choosing a Road; Separate Business Reentry From Household Return; Corpus Christi Exercise: Three Different Records | Keep; verify official instructions before next substantive update |
| charleston | Read the County's Evacuation Areas Legend; Keep the Zone Revision With Your Record; Charleston Reading Task: Is FEMA Zone AE an Evacuation Result?; Match the Current Order, Not the Map Color Alone | Move existing local tasks before general hazards |
| wilmington | Tree Damage and Outages; Florence 2018: River Flooding Continued After Landfall; Read a River Record Before Applying It to Wilmington; Wilmington Reading Task: Does a Falling Gauge Reopen U.S. 421?; An Identified Shelter Is Not an Open Destination | Keep; verify official instructions before next substantive update |
| savannah | Exercise: Zone B Does Not Mean Return Phase 2 | Keep; verify official instructions before next substantive update |
| mobile | Use Mobile County's Own Lookup and Instruction; A Shelter Page Requires an Opening Check; Turn a 211 Referral Into a Confirmed Journey; Mobile Exercise: Is the Baldwin Plan Transferable? | Move existing local tasks before general hazards |
| biloxi | Keep Evacuation and Flood Maps as Separate Records; Read the Station Identity Before the Water Number; Prepare City Notifications and a Separate Return Check; Biloxi Exercise: Can One Gauge Clear the Trip Home? | Keep; verify official instructions before next substantive update |
| fort-lauderdale | Exercise: The Newsletter Is Not the Alert Registration | Keep; verify official instructions before next substantive update |
| west-palm-beach | Exercise: Backup Power Does Not Supply the Treatment | Keep; verify official instructions before next substantive update |
| lake-charles | Exercise: A Relative's Order and a Service Message | Keep; verify official instructions before next substantive update |
| outer-banks | Exercise: One Regional Name, Two Different Permissions | Keep; verify official instructions before next substantive update |
| myrtle-beach | Match the Rental Address With the Departure Area; A Reversal Pattern Is Not an Optional Shortcut; Confirm the Receiving Site and Transport Separately; Myrtle Beach Exercise: Will the Familiar Exit Work? | Keep; verify official instructions before next substantive update |
| brunswick | Read Glynn's Notification and Evacuation Instructions Together; Turn the Assistance Entry Into a Confirmed Arrangement; Brunswick Reading Task: What Is Still Missing? | Keep; verify official instructions before next substantive update |
| gulf-shores | Find the County Zone for the Lodging Address; Read the Actual Order, Not Just the Category Scenario; Verify the Route and Destination Together; Ask About Transport Before Assuming a Ride; A Visitor Planning Record to Complete Before Departure | Keep; verify official instructions before next substantive update |
| gulfport | Exercise: What Does 'Through This Weekend' Mean? | Keep; verify official instructions before next substantive update |
| norfolk | Look Up the Address Before Comparing Zones; Compare Both the Origin and Destination With the Notice; Plan Crossings Without Assuming Their Availability; Receive and Preserve the City's Instructions; Record Assistance Needs and Confirm the Reply; Practice a Norfolk Destination-Change Scenario | Keep; verify official instructions before next substantive update |
| pensacola | Verify the Opening Before Traveling to a Listed Shelter; Confirm Animal and Care Arrangements Without Mixing Labels; Keep the Shelter Confirmation Connected to the Bridge Trip; Pensacola Exercise: What Does the Saved List Prove? | Move existing local tasks before general hazards |
| brownsville | Exercise: Is a Registry Entry a Ride? | Keep; verify official instructions before next substantive update |
| baton-rouge | Use Red Stick Ready for a Household Contact Record; Separate a Flood Recovery Notice From a Current Warning; Baton Rouge Reading Task: Is the Communication Plan Complete? | Keep; verify official instructions before next substantive update |
| clearwater | Exercise: Three Records With Different Jobs | Keep; verify official instructions before next substantive update |
| morehead-city | Exercise: A Form Download Is Only the Starting Point | Keep; verify official instructions before next substantive update |
| naples | Exercise: Last Year's Registration and a Historic Track | Keep; verify official instructions before next substantive update |
| sarasota | Exercise: A County Account and an Unconfirmed Pet | Keep; verify official instructions before next substantive update |
| port-charlotte | Exercise: A 2024 Status and a New Application | Keep; verify official instructions before next substantive update |

Next priorities: (1) verify time-sensitive assistance registration, shelter opening and reentry instructions against the responsible local authority before substantive rewrites; (2) test whether readers can complete a city-specific decision record from the page, starting with the six reordered pages; (3) compare query intent and entry-page performance in fresh GSC/Bing data before adding pages. The inventory alone does not establish rankings, user engagement or an AdSense outcome.

## Verification

- Local-risk VM regression executes the component script: malformed/empty responses, geolocation empty result, timeout, superseded requests, edits, invalid coordinates and escaped warning content passed.
- Homepage feed/content regressions, city validator, editorial recommendation validator, content-trust and 55-page date contract checks passed.
- Astro check: 244 files, 0 errors, 0 warnings, 4 hints. Initial sandbox run could not write the linked dependency cache; approved rerun passed.
- Actual local SSR image acceptance: 29 representative pages, 46 blog image layouts, 23 resources, 404 and preview restrictions passed.
- Browser homepage desktop observed 1280×720 (client/scroll 1265/1265); phone 390×844 (375/375). Screenshot inspection showed readable tasks and no horizontal overflow. Requested desktop override was 1365×900, but actual dimensions above are the acceptance record.
- Local alerts phone 390×844 (375/375). ZIP 33101 lookup reached the bounded lookup-error message in this local environment; this is not recorded as successful live ZIP delivery. Production lookup must be tested separately after release.
- Existing image assets and representatives are reused; no new image or copyright claim added.

Final `npm run build` passed. One sandboxed rerun failed on a local-listener permission; the approved final full build completed. Existing duplicate public/route robots build warning persists.

Release and production acceptance are recorded below.

## ZIP interface compatibility correction

First production browser acceptance exposed an overly strict coordinate type check: the existing ZIP API returns latitude/longitude as decimal strings (verified HTTP 200 for 33101, `25.7791`, `-80.1978`). Added strict decimal-string conversion before numeric range checking; null, blank, boolean, malformed and out-of-range values remain rejected. Added real-shape ZIP response coverage. This corrects a defect introduced in the first release; the original tests used numeric coordinates and missed that contract. Local ZIP upstream availability remains separate from the production result. Full build and local-risk regression passed after correction.

## Final release acceptance

- App commits: `8a44b5b` plus ZIP contract correction `517831eef395a66d6140cc5108629668744d5299`, pushed normally to origin/main after fresh fetch checks. Existing untracked work preserved.
- Production origin: https://www.hurricanetracker.cc/
- Independently retrieved final Cloudflare deployment: `d1b25a55-10c1-4699-ab9f-15adbfb9507b`, created 2026-11-30 11:23:31 UTC (19:23:31 Asia/Shanghai), annotation `Git 517831e: validate ZIP numeric strings and local alert requests`.
- Worker version: `a3d5be1c-72fb-4d64-bc19-27417852cde1`, 100% traffic.
- Browser final-production ZIP 33101 completed successfully: returned no active NWS alerts, explicitly said this was not an all-clear, and displayed ZIP scope/check time at approximately 19:24 Asia/Shanghai. Initial post-click loading was observed before the result; not mistaken for completion. Device geolocation was tested in regression fixtures, not with the user's real location.
- Final-production desktop homepage actual viewport 1365×900, client/scroll widths 1350/1350. Phone homepage and Orlando 390×844, client/scroll widths 375/375. Orlando rendered county shelter and registration-reading tasks before general rain/tornado risks. Screenshot review found no clipping, distortion or horizontal overflow.
- Temporary screenshots: `/tmp/hurricane-production-home-desktop.jpg`, `/tmp/hurricane-production-home-mobile.jpg`, `/tmp/hurricane-production-alerts-mobile.jpg`. Desktop/mobile homepage captures inspected visually; assets remain governed by the existing image standard.
- Production SEO endpoint verification passed across host/scheme redirects, ads.txt, robots, policy and sitemap endpoints. User-Agent strings were simulated client requests, not genuine Google network evidence. No conclusion about actual Google crawling or AdSense acceptance follows.
- Final type check: 0 errors, 0 warnings, 4 hints; complete build passed. City facts/dates invariant, homepage feed, content date and local-risk regressions passed.

Final-deployment rendered image acceptance rerun passed: 29 representative pages, 46 blog layouts, 23 resources, 404 and preview restrictions. The receipt commit only adds this acceptance record; production application remains `517831e`.
