# Bryce Gooden — Portfolio Website

A static, dependency-free portfolio (HTML, CSS, vanilla JavaScript). No build step, no backend, no API keys. It works on GitHub Pages, including from a repository subdirectory, because every path is relative.

## Folder structure

```
index.html                      Home page (all main sections)
404.html                        Custom not-found page
styles.css                      All styling (one file, home + case studies)
script.js                       Menu, scroll effects, counters, lightbox, data rendering
favicon.svg                     Site icon (simple BG monogram)
data/site-data.js               EDIT THIS: stats, leadership, credentials, skills, Creative Lab
case-studies/
  xllcrimson.html               Project 01
  hunch-studios.html            Project 02
  tristate-financial-advisors.html   Project 03
assets/
  images/bryce-headshot.jpg     Hero photo
  images/og-card.jpg            Social sharing image
  images/xllcrimson/            Screenshots for Project 01
  images/hunch/                 Screenshots for Project 02
  logos/                        Organization logos (see "External assets")
documents/                      Résumé + the three original case study PDFs
```

## Deploy to GitHub Pages

1. Create a GitHub repository (for example `portfolio`). Upload the **contents** of this folder to the repository root, so `index.html` sits at the top level.
2. In the repository go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
3. After a minute the site is live at `https://USERNAME.github.io/portfolio/`.
4. Open the live site and click through every page once.

Optional after you know the live address:
- Replace the relative `og:image` / `twitter:image` paths in `index.html` with the full URL (for example `https://USERNAME.github.io/portfolio/assets/images/og-card.jpg`). Social networks require absolute URLs for link previews.
- Add `"url": "https://USERNAME.github.io/portfolio/"` to the Person JSON-LD block in `index.html`.
- **404 page:** project sites (`/portfolio/`) work automatically. If you use a *user site* (`USERNAME.github.io`) or a custom domain, open `404.html` and change `var REPO=null` to `var REPO=""`.

## Update the content

