# Search review and five official-product handoffs — 2026-12-01

## Version and scope

Observed December 1, 2026 (Asia/Shanghai). Origin fetch/push: https://github.com/daniel0411-cell/hurricanetracker.git; remote default main. Detached HEAD without upstream, retained deliberately. Freshly fetched origin/main and HEAD both eb1d51f4f44d8ab0ae0bebe51a645ab7913e8b18, 0 ahead / 0 behind; pre-existing untracked documents and node_modules symlink excluded. Changes build on that commit. No dependencies, route logic, sitemap, security or advertising-account changes.

Cloudflare deployment records independently confirmed the preceding production deployment: 1e7d444e-752e-408b-9cf0-3f809eac23e4, created 2026-12-01T03:37:26.090607Z, message Git 90483a1; Worker e79f1094-ac4b-4790-b1ef-6360091f2957 at 100%. Baseline eb1d51f adds the previous release receipt to that application commit. Canonical production: https://www.hurricanetracker.cc/.

## Observed search evidence

Signed-in Chrome UI, selected property hurricanetracker.cc. Snapshot collected December 1. GSC and Bing have different completed-data windows; do not compare their totals directly.

GSC 28 days November 2–29: 56 clicks, 41,669 impressions, calculated CTR 0.1344%, average position 15.6. Homepage: 6 / 26,018 / position 11.0; live: 13 / 3,611 / 31.5 (clicks / impressions / position).

GSC comparison dialog explicitly showed November 23–29 versus November 16–22: clicks 15 versus 8; impressions 15,055 versus 13,899; calculated CTR 0.0996% versus 0.0576%; position 15 versus 14. UI rounds both CTRs to 0.1%. Chart accessible dates were malformed and were not used to identify the period.

- Query hurricane: 0 clicks / 9,094 impressions / position 9.4 versus 0 / 9,908 / 10. It accounts for about 60.4% of total impressions; query rows are not a complete reconciliation of totals.
- US: 13 clicks / 12,956 impressions / position 13.5 versus 5 / 12,798 / 13.3; about 86.1% of impressions.
- Desktop: 4 / 11,444 / 14.8; mobile: 9 / 3,542 / 15.7; tablet: 2 / 69 / 9.8. Device CTR differences have small click samples and different query mixes.
- Homepage: 1 / 8,401 / 10.7 versus 1 / 10,424 / 10.9. Live: 2 / 1,971 / 21 versus 3 / 565 / 38.5. Georgia: 4 / 334 / 8.6 versus 2 / 186 / 12.7.
- Arthur: query arthur had 481 impressions, position 7.9 and no clicks. Requires a separate verified historical/event intent review; no event data changed here.

Bing selected summary filter is **Web and Chat**, not Web-only. Its detail tables explicitly label themselves Web only. Nominal seven-day selection November 24–30 has data only through November 28; comparison effective windows November 24–28 versus November 17–21. Summary: clicks 23 versus 113; rounded impressions 5.6K versus 9.7K; CTR 0.41% versus 1.17%; position 9.1 versus 6.6. Do not reconcile potentially mixed summary totals against Web-only tables. Nominal 30-day summary November 1–30 (available through November 28): 478 clicks / 41.8K impressions / 1.14% / position 7.3.

Bing seven-day Web-only pages: Gulf 7 clicks / 472 impressions / position 8.67 versus 24 / 775 / 5.72; season 4 / 763 / 8.54 versus 15 / 2.3K / 6.39; disturbances 2 / 175 / 8.67 versus 27 / 2.4K / 4.06; live 0 / 484 / 12.20 versus 3 / 679 / 10.42; radar 0 / 238 / 11.37 versus 5 / 497 / 10.75. US: 20 / rounded 4.8K / 9.30. Desktop: 11 / rounded 4.9K / 9.86; mobile: 12 / 713 / 6.31.

Confirmed: GSC clicks rose from a small base; broad-query exposure dominates. Bing exposure and ranking declined alongside CTR. Not established: updates caused either change, bots explain exposure, seasonality caused Bing's decline, or Google is displaying our supplied titles/descriptions. No fresh US SERP title/snippet inspection was completed in this batch. Avoid title churn based on these aggregate data alone.

## Five existing guides improved

No new indexable pages or image assets. Retain existing titles/descriptions and reviewed illustrations. Update only five material content revision dates.

