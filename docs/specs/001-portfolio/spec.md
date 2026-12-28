# Kian Salaysay’s professional developer portfolio

**Closed on 28 December 2026.** Implementation and local verification are complete in [PR #16](https://github.com/gvillaluz/my-portfolio/pull/16). Merge, deployment and live analytics verification remain separate release steps. See the [release record](release.md).

## Problem Statement

When I apply for a job or pitch a freelance project, I need one link that shows what I can build and what I personally contributed. A list of repositories leaves recruiters and clients to piece that story together. I also want to publish what I learn without making visitors hunt for my work, résumé or contact details.

## Solution

Give recruiters a short path from Kian’s introduction to evidence of his work and his résumé. Let prospective clients explore relevant services and start a project conversation. Give developers a searchable collection of project write-ups, technical articles and learning notes. Keep the homepage concise as the collection grows.

## User Stories

1. As a recruiter, I want to see Kian Salaysay’s name and Full-Stack Developer title immediately, so that I can assess role fit.
2. As a recruiter, I want a short introduction grounded in real web and mobile applications, so that I understand his experience.
3. As a hiring manager, I want to see availability, location and local time when supplied, so that I can plan an interview.
4. As a recruiter, I want to preview and download the résumé, so that I can share it with my team.
5. As a recruiter, I want direct GitHub and LinkedIn links, so that I can check professional and technical background.
6. As a hiring manager, I want to scan employment, internships, freelance work, education and certifications, so that I can assess relevant experience.
7. As a technical lead, I want a categorized technology stack, so that I can identify overlap with my team’s tools.
8. As a technical lead, I want to see public GitHub contributions, so that I can explore recent activity.
9. As a visitor, I want a brief personal introduction and optional Beyond Coding section, so that I can learn about Kian’s interests, setup and learning goals.
10. As a recruiter, I want five featured projects in a clear order, so that I can sample different kinds of work quickly.
11. As a recruiter, I want to filter projects and clear filters even when nothing matches, so that I can recover without reloading.
12. As a client, I want each project write-up to explain the problem and intended users in plain language, so that I can judge its relevance.
13. As an interviewer, I want to distinguish Kian’s work from team contributions, so that I can ask fair questions.
14. As an engineer, I want to see decisions, challenges and supported outcomes, so that I can understand the trade-offs.
15. As a visitor, I want screenshots and working source or demo links when available, so that I can inspect the product.
16. As a hiring manager, I want a shareable URL for each project write-up, so that colleagues can open it directly.
17. As a freelance client, I want to compare website, web app, mobile app, API and custom business software services, so that I can identify the right engagement.
18. As a client, I want Discuss a Project to open a contact route for a custom quote, so that I can describe my requirements.
19. As a visitor, I want to copy an email address and get clear success or failure feedback, so that I can contact Kian from my preferred mail app.
20. As a developer, I want to distinguish technical articles from learning notes, so that I can choose between a detailed explanation and a short observation.
21. As a reader, I want a direct link to each published piece and a reading progress indicator, so that I can share it and track my place.
22. As a visitor, I want navigation to show only available destinations, so that I avoid empty sections and dead ends.
23. As a keyboard user, I want to search published destinations with Ctrl+K or Cmd+K, so that I can jump directly to relevant content.
24. As a touch user, I want a visible search control, so that I can use search without a keyboard.
25. As a mobile visitor, I want one readable column with the introduction and actions first, so that I can browse without horizontal scrolling.
26. As a visitor, I want light, dark and system modes, so that the site suits my reading environment.
27. As a keyboard user, I want visible focus and predictable focus restoration after dismissing search, so that I can continue browsing.
28. As a visitor sensitive to motion, I want transitions to respect reduced motion, so that I can navigate comfortably.
29. As a screen reader user, I want meaningful headings, link names and image descriptions, so that I can understand the work without relying on layout.
30. As a visitor sharing a page, I want an accurate title, description and preview image, so that recipients know what they will open.
31. As Kian, I want to publish verified profile details and writing independently, so that I can update the site as my career develops.
32. As Kian, I want unfinished material excluded from production, so that visitors never mistake drafts for professional claims.
33. As Kian, I want privacy-friendly aggregate analytics, so that I can learn which content visitors use.

## Implementation Decisions

- Build one release using Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, Motion, Lucide, Geist Sans and Geist Mono. Center the introduction above the projects. Extend the sticky navigation bar and decorative wave to both screen edges. Keep desktop controls and content aligned at 92% width up to 1,320px.
- Use the approved monochrome palette. Light mode uses #FAFAFA for the background and #181818 for text and accents. Dark mode uses #121212 and #F5F5F5 respectively. Share color variables, invert button labels and underline inline links. System mode follows device changes. Keep palettes B through E documented for later.
- Present Kian Salaysay publicly, Kian Gabriel V. Salaysay on the supplied résumé and gvillaluz as the developer handle. Use a professional, approachable voice. Target full-stack, frontend, backend and mobile roles alongside freelance projects. Use “Open to opportunities” while accurate.
- Present Download Résumé and Get in Touch prominently when their destinations exist. Use supplied portrait, timezone, résumé, email and social details. Keep email selectable if clipboard access fails. Use a verified contact route for custom quotations.
- Support Home, About, Projects, Experience, Stack, Certifications, Writing, Services and Contact. Use the same published content for navigation, command search, listings and discovery metadata. Support arrow keys, Enter and Escape in search. Keep normal navigation usable independently.
- Store profile, experience, services and project records as typed TypeScript data. Associate project records with MDX project write-ups using stable identifiers. Give published writing a type, title, summary, date and stable URL. Render technical articles and learning notes from MDX.
- Feature Marikina Market Ticketing, LigtasCheckAI, PoultryPilot, Crimson and ACSHS Enrollment System in that order. Filter by technology. Prepare a project write-up for each using confirmed facts. Omit unverified details, unavailable links and unfinished write-ups. Never imply deployment, adoption, individual ownership or measured impact from repository contents alone.
- Keep optional sections and external GitHub activity independent of the main page. A failed contribution request must leave the project list and GitHub profile link usable. Exclude development placeholders and drafts from production pages, search, direct URLs and sitemap.
- Provide page-specific metadata, Open Graph previews, accurate structured data, a sitemap and robots.txt. Use privacy-friendly analytics and prepare GitHub integration with Vercel. Keep the public origin configurable for a later custom domain.

## Testing Decisions

Use one boundary, the running production build. Use Playwright for browser journeys and public HTTP responses. Assert visible behavior, accessible names, navigation and response contents. Avoid assertions about component trees, CSS classes or internal data structures. Exercise both complete and incomplete content with controlled test builds. Keep synthetic examples out of deployments.

### Release acceptance criteria

- [x] On desktop and mobile, a recruiter can identify Kian, open a featured project, reload its URL and return to the project list. All five verified projects appear in the agreed order. Filtering narrows results and clearing restores them.
- [x] With a supplied résumé, preview opens the expected document and download returns a nonempty PDF. With missing materials, unavailable actions disappear. Public navigation, direct requests, search results and the sitemap expose no drafts or placeholders.
- [x] A client can reach the configured contact destination from Services and the introduction. Copying the address gives feedback. Denied clipboard permission leaves a usable address. Tests send no messages.
- [x] With published writing in the full test configuration, readers can distinguish and open both writing types. Progress advances while scrolling a long piece. A short piece renders without a broken progress indicator.
- [x] Keyboard and touch users can open search, find a published destination and navigate. No results are clearly indicated. Escape restores focus to the trigger. Keyboard navigation works without search.
- [x] At narrow phone and desktop widths, content remains readable without horizontal overflow. Verify monochrome contrast, visible focus, accessible names, heading order, reduced motion and all three theme settings, including a device theme change in system mode.
- [x] Simulate GitHub activity being unavailable. Core content, project navigation and the profile link remain usable.
- [x] Inspect rendered titles, descriptions, structured data, Open Graph images, sitemap and robots responses against published URLs. Verify the test analytics endpoint excludes personal contact data and does not block navigation.

## Out of Scope

The initial release excludes a database, CMS, admin dashboard, public pricing, built-in quoting workflow, visitor selection of alternate color palettes, custom domain setup and a dedicated tutorial or resource library.

## Further Notes

Keep this as one release spec. Break it into dependency-aware tickets with scope, prerequisites, acceptance criteria and verification steps. Use ticket dependencies to determine order. Track future features in separate specs.

Before publication of the website, review individual contributions, project artwork, contact destinations, availability and résumé details with Kian. Missing content must follow the production visibility rules above.
