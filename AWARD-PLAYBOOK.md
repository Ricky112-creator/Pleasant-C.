# AWARD PLAYBOOK: instructions for Claude

**Read this whole file before touching the repo.** It is written for Claude (the only AI the owner gives GitHub access to). It tells you how to work on this site the way the previous sessions did, what has already been built, and which effects to add next. The owner's raw checklists are kept unchanged in **Appendix A**.

**Goal:** make this an award-winning site (Awwwards / FWA / CSSDA level) *without* hurting user experience, functionality, speed, or the mobile and desktop layouts. Craft beats quantity: a few effects that feel inevitable beat twenty that fight each other.

---

## 1. Hard rules (never break these)

1. **A question is a question.** If the owner asks "did you remove X?", answer it. Do not change anything. Only edit when the message clearly tells you to. If unsure, ask one short question before editing. (A past session removed a feature after a question and had to revert it.)
2. **Additive by default.** Never delete, replace, or restyle existing features, copy, or layout unless told to. If an effect needs to share space with an old one, extend the old one or add alongside it, and say so in your reply. If you must replace something to make room, say exactly what and why *before or in the same reply*, and keep it one commit so it is easy to revert.
3. **Work directly on `main`. Never suggest or create new git branches.** The owner works in fresh repos/Codespaces and applies changes directly.
4. **Never invent facts.** No made-up reviews, ratings, rates, opening hours, awards, cancellation or payment terms, or claims. Only use details already on the site or given by the owner. Legal pages that need the owner's real policy (terms, refund) wait for the owner's answers.
5. **Token hygiene.** The GitHub token is given in chat. Use it only in the command that needs it. Never write it into a file, commit, memory, or the final reply. After cloning, reset the remote to the plain URL. At the end of a session remind the owner to revoke and recreate it.
6. **Don't touch other repos** (Bullhead sites, etc.) unless asked.
7. **Test before you push**, and say plainly what you did *not* test (real phones, real Google Maps embed, real WhatsApp).

## 2. Workflow (do it in this order)

1. **Find the repo.** List recent repos with the token (`GET https://api.github.com/user/repos?sort=updated`). This project is `Ricky112-creator/Pleasant-C.` (Pleasant Comfort Guest House, Kimana). The repo name ends with a dot, so the clone URL ends in `Pleasant-C..git`.
2. **Clone and scrub the token:** `git clone https://x-access-token:$TOKEN@github.com/OWNER/REPO.git`, then `git remote set-url origin https://github.com/OWNER/REPO.git`.
3. **Orient:** read `README.md`, this file's **Status ledger (section 5)**, `git log --oneline`, then `assets/app.js` and `assets/style.css`. Check what already exists before adding anything, and avoid duplicates (for example the cursor ring already shows "View" over photos, so "follow text" extends it instead of adding a second cursor).
4. **Pick effects.** Prefer ones from the **New batch (Appendix B)** and the catalog that fit this business: a calm, warm, trustworthy guest house. Map each effect to a place where it helps, never to a random spot.
5. **Implement** following sections 3 and 4.
6. **Test** (section 6) on desktop 1440x900 and phone 390x800.
7. **Commit and push to `main`** with a message that names the effects. Push with `git push https://x-access-token:$TOKEN@github.com/OWNER/REPO.git HEAD:main` (the token is not stored in the remote).
8. **Update the Status ledger** in this file in the same push, and **update `README.md`** if file names change.
9. **Reply** per section 7.

## 3. How this codebase works

