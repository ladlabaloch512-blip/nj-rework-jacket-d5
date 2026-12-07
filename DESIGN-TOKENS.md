# NJ Rework Jacket - Design 5 Tokens (Rule 71)

Named direction: **Rework Culture / Streetwear Energy** - a wholesale jacket store presented like a streetwear drop page: oversized heavy type, strong black blocks with gold hits, flat stitched and patch details built with straight CSS edges, and a serious trade store underneath (cart, checkout, admin).

## Colours
- `--black` #0A0A0A - page background
- `--ink` #121212 - flat card and tile surface
- `--patch` #1A1610 / `--patch2` #211B10 - warm patch blocks (brand-tinted neutrals)
- `--gold` #D4AF37 - THE single accent: primary action, prices, brand hits, focus ring
- `--gold-hover` #B9972F - hover state of the primary gold button only
- `--cream` #F5EFD8 - body text on black (about 15:1)
- `--muted` #CFC7AB - secondary text on black (11.6:1)
- `--small` #A99F7D - smallest meta text (7.4:1, never below 13px)
- `--line` #3A362B - quiet neutral border, form inputs and table rules only

## Type
- Display: Helvetica Neue / Arial at weight 900, tight tracking, uppercase for display headings only. Body: Arial / Helvetica Neue 16px, line-height 1.6. Weight contrast inside one sans superfamily is the deliberate pairing decision for this direction.
- Fluid scale (clamp): H1 clamp(30px, 6.5vw, 54px); H2 clamp(24px, 4vw, 38px); H3 clamp(18px, 2.4vw, 22px); card name 15px; card price 17px; card meta minimum 13px; muted body 15px.
- All-caps is reserved for display headings, the announcement line, category tile names and payment option names.

## Spacing
- Scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 px. Section padding 40px mobile, 56px desktop. Product grid gap 22px x 12px mobile, 28px x 18px desktop.

## Radius
- 0 everywhere (sharp streetwear edges), except true circles where the shape is the meaning: logo mark, count badges, stock dots, slider dots are flat bars. No shared radius across element sizes.

## Shadow rule
- Only floating elements cast a shadow: drawer, WhatsApp float, toast. Cards, tiles and sections never do. Separation is by surface change, spacing and the dashed stitch line (2px dashed gold at 50 percent), a flat rework motif with straight edges only.

## Motion
- Two motions only: hero slider crossfade via slide swap (no transition over 300ms on elements; drawer slide 250ms) and colour changes on hover. No lifts, no zooms, no scroll reveal. Slider auto-advance stops under `prefers-reduced-motion: reduce`, and all transitions are disabled there; arrows and dots keep working.

## Focus and tap targets
- One focus token: 2px solid gold outline with 2px offset on `:focus-visible`.
- Every interactive element carries a 44px minimum hit area, glyphs may be smaller.