| Route under /hurricane-tracker/ | Prior observations | Added reader value |
| --- | --- | --- |
| spaghetti-models/ | GSC 28-day 1 click / 219 impressions / position 21.9; latest week 1 / 91 / 18.6 | Official Forecast Discussion entry; valid-time matching; wind probabilities versus counting model lines |
| path/ | Bing recent Web 0 / 54 / 11.24 | Current products separated from Irma exercise; forecast position versus hazardous-wind onset; no-active-system fallback |
| hurricane-landfall-forecast/ | GSC 28-day 1 / 31 / 6.4; latest week 1 / 11 / 5.6 | Arrival-product selection, time-zone fields, unresolved contour values and separate local instructions |
| tropical-storm-vs-hurricane/ | GSC 28-day 0 / 409 / 19.9; Bing recent Web 0 / 15 / 5.80 | Public Advisory fields, warning/classification distinction and between-advisory Update scope |
| gulf/ | GSC 28-day 1 / 103 / 22.2; Bing recent Web 7 / 472 / 8.67 | Direct Atlantic outlook, X versus shaded region versus arrow, existing-cyclone products and local handoff |

These are usefulness improvements, not demonstrated CTR gains. Historic exercises retain their original source-check dates and limitations; December 1 supplemental checks cover product definitions/navigation only.

## Verified primary sources

Browser observation December 1, 2026; no publication date displayed for the definition pages, so observation is not represented as publication.

- https://www.nhc.noaa.gov/aboutnhcgraphics.shtml — arrival definitions, seven-day outlook symbols/regions and text/graphic timing; #TOA for arrival definitions.
- https://www.nhc.noaa.gov/aboutnhcprod.shtml — Forecast Discussion, Public Advisory, Wind Speed Probabilities and Tropical Cyclone Update definitions.
- https://www.nhc.noaa.gov/cyclones/ — basin navigation and active list. No tropical cyclones listed in Atlantic/Eastern/Central Pacific at observation. Active-storm product menus therefore could not be exercised; instructions also rely on official product definitions. This observation is not frozen into the articles as current weather.

Existing historical sources were not re-audited in this batch. No household forecast, current local warning or address-specific arrival time was verified.

## Validation and follow-up

Astro check: 244 files, 0 errors, 0 warnings, 4 hints. Build passed after granting local temporary-listener permission. Actual built Worker image acceptance passed: 29 representative pages, all 46 blog image layouts, 23 image resources, preserved 404 and preview restrictions. Responsive and final production acceptance recorded below when complete.

Next priorities: (1) verify actual US search presentation and homepage/live intent for broad hurricane queries before changing their titles; (2) verify Arthur event/year intent against primary records; (3) review season/radar/disturbances declines in Bing by matching queries and rank; (4) evaluate this batch after 14–28 complete days using matched page/query, US/device and position bands. Compare seasonal demand separately. Do not claim guaranteed thumbnails, CTR increases or AdSense approval.

Responsive local acceptance: all five edited guides checked at actual 1440×900 and 390×844 viewports; no horizontal overflow. Images completed on mobile; initial desktop offscreen Joaquin details were pending lazy loading, then all five Joaquin images were confirmed loaded with nonzero natural dimensions. Inspected desktop two-column details and mobile stacked captions visually. No new image-material gaps were introduced or claimed resolved by this batch.

## Production receipt

Application commit 37a8756b8c0044bee1a35666d3f650d1efa35b78 pushed to origin/main after a fresh fetch showed 1 local commit and 0 remote-only commits. A second fetch before deployment confirmed exact equality (0/0).

Deployment 48e3fcb4-e077-4e96-a294-d11e7b39c8ba, created 2026-12-01T09:22:26.389777Z (17:22 China time), independently retrieved from Cloudflare deployments list. Message identifies Git 37a8756; Worker e26e35d7-5d1d-4305-be8a-b20fc5c16b10 serves 100%.

All five canonical production pages visibly show new sections and December 1 revision metadata. Desktop checks at 1440×900 found no horizontal overflow; production path guide additionally checked at 390×844 without overflow. Screenshots saved locally to /tmp/hurricane-search-2026-12-01/desktop.jpg and mobile.jpg (temporary evidence, not committed). Full production image acceptance passed: 29 representative pages, 46 blog layouts, 23 image resources, 404/preview restrictions. Final npm run build passed after the last copy edit. No CTR outcome is inferred from successful deployment.
