# Kian Salaysayâ€™s portfolio

[Live portfolio](https://kian-salaysay.vercel.app/) · [Release record](docs/specs/001-portfolio/release.md)

Run `npm ci` and `npm run dev` for local development. Use `npm run typecheck` for TypeScript and `npm run build` followed by `npm start` for the public build.

## Homepage

- Edit the typed profile in `content/profile.ts` and its actions in `components/home-sections.tsx`.
- Add verified optional fields to the published profile outside the full test case. Use an IANA identifier for `timeZone` and site-relative paths to files in `public/` for `portrait` and `resume`. Omit unavailable fields. The full Playwright build copies synthetic assets into its own build directory.
- Put each section in its own component. Add its unique fragment ID, label and component to `homeSections` in `components/home-sections.tsx` only when it has published content. This list drives both the page and primary navigation. Each section gets a named, focusable region. Start its headings at level two.
- Use the shared colors and fonts in `app/globals.css` and the shadcn button in `components/ui/button.tsx`.

## Browser tests

Run `npx playwright install chromium` once, then `npm test`. Playwright builds and starts a production server on port 3100 and stops it after the tests. Override `TEST_PORT` for concurrent worktrees. Run builds sequentially within a worktree since they share `.next-test`.

With `TEST_CONTENT` unset, the suite uses published content. Set it to `full` for all supplied fields or `partial` to omit optional content such as the introductionâ€™s source link. Read `testContent` from `content/build.ts` in server-side data modules to extend these cases. Only the Playwright server sets `PORTFOLIO_TEST_BUILD`. Regular builds ignore `TEST_CONTENT`.

Example in PowerShell

```powershell
$env:TEST_PORT = "3134"
$env:TEST_CONTENT = "partial"
npm test
$env:TEST_CONTENT = "full"
npm test
Remove-Item Env:TEST_CONTENT, Env:TEST_PORT
```

## Writing

Statically import each local `.mdx` file in `content/writing.ts` and add a record to `entries` in display order. Set `Body` to the imported component. Supply a title, summary, ISO date (YYYY-MM-DD), type (`Technical article` or `Learning note`) and unique URL-safe slug. Keep the slug stable once published at `/writing/<slug>`. Start body headings at level two. The shared MDX components also work with static imports for project write-ups.

Set `published: false` until the piece is ready. Only published records appear in Writing and resolve at their URLs. The full Playwright build includes both writing types and a draft. The partial build contains only a draft.

## Public URLs and sharing

Vercel supplies the production origin through `VERCEL_PROJECT_PRODUCTION_URL`. Set `SITE_URL` only to override it with an HTTPS origin without a path. Local builds fall back to `http://localhost:3000`. Rebuild after a domain change.

The [sitemap](https://kian-salaysay.vercel.app/sitemap.xml) includes the homepage, projects index, certifications, published case studies and any published writing. Each page has a 1200 × 630 sharing image. Run `npm test -- tests/discovery.spec.ts --workers=1` for each content mode to check discovery metadata.

## Release on Vercel

The `kian-salaysay` project builds from the repository root using the Next.js defaults. GitHub pull requests get preview deployments. Merging into `main` automatically deploys to production.

1. Run the checks above and review the Vercel preview linked on the pull request. Leave `PORTFOLIO_TEST_BUILD`, `TEST_PORT` and `TEST_CONTENT` unset on Vercel.
2. After merging, confirm the production deployment matches the merge commit. Check the live homepage, résumé, contact links, canonical URLs, sharing images, sitemap and robots file.
3. Keep `public/google04b4ec951bf9240e.html` at its current path. Google Search Console uses it to verify ownership. If the hostname changes, verify the new property and submit its sitemap.

## Analytics

Vercel Web Analytics is enabled in production. The app skips analytics locally and on previews unless `PLAUSIBLE_ENDPOINT` is set. That public setting overrides Vercel Analytics and sends events to the specified endpoint in any environment. Keep secrets out of it. Playwright uses a local endpoint.

The app tracks pageviews and selected project, demo, email, social and rÃ©sumÃ© clicks. It uses canonical URLs without query strings or fragments. The Plausible request omits credentials and referrer information. Confirm provider settings and any required disclosures before release.
