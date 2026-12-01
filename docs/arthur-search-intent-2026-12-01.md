# Arthur search-intent follow-up — December 1, 2026

## Baseline and production

Detached HEAD with no upstream; fresh origin/main and HEAD both 0811dc9610d230219b0815d94ae08f7d61123a28, 0/0. Existing untracked notes and node_modules symlink excluded. Independently listed Cloudflare production deployment 48e3fcb4-e077-4e96-a294-d11e7b39c8ba (2026-12-01T09:22:26.389777Z), Worker e26e35d7-5d1d-4305-be8a-b20fc5c16b10 at 100%, annotation identifies application commit 37a8756. Baseline 0811dc9 adds its documentation receipt.

## Evidence and limits

The prior GSC extraction (not fetched again in this follow-up) recorded November 30 exact `hurricane arthur` → `/storm/2026-arthur/`: 479 impressions, zero clicks, position 7.9. See the existing November 30 action plan and December 1 product-handoff report for broader datasets.

Browser observations on December 1, US/English search parameters, location displayed as Los Angeles:

- https://www.google.com/search?q=hurricane+tracker+Arthur&gl=us&hl=en mixed 2014/historical and 2026 storm resources. This is a related query, not the exact GSC query or a representative ranking sample.
- https://www.google.com/search?q=hurricane&gl=us&hl=en contained official NHC, definition/knowledge results, videos and other features; our site was not visible in the returned first-page results. Mixed intent and competition are observed, not a proven cause of sitewide CTR.
- https://www.google.com/search?q=site%3Ahurricanetracker.cc+hurricane+tracker&gl=us&hl=en showed the homepage with its current broad tracking description. Live page had a Gulf-specific extracted snippet despite current all-basin metadata. A site-filtered query does not establish general-query rank; stale indexing versus query-dependent extraction cannot be distinguished here. No technical defect inferred.

Homepage already presents status, map and ZIP alerts. Live page already separates feed status and official products. No evidence justified another title change. Existing Arthur year navigation was retained; this batch deepens the evidence behind it.

## Primary sources verified in browser

All observed December 1, 2026:

- https://www.nhc.noaa.gov/archive/2014/ARTHUR.shtml and https://www.nhc.noaa.gov/archive/2014/al01/al012014.update.07040328.shtml — update published 11:30 PM EDT July 3, 2014: landfall about 11:15 PM EDT / 0315 UTC July 4 over Shackleford Banks; 100 mph cyclone maximum sustained wind, 976 mb operational pressure. Cape Lookout station 77 mph sustained / 101 mph gust are separate observations.
- https://www.nhc.noaa.gov/archive/2020/ARTHUR.shtml and https://www.nhc.noaa.gov/archive/2020/al01/al012020.public.012.shtml — final Advisory 12, 1500 UTC May 19, 2020: post-tropical, 60 mph, 991 mb, 36.8N 68.6W, about 400 miles ENE of Cape Hatteras; dangerous surf/rip-current warning.
- https://www.nhc.noaa.gov/archive/2026/ARTHUR.shtml and https://www.nhc.noaa.gov/archive/2026/al01/al012026.public.008.shtml — final Advisory 8, 0300 UTC June 18 / 10 PM CDT June 17, 2026: post-tropical, 35 mph, 1000 mb, 29.7N 94.5W. Inland rainfall forecasts are forecasts, not observed totals.

## Changes and measurement

Arthur comparison now provides dated 2014 landfall and 2020 final-status snapshots, precise source links, and instructions for comparing identifiers, time zones, sustained winds versus gusts, and operational versus best-track values. Replaced unspecific historical peak/minimum fields with directly verified, explicitly labeled operational measurements; these are different measurements, not a claimed correction to best-track intensity. Only this substantially edited page's revision dates changed. No route logic, title, image, sitemap, security or AdSense changes.

After recrawl, compare exact `hurricane arthur` by landing page, country and device over complete 7/14-day windows. Separate year-qualified queries and current-weather intent; compare positions and impressions alongside clicks. Do not attribute changes to this edit alone or guarantee CTR, thumbnail display or approval. Consider further historical depth only if query evidence supports it, avoiding duplicate indexable year pages.

Validation: npm run check passed (244 files, 0 errors, 0 warnings, 4 existing hints); npm run build and git diff --check passed. Built Worker at localhost:4323 confirmed HTTP 200 without redirects and new content present. The first local run used Wrangler's default route-derived upstream and redirected to production; that result was discarded as local evidence. Restarted with --local-upstream localhost and reran SSR acceptance: 29 representative pages, 46 blog layouts, 23 image resources, 404/preview restrictions passed. Arthur desktop 1440×900 and mobile 390×844 actual viewports had no horizontal overflow; visually inspected comparison cards and tables. Arthur currently has no body image; this batch introduces no new material or image claims. Release: application commit 7548032 pushed to origin/main after a fresh fetch confirmed 1/0, then fetched again to confirm 0/0 before deployment. Cloudflare deployment 3448beda-3c61-46cc-acf4-9ac328d8cedb, created 2026-12-01T09:40:09.436226Z, independently listed with Git 7548032 annotation; Worker 040577f5-43ac-4b31-91f9-17269d58617e at 100%. Production https://www.hurricanetracker.cc/storm/2026-arthur/ visibly contains the new section, canonical unchanged and December 1 schema revision present. Actual 1440×900 / 390×844 production viewports had no horizontal overflow. Production image acceptance passed all 29 representative pages, 46 blog layouts, 23 resources and index restrictions. Screenshots: /tmp/hurricane-arthur-2026-12-01/production-desktop.jpg and production-mobile.jpg (temporary evidence, not committed).
