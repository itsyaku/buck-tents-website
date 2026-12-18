# Buck Tents — website rebuild plan

Tick-off list for the move from WordPress/Elementor to the new site.
`[x]` = done and checked in the browser · `[ ]` = still to do · **(decision)** = needs your call.

Run it locally: `npm install` then `npm run dev` → http://localhost:4321
Production build: `npm run build`. Hosting: **Vercel** — every page is static; the one exception is the form handler (`/api/enquiry/`), which runs as a Vercel Function and sends email through the **bucktents.co.za mail server (SMTP at xneelo)**.

**Test address: https://buck-tents.vercel.app** (Vercel project `buck-tents` in "yaku's projects").

**Source: https://github.com/itsyaku/buck-tents-website** (public). The repo is connected to Vercel: every push to `main` redeploys the test address automatically, and pushes to any other branch get their own private preview link.
- Anyone with the link can view it (opened up on 2026-11-26 so the client can review). Per-deploy preview URLs still need a Vercel login.
- `SITE_NOINDEX=true` is set on the project, so every page carries `noindex` while it's a test copy.

---

## 1. Your brief

| You asked for | Status |
| --- | --- |
| Inspect bucktents.co.za | [x] All 27 pages, 5 testimonials, gallery album and sitemap read |
| Off WordPress/Elementor, much faster | [x] Static Astro site. Home page HTML 70 KB (was 517 KB), ~50 KB of CSS/JS for the whole site, no third-party requests on load |
| All current elements carried over | [x] See section 2. A few things were deliberately changed — see section 4 |
| Forms included | [x] Built and validated, sending from website@bucktents.co.za to the test inbox. [ ] Live once the SMTP settings are added on Vercel — see 3.1 |
| Current photos reused | [x] 238 photos pulled in, auto-resized to WebP per screen size |
| Video links reused | [x] All 5 YouTube videos placed; they only load when clicked |
| Body text in Poppins | [x] Self-hosted |
| Headings in Gilroy | [ ] Wired up, but showing a stand-in (Figtree) until the font files are added — see 3.2 |
| Navigation without the rounded pill | [x] Straight, hairline-ruled bar with a tent mega-menu |
| Professional, luxury, with a graphic element | [x] Tent elevation line-drawing, stitched hairlines and drawing-style crop marks run through the site |
| Easy, logical flow | [x] Tents grouped by use; every page ends in an enquiry |
| Blog | [ ] Left out on purpose, as agreed. Old post URLs will 404 until it is built |
| SEO and GEO pass | [ ] Phase 5. Foundations are already in (section 2.4) |
| A plan to tick off | [x] This file |

---

## 2. What is built

### 2.1 Pages (22 built, 31 URLs including redirects)
- [x] Home `/`
- [x] Our tents `/lodge-tents/` — filterable range, comparison table, quality, technical specs, personalise, turnkey, process
- [x] Ten tent pages, same URLs as today: Glentana, Ruiterbosch, Klein Karoo, Robertson, Montagu, Brandwag, Wildernis, Outeniqua, Loerie DIY, Eagle Bow
- [x] Hot tubs `/lodge-tents/hot-tubs/`
- [x] Gallery `/gallery/` (new address; old album redirects)
- [x] About `/about-buck-tents/`
- [x] Blinds `/canvas-outdoor-blinds/`
- [x] FAQ `/faq/` — the home FAQs and the FAQ page merged: 17 questions in 4 topics
- [x] Why glamping `/why-glamping/` (the "eight compelling reasons" page, redirected)
- [x] Contact `/contact/`
- [x] Price list `/prices/` — unlisted and hidden from search engines, as today
- [x] Privacy policy `/privacy-policy/`
- [x] 404 page
- [x] Redirects for retired URLs: `/home/`, `/home-2/`, `/shop/`, `/cart/`, `/buck-tents/`, `/our-tents/`, `/google/`, `/sample-page-2/`

