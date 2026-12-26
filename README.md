# Kian Salaysay’s portfolio

Run `npm ci` and `npm run dev` for local development. Use `npm run typecheck` for TypeScript and `npm run build` followed by `npm start` for the public build.

## Homepage

- Edit the typed profile in `content/profile.ts` and its actions in `components/profile-sidebar.tsx`.
- Add verified optional fields to the published profile outside the full test case. Use an IANA identifier for `timeZone` and site-relative paths to files in `public/` for `portrait` and `resume`. Omit unavailable fields. The full Playwright build copies synthetic assets into its own build directory.
- Put each section in its own component. Add its unique fragment ID, label and component to `homeSections` in `components/home-sections.tsx` only when it has published content. This list drives both the page and primary navigation. Each section gets a named, focusable region. Start its headings at level two.
- Use the shared colors and fonts in `app/globals.css` and the shadcn button in `components/ui/button.tsx`.

## Browser tests

Run `npx playwright install chromium` once, then `npm test`. Playwright builds and starts a production server on port 3100 and stops it after the tests. Override `TEST_PORT` for concurrent worktrees. Run builds sequentially within a worktree since they share `.next-test`.

With `TEST_CONTENT` unset, the suite uses published content. Set it to `full` for all supplied fields or `partial` to omit optional content such as the introduction’s source link. Read `testContent` from `content/build.ts` in server-side data modules to extend these cases. Only the Playwright server sets `PORTFOLIO_TEST_BUILD`. Regular builds ignore `TEST_CONTENT`.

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

Set `SITE_URL` to the public origin (including https://) before building. On Vercel the default is the production domain from `VERCEL_PROJECT_PRODUCTION_URL`. Local builds fall back to `http://localhost:3000`. Rebuild after changing domains.

Home, published project write-ups and published writing supply the sitemap and 1200 × 630 sharing images. Check both complete and incomplete content with `npm test -- tests/discovery.spec.ts --workers=1` using the test settings above.
