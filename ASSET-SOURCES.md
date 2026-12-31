# Portfolio asset sources

| Portfolio asset | Origin | Meaning |
| --- | --- | --- |
| media/dubai-downtown.webp | Dubai Game / assets/images/CAL-LOC-01-1-C.png | Existing generated Downtown visual development; not gameplay or verified exact geography |
| media/dubai-marina.webp | Dubai Game / assets/images/LOC-02-1-marina-establishing.png | Existing generated Marina visual development; not gameplay or approved final art |
| media/frame-film-concept.webp | Generated for this portfolio on 17 September 2026 using the built-in image tool | Cinematic coastal-driving illustration inside a concept studio interface; not evidence of a completed Frame production |
| media/manzl-apartment.webp | Existing portfolio image | Illustrative property, not a live listing |
| media/quote-review-current.png | Existing Quote Operations sample screenshot | Actual interface with fictional sample data |
| media/portfolio.png and theme previews | Screenshots of this portfolio | Presentation preview, not product acceptance evidence |

WebP copies are resized/encoded for delivery; source artwork remains in its original project. User reference images were not republished. No original Dubai Game source or production status was changed.

## Expanded galleries — 17 September 2026

The initial expansion contained 28 images. The product-screen addition below brings the catalogue to 41: Frame 10, Dubai Game 8, Quote Operations 6, Oris 6, Manzl 6 and Aqd 5. Full images retain their original proportions; the galleries use smaller WebP thumbnails and fetch larger versions when opened.

Exact source-to-asset mapping: [content/gallery-sources.json](content/gallery-sources.json). Frame generation prompts and the approved reference: [content/frame-gallery-prompts.json](content/frame-gallery-prompts.json).

| Gallery | Sources and classification |
| --- | --- |
| Frame | The approved coastal-driving illustration plus six new image-tool generations using it as a reference: rear tracking, bridge wide, coastal hairpin, front tracking, detail and ocean establishing. AI-generated film concepts for the portfolio; not output from the Frame application. |
| Dubai Game | Existing Downtown and Marina art plus `marina-concept.png`, `CAL-LOC-01-1-B.png`, `LOC-16-1-madinat-establishing.png`, `LOC-15-1-al-seef-establishing.png`, `LOC-05-1-atlantis-palm-establishing.png` and `LOC-07-1-al-fahidi-establishing.png`. Existing AI visual development, not gameplay, verified geography or final approved art. |
| Quote Operations | Existing requests, preparation, review and quotation-document screenshots from the project’s sample workspace. Actual interface, fictional products, customers and prices. |
| Oris | Newly captured public website at `https://getoris.ai/`: hero, illustrated WhatsApp example and setup workflow. Website screenshots with marketing illustrations; not authenticated application screenshots. |
| Manzl | Newly captured public website at `https://manzl.vercel.app/en` and seed-data walkthrough at `/en/demo`. Sample conversation, illustrated handoff and named fictional enquiry. No private or live customer data. |
| Aqd | Newly captured interactive public demo at `https://aqd-gray.vercel.app/demo`: property details, cheques and preparation file. Fictional browser-only demo data. |

All public-site captures were visually inspected on 17 September 2026. No live forms were submitted. Manzl’s public dashboard returned a server error during capture; it was excluded from the gallery. The working public walkthrough does not establish dashboard or backend readiness.

## Actual product screens — 17 September 2026

The owner clarified that product photographs should show the software itself. Thirteen additional actual product screenshots now lead the galleries; website imagery and film concepts stay in separate supporting collections. Quote Operations and Aqd already had seven product screens, bringing the total to 20.

| Product | Added screenshots | Provenance |
| --- | --- | --- |
| Frame | Studio start, idea conversation and script/shot plan | Actual hosted `/studio` sample, HTTP200; source revision `34f73aa`. Built-in browser fixtures, no live provider generations. Scores and prices are illustrative sample values. |
| Oris | Conversations inbox, Arabic conversation and knowledge base | Actual application components from `origin/main` revision `5a85a7a`. Isolated local snapshot with a sample identity adapter and intercepted synthetic API fixtures; no production credentials or customer data. |
| Manzl | Lead pipeline, qualification conversation and viewing calendar | Actual Next/Hono/PGlite demo from `demo-hardening` revision `6df57f0`, isolated fresh database and fictional seed records. Mock LLM/WhatsApp; calendar is sample inventory. Dashboard metrics are seeded, not customer performance. |
| Quote Operations | Original request/source and expanded match/price evidence | Actual hosted browser-only sample at `/workspace?demo=review`; fictional equipment, customer and price data. |
| Aqd | Tenant/owner details and lease numbers | Actual hosted `/demo`; fictional browser-only sample. Captures made after panel transitions completed. |

No product layout or styling was invented for these screenshots. Captures were inspected individually. Temporary demo authentication/fixtures were confined to isolated `/tmp` copies; canonical application source was not edited. Existing Dubai Game art remains concept work because no verified playable build is available.

## Mandoob — 12 November 2026

The five images come from the Mandoob test app’s screenshot set. They show sample accounts and fictional answers. Full-size WebP files and resized thumbnails retain the original portrait proportions. The embedded video is a web encode of the owner-provided Mandoob demo, including its simulated DEWA portal.

## Reduced portfolio (29 December 2026)

The portfolio now shows fewer projects, so the sections above describe some files that are no longer here. They remain in Git history.

| Change | Files |
| --- | --- |
| Removed with their entries | The five Mandoob screenshots and thumbnails, `media/mandoob/demo.mp4` and its poster, and the five illustrations in `media/objects/` (Scribe, Clarity, Cadence, Apollo, Sanad). |
| Aqd screens kept in Manzl’s gallery | `aqd-file`, `aqd-cheques` and `aqd-lease`, captured on 17 September 2026 from the separate Aqd demo with fictional data, are renamed `manzl-tenancy-file`, `manzl-tenancy-cheques` and `manzl-tenancy-lease`. They are labelled “Tenancy pack demo · Being merged into Manzl”. `aqd-flat` and `aqd-parties` were removed. |
| Miara website captures removed | `oris-hero`, `oris-channels` and `oris-workflow` showed the earlier Oris AI website from 17 September 2026, not the current Miara site. The three application screens remain and are described as captured under the Oris AI name. |
| Preview images regenerated | `media/portfolio-light.webp`, `media/portfolio-dark.webp` and `media/portfolio.png`, captured from the rendered homepage with `scripts/capture-previews.mjs`. |

## Stackline screens, 29 December 2026

`stackline-overview`, `stackline-electrolyzer`, `stackline-actions` and `stackline-load-plan` were captured in Chromium from the offline demo file, version 0.5.0, with its built-in fictional plant. The equipment library screen is not used because it names other manufacturers.

## Miara · 31 December 2026

The Miara gallery replaces the three September Oris examples. The existing project address remains /projects/oris/. The desktop and mobile screenshots show the public homepage at https://trymiara.com/ with first-party assets, scripts disabled and the opening artwork visible. The driver portrait and voice are synthetic. The voice-to-ticket story is illustrative.

The inbox, Arabic conversation and knowledge base show Miara’s current dashboard components rendered in an isolated local copy with a synthetic user and intercepted API responses. All names, messages, documents and counts are fictional. No production customer data, hosted sign-in or live channel was used. The interface includes voice-related labels even though voice is unavailable. The card, share image and README use the public desktop shot. Full-size images and thumbnails are catalogued in content/gallery-sources.json.
