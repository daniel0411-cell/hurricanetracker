# Six-city assistance and receiving-place review — December 1, 2026

## Version and scope

Fresh origin fetch and remote HEAD query: detached HEAD, no upstream; remote origin default main. HEAD and origin/main both `d9dd3a030fab31f6214aed3c60267c88d0f803b4`, 0 ahead / 0 behind. Tracked workspace clean initially; existing untracked docs and dependency link excluded.

Production independently confirmed with Cloudflare deployments list: deployment `d1b25a55-10c1-4699-ab9f-15adbfb9507b`, Worker `a3d5be1c-72fb-4d64-bc19-27417852cde1`, 100% traffic, Git annotation `517831e`. Baseline d9dd3a0 only adds the previous acceptance receipt after that app version.

Scope: existing city data for Orlando, New Orleans, Jacksonville, Charleston, Mobile and Pensacola. No new routes, core route logic, dependencies, sitemap implementation, account or security changes. No fresh GSC/Bing or AdSense evidence was collected; no claim about rejection cause or traffic impact follows.

## Research and findings

Observed December 1, 2026 (Asia/Shanghai) using background in-app browser. Started from focused Google searches and verified the primary sources below. Search snippets were discovery aids, not factual evidence. Several navigations timed out initially; subsequent DOM reads confirmed that the official pages loaded. No login or application was submitted.