### 2.2 Shared pieces
- [x] Top bar (phone, email, address, socials) and sticky header
- [x] "Our Tents" mega-menu: tents grouped by Couples & suites / Family / Venues / Compact & DIY, with sizes
- [x] Mobile menu
- [x] Footer with all tents, company links, workshop details
- [x] WhatsApp button (replaces the click-to-chat plugin)
- [x] Photo lightbox with keyboard arrows
- [x] Click-to-load map on the contact page

### 2.3 Forms
- [x] Project enquiry (home, contact, every tent page) — all 11 current fields, plus "Tent of interest", pre-selected on tent pages
- [x] "Ask us" form on the FAQ page
- [x] Blinds quote form
- [x] Required-field validation and a spam honeypot
- [x] Own form handler `/api/enquiry/`: server-side validation, field whitelist, honeypot, branded email with Reply-To set to the visitor
- [x] Works without JavaScript too (posts to the handler, then shows `/thank-you/`)
- [ ] Live delivery — needs the SMTP settings in 3.1

### 2.4 SEO / GEO foundations already in place
- [x] Unique title and description on every page
- [x] Canonical URLs, Open Graph images, XML sitemap, robots.txt
- [x] Structured data: Organization/LocalBusiness, Product per tent, FAQPage, ItemList, Breadcrumbs
- [x] Tent specs as real text and tables (they were images before), so search and AI assistants can read them
- [x] Alt text on every photo

---

## 3. Needs you

### 3.1 Forms: Vercel + SMTP
All three forms post to `/api/enquiry/`, which emails the enquiry through the bucktents.co.za mail server (SMTP at xneelo) **from website@bucktents.co.za** to **bucktents@creativeafrica.co.za** (testing). Subject looks like "New project enquiry: Jane Sample (Robertson)"; Reply goes straight to the visitor. Sender, inbox and mail server are environment variables, not code — see `.env.example`. (Switched from Resend to SMTP on 18 Dec 2026.)

Checked locally: validation messages, honeypot, "not configured" error, no-JavaScript fallback and the email layout. A real email has **not** been sent yet — that needs the SMTP settings below.

**Mailbox**
- [ ] Make sure the mailbox `website@bucktents.co.za` exists in xneelo konsoleH (or use another bucktents.co.za mailbox and change `FORM_FROM` to match)

**Vercel**
- [x] Project `buck-tents` created and deployed to https://buck-tents.vercel.app
- [x] `FORM_TO` = bucktents@creativeafrica.co.za and `FORM_FROM` = `Buck Tents Website <website@bucktents.co.za>` set
- [x] Live checks: pages load, noindex present, old URLs redirect, form route validates and currently answers "Email is not configured yet"
- [ ] Add `SMTP_HOST`, `SMTP_PORT` (465 or 587), `SMTP_USER` (the full mailbox address) and `SMTP_PASS` (as a Sensitive variable), redeploy, then send a test from each form: project enquiry, FAQ "Ask us", blinds quote
- [ ] Remove the old `RESEND_API_KEY` variable if it was ever added

**Before launch**
- [ ] Change `FORM_TO` to info@bucktents.co.za
- [ ] Optional: Vercel BotID on the form route if spam appears

### 3.2 Gilroy font files
Gilroy is a paid font and is not installed on this machine, so I could not bundle it.
- [ ] Drop the licensed `.woff2` files into `public/fonts/`
- [ ] I add them to the `@font-face` block at the top of `src/styles/global.css` — headings switch site-wide

### 3.3 Facts to confirm before launch
These came from the current site. I kept them, but they contradict each other or I could not verify them.
- [ ] Google rating "4.4 from 184 reviews"
- [ ] "200+ projects"
- [ ] "8–14 weeks", "contractually backed timelines", "weekly project updates", "rush options"
- [ ] "More than 30 years' experience" — the current footer also says "since 2020", which I left out
- [ ] Price list figures on `/prices/` — I typed them out from the price images; please check every number
- [ ] Eagle Bow price R 8 280 incl. VAT
- [ ] Hot tubs "handmade by AfriCamps" — still correct?
- [ ] Privacy policy — I removed the WordPress comment/login clauses and wrote short "sharing" and "retention" paragraphs where the current page is blank. Needs a POPIA review

