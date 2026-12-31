# Khaled / Product portfolio

**[Open the portfolio](https://kbartawi.github.io/)** · [GitHub profile](https://github.com/Kbartawi)

A founder portfolio covering AI products for hospitality, customer support, leasing and equipment quotations, an engineering tool for industrial plants, and one personal project. Each project profile explains the intended users and buyers, what is verified today, what is not there yet and the next milestone. Includes light/dark themes and curated gallery images, maintained from one catalogue.

## What is shown

Products, in homepage order:

1. [ReadyCheck](https://kbartawi.github.io/projects/readycheck/): room inspections for holiday homes and hotels.
2. [Miara](https://kbartawi.github.io/projects/oris/) brings Arabic and English web chat into one support inbox. [Visit the website](https://trymiara.com/).
3. [Manzl](https://kbartawi.github.io/projects/manzl/): AI leasing assistant for UAE property teams, shown as a guided demo.
4. [Quote Operations](https://kbartawi.github.io/projects/quote-operations/): a public sample of AI quoting for equipment distributors.
5. [Stackline](https://kbartawi.github.io/projects/stackline/): an offline demo about electricity and membrane wear in chlor-alkali plants.

Personal project: [Frame](https://kbartawi.github.io/projects/frame/), a private personal planner.

On 29 December 2026 the portfolio was reduced from thirteen entries. Aqd, Sanad, Scribe, Clarity, Cadence, Apollo and Mandoob are no longer presented. Aqd’s tenancy pack is being merged into Manzl and Sanad’s planned features into Miara, so `/projects/aqd/` forwards to Manzl and `/projects/sanad/` forwards to Miara.

Product screenshots use fictional data. Quote Operations was captured with sample data. Its draft preparation screen comes from a local test, because the public sample does not run live AI. Miara and Manzl use real application components rendered locally with fictional records. Manzl’s gallery also holds three screens from the separate Aqd demo, labelled as a tenancy pack demo that is being merged into Manzl. Frame presents actual personal-planner screenshots only; phone acceptance is pending. The screenshots demonstrate interfaces, not live customer activity or production backend acceptance.

## Miara · From the gate to the inbox

[![Miara’s homepage with the illustrative driver and the road through the desert](docs/media/gallery/miara-site.webp)](https://trymiara.com/)

A driver needs help at the gate. [Explore the support desk](https://kbartawi.github.io/projects/oris/#gallery-product) to see an Arabic conversation, the teammate who takes over and the documents available to the team. The app screens use fictional data. The website’s voice sample is illustrative.

## Product notes

**ReadyCheck** is a mobile web beta for holiday homes and hotels. [Try a sample handover](https://readycheck-try-fgahgjbmw.buzydd.chatgpt.site/app#demo) or [view the product gallery](https://kbartawi.github.io/projects/readycheck/#gallery). The four browser captures use fictional data. The next step is a measured pilot with a Dubai operator.

Frame is a private personal planner: capture → review → plan → complete. Full-PRD readiness remains 75%. Build 42 passed 305 native tests with zero failures, signed and uploaded successfully on 4 October 2026 at 13:04 Dubai, and is verified Testing in the existing private Owner Testing group with one tester and saved instructions. Recorded routine days preserve original activities, dates and timezones using shared checks with correction and Undo; unknown one-off completion dates remain disclosed. Physical installation of build 42, history UI, full accessibility, phone voice/AI/alerts and live Calendar/Reminders still need acceptance. Widgets, sync, contacts and dedicated health/finance modules remain incomplete.

## Readiness — 29 December 2026

| Area | Current state |
| --- | --- |
| Technical | Static portfolio with validated JSON content and generated project profiles. Built with Node.js; served by GitHub Pages. A working portfolio is not proof that each linked app is production-ready. |
| Commercial | Founder portfolio, not a paid service. Individual project pages distinguish prototypes, pilot preparation and unvalidated commercial outcomes. |
| Hosting / data | [kbartawi.github.io](https://kbartawi.github.io/), GitHub Pages `main` → `/docs`. No Vercel or Supabase dependency is needed. Public content only. |
| Next gate | Keep project stages, public links and evidence current; review the published pages after each content change. |

## Design and review

Follow [the visual reference and checklist](DESIGN-STANDARD.md) before changing cards. Technical checks, visual review and owner approval are separate. Keep new cards in the existing system.

Follow the [product review standard](PRODUCT-STANDARD.md) for customer context, technical and commercial readiness, evidence, messaging and next milestones. The website and GitHub profile should agree on those facts. The detailed automation operating record is maintained in the private Frame repository; this public repository contains no machine settings or private production data.

## Edit, build and check

Requires Node.js 20 or newer; build and static checks have no package dependencies.

1. Edit `content/projects.json` for copy, readiness, updates, public links and gallery entries. Use `overview.type: "problem"` for an actual problem and `"concept"` for exploratory work, with plain text in `overview.text`. Use professional, direct copy; distinguish verified progress from plans. Gallery assets include optimized thumbnails plus full-size images in `docs/media/gallery/`; keep source provenance in `content/gallery-sources.json`.
2. Run `npm run build` and `npm run check`.
3. Preview with `python3 -m http.server 4177 --directory docs` and open `http://localhost:4177`.
4. Check the homepage and every project page in both themes at phone, tablet and desktop widths. Test theme persistence, project filters, gallery navigation, keyboard controls, focus return and the image-link fallback without JavaScript. Open `/projects/aqd/` and `/projects/sanad/` and confirm they forward. Preserve honest demo/production distinctions.
5. When cards or visible copy change, refresh the preview images: with the preview server running, `node scripts/capture-previews.mjs` (needs Playwright with Chromium; the build and check do not). It captures the full page, crops to the end of the project grid and prints how many cards it found. Look at the last row of both images.
6. Commit source and generated `docs/` together.

The build writes the homepage, one profile per catalogue entry, the two forwarding pages, sitemap, metadata and 404 page. Counts on the page (filter totals, card numbers, sitemap) come from the catalogue; nothing in the scripts fixes the number of entries. Shared fonts, CSS and selected visual assets remain in `docs/`. `docs/.nojekyll` allows GitHub Pages to serve the files directly. Use `PORTFOLIO_SITE_URL` only when intentionally moving the site origin.

## Card facts

Industry, users, buyer, market, features and status on each card, and in the summary near the top of each project page, come from `scripts/glance.mjs`. Keep each line short and true today.

## Add or remove a project

To add one, append an entry to `projects` in `content/projects.json` at the position it should take on the homepage. The build stops with a message naming any missing field. An entry needs:

- `slug`, `name`, `theme` (`plain` unless it has its own wordmark style), `category`, `model` (`B2B` puts it under Business; anything else under Personal), `modelDescription`, `audience`, `buyer`, `users`, `market`, `languages`, `stage`, optional `cardStage` and `cardAudience`.
- `headline` (two lines), `summary`, `positioning`, `outcome`, `overview` (`type` and `text`), `features`, `useCases`, `workflow` (three steps), `deliverables`, `stack`.
- `technicalReadiness`, `commercialReadiness`, `readinessChecks` (at least three, each `passed`, `open` or `not-checked`), `demoNote`, `nextAction`, `nextFocus`, `updatedAt` and dated `updates`.
- `website` and `demoUrl` (HTTPS or `null`), optional `demoLabel`.
- `image` with `imageAlt` and `imageLabel` for the large picture on the project page. The label says what the image is, for example “Fictional sample data”.
- `gallery` with `heading`, `description` and either no items or at least three. Each item has `src`, `thumb`, `width`, `height`, `title`, `caption`, `alt` and `kind`. Put full-size and thumbnail WebP files in `docs/media/gallery/` and record where they came from in `content/gallery-sources.json` and `ASSET-SOURCES.md`.
- `cover` for the homepage card: `{ "caption": "Demo · Fictional data", "files": ["name.webp"] }`, naming one gallery file (desktop screen) or two (phone screens).

Optional: a card colour line in `docs/home.css` next to the others. Then update what names the projects in prose: `description`, `intro` and `about` in the catalogue, “What is shown” and “Project truth” in this file, the profile README, and the preview images.

To remove one, delete its entry and any media only it used. The next build removes its page. If the address should forward somewhere, add it to `redirects` in `scripts/build-portfolio.mjs`.

## Publish

Repository: `Kbartawi/Kbartawi.github.io`. GitHub Pages uses **Deploy from a branch**, **main**, **/docs**. Verify the Pages run and public response after pushing. Update the separate `Kbartawi/Kbartawi` profile README when the featured projects change.

## Project truth

The Miara, Manzl, Quote Operations and Stackline facts below were checked on 30 December 2026.

- **ReadyCheck:** see Product notes above.
- **Miara** was reviewed on 31 December 2026. Web chat is the available channel. Voice and WhatsApp are unavailable. The five images cover the public site on desktop and phone and the local dashboard. Live tenant acceptance and customer outcomes still need verification.
- **Manzl:** the website and a guided demo are live at manzl.vercel.app in English and Arabic. The demo shows how Reem qualifies a rental enquiry (budget, area, move-in date, cheques), proposes a viewing slot and writes a handoff summary. WhatsApp is simulated and the data is fictional. The team product is built and in review. It is not released and not hosted. No customers and no pilot yet. Next: hosting, a live WhatsApp number, real viewing slots from a customer, and the tenancy pack.
- **Quote Operations:** public sample at quote-operations.vercel.app with fictional companies, products and prices. It shows a prepared request, suggested products and price sources, flags missing details and requires a second person to approve before a versioned quotation is produced. It does not run live AI. Automated tests and browser checks pass. The team product, where AI reads English or Arabic text or a PDF, is built and in review. It is not released, so a customer’s own catalogue and prices cannot be loaded yet. No verified customers.
- **Stackline:** one offline HTML file with invented plant data. It is not released and not for plant decisions. 35 automated tests pass. Its wear forecast was tested on one published record. Nothing else has been tested on a plant and no plant engineer has reviewed its rules. No customers. Next: one plant engineer’s review, then one plant’s own readings.
- **Frame:** Frame is a private personal planner: capture → review → plan → complete. Full-PRD readiness remains 75%. Build 42 passed 305 native tests with zero failures, signed and uploaded successfully on 4 October 2026 at 13:04 Dubai, and is verified Testing in the existing private Owner Testing group with one tester and saved instructions. Recorded routine days preserve original activities, dates and timezones using shared checks with correction and Undo; unknown one-off completion dates remain disclosed. Physical installation of build 42, history UI, full accessibility, phone voice/AI/alerts and live Calendar/Reminders still need acceptance. Widgets, sync, contacts and dedicated health/finance modules remain incomplete.

Public samples use fictional data. Source code for the products is private. Never publish credentials, private customer records or unsupported revenue/traction claims in this repository.


Frame’s public product entry and personal bio show actual planner screenshots only. Historical voice-memory videos and concept galleries have been removed from the presentation; their prior source remains recoverable in Git history. Hold further TestFlight uploads until full-PRD readiness and acceptance gates reach 100%. Keep source/generated output and the personal profile synchronized.