- Static site, **no build step**: `index.html`, `rooms.html`, `info.html`, `contact.html`, `privacy.html`, `404.html`, plus `assets/app.js`, `assets/style.css`, `assets/img/*.jpg`. Deployed on Cloudflare Pages (framework preset None).
- `assets/app.js` is one big IIFE. Shared helpers: `$`, `$$`, `fine` (fine pointer), `rm` (reduced motion), `toast(msg)`, `wa(msg)` (WhatsApp link), `tr(s)` (Swahili translator), `SW` (Swahili dictionary), `introOn`. Blocks are appended at the end and labelled `/* vN ... */`.
- **Name collisions are a real bug source.** An earlier block's `sp` variable was overwritten by a new block and broke the page. Wrap every new effect in its own `(function(){ ... })();` and use unique variable names.
- CSS uses tokens on `:root` (`--bg --fg --mut --acc --on --gold --card --line --ease`) with a dark theme. New CSS is appended under a `/* vN ... */` comment. Use the tokens, never hard-coded colours, so both themes work. `--sunset` is a live colour driven by scroll.
- **Gating pattern for every effect:**
  - Heavy or pointer effects: `fine && !rm && matchMedia("(min-width:900px)").matches`.
  - Phones get a light or static version, or nothing. Never hover-only functionality.
  - `prefers-reduced-motion`: no motion (static frame or hidden). Autoplay needs a visible pause control.
  - Decorative layers are `aria-hidden="true"`, `pointer-events:none`.
  - Pause loops when off-screen (`IntersectionObserver`) or when the tab is hidden.
- **Translations:** the site has a Swahili/English toggle. Every new visible string needs an entry in the `SW` dictionary (exact English text as the key) and, if built in JS, must pass through `tr()` / `toast()`. Add the dictionary line in the same commit. Say in the reply that Swahili text was machine-written and needs a native speaker's check.
- **Privacy honesty:** if you add any `localStorage`, `sessionStorage`, cookie, third-party script, font or embed, update `privacy.html` (and its `SW` entry) in the same commit. Current disclosure: theme choice, language choice, "intro seen" note, and the Google Maps embed.
- **Structured data** is already present (LodgingBusiness + breadcrumbs). Keep it valid JSON and truthful when editing pages.
- Images are small (about 294x220). Do not stretch them into hero-scale effects that look blurry; recommend real photos instead.
- Email/WhatsApp: the booking flow opens WhatsApp with a prefilled message. Keep it working; never add a form that sends data to a server.

## 4. Quality bar for every effect

- **Theme follows the visitor's device setting by default** (light or dark); the theme button overrides it and the choice is remembered in their browser. This is the owner's decision: do not force light or dark as the default unless told to.
- **Top-level variable names in `assets/app.js` are shared across every block.** A reused `cur` once silently broke the theme button for weeks. Before adding a top-level `var`, search the file for the name; wrap new code in its own `(function(){ ... })();`; and always click-test every existing button after changes, not only the new feature.

- **Never build overlays inside the sticky header** (it has backdrop-filter and a view-transition-name, which can clip or re-anchor fixed children on some phones). Append overlays to `body`.
- **Relative asset URLs in CSS resolve from the stylesheet's folder** (`url(fonts/x.woff2)` inside `assets/style.css`, not `url(assets/fonts/x.woff2)`). Check the Network tab or test for 404s whenever you add a file.
- **Real-object rule:** if an effect imitates a physical object (book, glass, paper), things must not fade out to disappear; they move, stack and rest where they would physically be.
- **Mobile first check:** every change must be tested at 390x844 and 360x740 with touch, with no horizontal overflow. Anything hidden must be hidden with `visibility:hidden` as well as a transform, so it can never leak onto the page or into the tab order.

- Animate only `transform` and `opacity` where possible. No layout thrash on scroll. Passive scroll listeners with one `requestAnimationFrame` batch.
- At most one continuous `requestAnimationFrame` loop active per effect, and none off-screen. Canvas effects render at 0.3 to 0.5 scale.
- No new network requests or libraries unless essential; prefer vanilla JS/CSS. If a library is unavoidable, pin the version and self-host.
- Do not hurt: LCP, tap targets (min 44px), keyboard use, colour contrast (text over effects must stay readable), scroll feel, or the mobile dock/menu.
- Effects must degrade: if JS fails the page still reads and works.
- Practical animation tips in Appendix A apply (press scale 0.97, fast durations, ease-out to enter, no hover on touch, and so on).
- Don't stack five showy things in one viewport. One hero moment per section.

## 5. Status ledger (keep this current)

