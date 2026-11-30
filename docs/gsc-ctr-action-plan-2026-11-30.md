# GSC click-through diagnosis and action plan — 2026-11-30

## Evidence and limits

Read the signed-in GSC web-text-search report in Chrome on November 30. The latest seven-day chart covers **November 22–28**, last updated approximately four hours before observation: **11 clicks, about 13.2k impressions (rounded UI), 0.1% CTR, average position 14.7**. The partial 24-hour report had 3 clicks / 2,095 impressions / 0.1% CTR / position 19.8; it is not a complete-day comparison.

| Query | Clicks | Impressions | CTR | Average position |
| --- | ---: | ---: | ---: | ---: |
| hurricane | 0 | 7,724 | 0% | 9.2 |
| hurricane arthur | 0 | 479 | 0% | 7.9 |
| hurricane melissa 2026 update today tracker | 0 | 74 | 0% | 8.5 |
| hurricane melissa 2026 update tracker | 0 | 54 | 0% | 8.8 |
| hurricane forecast | 0 | 52 | 0% | 30.5 |
| track current hurricane paths and review latest noaa safety advisories | 1 | 45 | 2.2% | 5.0 |
| is there a hurricane coming to georgia | 1 | 42 | 2.4% | 4.0 |
| hurricane tracker | 0 | 40 | 0% | 44.0 |
| louisiana hurricane tracker | 0 | 34 | 0% | 41.7 |
| national hurricane center satellite | 0 | 30 | 0% | 8.2 |

Query rows are selected observations, not an exhaustive export; privacy filtering and aggregation prevent treating their sum as the site total. A single click is not enough to establish a reliable CTR advantage. Average position does not mean every impression occupied that exact slot.

Confirmed landing pages:

- Exact `hurricane`: homepage 6,455 impressions / 0 clicks / position 9.2; live tracker 1,276 / 0 / 9.6; season guide 1 / 0 / 1.0. Page-grouped impressions can overlap and must not be added as a reconciliation with query totals.
- Exact `hurricane`, countries: US 7,705 impressions, 0 clicks, position 9.2. Devices: desktop 7,295 / 0 / 9.2; mobile 429 / 0 / 10.5. This unusual mix does **not** establish bots, invalid impressions or a tracking fault.
- Exact `hurricane arthur`: `/storm/2026-arthur/`, 479 / 0 / 7.9.
- Exact `hurricane melissa 2026 update today tracker`: `/hurricane-tracker/storm/melissa/`, 74 / 0 / 8.5.

Whole-site page rows, sorted by clicks: Georgia 2 / 316 / 0.6% / 8.9; homepage 1 / 6,970 / UI-rounded 0% / 10.5; live 1 / 1,865 / 0.1% / 19.4; spaghetti models 1 / 89 / 1.1% / 21.5; watch-versus-warning blog 1 / 52 / 1.9% / 11.3; Wilmington 1 / 43 / 2.3% / 8.7. Homepage CTR is nonzero (about 0.014%), despite rounded display. These are different populations from the exact-query rows.

## Interpretation

1. **Exposure composition dominates the aggregate.** `hurricane` accounts for roughly 59% of the rounded total impressions. It is broad, not explicitly a tracker request. Its lower-first-page average position and mixed intent are plausible contributors to low clicks. No US search-result screenshot or rendered title was captured here: competition, Google-generated answers, weather panels and title rewriting remain unverified explanations.
2. **There are specific intent/year mismatches worth fixing.** Melissa's query asks for 2026/today, whereas the editorial source is the 2025 historical report. Make that historical year unmistakable and give a separately verified current-feed path; never fabricate a 2026 event or call a historical report live. Arthur's 2026 page already distinguishes Arthur 2014/2020/2026; its chooser was present before this release. Do not present it as a new fix or rename a 2026 record as 2014 to gain clicks. Determine which year searchers want before expanding a sourced comparison.
3. **Some terms first need better ranking.** Positions around 30–44 for forecast/tracker/Louisiana limit exposure quality; description changes alone are unlikely to solve these. Strengthen task-specific official-source interpretation and local usefulness rather than repeating the broad term.
4. **Specific needs are a promising direction, not proven winners.** Georgia threat questions, Wilmington, warnings and forecast-reading tasks generated clicks on small samples. Develop those useful answers and assess qualified query groups, not sitewide CTR alone.

## Prioritized next work

| Priority | Page / intent | Concrete work | Acceptance / measurement |
| --- | --- | --- | --- |
| P0, this release | Six historical name trackers | Use the existing year-specific editorial title/description; place sourced report before generic current-status/tools; retain unavailable-feed safeguards and live mode when actually active. | Render all six, compare HTML/JSON-LD identity, mock healthy/failed/stale/active feeds; never label historical observations current. |
| P1 | Homepage + live | Keep their purposes distinct: homepage selects tracking/local/preparation paths; live page answers current systems, map and data time. Before another title experiment, capture the actual Google title/snippet for the target country/device and inspect the above-fold answer. Avoid continual title churn after the Nov24 update. | Select one page/query cohort, change one hypothesis, log exact copy/date. Observe 14–28 complete days with comparable US/device/position groups. |
| P1 | Georgia / Wilmington and related local queries | Extend locally specific answers only where there is a genuine gap: current-feed state vs local hazard warnings, which local agency/map to open next, and decisions the user can complete. Preserve the distinction between no tropical cyclone and no hazard. | Evaluate same query–landing pairs, unique clicks and impressions; one click is not a reliable rate. |
| P1 | Arthur | Review official 2014/2020 records before adding a concise factual year comparison to the existing chooser. Keep 2026 title truthful. | Source each date/peak/impact, clearly separate years; do not invent a currently active system. |
| P2 | NHC satellite / spaghetti / cone | Check the matching landing page before editing. Answer which observation/model/product the reader is seeing, its time and limits; place relevant source evidence near that answer. | Confirm query-to-page match, readable real images and source access; do not promise thumbnails. |
| P2 | Tracker / Louisiana / forecast positions >20 | Improve content usefulness, local references and relevant internal pathways to the canonical page; avoid new near-duplicate keyword pages. | Track ranking and qualified impressions separately from snippet CTR. |

## Evaluation protocol

Record a pre-change baseline by exact query, landing page, country and device, then compare matched complete-day windows after Google has had a chance to recrawl. Use position bands (1–3, 4–10, 11–20, >20), distinguish historical/current and local/general intent, and note seasonal/event changes. Do not attribute any change solely to an edit without accounting for rank and query composition. Current work overlaps the Nov24 release, so today's seven-day sample cannot isolate its effect. Do not set a promised CTR target or guarantee AdSense acceptance. Useful images improve reading and preview eligibility; Google chooses whether to show them.

## Related release

The previously authorized retention-value batch also merges overlapping kit/evacuation guides and deepens Virginia/New York. Those changes address usefulness and duplication; they are not presented as a direct fix for all `hurricane` impressions. See `content-retention-value-audit-2026-11-30.md` and the release receipt for validation and actual deployment status.
