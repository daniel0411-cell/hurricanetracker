# Search intent follow-up — November 30, 2026

## Baseline

Detached HEAD without upstream; freshly fetched origin default main was cfba8b81c9b42ce5c504709f2611beceb046717a, 0 ahead/0 behind. Existing untracked notes and dependency symlink were preserved. The actual production deployment list showed 100% version 2e6d6cc7-e0fb-4c37-95b6-303bc8047fbc, created 2026-11-30T08:48:44.559Z, message Git 5225c48796242ae57ddf0e583bbd5f3ac82fac54. cfba8b8 only adds prior validation/documentation; it does not represent a separate production application update.

## Search observations and interpretation

In-app browser, November 30, English Google desktop searches with hl=en, gl=us, pws=0; Google reported Los Angeles County, California from IP. This single location/session is not a representative rank tracker or a reproduction of all GSC impressions.

- https://www.google.com/search?q=hurricane&hl=en&gl=us&pws=0 — image block, People also ask, social material, news, local businesses, video and mixed related topics appeared. HurricaneHub was not in the observed results. This does not establish deindexing or a rank drop, nor permit a claim about our displayed title/snippet. The mixed layout supports testing narrower useful tasks; it does not prove the cause of low CTR.
- https://www.google.com/search?q=hurricane+arthur&hl=en&gl=us&pws=0 — the loaded result showed an AI overview discussing 2026 and 2014, Wikipedia/NASA/Texas emergency management, images, videos and other historical/current-year results. AI/third-party intensity and impact claims were not used as facts. The name has multiple-year intent; do not assume every query wants 2014. Our own result/title was not observed, so no title-rewrite diagnosis is made.

Do not add the page-grouped GSC impressions from the existing action plan, infer bots from desktop mix, or treat one city click as a proven winner. Homepage and Arthur titles remain unchanged. Assess matched query/page/country/device/position cohorts for 14–28 complete days, with recrawl and seasonal changes noted. No thumbnail, CTR or AdSense result is promised.

## Bounded editorial changes

- Arthur: promote the existing 2014/2020 comparison from below the 2026 timeline/impact discussion to immediately after the introduction. Add a comparison jump and nearby explicit official archive links; preserve the direct 2026 and current-tracker paths. This is navigation/reordering, not new storm evidence. Keep the existing article modified date; do not claim the year chooser is newly created.
- Wilmington: add the missing official address-based evacuation-zone entry among the first tasks and in resources. Explain the property address versus city-center point, zone versus order, map-loading failure and outside-zone limitations. Update this guide's modified date and describe the limited November 30 source check separately from November 6 retained evidence. The description now mentions a task the body actually supports; title stays unchanged.
- Georgia: inspected; today's existing address-zone guide and local agency/inland checks already cover the proposed gap. No repeated paragraph, title change or date bump.

No new routes, dependencies, configuration, imagery or sitemap logic. Existing Wilmington explanatory representative is reused. Arthur still needs a useful source-verified track/comparison visual if one can be acquired and reviewed; its social fallback is not evidence of completed editorial imagery. Do not invent one for a thumbnail quota.

## Primary sources reviewed November 30

- https://www.nhc.noaa.gov/archive/2014/ARTHUR.shtml — heading Hurricane ARTHUR Advisory Archive; dated 2014 advisories. Only identity/classification and archive destination were rechecked, not every historical statistic.
- https://www.nhc.noaa.gov/archive/2020/ARTHUR.shtml — heading Tropical Storm ARTHUR Advisory Archive; identity/destination check only.
- https://www.nhcgov.com/203/Evacuation-Shelters — standing county emergency/evacuation/shelter guidance, Know Your Zone link, and event-specific instruction source. Its transient shelter status is not copied into evergreen prose. No visible publication/revision date used.
- https://www.ncdps.gov/our-organization/emergency-management/emergency-preparedness/know-your-zone — official address lookup and expanded FAQs: address search/map popup, outside-zone instructions and contact local emergency manager if map fails. No individual address, zone result, active order, safe route or receiving shelter was tested. No visible publication/revision date used. County counts differ between the county and state HTML; no count is added to our content.

## Acceptance

- `npm run check`: 0 errors, 0 warnings, 4 existing hints. `npm run build`: passed, including prebuild city/image checks.
- Local SSR at 127.0.0.1:4322: rendered-image acceptance passed for 29 representative pages, all 46 blogs, 23 image resources and preview/404 restrictions.
- Two-page SSR content/canonical/preview/date checks passed. The first ad hoc assertion incorrectly expected Arthur’s page-prop date (Nov24); SEO’s existing centralized revision sets its rendered Article date to Nov11. Corrected the acceptance expectation, preserving the existing date rather than refreshing it for reordering. Wilmington’s new material content renders Nov30.
- Chrome local QA: Arthur actual desktop 1800×1125 and phone 390×844; Wilmington desktop 1440×900 and phone 390×844. Scroll width equaled document client width in each case (desktop scrollbar excluded). Year comparison jump resolved. Wilmington's desktop 1200×900 and mobile 720×1446 teaching images loaded. Chrome automatically translated some English text; this is browser behavior, not a site-language edit. Raw English SSR was checked separately.
- Production validation and deployment receipt follow after release.

## Release receipt

Content commit `9dfe5715efee9263653bdd4150af069a9f9cfba8` pushed normally to origin/main. Fresh fetch before deployment showed 0/0 and no tracked modifications. Wrangler deployed it; independent deployments list confirms **100% version `2cb179d8-3917-4305-9065-58c7111ce9f0`**, created `2026-11-30T09:21:44.875Z`, message matching the full content commit.

Production origin https://www.hurricanetracker.cc: both targeted SSR checks passed, project SEO endpoint checks passed, and rendered-image acceptance again passed (29 representative pages, 46 blogs, 23 image resources, preserved 404/preview restrictions). IAB production QA used actual **1440×900 and 390×844** for both pages; document client/scroll widths matched (1425/1425 desktop, 375/375 phone). Wilmington desktop and phone image variants loaded at their true 1200×900 / 720×1446 dimensions. Arthur comparison jump and nearby official archive links rendered. Temporary viewport overrides were reset.

Screenshots retained outside the repository:
- `/tmp/hurricane-ctr-arthur-production-desktop.jpg`
- `/tmp/hurricane-ctr-arthur-production-mobile.jpg`
- `/tmp/hurricane-ctr-wilmington-production-desktop.jpg`
- `/tmp/hurricane-ctr-wilmington-production-mobile.jpg`

The receipt-only documentation commit does not require redeploying the unchanged application bundle. Existing untracked files remain excluded.

Search submission: existing `npm run indexall` accepted 187 unique URLs via IndexNow (HTTP 200). Google service-account submission skipped because no credential was configured; no credential files were inspected or added. This does not confirm indexing or a Google recrawl.