**Built and live** (verify in code before claiming more):
- Hero: colour-reveal cursor spotlight on a greyscale photo, image trail, text scramble headline, video-style photo slideshow with chapter bar + pause, hero zoom, intro curtain, ripple on click (Pond ripple).
- Home: pinned horizontal gallery, expanding image accordion, count-up stats, scroll-driven text, stacking cards, magnetic and text-roll buttons, **reveal footer** (desktop), **silk page** (flowing silk lines behind the closing call to action), image zoom lightbox.
- Rooms: **3D carousel** ("A look inside") with swipe, arrows, keyboard, lightbox.
- Book: WhatsApp quick-question **chips**, form that opens a prefilled WhatsApp message, nights counter, copy-number toast.
- Site-wide: **Sunset scroll** (colour shifts dawn to dusk with scroll: progress bar, glow, pour bar), **Pour scroll** (desktop liquid-fill bar on the right edge), **Flashlight mode** (desktop 🔦 header button, Esc to exit), **Follow text** (cursor ring labelled "View" over photos and the active carousel photo), **Liquid glass** (frosted, highlight-edged dock, toast, chips, theme/language buttons, carousel and hero pause buttons), light/dark theme, Swahili/English toggle (English default), scroll progress, back-to-top, view transitions, print styles, skip link, breadcrumbs, custom 404 with **Glass shatter** (tap the pane).

- **Book flip (v11, real book):** "Your welcome booklet" on Guest info. Rules that make it feel real: turned pages never fade or vanish, they stay as leaves with a back face (photo on desktop, ruled paper on phones) and pile up on the left while the right stack shrinks (visible page edges); desktop is a true two-page spread with hardcover, spine shadow, ribbon bookmark, taped polaroid photos, closed book centred then opens; peelable corner; drag-to-turn follows the finger or mouse (release past 28 percent to commit); click left or right page on desktop; arrows, swipe, keyboard; Swahili; reduced motion swaps instantly; no-JS and print show all pages stacked. Z-index swap is delayed half a turn so the page never dips under its neighbours.
- **Pen-written pages (v12):** the first time a page is reached its title is written left to right with a pen nib riding the edge, list lines ink in one by one (fresh ink starts darker and dries), ticks pop in, and the left-page photo caption writes after the page lands. Handwriting font Caveat is self-hosted (`assets/fonts/caveat-500.woff2`, 18 KB subset, OFL licence beside it) and loads only on Guest info when the booklet is within 700px of the screen. Plays once per page; turning quickly finishes writing instantly; reduced motion, no-JS and print show everything at once (`.noink`).
- **Mobile pass (v9):** closed menu is now truly hidden (`visibility:hidden` plus slide, fixes links showing over the hero on some phones); full-screen menu layer (`#sheet`, a body child, not inside the header, so it cannot be clipped by the header) with numbered staggered links and quick actions (Call us, Directions, Share, Save contact as a vCard); page scroll locks while the menu is open; bottom Book button slides away when the closing section, footer or booking form is on screen; swipe left/right on the hero to change photo; light haptic tick on key taps (Android); logo no longer wraps on small phones; balanced headings; installable "Add to home screen" (`manifest.webmanifest` + icons in `assets/icons`, standalone display). Performance cost: tiny CSS/JS only, no new libraries or requests besides the manifest and icons.

- **Award finish (v13):** **kinetic marquee** on Home (decorative `.kmq` strip built by JS before the statement section; words are only ones already on the site: Rest, Comfort, Kimana, Mountain views, Free WiFi, Secure parking; drifts, speeds up and skews with scroll velocity; one rAF loop, runs only while visible and the tab is shown; hidden for reduced motion and print); **holographic photo tilt** on room/info card photos (desktop fine pointer only: 3D tilt, moving glare and a faint iridescent sheen via `.ph::before`); **route line-draw** in the Home "Near Amboseli" card (schematic Kimana to Amboseli line that draws on reveal, labelled "About 43 km, not to scale", no invented distances or times); **masked heading reveal** (`h2.rv` rises from a clip-path mask; reduced motion and print skip it); **Swahili alt text** for all 8 distinct photo alts plus the route aria-label (swapped by the `lang13` hook in the v13 block; machine-written, needs a native check). Fountain pen: `assets/pen.svg` replaces the dot nib on the pen-written pages.