### 3.4 Content to replace
- [ ] New photos (you mentioned replacing them). Several current ones have text or logos baked in; I avoided those where I could
- [ ] Logo files — the header logo has a white background and the footer logo is low resolution. SVG versions would fix both
- [ ] Favicon — currently the round logo

---

## 4. What I changed on purpose

- **Enquiry form moved out of the hero.** An 11-field form over the main photo was the busiest part of the old page. The hero now has two buttons; the full form has its own section lower down and on every tent page.
- **Home testimonials replaced.** The five on the current home page read as template placeholders (one name appears twice with two different companies). I used the four real ones from the site's testimonial records, led by Buffelsdrift Game Lodge. If the others are genuine, send them and I will add them.
- **"South Africa's #1 Safari Tent Manufacturer" removed.** It cannot be backed up and search engines discount claims like it.
- **Brandwag added to the menu and range.** It exists on the current site but is missing from the main menu.
- **Navigation regrouped.** Home icon and Blog removed; Hot Tubs, Gallery and FAQ added.
- **Site search box dropped.** With 22 pages and a mega-menu it adds nothing. Easy to add back with the blog.
- **Copy lightly edited.** Spelling, repetition and British English only. Meaning and facts untouched.

---

## 5. Next phases

### Phase 2 — Review round
- [ ] You walk through every page; we list changes
- [ ] Swap in new photos and logos
- [ ] Check every page on a real phone (I checked the home page and menu at phone size, and that no page scrolls sideways; the inner pages still need a visual pass)

### Phase 3 — Forms and hosting
- [ ] Section 3.1
- [ ] Analytics and Google Ads tags (the current site uses both) with a consent choice
- [ ] Thank-you state / conversion tracking on enquiries

### Phase 4 — Blog
- [ ] Bring over the 14 posts at their current URLs
- [ ] Blog index and post template
- [ ] Add Blog back to the menu

### Phase 5 — SEO
- [x] On-site pass (18 Dec 2026): titles ≤ 60 characters and descriptions ≤ 155 on every page; full Open Graph and Twitter tags (image size, alt text, type); share images sized to 1.91:1; robots `max-image-preview:large`; new default share image (HOOF FOTO)
- [x] Structured data on every page: business profile (logo, contact point, specialities, tent catalogue), breadcrumbs from the page hero, Product (tents, hot tub), Service (blinds), Article (Why glamping), AboutPage, VideoObject for all 5 YouTube videos
- [ ] Tent Product data has no price or reviews, so Google shows no rich results for it. Decide whether prices or verified reviews go public
- [ ] Keyword map per page (safari tents, lodge tents, glamping tents, by use and by region)
- [ ] Rewrite titles/descriptions against the keyword map
- [ ] Internal linking between tents, uses and blog posts
- [ ] Lighthouse / Core Web Vitals run on the live host (not run yet)
- [ ] Google Search Console: submit sitemap, watch the redirects
- [ ] Google Business Profile check

### Phase 6 — GEO (AI recommendations)
- [x] "In short" fact sentence on each tent page (size, sleeps, best suited to, setup time), built from the tent data
- [ ] Add lifespan and price guidance to those answer blocks once confirmed
- [ ] Use-case pages: spa tents, restaurant tents, family lodge tents, Airbnb glamping
- [ ] Buyer guides: base requirements, cost drivers, lifespan and maintenance
- [x] `/llms.txt`, built from the site data (src/pages/llms.txt.ts). Verified facts only: no rating, project count, lead times or prices
- [ ] Business facts for the structured data and llms.txt: founding year, founder(s), opening hours, countries delivered to
- [ ] Off-site: Google Business Profile, reviews, listings on glamping and hospitality directories, press mentions
- [ ] Named case studies with numbers (Buffelsdrift: 25 tents replaced, 9 added)

