# Portfolio release record

## Production follow-up, 29 December 2026

We verified both updates in production. [PR #21](https://github.com/gvillaluz/my-portfolio/pull/21) aligned inner pages with the homepage and restored focus to the search field. [PR #22](https://github.com/gvillaluz/my-portfolio/pull/22) removed duplicate navigation underlines and added theme transitions and a sliding indicator for the selected theme.

Google Search Console reported “URL is unknown to Google” for the [homepage](https://kian-salaysay.vercel.app/). The live test confirmed the page could be indexed. Google rejected the indexing request with “Quota Exceeded” and returned this message:

> Sorry--we couldn't process this request because you've exceeded your daily quota. Please try submitting this again tomorrow.

## Production release, 28 December 2026

[The portfolio](https://kian-salaysay.vercel.app/) is live on Vercel. The initial release followed [PR #16](https://github.com/gvillaluz/my-portfolio/pull/16). [PR #17](https://github.com/gvillaluz/my-portfolio/pull/17) confirmed that GitHub pull requests receive previews and merges to `main` deploy automatically. Vercel Web Analytics recorded a production page view. See the [release instructions](../../../README.md#release-on-vercel) for future changes.

Google Search Console verified ownership using the HTML file from [PR #18](https://github.com/gvillaluz/my-portfolio/pull/18). Google read the sitemap successfully and discovered eight pages. The homepage was awaiting indexing on 28 December. The manual request reached Google's daily quota.

[PR #19](https://github.com/gvillaluz/my-portfolio/pull/19) deferred search rendering, reduced project thumbnail sizes and avoided redundant navigation updates. The default Playwright suite passed 60 tests with 9 configuration skips. Production commit `a9e21d5` served all eight sitemap pages with matching canonical URLs and distinct titles and descriptions.

Google PageSpeed Insights scored performance, accessibility, best practices and SEO at 100 in both the [mobile](https://pagespeed.web.dev/analysis/https-kian-salaysay-vercel-app/jssns9k5b77r1ke3tmkl61?form_factor=mobile) and [desktop](https://pagespeed.web.dev/analysis/https-kian-salaysay-vercel-app/jssns9k5b77r1ke3tmkl61?form_factor=desktop) homepage tests. Largest Contentful Paint was 1.1 seconds on mobile and 0.3 seconds on desktop. Both reported zero blocking time and layout shift. These were individual lab runs. Real-user data was unavailable.

## Local verification for #15, 2026-12-26 to 2026-12-27

Ran `npm ci` and production Chromium journeys with `npm test -- --workers=2`, `TEST_PORT=3216` and `SITE_URL=https://portfolio.example.org`. Type checking passed with `npm run typecheck`. Skips apply to other content modes.

| TEST_CONTENT | Passed | Skipped | Failed |
| --- | ---: | ---: | ---: |
| Unset (public) | 36 | 9 | 0 |
| full | 41 | 4 | 0 |
| partial | 36 | 9 | 0 |

The partial server initially exceeded the 180-second startup limit. The successful retry used a temporary Playwright config with longer startup, test and assertion timeouts (900, 120 and 20 seconds respectively). Repository defaults are unchanged.

The new appearance journey reproduced the reset on Agri Agent before the fix. Dark mode now survives navigation and reload, and selecting System restores device colors on return. With storage blocked, controls still work for the current page. Reduced motion skips the search fade.

The public sitemap matched Home and the rendered project and writing links. A separate local trial with temporary profile, résumé, contact, Beyond Coding and writing data exposed eight assumptions about missing content. The revised subset passed 13 checks with 4 skips. The temporary data was removed before the release runs.

## Earlier local evidence, 2026-12-26

Ran `npm ci`, then `npm test -- --workers=2` with `TEST_PORT=3215` and `SITE_URL=https://portfolio.example.org`. Each run built and served Next.js in production mode. Skips are for other content modes. Type checking passed with `npm run typecheck`.

| TEST_CONTENT | Passed | Skipped | Failed |
| --- | ---: | ---: | ---: |
| Unset (public) | 35 | 8 | 0 |
| full | 39 | 4 | 0 |
| partial | 34 | 9 | 0 |

- Chromium covered Kian’s introduction, project order, keyboard and touch filters, empty results and clearing. Project links, reloads, return navigation and horizontal fit passed at 320 and 1280 px. Empty and failed GitHub activity preserved navigation and the profile link.
- The full build exercised preview and download of the same synthetic PDF, both contact entry points, successful copy and denied clipboard access, both writing types, reloads and long and short reading progress. Missing materials hid unavailable actions. No messages were sent.
- Keyboard and touch search, dismissal, focus restoration, empty results and ordinary navigation passed. Theme overrides, system changes, monochrome colors, visible focus, reduced motion and accessible names were checked. See [#14 verification](accessibility.md) for the heading review, contrast measurements and axe samples on the inherited UI. Those manual checks and axe scans were not repeated.
- The public sitemap contained Home and four project URLs. Every listed page passed the HTML, canonical, single top heading and search checks for known fixtures. Draft, synthetic writing, associated image and profile asset URLs were unavailable. Discovery checks covered robots, titles, descriptions, JSON-LD, Open Graph and distinct 1200 × 630 images on representative pages including both full-build writing types.
- Playwright directed analytics to a local endpoint. Interception confirmed exact pageview bodies without query, hash, cookies or referrer, including after using the fixture contact control. Aborting delivery left navigation working without unhandled errors.
- A separate regular production build used only `VERCEL_PROJECT_PRODUCTION_URL=kian-test.vercel.app` for the origin. Even with `TEST_CONTENT=full`, Home and Agri Agent omitted test materials. Chromium confirmed canonical URLs and intercepted Plausible pageviews for those pages, with no events for a draft or unknown email-shaped path. An initial HTTPS interception pattern missed requests, so synthetic pageviews may have reached the provider before the corrected run.

## Local pre-deployment review, 28 December 2026

The public portfolio includes a portrait, résumé, contact links, credentials and five project studies. Writing stays hidden. The studies identify Kian’s development work, the academic teams’ documentation role where applicable, and each project's delivery status.

The audit found a mismatch between the visible name and the navigation link’s accessible name. The link now includes both the name and Home. The mobile Services test also reproduces a delayed activity feed during a section jump. The app now restores the intended target when the feed appears.

The full and partial content runs after these fixes passed 60 and 52 tests respectively, with 9 and 17 configuration skips. Those runs preceded the full-width navbar adjustment.

After the navbar update, the default production suite passed 60 tests with 9 configuration skips. The navbar spans the viewport while its controls share the homepage gutters and 1,320px content cap. The production build, typecheck and diff checks passed.

Automated Chromium checks covered all eight sitemap pages at 1,440px in light mode and 390px in dark mode. No axe violations were reported on initial page views. Canonical URLs matched the local sitemap, structured data parsed and all eight sharing images measured 1,200 by 630. Local homepage LCP was about 0.25 seconds in both runs, with CLS below 0.002. These are single local samples without a populated activity feed.

The production dependency audit reported no known vulnerabilities. A pattern scan found no apparent credentials in the inspected source and built assets. Of 34 external destinations from the rendered HTML, 33 responded successfully and LinkedIn rejected the automated check.
