# Accessibility and interaction verification for #14

## Production browser checks

Ran `npm test -- --workers=2` in Chromium with `TEST_PORT=3214` for each content mode. Each run built and started Next.js. Skips cover tests for other content modes.

| TEST_CONTENT | Passed | Skipped | Failed |
| --- | ---: | ---: | ---: |
| Unset (public) | 32 | 8 | 0 |
| full | 37 | 3 | 0 |
| partial | 32 | 8 | 0 |

- Keyboard journeys used Tab and Shift+Tab through navigation and filters, Enter to activate links and filters, and Space to copy the quotation address. Checks covered visible focus, focus after clearing filters, search shortcuts, arrow selection and Escape restoration. The full build also covered résumé download and preview, both writing types and reading progress.
- Touch emulation at 320px covered opening Projects, combining and clearing filters, dismissing search and opening a project. Full content also supported moving from the project to both writing types and back to Projects.
- Appearance checks covered light and dark overrides, device changes in System mode and inverted primary button colors. With reduced motion enabled, hovering GitHub and the filter trigger showed zero transition duration and no animation or transform.
- A separate axe-core 4.14.1 scan checked Home and Agri Agent in all builds, plus Testing scroll position in full, at 320×800 and 1280×800 in both themes. It also checked the open search dialog in dark mode. No violations remained on those samples. The first scan flagged reading progress outside a landmark. It now appears in main.

## Manual review of browser output

- Inspected desktop and phone screenshots. Navigation wrapped without overlapping the controls. The full profile actions now line up with consistent gaps. The introduction sits beside the profile on desktop and below it on phones. Document widths matched the viewport on the sampled pages.
- Inspected the About focus outline and the search input and selected result in dark mode. The faint search hint prompted a separate check of the rendered placeholder color. It now uses muted text. Against the page backgrounds, normal and muted text contrast ratios are 17.0:1 and 6.0:1 in light mode, 17.2:1 and 8.1:1 in dark mode.
- Reviewed the homepage accessibility tree. Kian’s name is the single level-one heading, sections use level two and entries use level three. The portrait is named “Kian Salaysay” and the decorative engraving is omitted. “Enrollment System source code” identifies the repository separately from the project write-up.

These checks used synthetic optional content and emulated input and media settings. No physical phone, screen reader, other browser engine or real résumé was tested. The scan and screenshot review cover selected pages and states only.
