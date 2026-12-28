# Portfolio design research

The brief covers job applications, freelance inquiries and a presence in the tech community. These observations cover page content and navigation. The design ideas are proposals.

| Reference | Observed pattern | Idea to test |
| --- | --- | --- |
| [Mar Wie Ang](https://www.marwieang.com/) | Grouped links, portrait, compact project rows | Keep identity visible beside a browsable work index. |
| [Eirmon John Paculan](https://www.riecodes.com/) | CV and booking actions alongside portfolio navigation | Give employers and clients separate actions in one introduction. |
| [Daniel Zan Baltazar](https://danielzanbaltazar.com/) | Business problems, case studies and proposal requests | Explain who needed each project and what changed. |
| [Bryl Lim](https://www.bryllim.com/) | Portfolio sections sit alongside a blog and resources | Give technical writing its own destination as it grows. |
| [Matt Pocock](https://www.mattpocock.com/) | Brief personal introduction and one featured product | Place one project directly after the introduction. |
| [Jason Ku on YouTube](https://www.youtube.com/@Jasonku-AI) | Plain-language explanations and build-alongs | Pair a working feature with a short explanation of how it was built. |

Jason Ku's channel is the confirmed reference. A separate portfolio site has not been verified.

## Agreed direction

Kian Salaysay is the public name, Kian Gabriel V. Salaysay is the résumé name and gvillaluz is the developer handle. Use Full-Stack Developer as the role. Show how Kian builds software to solve practical problems.

Prioritize recruiters, then prospective freelance clients, then fellow developers. Combine a minimal visual style with compact navigation and detailed project presentations. The site should grow with Kian's career. Start with projects, technical articles and learning notes. Add resources and tutorials as material becomes available.

## Layout and content

Use a compact profile sidebar and a wider editorial column. Stack them on mobile. Introduce Kian with a portrait, location, local time, verified availability, résumé, contact and social links. Keep the tone approachable and explain engineering choices in project write-ups.

Lead with Marikina Market Ticketing, followed by Agri Agent, Flood Monitoring and [Enrollment System](https://github.com/gvillaluz/enrollment-system). Give each a case study with Kian’s contribution, challenges and verified outcomes.

Keep Home concise. Include About, Projects, Experience, Stack, Certifications, Writing, Services and Contact when content is available.

Use Geist Sans and Geist Mono with light, dark and system themes. Support command search, project filters, email copying, résumé preview and download, GitHub contributions and reading progress. Respect reduced motion for transitions and hover effects.

## Color palettes

**Default palette — A · Monochrome.** System mode follows the device’s light or dark preference within the selected palette. Keep B through E as alternatives for future redesigns.

| Palette | Mode | Background | Text | Accent |
| --- | --- | --- | --- | --- |
| A · Monochrome | Light | `#FAFAFA` | `#181818` | `#181818` |
| A · Monochrome | Dark | `#121212` | `#F5F5F5` | `#F5F5F5` |
| B · Neutral gray & electric blue | Light | `#F6F8FC` | `#172033` | `#2456E8` |
| B · Neutral gray & electric blue | Dark | `#101521` | `#EDF2FF` | `#82AAFF` |
| C · Midnight & purple | Light | `#F8F6FF` | `#221837` | `#7435CE` |
| C · Midnight & purple | Dark | `#130F20` | `#F2EBFF` | `#C09AFF` |
| D · Charcoal & emerald | Light | `#F4FAF7` | `#162B25` | `#047857` |
| D · Charcoal & emerald | Dark | `#101C19` | `#E6F8EF` | `#54D6A1` |
| E · Warm white & orange | Light | `#FFFAF2` | `#302116` | `#C3450A` |
| E · Warm white & orange | Dark | `#211913` | `#FFF3E3` | `#FF994D` |

To switch palettes, update the background, text and accent values for both modes together. Use the background color for labels on accent-filled buttons. Underline inline links so they remain recognizable when text and accent share a color.

## Homepage layouts

Layout B is selected with palette A. Center the portrait over a subtle wave that reaches both viewport edges on desktop and mobile. Keep desktop homepage content at 92% width up to 1,320px. Place the portrait first, followed by the name, role, availability, plain-language headline and actions. Keep navigation visible while scrolling. Place featured projects immediately after the introduction, with the personal story available under More about me.

Keep layout A as the alternative for a résumé-style homepage. At desktop widths use a sticky 14rem left column for the portrait, name, role, availability, location, clock and actions. Place the headline, wave, biography and work in the right column. Stack the profile above the main content on phones.

Other options include C with a large portrait beside the headline and D with a compact profile row and smaller headline.

## Project layouts

Use C for the project section. Marikina Market Ticketing spans the first row with a dashboard preview beside its summary. The grid below pairs Flood Monitoring (LigtasCheckAI) with PoultryPilot, then Crimson with Enrollment System. On phones, stack all five in reading order. Filters keep the full-width treatment exclusive to Marikina.

Alternatives are A for a full-width list, B for equal cards, D for alternating image and text rows, and E for an expandable list.

## Project visuals

Option C uses real application screenshots in CSS device frames on both the homepage and case studies. Keep the sample-data labels visible. A screenshot demonstrates the interface and makes no claim about deployment or handover.

- Marikina uses the inspection dashboard with test data. Crimson pairs desktop and phone captures from the live site.
- LigtasCheckAI uses the Expo web renderer at phone width from commit 6b8f84a. The capture build supplies illustrative river readings and adjusts web safe-area padding and flex sizing. These screens are not live flood guidance.
- PoultryPilot uses dashboard and market screens rendered by Flutter widget tests from commit 21704bd with example batches, prices and market text.
- Enrollment System uses the JavaFX dashboard from commit b6f3dab with fictional enrollment totals. No student database was connected.