- **Story, flip board, orb, wipe (v14):** **scroll-pinned story** "Your stay, step by step" on Home (`#stry`, 4 steps, text only from facts already on the site; photos land on a polaroid pile and stay, text swaps; JS wraps it in `.st.on`, reduced motion/no-JS/print fall back to a plain stacked list or hide it; **never name an element `id="st"`: `setLang` clears `#st` for the contact form**); **split-flap check-in/out board** (the two `data-sf` counters on Home now flip digit by digit with the Web Animations API, real text kept in `aria-label`; this *replaced* the old random-digit scramble for those two elements only); **sun-to-moon orb** riding the top progress bar (`#orb`, turns to a crescent past 90 percent scroll); **curved page wipe** (cross-document view transition, ellipse rising from the bottom; reduced motion keeps the old fade). Menu fix: the phone menu sheet now only copies `#nav>a`, so the breadcrumb "Home" no longer appears as a fifth item.

- **Story atmosphere (v15):** full-bleed background behind the pinned story: **aurora** that changes mood per step (warm coral, rose, violet, dusk; four stacked washes, only the active one is drawn), **Kilimanjaro-style flat-topped ridges** with three parallax layers, a **sun that sinks and becomes a moon** on step 4, and **ghost outlined numerals** 01 to 04. Transform/opacity only, no blur filters. Phones get a static version (no drift, no per-frame parallax). **Adaptive lite tier:** a watchdog measures scroll frame time while the story is on screen; if the average of 24 frames is above 30 ms (or Save-Data / 2 or fewer cores) it adds `.st-lite` and drops to a single static tint, permanently for that visit. Lesson: the background is sized to the viewport in JS (`fb()`), because `overflow-x:clip` on the section and a centred 100vw both left a visible box.

**Not built yet (good next picks):**
- Real-photo upgrades: hero video clips, building and sign shots, then liquid distortion and particle portrait become viable.
- Terms/refund pages: **wait for the owner's real policy**.
- Anything from the catalog not listed above: check the code first.

## 6. Testing recipe

Use headless Chromium (Playwright for Python; `pip install playwright --break-system-packages`, `python3 -m playwright install chromium`). Serve with `python3 -m http.server 8123` **in the same command as the test** (background processes die between calls).

For desktop (1440x900) and phone (390x800, touch):
1. Collect `pageerror` and console errors on every page (`index rooms info contact privacy 404`): must be empty.
2. Trigger each new effect (move the mouse, click, scroll, toggle) and confirm the DOM changes.
3. Take screenshots and look at them (hero, the effect, footer, phone view).
4. Toggle SW then EN on each page; no English left behind in Swahili mode except brand names and the slogan.
5. `node --check assets/app.js`.
6. After pushing, `git log --oneline | head` to confirm.

## 7. How to reply to the owner

- Lead with what changed and where it lives. Short and plain. No lectures.
- List anything you changed **beyond** what was asked (even small), and anything you removed or replaced.
- State what you did not test and what needs a real phone.
- Flag open risks (token still live, machine-written Swahili, small photos).
- Offer the next effects from the not-built list, but do not start them until asked, unless the owner has said to keep going.
- Keep the Status ledger and README in sync, and remember: **questions are questions.**

---

## Appendix A: owner's original checklists (unchanged)

