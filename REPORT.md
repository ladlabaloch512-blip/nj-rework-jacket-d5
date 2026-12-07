# NJ Rework Jacket - Design 5 Report

**Variant:** Design 5, "Rework Culture / Streetwear Energy"
**Folder:** `~/workspace/nj-rework-jacket/variants/design-5/`
**Status:** Complete. Built and verified locally with headless Chromium (Playwright) against a local server. Not deployed anywhere; the main build and other variants were not touched.

## Direction notes
- Bold, young, patchwork-inspired, and fully buildable in normal HTML/CSS: oversized heavy sans display type (weight 900, tight tracking), strong black blocks, warm patch surfaces (#1A1610 / #211B10), and one gold accent (#D4AF37, hover #B9972F on primary buttons only).
- The rework motif is a flat dashed "stitch" line (2px dashed, straight edges) used as the section and detail separator, plus patch blocks. No diagonal or wrapped text, no floating impossible elements, no gradients, glass or glow.
- Products are presented like a streetwear drop: big picture first, loud price, one solid gold Add to Cart, while the store underneath is a serious wholesale store (filters, cart, checkout with the 3 authorised payments, admin).
- Tokens are recorded in `DESIGN-TOKENS.md` in this folder (Rule 71).

## Pages built (21)
Home, Shop, Category, Product Detail, Cart, Checkout, Thank You (confirmation.html), About, Contact, Wholesale, Our Process, Quality & Materials, Size Guide, Jacket Care Guide, Gallery, FAQ, Wishlist, Privacy, Terms, 404, Admin, plus the shared assets (style.css, app.js, data.js, 37 images including the logo artwork as the logo).

- Same 6 categories and same 24 products as Design 1; catalogue data reused from the main build's `assets/data.js` unchanged.
- All 36 jacket/detail/hero pictures plus the logo copied from the main build's `assets/img`. No third-party brand names or logos in copy, titles or alt text (grep for "Carhartt": zero hits outside the logo image itself).
- Home top order locked and verified in the rendered DOM: Hero Slider, Shop by Category, Featured Products, More Jackets with View All Products to Shop. After that: quality band (the four artwork badges as one band, not twin cards), rework highlight with a link to Our Process (no duplicated steps block), wholesale patch, newsletter patch. No New Arrivals grid, no Gallery or FAQ teaser duplicates.
- Working cart and checkout: cart badge, quantity controls, order summary; checkout with exactly the 3 authorised payments (Cash on Delivery, Bank Transfer, Order via WhatsApp); Bank Transfer panel renders bank name, title, account number and IBAN from the single admin settings, with Copy buttons and a receipt upload field; WhatsApp order opens wa.me with the full order text and also records the order; Thank You page shows the generated order number.
- WhatsApp is one editable admin setting used by every button, link, float and footer display. Email is one editable setting, shown as "to be confirmed" while empty. Delivery stays "confirmed on order". No reviews, ratings, sales figures, export or dealer claims anywhere.
- Admin is a single settings page in the same style: site settings (WhatsApp, email, announcement), the 3 payment ON/OFF toggles, dummy bank fields labelled as placeholders, a product price and stock table for all 24 products, orders with editable status, messages, newsletter signups, and reset. Footer payment note follows the toggles.
- ABIZ footer credit "Crafted by ABIZ Global Services" renders from the shared footer on every page.

## Global checklist, verified item by item (Snow's Design Corrections + AI Slop Rules v1)
Evidence is from the final headless Chromium battery on the finished build (local server, widths 375 / 768 / 1024 / 1440) plus screenshot review at 375 and 1440.

- [x] **Real pictures everywhere:** 36 real jacket pictures in use; hero slides, category tiles, product cards (3-picture gallery per product), gallery page (36 entries), About, Wholesale, Process, Quality and Care pages all carry real pictures. No SVG or panel placeholders.
- [x] **No outline-box cards, boxed icons or hollow button rows:** computed card border is 0px; cards separate by surface and spacing; wishlist heart is a plain glyph over the picture with a 44px hit area and no box; the only bordered elements are form inputs and table rules in a quiet neutral colour.
- [x] **One solid primary per view, whole card is the link:** each card has exactly one action button (solid gold Add to Cart) plus the wishlist icon; picture and name link to the product (stretched link); no View button anywhere. Product page: Add to Cart is the only primary, WhatsApp is a text link under it. Hero: one CTA per slide.
- [x] **Proper header:** desktop is one row (logo, single-row nav, contained search with its button fully on screen, wishlist and cart icons with count badges), verified in the 1440 screenshot. Mobile: one-line announcement (measured 37px, single line), logo, search, wishlist and cart icons, hamburger opening a clean drawer with full-width 48px links, verified in the 375 drawer screenshot. Admin is not in any public nav or the drawer (DOM check: false); it appears only as a small footer link and its direct URL. Search never clips: mobile search opens a full-width row under the header.
- [x] **Hero readable on mobile:** at 375 the caption sits in a solid black block under the picture, headline fully inside, arrows are small solid black buttons on the picture's bottom right and the measured overlap check against the headline returned "clear"; dots are 44px hit areas. One CTA per slide. All 4 slides use the same safe layout.
- [x] **No template skeleton, no identical twin rows, every section earns its place:** home sections each do a different job (slider sells, categories navigate, featured and products show the catalogue once each, quality band carries the four real artwork badges, rework highlight links to the full process, wholesale patch converts bulk buyers, newsletter collects emails). No testimonials, no pricing-plan cliché, no identical feature-card row; the badge band is one band with content-width columns.
- [x] **Mobile first class:** product grid is 2 per row at 375 (measured), 3 at 768, 4 at 1200+. Zero horizontal overflow on index, shop, product, cart, checkout, gallery, faq and admin at 375 / 768 / 1024 / 1440. Size table sits in its own scroll container. Drawer links 48px, all icon buttons and controls carry 44px minimum hit areas.
- [x] **Content visible on load, reduced motion respected:** no scroll reveal anywhere; content renders immediately. Under emulated reduced motion the drawer transition measures 0s and slider auto-advance is disabled in JS while arrows and dots keep working.
- [x] **Contrast and type:** cream on black about 15:1, muted 11.6:1, smallest meta text 13px at 7.4:1, black on gold buttons 8.1:1. Body 16px / 1.6, fluid clamp type scale, single H1 on Home (measured: 1 in the DOM; later slide headlines are styled divs).
- [x] **No em dash habit, no banned copy:** grep across all variant HTML and JS for the em dash character: 0 hits. Banned filler word grep (delve, leverage, empower, seamless, robust, revolutionary and the rest): 0 hits. No dead "#" links; the two WhatsApp links carry a real wa.me href in the markup that JS refreshes from the single setting.
- [x] **Facts checked against the FACT-BANK:** brand name, positioning lines and the four badges are the artwork's own; payments are exactly the section 1.7 three; dummy bank details are labelled placeholders in Admin and at checkout and live only in the single settings object; WhatsApp number is recorded exactly as given (031702224046, 12 digits, confirmation pending) in the one setting; prices are presented as starting catalogue prices; delivery and returns wording stays at confirmed-on-order.

## Functional test results (headless Chromium, final build)
- Add to Cart from Shop: cart badge shows 1; Cart page shows the row with quantity controls.
- Checkout shows payment options [cod, bank, whatsapp]; selecting Bank Transfer reveals the panel with Copy buttons and the receipt input.
- COD order placed end to end: Thank You page shows an order number matching NJ-YYYYMMDD-NNNN, and the order appears in Admin.
- Admin round-trips: product rw-01 price changed to 4321 in Admin, Shop then showed "PKR 4,321"; Bank Transfer switched OFF in Admin, checkout then offered only [cod, whatsapp] and the footer payment note updated to match.

## Blockers and notes
- No blockers for this variant build.
- The build is verified locally only. It has not been deployed to GitHub Pages or any preview host; that step belongs to the Control Panel.
- State is per-browser localStorage (key `nj5_state_v1`), separate from Design 1, so variant testing does not disturb the main build's data.
- One process note: an early runtime collision (data.js declares a sizes constant named `S`, the same name first used for app state) was caught by the console check, fixed by renaming the state variable, and re-verified with zero page errors.
