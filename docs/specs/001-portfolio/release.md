# Production readiness for #15

## Review verification, 2026-12-26 to 2026-12-27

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

## Before publication

**Owner confirmation required for #6.** Kian must identify his personal contribution and the team's work for each project before publication. This distinction remains unverified. No individual ownership claims were added in this review.

Kian should confirm project descriptions, his contribution versus team work, sources, any deployment or outcome claims, stack, artwork rights and screenshots. Supply or approve the portrait, location and timezone, availability, GitHub and LinkedIn destinations, inquiry email and résumé PDF including its name and contents. Confirm employment, education, certifications, personal details and writing before adding them. The public build currently omits the optional test materials, including contact, résumé and writing.

The owner still needs to authorize GitHub and Vercel access, confirm team, branch and production URL, and decide on Plausible access and privacy disclosure. Follow the [release instructions](../../../README.md#release-on-vercel). No live deployment, provider dashboard, real résumé, external account ownership, physical device or screen reader was verified. Custom domain setup is deferred.