### Analytics (Google Tag Manager GTM-NLQBRVG5)
- [x] Container installed on every page (18 Dec 2026). Loads only on bucktents.co.za / www, not on the Vercel test site or localhost; add `?gtm_debug` to a test URL (Tag Assistant does this) to load it anyway
- [x] A sent enquiry pushes `generate_lead` (with form_type and form_page). The "GA4 - Contact Us Form Trigger" matches `^(generate_lead|ninjaFormSubmission)$`, so contact_form_submit fires once per enquiry on both the new site and the old WordPress site
- [x] Click-to-call and click-to-email tags work as before (they watch `tel:` and `mailto:` links)
- [x] In Tag Manager: GA4 Google tag "GA4 (G-X0TBW2MG9N) Tag" fires on Initialization - All Pages (published as container version 11 on 2026-12-18; also live on the old WordPress site, which shares the container)
- [ ] In Tag Manager: pause the Custom HTML tag that listens for Ninja Forms (it needs jQuery and throws an error on the new site) and the "book_your_design_session_form" tag (it watches for an Elementor success message that no longer exists)
- [x] In Tag Manager: "contact_form_submit" now fires on `generate_lead` as well as the old `ninjaFormSubmission` (published as container version 13 on 2026-12-18). Still to check in GA4: contact_form_submit is marked as a key event
- [x] Cookie consent banner (18 Dec 2026): Accept all / Reject all / Customise (analytics, marketing), "Cookie settings" in the footer and on the privacy page, choice kept 12 months. Google Consent Mode v2 in basic mode: everything starts denied and Tag Manager only loads after the visitor accepts analytics or marketing, so the container's own "all granted" consent tag can't override it. Withdrawing consent deletes the _ga / _gcl cookies
- [x] In Tag Manager: deleted the "Consent Default Signals (Global) Tag" that granted everything by default (published as container version 12 on 2026-12-18; the site now sets consent itself)
- [ ] Optional, stricter: with analytics on and marketing off, the Google Ads tags still send cookieless pings (no cookies are set, which is standard Consent Mode behaviour). To stop them entirely, set the Ads tags to require ad_storage consent in Tag Manager

### Phase 7 — Launch
- [ ] Final content sign-off
- [ ] Add www.bucktents.co.za and bucktents.co.za to the Vercel project, point DNS at xneelo to Vercel, confirm SSL
- [ ] **Delete the `SITE_NOINDEX` variable on Vercel and redeploy** — otherwise Google will drop the site
- [ ] Change `FORM_TO` to info@bucktents.co.za
- [ ] Test all redirects and forms on the live domain
- [ ] Keep the WordPress backup until the new site has run clean for a month

---

## 6. Recommendations

1. **Publish guide pricing.** "From R…" on each tent page is the most-asked question and something AI assistants look for. The numbers already exist on the hidden price page.
2. **Case studies over testimonials.** Buffelsdrift is a strong story. Three or four of those will do more than any amount of adjectives.
3. **Real photography first.** Many current images are renders. Real installs with real guests will lift the whole site more than any design change.
4. **A short brochure download** after the enquiry form, since you already promise to send one.
5. **Shorten the enquiry form to two steps** (contact details, then project details) once it is live and we can measure drop-off.

---

## 7. Where things live

| What | Where |
| --- | --- |
| Phone, email, address, socials, video IDs, form endpoint | `src/data/site.ts` |
| All tent content, specs, photos, prices | `src/data/tents.ts` |
| FAQs, testimonials, "why glamping" | `src/data/content.ts` |
| Colours, type, spacing | `src/styles/global.css` |
| Photos | `src/assets/photos/` |
| Redirects | `astro.config.mjs` |
