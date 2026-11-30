# Content retention release — 2026-11-30

## Scope and baseline

User authorized the three audit batches and submission/deployment, including the bounded historical route and redirect changes. Detached HEAD, no upstream; freshly fetched origin default main at `471dd00c9019f88906d96632d8fc589455e4b1a8`, 0 ahead / 0 behind before editing and again before committing. Other untracked documents and the node_modules symlink are excluded.

- Consolidated two overlapping topic guides into the existing emergency-kit and evacuation blogs; retained useful maintenance/destination exercises, two explicit permanent redirects (GET/HEAD, slash variants, canonical host and query preservation), removed topic registry entries and stale internal references. Sitemap derives from the registry, so no direct sitemap implementation changes were needed.
- Six historical storm pages now use existing truthful year-specific editorial titles/descriptions, with their sourced report ahead of current-feed status. Active and post-tropical behavior, invalid/stale-feed safeguards, uncurated noindex and original dates remain protected. No new historical facts or current-storm claim was introduced.
- Virginia/New York now contain practical local planning records, worked fictional decisions, official-source checks and five FAQs each. Virginia distinguishes bridges/tunnels and excludes the CBBT as a designated Virginia Beach hurricane evacuation route. NYC procedures are explicitly limited to NYC rather than all New York State.
- Evacuation blog reuses the existing original planning-record diagram, with accurate source, alt/context and responsive images, consistent with the representative-image registry. No new keyword poster or artificial screenshot was created. Virginia/New York still use the existing honest social fallback; a future original local workflow diagram may help, but no invented map or zone assignment is acceptable. No blanket date refresh.

## Source checks

Browser observations November 30, 2026:

- https://www.ready.gov/evacuation — displayed updated March 20, 2026; destinations, transport and official routes/return checks.
- https://www.vdem.virginia.gov/know-your-zone — no displayed revision date; coastal address zones A–D and actual official instructions.
- https://oem.virginiabeach.gov/emergency-preparedness/during/evacuating — no displayed revision date; CBBT exclusion and governor-controlled I-64 reversal, local applicability only.
- https://www.nyc.gov/site/em/ready/coastal-storms-hurricanes.page — no displayed revision date; NYC zones 1–6, distinction from FEMA flood zones, activated centers, pet arrangements, transport interruption and basement/elevator considerations.

No current address lookup, shelter availability, local order or transport arrangement was verified. Kit source-check date was not advanced because the older source set was not reread; the new editorial review states this limitation.

## Verification before release

- Astro check: 0 errors, 0 warnings, 4 existing hints.
- Historical presentation regression: all six curated records under healthy, unavailable, timeout, stale and malformed feeds; active/post-tropical precedence and uncurated noindex.
- Existing storm-indexing and legacy-route regressions passed. One stale test expression was corrected to match the existing preventIndex implementation; indexing behavior was not weakened.
- Actual local SSR release check passed: six titles/Article identities and report ordering, removed misleading generic impact blocks, two redirect GET/HEAD destinations, derived sitemap removal and two state planning records.
- Actual local SSR image validator passed: 29 representative pages, 46 blog layouts, 23 resources, 404 and preview index restrictions.
- Chrome responsive inspection: actual CSS viewports **1440×900** and **390×844**, evacuation blog, Virginia, New York and Melissa. Document scrollWidth equals clientWidth at both sizes; original desktop/mobile diagram loads successfully. Chrome zoom affects requested viewport size, so these dimensions were measured in the DOM, not inferred from override parameters.
- IAB mobile reported missing CSS rules that were present in server HTML; Chrome loaded the existing min-width protection correctly. Extra speculative CSS was removed. No mobile fix is claimed from this tool discrepancy.
- Final `npm run build` passed at 16:46 local time, including city-data/image prebuild validation. `git diff --check` passed. Post-deployment verification is recorded separately; it must not be inferred from Git HEAD.

## Search follow-up

See `gsc-ctr-action-plan-2026-11-30.md` for the November 22–28 baseline: 11 clicks, about 13.2k impressions, 0.1% CTR, position 14.7. Broad hurricane intent contributes roughly 59% of exposure. Priority is truthful historical-year matching, actual SERP verification before another homepage/live title experiment, and useful local answers. Measure matched query/page/country/device/position groups over 14–28 complete days; no promised CTR or AdSense result.

## Actual production receipt

- Site: https://www.hurricanetracker.cc/ . Content commit `5225c48796242ae57ddf0e583bbd5f3ac82fac54` pushed normally to main after a fresh remote comparison of 0/0.
- Cloudflare deployment record created **2026-11-30T08:48:44.559Z**, 100% version **2e6d6cc7-e0fb-4c37-95b6-303bc8047fbc**; deployment/version messages contain the full content commit ID. This independently confirms the release, beyond Git state.
- Production release SSR validator passed all six historical identities/order, two GET/HEAD redirects and destinations, removed sitemap entries and two state records. Cloudflare emits a valid relative Location on the static redirect path; the validator now resolves it by the URL standard before asserting the same expected destination. No website redirect change was required.
- Production representative-image acceptance passed: 29 representative pages, all 46 blog image layouts, 23 image resources, preview and 404 restrictions.
- Production SEO endpoints passed homepage, robots, ads.txt, policy/contact and sitemaps, with GET/HEAD and sample User-Agent variations. These are synthetic requests, not evidence of real Google crawling or AdSense progress.
- Production Chrome: evacuation blog at measured **1440×900** and **389×844**; scrollWidth equals clientWidth, desktop and mobile images loaded. Melissa at **389×844** also has no document overflow and shows the 2025 historical title. Temporary viewport overrides reset. IAB production navigation timed out; actual browser acceptance relies on Chrome.
- Saved release screenshot: `/tmp/hurricane-nov30-production-melissa.jpg`. Local responsive measurements above remain 1440×900 and 390×844; production dimensions are reported separately rather than rounded to match.
- This post-release document/test correction does not change the deployed application bundle.

- Search notifications: IndexNow accepted 187 URLs (HTTP 200); Google submission script skipped because no service-account credential was configured. Acceptance is not proof of crawling or indexing.