### Home-page sections driven by `data/site-data.js`
Open the file in any text editor (or GitHub's pencil icon). Each section is one array. Copy an existing item, change the text, keep the commas and quotes. Save and reload.

| To change | Edit |
|---|---|
| Marketing Impact numbers | `statGroups` → change `value` (display text) and `to` (number used by the counter). Update the group's `context` line with the new source and reporting period. |
| Part-time jobs list | `secondaryExperience` |
| Leadership roles | `leadership` |
| Certifications | `certifications` (add a real `verifyUrl` when you have one) |
| Education / awards / coursework | `education`, `awards`, `coursework` |
| Skills | `skills` (grouped by category) |
| Creative Lab concepts | `creativeLab.projects` (instructions and an example are in the file's comment). When at least one project exists, the "coming soon" cards are replaced and category filters appear automatically. |

### Add an internship
In `index.html`, find the `<article class="exp-item reveal">` blocks in the Experience section. Copy one, paste it above the first one, and edit the logo, dates, title, chips and text. Short part-time jobs go in `secondaryExperience` instead.

### Add a case study
1. Duplicate `case-studies/hunch-studios.html`, rename it, and edit the content. Colors come from the theme class on `<body>` (`theme-hunch`, `theme-tfa`, or none for the crimson/charcoal look). To add a new theme, define its variables near `.theme-hunch` in `styles.css`.
2. Put screenshots in `assets/images/<project-name>/` and the PDF in `documents/`.
3. In `index.html`, copy one `<a class="work-card ...">` block in the Selected Work section and point it to the new page.
4. Update the `next` link at the bottom of the previous last case study.
5. Label it as an independent portfolio case study, and exclude confidential material.

### Replace the résumé
Overwrite `documents/Bryce-Gooden-Resume.pdf` with the new file using the **same file name**. Every Download Résumé button updates.

### Replace photographs and logos
Keep the same file name and overwrite the file (for example `assets/images/bryce-headshot.jpg`). Use a square or 4:5 portrait at least 1200 px wide; the hero crops to 4:5. To use a new file name, update the `src` in `index.html` (and in `og-card.jpg` if you want a new share image). Logos live in `assets/logos/`. Prefer official media-kit files; if you do not have one, remove the `<img>` and the name text stays.

### Add photographs of events or content creation
Add the file to `assets/images/`, then insert an `<img src="assets/images/file.jpg" alt="Describe the photo" width="..." height="..." loading="lazy">` in the section you want. Only use photos of events you actually attended; label any stock or conceptual image as such.

## External assets and sources

| Asset | Source |
|---|---|
| Headshot (`bryce-headshot.jpg`) | Extracted from the supplied LinkedIn profile PDF (profile photo, 800×800) |
| Screenshots (`xllcrimson/`, `hunch/`) | Extracted from the supplied XLLCRIMSON and Hunch Studios case study PDFs |
| Logos: Tristate Financial Advisors, Hunch Studios, TikTok, NABA, Thomas Jefferson University, HubSpot badge | Small (100 px) images from the supplied LinkedIn PDF export. Not downloaded from official media kits; replace with official files when possible |
| Résumé and case study PDFs | The supplied files, unmodified |
| Fonts | None loaded. The site uses system font stacks (Helvetica Neue / Arial, and Georgia-style serif italics) so nothing can fail to load |
| `og-card.jpg`, `favicon.svg` | Generated for this site from the headshot and plain text; the "BG" favicon is a simple monogram, not an organization logo |

No stock photography is used. No testimonials, press coverage or endorsements appear anywhere.

## Items that need your confirmation

**Privacy and permissions**
1. **Phone number in the résumé PDF.** The downloadable résumé contains your mobile number (267-734-6050). The website text never shows it. Keep that résumé, or export a phone-free copy and save it over `documents/Bryce-Gooden-Resume.pdf`.
2. **Tristate case study approval.** The PDF itself says public sharing should be reviewed by the employer. Get approval from Tristate before publishing the page and PDF, or delete `case-studies/tristate-financial-advisors.html`, its PDF and its three links.
3. **Other people on screen.** One XLLCRIMSON post screenshot shows another creator (a collaborator) and viewer comments. Confirm you are comfortable publishing them.

**Conflicting or unclear facts**
4. **Start dates.** Tristate: LinkedIn says Oct 2026, résumé and LinkedIn project say Nov 2026. Hunch Studios: LinkedIn says Sep 2026, résumé says Aug 2026. The site shows "Fall 2026" for both. Tell me the exact months.
5. **Résumé version.** The file supplied is named "OCT 29" but includes a Nov 2026 start date. Confirm it is the current one.
6. **Instagram "Followers" figure.** The XLLCRIMSON case study text says 71 followers; the dashboard screenshot shows a "100" in the third metric card. The site uses the case-study text (71). Please verify.
7. **Hunch Instagram account.** The 16.5K views come from the Hunch case study; the Instagram handle is not stated. Confirm which account it is (the case study cites @bryceplaysgamez) and whether it should be linked.
8. **5.1M lifetime likes.** Taken from the case-study profile screenshot (the LinkedIn thumbnail shows "5M"; consistent but rounded).
9. **Kappa League wording.** Résumé says "Member & Scholar"; LinkedIn says "Apprentice." The site says "Participant, Achievement Academy" and states it is not a fraternity membership. Confirm your preferred title.
10. **LinkedIn URL.** The profile export prints `brycegooden-559310407` (no hyphen). The site uses `bryce-gooden-559310407` from your message.

**Missing details**
11. **Credential verification.** No HubSpot verification link was supplied. The credential ID is shown. Add the URL from LinkedIn's "Show credential" to `verifyUrl` in `data/site-data.js`.
12. **Barnwell Honors Award:** only the name appears in your LinkedIn export. Need issuer, year and one line of description.
13. **Dates** for the Dean's Board of Advisors, Board Game Club officer role and DECA competition results (the site shows "2026 – Present" or "High school").
14. **Photographs.** No separate photo files were uploaded. Send originals for the hero, event photos (for example the TJU mixer), content-creation shots and campus leadership. The site currently has only the LinkedIn headshot.
15. **Official logos.** JeffInvest, DECA, Meta and Microsoft logos were not available and are not used. Hunch product photography was not supplied; the site shows the products only as they appear in your videos.
16. **Social links.** TikTok and Instagram links are built from the @xllcrimson handle in the case study. Confirm they open the right profiles. @digital.nxbody is mentioned but not linked.
17. **Skills not clearly documented.** "Graphic design" and "Promotional graphics" come from your brief; no document describes the work or tools. "Microsoft Excel via BUS 101" also comes from your brief. Keep or remove them. Adobe, GitHub Copilot, Replit and Wispr Flow (shown only as suggested "connected apps" on LinkedIn) are deliberately not listed.
18. **Pokémon Club President and community-service hours (100+)** come from the résumé and were added to Leadership; remove them if you prefer.
19. **Essay.** Used only for the arc of the About story. Personal and mental-health details were left out on purpose.

## Quality-assurance checklist (completed before delivery)

- [x] All internal links and `#anchors` resolve; every image, PDF and data-file path exists
- [x] Pages tested at 1440 px and 390 px: no horizontal scroll, no console errors, no failed requests
- [x] Served from a repository-style subdirectory (`/repo/`) to confirm relative paths
- [x] Mobile menu opens, closes on link tap and on Esc; has `aria-expanded`
- [x] Lightbox opens from screenshots, closes with button, backdrop or Esc, and returns focus
- [x] Counters end on the exact documented values; reduced-motion users see final values and no animation
- [x] All four PDF links return `200 application/pdf`; Download Résumé triggers a download
- [x] Skip link, semantic landmarks, alt text, visible focus outlines, `lang`, keyboard-operable controls
- [x] Case studies each have a cover, overview, role, objectives, approach, execution, evidence, learnings, skills, PDF download and next-project link
- [x] Every statistic names account, source and reporting period; hypotheses and proposed metrics are labeled
- [ ] **You:** open the live GitHub Pages URL and click through every page once
- [ ] **You:** resolve the confirmation items above, especially 1–3, before sharing widely