| City | Primary source actually read | What was missing or needed clarification | Change |
| --- | --- | --- | --- |
| Orlando | [Orange County Persons with Special Needs](https://www.orangecountyfl.net/EmergencySafety/EmergencyMedicalServices/SpecialNeedsProgram.aspx), program overview and HTML FAQs; no visible revision date | Prior text lacked resident/visitor scope and concrete registration channels and packing boundaries; its assessment attribution was not supported by the HTML read today | Added county/agency registration options, maintaining current details, caregiver/equipment/food preparation, and hospitals-not-shelters distinction. Visitor FAQ preserves eligibility condition; animal wording is attributed specifically to the county special-needs FAQ, not all shelters. Removed the unsupported assessment attribution. |
| New Orleans | [NOLA Ready Hurricanes](https://ready.nola.gov/plan/hurricane/#cae), City-Assisted Evacuation and [Return to New Orleans](https://ready.nola.gov/plan/hurricane/#return); no visible revision date | Existing record covered departure but lacked the separate business early-reentry process | Added annual business registration, tier/approval requirement, and separation from household/general-public return. Kept departure tasks before return in reading order. Did not copy the page's estimated transit/contraflow timeline into an operational deadline. |
| Jacksonville | [JaxReady JTA Evacuation Information](https://www.jaxready.com/preparedness/evacuation-information/jta-evacuation-information); no visible revision date | Existing text described shuttles but omitted the second boarding method and the distinction between pickup building and receiving shelter | Added the two published boarding methods and a pickup-versus-shelter FAQ. Kept current activation/cutoff conditional. Annual preregistration is supported by this page; detailed medical-process claims retain their older source scope. No linked PDF reviewed. |
| Charleston | [County hurricane page](https://www.charlestoncounty.gov/departments/emergency-management/hurricane.php), opened Shelters tab and read Hurricane Facts return instruction; no visible revision date | Existing content concentrated on zones; lacked a receiving-place power limitation and practical care/animal packing | Added county warning that inland shelters/motels may lose power, relevant packing and distinct pet-friendly/service-animal wording; return only on authorities' advice. Linked active-shelter listing and evacuation PDF were not reopened. Zone-map edition claim retains the November 6 observation, not a new map review. |
| Mobile | [Mobile County EMA Shelters](https://mobilecountyema.gov/shelters/), visibly marked **Last updated: 11/24/2026 @ 0900 hrs. CT** | Prior generic as-needed wording omitted the source's updated categories and listing-level requirements | Rewrote shelter paragraph and resource description: emergency shelters, safer places, temporary relief centers and year-round community shelters differ; check phone/hours/users/entry, event transport and possible separate pet location. Added FAQ. Observed “no additional locations” banner was not copied as a lasting live status. |
| Pensacola | [Escambia Special Needs Shelter](https://myescambia.com/our-services/public-safety/beready/hurricane-shelters/special-needs-shelter); no visible revision date | Existing page did not give the registry's exact expiry, no-reservation/no-automatic-service boundaries or requested round-trip transport scope | Added anniversary renewal, planning-only registration, arrival screening, conditional ECAT request and provider supplies before return. Added direct county resource and FAQ. Old-event template banner was not treated as a current emergency declaration. |

Search discovery URLs used:

- https://www.google.com/search?q=Orange+County+Florida+special+needs+shelter+registration+transportation
- https://www.google.com/search?q=site%3Ajaxready.com+JTA+evacuation+special+medical+needs
- https://www.google.com/search?q=site%3Acharlestoncounty.gov+hurricane+reentry+shelter+transportation
- https://www.google.com/search?q=site%3Amobilecountyema.gov+evacuation+shelters
- https://www.google.com/search?q=site%3Amyescambia.com+special+needs+registry+hurricane+shelter

The sources support published planning processes. We did not verify a person's eligibility, submitted registration, reserved place, actual opening, current order, ride, clinical capability, bridge access or return permission. Older retained hazard/map/medical claims were not all rechecked. Each city's `sourceCheck.scope` explicitly separates today's review from older retained evidence. Only the six materially revised city dates change.

## Image and editorial acceptance

No images or image metadata changed. Existing representatives/social fallbacks remain; six cities are not newly claimed to have unique editorial imagery. A suitable future visual would be a dated, verified local lookup walkthrough or an original concise assistance-process comparison with source references. Do not manufacture a live map, shelter status, booking confirmation or agency interface. An image quota is not a reason to add a cover.

No new article or word-count target; additions answer distinct local questions. General weather context remains separate from a person's local instruction and confirmed receiving arrangements. The material helps planning but provides no individual medical eligibility decision.

## Verification and release

- `npm run check`: 244 files, 0 errors, 0 warnings (4 existing hints).
- `npm run build`: passed, including build-time city, date and image checks.
- City-data, content-date, editorial-recommendation and content-trust validators passed; `git diff --check` passed.
- Local city SSR: all six guide dates render as 2026-12-01. Browser layouts checked at actual 1365×900 and 390×844; document scroll width equals client width for all six. Pensacola desktop/mobile screenshots visually inspected; text wraps without clipping.
- Initial image acceptance against Astro dev port 4322 stopped at Georgia (302 to tracker directory). Production baseline image acceptance passed: 29 representative pages, all 46 blog layouts, 23 resources, 404/preview restrictions. Built-Worker local acceptance on port 4323 also passed the same 29-page/46-blog/23-resource checks; the failure was specific to the Astro dev server, not the built application.
- Existing city images were not changed. No claim of new representative art or search-thumbnail outcome.

### Release receipt

- App commit `90483a1` pushed normally to origin/main after fresh fetch (1 ahead / 0 behind); another fresh fetch confirmed equality before deployment.
- Independently queried Cloudflare deployment `1e7d444e-752e-408b-9cf0-3f809eac23e4`, created `2026-12-01T03:37:26.090607Z`, annotation `Git 90483a1: clarify six city assistance and shelter planning`; Worker version `e79f1094-ac4b-4790-b1ef-6360091f2957`, 100% traffic.
- Production https://www.hurricanetracker.cc/: all six city guides rendered December 1 guide/source dates; desktop actual 1365×900, no horizontal overflow. Pensacola production mobile actual 390×844, no horizontal overflow, new registry text present; screenshot visually inspected.
- Post-release production image acceptance passed: 29 representative pages, all 46 blog layouts, 23 resources, 404 and preview restrictions.
- Screenshots saved outside repository: `/tmp/hurricane-six-city-production-desktop-2026-12-01.jpg`, `/tmp/hurricane-six-city-production-mobile-2026-12-01.jpg`.
- This receipt-only follow-up does not change application output and needs no redeploy. Existing unrelated untracked files remain excluded.
