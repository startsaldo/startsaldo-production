<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
- Site texts live in src/components/home-copy.ts (de/en); / and /en render the same HomePage with a lang prop — keeps both languages in sync.
- Site images (team photos, logos) are bundled files in src/assets, never Lovable CDN pointers (/__l5e/…) — the site is deployed on Vercel, where those CDN paths return 404. Sarah's finished photo is shown uncropped and mirrored once with CSS.
- Serve favicon binaries from public/ and declare them in the root route head; TanStack Start generates the HTML, so no separate index.html is needed.
- Social share images (og:image, twitter:image) are real files under public/ with a stable path and an absolute startsaldo.ch URL in the leaf route head; bundled src/assets imports get hashed names, so they cannot serve as a share URL.
- Keep the crawler favicon in server-rendered HTML and synchronise the browser fallback with colour-scheme changes after hydration, so it cannot override the theme-specific tab icon.
- Website display mode uses dedicated band colour tokens and a browser-stored preference; it is independent of OS-driven favicons and preserves photo rendering and alternating content sections.
- Keep the joint hero portrait's original asset untouched; apply its edge treatment only in shared CSS so both languages and colour modes stay consistent. Copy sits beside it on desktop and below it on smaller screens, with both faces unobstructed and the right edge aligned to the content column. The statement animation remains below it within the same hero section.
- Booking CTAs link to the internal trust pages /termin (de) and /en/appointment (en) — never directly to calendar.proton.me, because the visible Proton URL raises scam concerns; those pages open the Proton booking link in a new tab. /en is a layout route (src/routes/en.tsx) with the home page in en.index.tsx so children like /en/appointment can render.
- Never edit or delete the root vercel.json: its rewrite forwards startsaldo.ch/<16-char-code> to the QR-tracking API and must stay intact through future changes; existing routes like /termin must keep working. The only permitted change is a negative-lookahead exception in the rewrite source for a site page whose single-segment path is exactly 16 characters of [A-Za-z0-9_-] (otherwise the QR API answers 404 for that page); keep the Bern and GmbH exceptions. A test enforces this.
- Service/region sub pages share one ServicePage component; their texts, paths and head metadata live in src/components/service-pages.ts (de/en), and site-nav.tsx holds the shared Leistungen menu — add a page by adding data plus two thin route files.
- The header dropdown and hamburger menu render navOrder (service pages only); the region page is deliberately kept out of the menu but stays linked from the footer, so it remains crawlable while the menu reads as services only.
- The site's public origin is https://www.startsaldo.ch (the bare domain 308-redirects to www), so every canonical, og:url, hreflang alternate, sitemap <loc>, robots Sitemap directive and structured-data URL must use that exact host; src/components/service-pages.ts exports SITE as the single source, and public/llms.txt lists only public content routes on the same host.

- Ratgeber data lives in src/components/ratgeber.ts (DE/EN); /ratgeber/$slug and /en/guides/$slug share it. Relationships use the German slug; optional enSlug goes through localize for English links, heads and sitemap. Add public paths to llms.txt.
- Accordion content is always rendered (forceMount, hidden when closed) so FAQ answers are in the server HTML for search and AI crawlers.
- Service pages and Ratgeber articles cross-link via relatedGuides (service-page.tsx) and relatedServices (ratgeber-page.tsx); extend both maps when adding pages or articles.

- Regional service blocks may include introductory paragraphs and official source links, pages may include a two-column task table, and FAQs may link to an available guide; reuse the shared page layout to preserve the site design.
- Keep experimental small colour accents in dedicated theme-aware global tokens and scoped utilities, so they can be adjusted without changing section colours or primary actions.

- Sitemap is served by src/routes/sitemap[.]xml.ts using the versioned router-derived src/lib/sitemap.ts helper; every route requires staticData.sitemap, and optional sitemapAlternates records language paths. Local guides use articlesForLang and typed router destinations, so new content needs no XML edits. Never restore public/sitemap.xml or enable a competing generator; omit lastmod without authoritative page-specific modification dates.
- IndexNow runs only from scripts/indexnow.mjs and the GitHub workflow against the canonical live sitemap; verify the public key before submissions and persist the inventory only on acceptance, so previews and failed runs never advance notification state.
- About pages share about-copy.ts and AboutPage for DE/EN content and metadata; MainNavLinks replaces the team anchor with the language-specific About route while the compact home team section remains, keeping navigation consistent.
- All questions and answers (DE/EN) live once in src/components/faq-data.ts; /faq and /en/faq render every category via FaqPage and the home pages render homeFaqIds from the same data, so an answer is never maintained in two places.

- Service FAQ paragraphs, optional tables/lists and sources stay in service-pages.ts for both languages; ServicePage renders them inside the existing FAQ section to preserve shared content and alternating section colours.

- Fixed target-group pages (GmbH, Einzelfirma) keep their content in gmbh-copy.ts / einzelfirma-copy.ts (both languages together) and render through ServicePage; GmbhSections reuses the guide's ArticleBlocks in one article column, so lists, tables and links look identical to Ratgeber articles. They are linked from the home "Für wen wir da sind" block, the footer and relevant guides, not from the core-service menu.

- English pages use English paths; a renamed published path stays as a 301 redirect route outside the sitemap (guides: enSlug).