(Freshly pulled from social media. Cherry pick whats gold for this project, as many as you can, all without affecting user experience negatively, functionality, speed and layout on both mobile and desktop and implement on my site ASAP. Bet these are not all...feel free to pull more under each category like all their relatives, if there are any, from your knowledge or from whatever source be it social media, internet idk...Mind I want to make this an award winning project masterpiece so DON'T MESS UP )

### **WEBSITE EFFECTS**

1. Fluid sim                                  11. Halftone shader                       21. Sky tear                                                     31. Before/after hero
2. Image trail                               12.Text scramble                          22. Heat map                                                   32. liquid distortion
3. Scroll 3D                                 13.Ripple                                  23. ASCII reveal                                               33. Venom button
4. 3D carousel                               14.Hover preview                         24. Eyes that follow you                                      34. Spiral gallery
5. Mask reveal                               15. Liquid cursor reveal                   25. Video ribbon                                                35. Particle portrait
6. 3D page flythrough                      16.Hyperspace tunnel                      26. Halftone hover                                               36. Image accordion
7. Object click momentum                   17.clip path reveal                         27. Swimming pixel animals                                      37. ASCII animation
8. particle disintegration                     18.cylinder carousel                       28. Season swap                                                  38. 3D parallax
9. Genie scroll                                19. Agentic build                         29. Zoom into the screen                                       39. Dither explosion
10. 3D product flip                         20. Galaxy hover reveal                  30. Exploded view                                                 40. Timed card opening

### MOTION DESIGN EFFECTS

1.Zoom through                           11. Burst                                   21. Shatter                                                         31. Variable font animation
2.Pop-in                                    12. Shape Transition                       22. Exploded View                                                  32.Motion path
3.Liquid Transition                          13.Typewriter                             23. Text Scramble                                                  33. Blinds transition
4.Count-up                                 14. Motion trail                           24. Pixelate                                                         34. Repeater
5.Particles                                  15. Flip                                   25. Page Curl                                                        35. Text on path
6.Mask transition                           16.Liquid motion                          26. Wave text                                                       36. Stop-motion style
7.Kinetic typography                        17.Line draw                             27. Cube transition                                                   37. Wiggle
8.shape morph                              18. Overshoot                            28. Kaleidoscope                                                      38. Ping-pong loop
9.Parallax                                   19. Light sweep                           29. Text mask                                                       39. Line boil

10\. Glitch                                  20. Impact shake                          30. Push transition                                                  40. Split screen

### PORTFOLIO COMPONENTS

1. Dox Matrix reveal
2. Liquid distortion
3. Record wall
4. Rift transition
5. Floral transition
6. Grid collage
7. Book flip
8. Warped grid
9. Walkthrough zoom
10. Particle morph

### LANDING PAGE EFFECTS

1. Holographic card                          11. Cover flow
2. Image trail                               12. Dock magnification
3. Text roll on hover                       13. Pinning
4. Stacking cards                           14. Hover image reveal
5. Liquid metal                             15. Flip animation
6. Scrolly telling                             16. Reveal footer
7. Magnetic button                         17. CRT effect
8. Image sequence on scroll                 18. Horizontal scroll
9. Split-flap display                         19. Curved wipe transition
10. Scroll text reveal



### UI COMPONENTS



1. Bottom sheet                            11. Segmented control
2. Drawer                                  12. Toggle switch
3. Modal dialog                             13. Carousel
4. Toast notification                       14. Range slider
5. Mega menu                              15. Chips
6. Popover                                 16. Bread crumbs
7. Tooltip                                  17. Skeleton Screen
8. Hamburger menu                        18. Pagination
9. Accordion                               19. Badges
10. Stepper                                20. Empty state



### PREVENTION AGAINST SITE EXPOSURE/GETTING SUED



1. Privacy policy                          11.No fake reviews                          21. Hide API key from the frontend
2. Terms of service                       12. No unsupported claims                  22.Row level security
3. Refund policy                          13. Add alt text                            23. Kid's data, no parent OK
4. Cookie policy                           14. Fix colour contrast                     24. Rate limit on SMS
5. Cookie consent banner                  15. Keyboard navigation                    25. Self hosted fonts
6. Check from consents                   16. Business details                          26. Speeding limit
7. Collect only needed data               17. Age consent for kids                    27. Consent on face scans
8. Audit third party SDKs               18. Unsubscribe link                         28. No chatbot invented policy
9. Remove dark patterns                 19. License stock images
10. No hidden fees



### AUDIT DUMB

&#x20;            

1. UTM tracking on links                21.**Canonical tags                        41.**improve core web vitals                            61.Verify Email addresses
2. Confirmation modals                  22.Confirmation modals                       42.Add robots.tsx                                    62.Verify webhook signatures
3. no index tags                         23.meta titles                                43.Unique page titles                                  63.Disable production debugging
4. meta titles                           24.no index tags                              44.bread CRUMBS                                    64.Enable RLS
5. meta descriptions                     25.meta descriptions                          45.verify search console                               65.favicon
6. add alt text to images                26.add alt text to images                    46.add an og:image                                    66.Reduce huge JS bundles
7. improve core web vitals               27.Build a sitemap.XML                      47.no broken links                                      67.Update dependancies
8. Build a sitemap.XML                  28.canonical tags                             48.Parameterized SQL queries                         68.Server-side API secrets
9. add an og:image                       29.add schema markup                       49.Remove Vite + React from browser                 69.Rate limit requests
10. no broken links                        30.enforce HTTPS                           50.internal link                                          70.server-side permissions
11. Mobile Menu                          31.internal links                               51.Unique headings per page                             71.Fix mobile responsiveness
12. Full site search                        32.Add LLms.tsx                            52.Structured data                                      72.Hash passwords securel
13. Loading animations                    33.compress all images                       53.Tighten CORS settings                                73.Block cross-site scripting
14. Simple cookie banner                  34.fix header hierarchy                      54.Hide .env files from git                                 74.Keep sensitive data from logs
15. Print style sheet                      35.Remove product source maps            55.Keep tokens out of local                               75.Anthropic/Claude-code-security-review
16. Skip to content links                  36.Fix console errors                        56.Validate form inputs
17. Hover states on buttons               37.add local business schema                57.protect admin routes       
18. Scroll back to top                     38.clean up url slugs                        58.sitemap.xml
19. Clean custom 404 page                39.build a backlink strategy                 59.Remove placeholder text
20. UTM tracking on links                  40.only 1 h1 tag per page                  60.Social share image



### PRACTICAL ANIMATION TIPS



1. Scale buttons to 0.97                     11. Ease-in-out for moving UI

2\. Don't animate from scale 0                 12. No hover on touch screens

3\. Don't animate next tooltip                 13.Experience w/ custom easing

4\. Orign-aware popovers                       14. Blur between icons

5\. Keep animations fast                       15. Chain with a stagger

6 Don't animate key presses                   16. Swap elements in place

7\. Dont animate frequent UI                  17. Move along arcs

8\. Hover parent, move child                  18. Scale and shadow mid-air

9\. Enlarge small tap areas                     19. Roll numbers, don't swap

10\. Ease-out to enter and exit               20. Fix shaky animations





---

## Appendix B: new batch of effects (added) with relatives and where to use them

| Effect | What it is | Where it fits here | Status |
|---|---|---|---|
| Glass shatter | A frosted glass pane that breaks into triangular shards that fall and reform. Build with N clip-path triangles on a jittered grid, staggered by distance from the tap point. | 404 page; also a possible "intro" or success moment | Built (404) |
| Silk page | Flowing silk-like ribbons: low-res canvas, 14 sine-wave lines, accent colour at low alpha, edges masked | Closing call-to-action; page banners | Built (home CTA) |
| Flashlight mode | User-toggled dark overlay with a cursor-following light circle; Esc exits; desktop only | Header button; "explore the rooms by torchlight" | Built |
| Pour scroll | A vial that fills with colour as you scroll (scaleY from the bottom) | Right edge, desktop | Built |
| Pond ripple | Concentric rings expanding from the click or tap point (CSS scale, no canvas) | Hero, banners, CTA | Built |
| Sunset scroll | Page accent colour shifts through dawn, coral, magenta, dusk with scroll progress via a CSS variable | Progress bar, glow, pour bar | Built |
| Follow text | A label that follows the cursor ("View", "Drag", "Book") | Over photos and the carousel | Built (extends existing ring) |
| Book flip | Page-turn component: CSS 3D `rotateY` leaves hinged on the left edge, spine shadow, visibility/inert on hidden pages, buttons + swipe + arrow keys, stacked static fallback without JS and in print | Guest info "welcome booklet" (5 pages, only facts already on the site) | Built |
| Liquid glass | Frosted glass with blur, saturation, light edge highlight and soft shadow; optional SVG refraction for Chromium | Dock, toast, chips, floating buttons | Built (CSS version) |

**Relatives to pull from later** (same families): ice-crack / paper-tear transitions (shatter); aurora and mesh-gradient backgrounds (silk); spotlight and night-vision reveals (flashlight); tide / liquid-fill progress (pour); water caustics and droplet distortion (ripple); day-night cycle and time-of-day theming (sunset); cursor labels and text-on-cursor trail (follow text); page curl and magazine flip (book flip); frosted lens and magnifier refraction (liquid glass).

