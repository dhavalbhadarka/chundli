# Chundli — Chundli Shopify Store

**Client:** Chundli (women's ethnic & casual wear; formerly "Kapdu")
**Figma file:** none. The design source is an HTML preview, not Figma: `chundli-website/chundli-website/index.html` (published copy: https://claude.ai/artifact/18ZveazepTdmDZVY2KDepg)
**File key:** n/a (HTML preview + `chundli-website/chundli-website/screenshots/` replace Figma MCP fetches)
**Dev store:** `g0avjn-qb.myshopify.com`
**Local dev:** `http://127.0.0.1:9292`
**Templates in scope:** index (homepage) built; now the help and about pages, starting with `page.contact` and `page.our-story`. Full site map in `dev-project.md` §7.
**Project spec:** `dev-project.md` (rules, brand, catalogue, store details, admin setup)
**Base theme:** Dawn (in this repo) + Tailwind CSS v4. Decided by the owner on 2026-12-13.

**How "Node ID" works on this project:** there is no Figma, so each section's Node ID is its line range in the preview file (`L644–661` = lines 644 to 661 of `index.html`). The "Figma link" is the matching screenshot. "Re-fetch the live node" (figma-to-shopify Phase 3, step 2) means re-reading those lines and that screenshot.

---

## Global Design Tokens

All tokens live in `css/application.css` (`@theme`). Names follow the brand kit; the preview's role variables (`--canvas`, `--head`, `--em`, …) map onto them as noted.

### Color Palette

| Brand name   | Hex       | CSS variable       | Preview role                               | Use                                                                         |
| ------------ | --------- | ------------------ | ------------------------------------------ | --------------------------------------------------------------------------- |
| Deep Wine    | `#4A1526` | `--color-wine`     | `--wine`, `--head`, `--deep`, `--btn-bg`   | Logo, headings, buttons, dark bands                                         |
| Wine raised  | `#5E2236` | `--color-wine-2`   | `--deep-2`                                 | Hero photo plates behind images                                             |
| Warm Ivory   | `#F4EEE2` | `--color-ivory`    | `--ivory`, `--panel`, `--hdr`, `--deep-fg` | Header bar, panels, text on wine                                            |
| Saffron      | `#FFBE1A` | `--color-saffron`  | `--saffron`, `--dot`                       | **Accent only**: dots, buttons on wine, badges. Never text on light grounds |
| Mulberry     | `#6B2A3F` | `--color-mulberry` | `--accent`, `--btn-hover`                  | Hover on wine buttons and links                                             |
| Antique Gold | `#A87A2E` | `--color-gold`     | `--em`                                     | Italic words in headings                                                    |
| Marigold     | `#E5A600` | `--color-marigold` | `--saffron-deep`                           | Hover on saffron                                                            |
| Neel Indigo  | `#2E3F66` | `--color-neel`     | `--link`                                   | Text links                                                                  |
| Blush        | `#EFDDDA` | `--color-blush`    | —                                          | Soft backgrounds                                                            |
| Paper        | `#FBF8F2` | `--color-paper`    | `--canvas`                                 | Page background                                                             |
| Sand         | `#E7DFD1` | `--color-sand`     | —                                          | Soft fills                                                                  |
| Khadi        | `#CDBFAA` | `--color-khadi`    | `--line`                                   | Borders, lines, ghost buttons                                               |
| Stone        | `#75685F` | `--color-stone`    | `--ink-soft`                               | Secondary text, eyebrows                                                    |
| Ink          | `#24161B` | `--color-ink`      | `--ink`, `--on-saffron`                    | Body text, text on saffron                                                  |
| Leaf         | `#3D7A55` | `--color-leaf`     | —                                          | Success                                                                     |
| Sindoor      | `#B3261E` | `--color-sindoor`  | `--error`                                  | Errors                                                                      |
| Shade        | `#200810` | `--color-shade`    | `rgba(32,8,16,…)`                          | Base of dark gradients over photos                                          |

**Dawn color schemes** (`config/settings_data.json`, set 2026-12-13):

| Scheme             | BG        | Text      | Buttons (bg / label)  | Used by                                 |
| ------------------ | --------- | --------- | --------------------- | --------------------------------------- |
| `scheme-1` Paper   | `#FBF8F2` | `#24161B` | `#4A1526` / `#F4EEE2` | Page body, fabric tiles, featured grid  |
| `scheme-2` Ivory   | `#F4EEE2` | `#24161B` | `#4A1526` / `#F4EEE2` | Header bar, panels, banners             |
| `scheme-3` Wine    | `#4A1526` | `#F4EEE2` | `#FFBE1A` / `#24161B` | Announcement bar, hero, sign-up, footer |
| `scheme-4` Saffron | `#FFBE1A` | `#24161B` | `#4A1526` / `#F4EEE2` | Marquee                                 |
| `scheme-5` Blush   | `#EFDDDA` | `#24161B` | `#4A1526` / `#F4EEE2` | Spare soft background                   |

**Dark mode:** the preview follows `prefers-color-scheme`. Deferred until the light design is done (`dev-project.md` §8.1).

### Typography System

| Style                    | Font                    | Weight | Size (mobile → widest)                            | Line-height | Maps to                                                              |
| ------------------------ | ----------------------- | ------ | ------------------------------------------------- | ----------- | -------------------------------------------------------------------- |
| Display (hero H1)        | Instrument Serif        | 400    | 42 → 48 (769) → 60 (1025) → 70 (1200) → 74 (1367) | ≈1.02       | `.h0`                                                                |
| Page title               | Instrument Serif        | 400    | 42 → 48 → 60 → 67                                 | 1.0         | `h1`, `.h1`                                                          |
| Section title            | Instrument Serif        | 400    | 32 → 40 (1025) → 46 (1200)                        | 1.05        | `h2`, `.h2`                                                          |
| Tile name                | Instrument Serif        | 400    | 24 → 28 → 32                                      | 1.05        | `h3`, `.h3`                                                          |
| Card / menu name         | Instrument Serif        | 400    | 21 → 22                                           | 1.15        | `h4`, `.h4`                                                          |
| Italic word in a heading | Instrument Serif Italic | 400    | inherits                                          | inherits    | `em` inside a `.ctm-title` (gold on light, ivory or saffron on wine) |
| Body                     | Geist                   | 400    | 16                                                | 24          | `body`, `p`, `.text-body`                                            |
| Lede                     | Geist                   | 400    | 17                                                | 26          | `.content-lede`                                                      |
| Small / meta             | Geist                   | 400    | 13–14                                             | 18–20       | `.caption`, `.content-small`                                         |
| Eyebrow                  | Geist                   | 500    | 13, capitals, .2em tracking (hero .28em)          | 20          | `.eyebrow`                                                           |
| Button / nav label       | Geist                   | 500    | 13 (nav 12), capitals, .16em tracking             | 18          | `.ctm-button`                                                        |

**Font sources:** Instrument Serif and Geist are not in Shopify's font library, so they load from the Google Fonts CDN in `layout/theme.liquid` (`display=swap`, with preconnect). Tokens: `--font-heading`, `--font-body`. Dawn's own heading/caption typography in `assets/base.css` is commented out, not deleted.

**Note:** Dawn's Theme settings → Typography still picks Dawn's default fonts, which Dawn preloads. They are unused now; set both to a system font, or drop the preload, during the performance pass.

### Spacing Scale

`--spacing: 1px`, so `gap-20` = 20px. Values the preview uses:

| Usage                  | Value                                               | Tailwind equiv                                  |
| ---------------------- | --------------------------------------------------- | ----------------------------------------------- |
| Page gutter            | 18px (respects the safe area)                       | `.page-width`                                   |
| Section padding (home) | 40px mobile → 76px desktop (`clamp(40px,6vw,76px)`) | padding settings, default 40 / 75               |
| Section head → content | 24px                                                | `mb-24`                                         |
| Grid gap               | 14–28px rows, 12–22px columns                       | `gap-y-14 1024:gap-y-28 gap-x-12 1024:gap-x-22` |
| Tile gap               | 10–20px                                             | `gap-10 1024:gap-20`                            |
| Card internal          | 8px                                                 | `gap-8`                                         |
| Hero collage gap       | 8–16px                                              | `gap-8 1024:gap-16`                             |

**Radii:** button 2px (`rounded-btn`), card 14px (`rounded-card`), hero plate 18px (`rounded-plate`), tile 22px (`rounded-tile`), pill 999px (`rounded-pill`).
**Shadows:** `shadow-plate`, `shadow-card`, `shadow-mega`, `shadow-drawer`, `shadow-toast`.
**Breakpoints:** the team scale plus the preview's own widths, registered at their exact values: `360`, `600`, `720`, `760`, `860`, `900`, `1000`, `1060`, `1180` (so `900:` = min-width 900px and `max-900:` = up to 899px).

**Page-width setting:** 1240px (preview `--w`), set in `config/settings_data.json`. The slider step in `config/settings_schema.json` was changed from 100 to 10 so 1240 is allowed. `.page-width` keeps Dawn's max-width and uses the preview's 18px gutter.

### Global Component Patterns

**Buttons** (`css/components.css`): `.ctm-button` base (min-height 48, 13px Geist Medium capitals, .16em tracking, 2px radius) plus one colour variant:

- `.btn-wine`: wine, ivory text, mulberry hover (light grounds)
- `.btn-saffron`: saffron, ink text, marigold hover (wine grounds only)
- `.btn-ghost`: khadi outline, wine text (light grounds)
- `.btn-ghost-light`: ivory outline on wine
- `.btn-shine`: optional light sweep on hover (filled buttons)

The class is `.ctm-button`, not `.button`, because Dawn's `.button` already carries heavy styling.

**Other shared pieces:** `.eyebrow` (+ `.eyebrow-saffron`), `.link-more` ("Shop All →"), `.ctm-field` (+ `.field-on-wine`), `.detail-fill` (store-detail placeholder, theme editor only).
**Title and text wrappers:** `.ctm-title` + `title-wine` | `title-ivory` (+ `em-saffron`, `title-em-block`); `.content` + `content-ink` | `content-soft` | `content-ivory` | `content-lede` | `content-small`.

**Cards:** product cards render Dawn's `snippets/card-product.liquid` (shopify-liquid skill), extended for the Chundli look: portrait 3:4, the second colour's photo on hover, a "N colours" badge, name + price row, fabric + colour-dot row. Needs the `custom.fabric` and `custom.swatches` product metafields.

---

## Page Hierarchy & Section List

Homepage (`templates/index.json`), top to bottom. Build order, dependencies first:

1. Global foundation: icons and logo snippets, store-detail settings (`dev-project.md` §8.9). Part of the Header build.
2. Announcement Bar → Dawn `sections/announcement-bar.liquid`, restyled (header group)
3. Header → `sections/header.liquid` (header group). Approach to be chosen.
4. Footer → `sections/footer.liquid` (footer group). Approach to be chosen.
5. Hero → `sections/custom-hero.liquid`
6. Marquee → `sections/custom-marquee.liquid`
7. Shop by Fabric → `sections/custom-fabric-tiles.liquid`
8. Featured Kurtis → `sections/custom-featured-products.liquid` + `card-product` (`chundli_card`) → `snippets/custom-card-chundli.liquid`
9. Sign-up Band → `sections/custom-newsletter.liquid`

Removed from the preview, never built: "Store preview built from your ERA Enterprise catalog…" note (preview line 698).

---

## Status Table

| Section                                  | Node ID                                            | Template(s)                                        | Complexity | Status                       |
| ---------------------------------------- | -------------------------------------------------- | -------------------------------------------------- | ---------- | ---------------------------- |
| Announcement Bar                         | `L611`                                             | all (header group)                                 | low        | built                        |
| Header                                   | `L612–641`, `L1154–1170`                           | all (header group)                                 | high       | built                        |
| Hero                                     | `L644–661`                                         | index                                              | medium     | built                        |
| Marquee                                  | `L663–668`                                         | index                                              | low        | built                        |
| Shop by Fabric                           | `L670–676`                                         | index                                              | medium     | built                        |
| Featured Kurtis                          | `L678–685`                                         | index (card reused on collection, search, product) | high       | built (render check pending) |
| Sign-up Band                             | `L687–696`                                         | index                                              | medium     | built (render check pending) |
| Footer                                   | `L1131–1152`                                       | all (footer group)                                 | medium     | built                        |
| Contact Us                               | `L746–812` (+ shell `L1643–1660`, CSS `L405–491`)  | page.contact                                       | medium     | built (render check pending) |
| Our Story                                | `L1000–1032` (+ shell, CSS `L405–440`, `L507–546`) | page.our-story                                     | medium     | built (render check pending) |
| FAQs                                     | `L813–861` (+ shell, CSS `L492–506`)               | page.faqs                                          | medium     | built                        |
| Track Your Order                         | `L862–888` (+ shell)                               | page.track-order                                   | medium     | pending                      |
| Policy pages (5)                         | `L889–918`, `L919–959`, `L1033–1130` (+ shell)     | page.policy                                        | medium     | pending                      |
| Size Guide                               | `L960–999` (+ shell)                               | page.size-guide                                    | medium     | pending                      |
| Collection                               | spec §8.5                                          | collection (+ search)                              | high       | pending                      |
| Product                                  | `L1561–1629` (CSS `L361–406`), spec §8.6           | product                                            | high       | built (2026-12-25)           |
| Cart, 404, password, gift card, accounts | spec §7, §13 Phase 6                               | cart, 404, password, gift_card, customers/*        | medium     | pending                      |

---

## Project-level risks

- **No products in the store yet.** Hero plates, fabric tiles and the featured grid read live products and collections. Until the 11 products, the 4 fabric collections and their metafields exist (`dev-project.md` §9–11), these sections show Dawn's placeholders.
- **Unconfirmed claims** (`dev-project.md` §3): announcement text, "Made in India", payment badges, "Tied by hand", picks for New Arrivals and Best Sellers. All go in as editable settings; none are hard-coded as fact.
- **Store details unknown** (`dev-project.md` §10): email, WhatsApp, Instagram, hours. Shown only as theme-editor placeholders while empty.
- **Photos are 351×728px**, too small for sharp large slots (`dev-project.md` §12).
- **Breakpoint rule vs design:** the skills split mobile and desktop at 990px; the preview switches layouts at 900px (hero), 1000px (header) and others. Sections use the preview's widths for layout (registered tokens). The padding media query stays at 989px, per the shopify-liquid scaffold.

---

## Announcement Bar

**Status:** built
**Node ID:** `L611` (CSS `L95`)
**Figma link:** `chundli-website/chundli-website/screenshots/desktop/00-home.png` (top strip)
**Templates:** all (header group)
**Complexity:** low
**Section file:** `sections/announcement-bar.liquid` (Dawn's file, restyled) + `css/utilities.css`

## Visual brief

A full-width wine strip above the header. One centred line in ivory capitals, 13px, .12em tracking, 9px top and bottom padding, a faint ivory line underneath (12% opacity). Same on phones; the text wraps if it must.

## Content elements

- Text — "Free shipping across India · Cash on delivery available" (unconfirmed claim, `dev-project.md` §3)
- Optional link

## Schema plan

**Section settings (approved 2026-12-14):** Dawn's own (`auto_rotate`, `change_slides_speed`, `color_scheme` default → `scheme-3`, `show_line_separator`, `show_social`, `enable_country_selector`, `enable_language_selector`) + team trio: `padding_top`/`padding_bottom`/`padding_top_mobile`/`padding_bottom_mobile` (range 0–30, step 1, default 9) and `custom_class`.

**Blocks:** Dawn's `announcement` block (text, link).

## Design tokens used

- Colors: wine, ivory
- Typography: Geist 13px capitals, `tracking-announce`
- Spacing: `py-9 px-16`

## Interactions & JS

None. Dawn's slider only runs with more than one block.

## Reuse check

Near match: Dawn `announcement-bar.liquid`. It needs only colour and type overrides in `css/utilities.css`.

## Dependencies & risks

The text is an unconfirmed claim; the owner must confirm it before launch.

## QA

- **Last QA run:**
- **Result:**
- **Open issues:**
- **Non-blocking suggestions:**

## Build notes

- Option A (restyle Dawn) chosen 2026-12-14. Only the schema trio was added to Dawn's file (shopify-liquid carve-out); markup and behaviour are Dawn's.
- Padding: the `{% style %}` block on `.section-<id>-padding` (plain class `announcement-bar-padding`) on the `.utility-bar` root, which also carries `custom_class`. Dawn's message padding/min-height is zeroed in `css/utilities.css`, so the settings alone set the height.
- Type: the message keeps Dawn's `.h5` class; `.announcement-bar-section .announcement-bar__message` (2 classes) overrides it to Geist 13px capitals, `tracking-announce`.
- Separator: `rgba(var(--color-foreground), .12)`, so it follows whatever scheme is picked (ivory 12% on Wine = preview).
- Saved content (`sections/header-group.json`): scheme → `scheme-3`; text → "Free shipping across India · Cash on delivery available" (**unconfirmed claim**, `dev-project.md` §3).
- **Known deviation / not yet verified:** no live render check yet. `shopify theme dev` needs the owner to sign the CLI in to `g0avjn-qb` (interactive login). Checked so far: schema/JSON parse, theme check (no offenses in touched files), compiled CSS contains the override.

---

## Header

**Status:** built
**Node ID:** `L612–641` (desktop bar and mega menu), `L1154–1170` (phone slide-in menu); CSS `L96–177`
**Figma link:** `screenshots/desktop/00-home.png`, `screenshots/desktop/17-shop-menu-open.png`, `screenshots/phone/01-home.png`, `screenshots/phone/02-menu-open.png`
**Templates:** all (header group)
**Complexity:** high
**Section file:** _(filled in after build)_

## Visual brief

A sticky ivory bar, 70px tall, with a khadi bottom line. It is a three-column grid: nav on the left, the logo centred (32px tall), Search and Bag (with a saffron count pill) on the right. Desktop nav (≥1000px): "Shop ▾" opens a mega menu, then New Arrivals, Best Sellers, and Our Story (shown only from 1180px). Nav links are 12px Geist Medium capitals with .16em tracking; hover and active turn mulberry with a gold underline that grows from the left. The mega menu is a paper panel under the bar with a deep shadow, in three columns: a "Shop" list with counts, a "By fabric" list with counts (serif 22px links), and two square image cards (Kurta Sets, New Arrivals) with a dark gradient and a serif label. Under 1000px: a menu button on the left, the logo left-aligned (28px), and icon-only search and bag. The menu opens a slide-in panel from the left (max 380px, 88vw) with: logo + close, Shop list (serif 27px with counts), fabric pills with counts, Customer Support, About Chundli, Get in touch (email, WhatsApp, Instagram). Under 360px the logo is 25px.

## Content elements

- Logo — the kit's horizontal lock-up as inline SVG (preview `<symbol id="logo">`, L608), drawn in `currentColor`
- Menus — `main-menu`, `shop`, `fabric`, `support`, `about` (Online Store → Navigation); counts from `link.object.products_count`
- Mega cards — 2 × (image, label, link)
- Bag count — `cart.item_count`, updated without reload
- Get in touch — store-detail settings (email, WhatsApp, Instagram), placeholders only in the theme editor

## Schema plan

To be proposed in Phase 3 after the approach is chosen.

## Design tokens used

- Colors: ivory, wine, mulberry, gold, saffron, ink, khadi, stone, paper
- Typography: Geist 12px capitals (`tracking-label`), `h4` for menu links
- Spacing: bar 70px, grid gap 16px, nav gap 22px

## Interactions & JS

- Mega menu: opens on hover (fine pointer) or click; Esc closes it and returns focus; `aria-expanded`.
- Phone menu: slide-in with focus trap, Esc and scrim close it, body scroll locked.
- Bag count bumps when the cart changes (Dawn `PUB_SUB_EVENTS.cartUpdate`).
- Header shadow grows on scroll (CSS scroll timeline, progressive).

## Reuse check

Built on Dawn `header.liquid` itself (owner decision, 2026-12-15): counts, image cards and the extra drawer groups were added to Dawn's header and its snippets; the logo is the admin image (Theme settings → Logo). Main menu must be nested in admin: Shop → (Shop → categories, By fabric → fabrics).

## Dependencies & risks

- The 5 menus must exist in admin.
- Store details (§10) are unknown.
- Dawn's cart drawer and cart icon bubble must keep working (Section Rendering API ids).

## QA

- **Last QA run:**
- **Result:**
- **Open issues:**
- **Non-blocking suggestions:**

## Build notes

Parity pass 2026-12-25 against the preview at 1440, 820, 375 and 340px:

- Logo width 90 → 165 (`logo_width`; slider step now 5). The admin image has an empty margin around the artwork, so 165 draws it 153px wide (preview 154). Below 990px it is 7/8 size, under 360px 78% (`sections/header.liquid`).
- Search and Bag: 12px, solid wine, no underline. Bag shows the word and count at every width. Menu and search icons are the preview's own.
- Menu and bag line up with the 18px page gutter. Nav text is solid wine (was 75%).
- Account icon hidden with the new `show_account` setting (header section); not in the preview.
- **Known deviation:** the Shop caret and mega menu need `main-menu` nested in admin (Shop → Shop / By fabric). The live menu is flat, so Shop is a plain link. The layout switches at 990px (preview 1000px).

---

## Hero

**Status:** built
**Node ID:** `L644–661` (CSS `L179–211`)
**Figma link:** `screenshots/desktop/00-home.png`, `screenshots/phone/01-home.png`
**Templates:** index
**Complexity:** medium
**Section file:** _(filled in after build)_

## Visual brief

A wine band with the brand banner pattern (`Website-Banner-Background-1920x800.svg`) on the right, at full height. A mask fades it out towards the text: transparent up to 40%, solid from 62% of the width. From 900px there are 2 columns (1fr : 1.15fr): text on the left, a collage of three tall photo plates on the right. Under 900px the layout stacks, and the pattern mask turns vertical (transparent to 52%, solid from 80%), so the pattern sits behind the photos only. Padding is 36→80px top and bottom. Each plate is 3:5, 18px radius, with a raised wine fill and a deep shadow, and a pill label "Name · ₹price" at the bottom. The middle plate sits higher (20→44px bottom margin). Plates rise in on load, then float gently. Text and buttons fade up one after another.

## Content elements

- Eyebrow — "New · The Kurti Collection" (saffron, .28em tracking; .14em under 600px)
- H1 — "Tied by hand," + italic on its own line "worn with pride." (`.h0`, ivory). Unconfirmed claim.
- Lede — "Curated kurtis in cotton, silk, chiffon and chanderi. Sizes S to 3XL, from ₹999." (`content-lede`, ivory 82%)
- Buttons — "Shop the collection →" (saffron, shine) to `/collections/all`; "Shop cotton" (ghost-light) to `/collections/cotton`
- Plates — 3 products: Madhu (Pink), Sindhu, Laxmi. Image, alt "Name Kurti in Colour", live name and price, link to the product.

## Schema plan

To be proposed in Phase 3. Per the spec, each plate is a product picker so names and prices stay live.

## Design tokens used

- Colors: wine, wine-2, ivory, saffron, marigold
- Typography: `.h0`, `.eyebrow`, `content-lede`
- Spacing: grid gap 36px, collage gap 8→16px

## Interactions & JS

CSS only: load animations (`up`, `rise`, `float`) and image zoom on hover. All off under reduced motion. No JS.

## Reuse check

No match. Dawn `image-banner` has no product plates or pattern mask → new `custom-hero` section.

## Dependencies & risks

- The plate image must be the chosen colour's photo (Madhu → Pink). A product picker gives the featured image only, so a colour needs an optional image override or a variant pick.
- The pattern SVG must be uploaded to `assets/` (it's a brand asset, SVG, which follows the SVG-only assets rule).
- This is the LCP area: eager-load the first plate, give it `fetchpriority="high"`, and lazy-load none of the plates.

## QA

- **Last QA run:**
- **Result:**
- **Open issues:**
- **Non-blocking suggestions:**

## Build notes

---

## Marquee

**Status:** built
**Node ID:** `L663–668` (CSS `L213–218`)
**Figma link:** `screenshots/desktop/00-home.png` (saffron band under the hero)
**Templates:** index
**Complexity:** low
**Section file:** _(filled in after build)_

## Visual brief

A full-width saffron band. One line of serif text (22px) scrolls left forever (30s loop) and pauses on hover. Each item is followed by a small four-dot wine knot ornament (3px dots, 4px offsets). Items are padded 12px top and bottom, with a 24px gap. The track is duplicated once (`aria-hidden`) for a seamless loop.

## Content elements

- Items — "The Kurti Collection", "Cotton", "Silk", "Chiffon", "Chanderi", "Sizes S to 3XL", "From ₹999"

## Schema plan

To be proposed in Phase 3. Per the spec, each item is a block.

## Design tokens used

- Colors: saffron, ink, wine (ornament)
- Typography: Instrument Serif 22px
- Spacing: `py-12`, `gap-24`

## Interactions & JS

CSS animation `marquee`, paused on hover, off under reduced motion (stays static and scrollable). No JS.

## Reuse check

No match in Dawn → new `custom-marquee`.

## Dependencies & risks

"From ₹999" is hard text, so it goes stale if prices change. Keep it as an editable block.

## QA

- **Last QA run:**
- **Result:**
- **Open issues:**
- **Non-blocking suggestions:**

## Build notes

---

## Shop by Fabric

**Status:** built
**Node ID:** `L670–676` (CSS `L220–237`, tiles built by `catsHTML` `L1337–1341`)
**Figma link:** `screenshots/desktop/00-home.png` ("Shop by fabric")
**Templates:** index
**Complexity:** medium
**Section file:** _(filled in after build)_

## Visual brief

A section head: eyebrow "Collections" and H2 "Shop by _fabric_" on the left, the "Shop All →" link bottom-right. Below it, a tile grid: 2 columns, then 4 from 860px, with a 10→20px gap. Each tile is a 3:4 photo (top-aligned crop) with a 22px radius and a dark gradient from the bottom. At the bottom left: the serif name (24→32px) and "N styles · from ₹X" (13px, 88% opacity). At the bottom right: a 38px saffron circle with "→" that nudges right on hover, while the photo zooms slightly.

## Content elements

- Eyebrow, H2 with an italic word, "Shop All →" link
- 4 tiles — Cotton (madhvi-orange), Silk (peacock-cream), Chiffon (rajsthani-anarkali-blue), Chanderi (preety-red)
- Meta — product count and lowest price, computed from each collection

## Schema plan

To be proposed in Phase 3 (likely: one collection picker + optional image per tile block).

## Design tokens used

- Colors: paper, ivory, saffron, ink, shade (gradient)
- Typography: `.eyebrow`, `h2`, `h3`, 13px meta
- Spacing: head `mb-24`, tile gap 10→20px

## Interactions & JS

Hover zoom and arrow nudge (CSS). Scroll-in fade where supported. No JS.

## Reuse check

Near match: Dawn `collection-list` + `card-collection`. That card has no "from ₹X" meta and a different layout; to be decided in the options step.

## Dependencies & risks

Needs the `cotton`, `silk`, `chiffon`, `chanderi` collections. "From ₹X" needs the lowest price: `collection.products` loop (≤50 products, fine for 11 styles) or `collection.price_min` if available.

## QA

- **Last QA run:**
- **Result:**
- **Open issues:**
- **Non-blocking suggestions:**

## Build notes

---

## Featured Kurtis

**Status:** built (render check pending)
**Node ID:** `L678–685` (CSS `L239–260`, card markup `L1325–1336`)
**Figma link:** `screenshots/desktop/00-home.png` ("Featured kurtis"), `screenshots/phone/01-home.png`
**Templates:** index (the card is reused on collection, search and product pages)
**Complexity:** high
**Section file:** _(filled in after build)_

## Visual brief

A section head: eyebrow "Shop the range", H2 "Featured _kurtis_", and "View all 11 →". The grid is 2 columns, 3 from 720px and 4 from 1060px, with a 14→28px row gap and a 12→22px column gap. Each card: a 3:4 portrait (14px radius, ivory fill, top crop). On hover (fine pointer) the image lifts 5px with a shadow, zooms 4%, and fades to the next colour's photo. A saffron "N colours" badge sits top-left when there are 2+ colours. Row 1: serif name (without "Kurti") in wine and the price (500 weight, ₹ with Indian grouping). Row 2: fabric (14px, stone) and colour dots (13px circles). Below the grid sits a centred ghost button "View all 11 styles".

## Content elements

- Eyebrow, H2, "View all N →" link, "View all N styles" button (N = live product count)
- 8 products — Madhu, Madhvi, Rajsthani Anarkali, Preety, Jumkha, Sindhu, Peacock, Green Vally

## Schema plan

To be proposed in Phase 3. The skill requires Dawn's `card-product`, extended, plus the Quick add setting.

## Design tokens used

- Colors: paper, ivory, wine, mulberry, saffron, ink, stone, khadi
- Typography: `.eyebrow`, `h2`, `h4` (card name), 14px meta
- Spacing: as above

## Interactions & JS

CSS hover states. Optional Dawn quick add. Scroll-in fade where supported.

## Reuse check

Near match: Dawn `featured-collection` + `card-product`. Extend `card-product` (it must not be forked).

## Dependencies & risks

- Metafields `custom.fabric` (text) and `custom.swatches` (JSON colour→hex) for row 2. The "colours" count and hover photo come from the Colour option and variant images.
- "Featured" needs a collection holding the 8 picks (e.g. `featured`), or a product list setting.
- Product names are "Madhu Kurti"; the card shows "Madhu" (strip " Kurti").

## QA

- **Last QA run:**
- **Result:**
- **Open issues:**
- **Non-blocking suggestions:**

## Build notes

---

## Sign-up Band

**Status:** built (render check pending)
**Node ID:** `L687–696` (CSS `L267–279`)
**Figma link:** `screenshots/desktop/00-home.png` (wine band above the footer)
**Templates:** index
**Complexity:** medium
**Section file:** _(filled in after build)_

## Visual brief

A wine band with the banner pattern on the right at full height (hidden under 760px). Padding is 40→72px. The content column is at most 620px wide, with an 18px gap: a saffron eyebrow "Join the Chundli circle", the H2 "Be first to the _next drop_" (ivory, italic in saffron), text at 80% ivory, then a row with the email field (wine fill, ivory 35% border, grows from 240px) and a saffron "Subscribe" button. Under the form, a saffron status message line.

## Content elements

- Eyebrow, H2 with an italic word, text
- Form — `{% form 'customer' %}`, `contact[tags]=newsletter`, email input with a label, submit button
- Messages — success ("Thanks for subscribing") and errors, shown inline

## Schema plan

To be proposed in Phase 3.

## Design tokens used

- Colors: wine, ivory, saffron, marigold
- Typography: `.eyebrow`, `h2`, body 16px
- Spacing: gap 18px, form gap 10px

## Interactions & JS

A native form post (no JS needed). Dawn's newsletter pattern posts and reloads to `#anchor` with `form.posted_successfully?`.

## Reuse check

Near match: Dawn `newsletter.liquid` (same form logic, centred layout, no pattern) → restyle or new `custom-newsletter`, decided in the options step.

## Dependencies & risks

Shopify's customer emails, double opt-in setting (Settings → Customer accounts / Marketing).

## QA

- **Last QA run:**
- **Result:**
- **Open issues:**
- **Non-blocking suggestions:**

## Build notes

---

## Footer

**Status:** built
**Node ID:** `L1131–1152` (CSS `L550–583`)
**Figma link:** `screenshots/desktop/00-home.png` (bottom), `screenshots/phone/05-footer.png` (accordions)
**Templates:** all (footer group)
**Complexity:** medium
**Section file:** _(filled in after build)_

## Visual brief

A wine footer, text at ivory 78%, 14px, with 40→64px top padding. The grid is 1.5fr + 3 × 1fr with a 28/40px gap: the brand column (40px logo, blurb max 36ch, "Get in touch" list with saffron icons for email, WhatsApp, Instagram and hours), then Shop, Customer Support and About Chundli link columns with 12px capital ivory headings. Under 1000px the brand spans the full row above 3 columns. Under 640px the columns become accordions (54px rows, saffron +/−). The bottom bar has a faint ivory top line: "© {year} Chundli. All rights reserved. · Made in India" on the left, and "We accept" plus payment icons on the right (stacked on phones).

## Content elements

- Logo, blurb ("Everyday ethnic, made elegant. …")
- Get in touch — store details (email → mailto, WhatsApp → `https://wa.me/<digits>`, Instagram → profile URL, hours)
- 3 menus — `shop`, `support`, `about`
- Copyright line with the current year, "Made in India" (unconfirmed) as a setting
- Payment icons — `shop.enabled_payment_types` + `payment_type_svg_tag` (real icons, not the preview's text chips)

## Schema plan

To be proposed in Phase 3.

## Design tokens used

- Colors: wine, ivory, saffron
- Typography: Geist 14px, 12px capital headings (`tracking-label`)
- Spacing: as above

## Interactions & JS

Accordions under 640px with `<details>` (keyboard-ready, no JS); always open from 640px up.

## Reuse check

Near match: Dawn `footer.liquid` (link-list blocks, payment icons, newsletter); layout and brand column differ → to be decided in the options step.

## Dependencies & risks

Store details (§10) unknown; payment providers not chosen yet, so `enabled_payment_types` may be empty on the dev store.

## QA

- **Last QA run:**
- **Result:**
- **Open issues:**
- **Non-blocking suggestions:**

## Build notes

---

## Contact Us

**Status:** built (render check pending)
**Node ID:** `L746–812` (page body), `L1643–1660` (info-page shell: banner + side menu), CSS `L405–440` (shell), `L462–491` (contact), `L56–59` (`#info` look override)
**Figma link:** `screenshots/desktop/06-contact-us.png`, `screenshots/phone/04-contact-us-full-page.png`
**Templates:** `page.contact` (URL `/pages/contact`)
**Complexity:** medium
**Section file:** `sections/custom-page-banner.liquid` + `sections/custom-contact.liquid` (`templates/page.contact.json`)

## Visual brief

**Shell (shared by all 10 help/about pages):** a banner band (panel colour, bottom line) with breadcrumb "Home / Customer Support / Contact Us", eyebrow = group name, H1 "Contact _Us_" (page-title size, italic word in the accent), lede (17px, max 58ch, soft ink). Under it a two-column layout from 1000px: a sticky 210px side menu (two groups, Customer Support and About Chundli, 12px capital group labels; links 15px soft ink, the current one on a panel fill with a 2px accent bar on the left) and the content column (gap 56px). Under 1000px the side menu becomes a row of scrolling chips at the bottom of the banner. Content padding 26→44px.
**Body:** three cards in an auto-fit grid (min 210px, gap 14): panel fill, line border, 22px radius, 22px padding; accent icon 26px, serif name 24px, the value (16px, 500) and a 14px note (reply time, hours, Instagram line). Below, a split from 760px (1.45fr / 1fr, gap 22): the message form in a panel box (serif "Send us a message", two 2-up rows Name/Email and Phone (optional)/Order number (optional), Topic select, Message textarea, primary button, status line); on the right three bordered boxes: "Quick answers" (4 links with →), "Business details" (registered name, address, GSTIN as a 2-column definition list), "Grievance officer" (short text + name, email).

## Content elements

- Banner: group, title + italic word, lede
- Cards: store details `email`, `reply_time`, `whatsapp`, `hours`, `instagram` (`snippets/store-detail.liquid`; editor-only placeholders when empty)
- Form: `{% form 'contact' %}` with name, email, phone, order number, topic (5 options), message; success and error messages
- Quick answers: 4 links (Track your order, Start a return or exchange, Find your size, Read the FAQs)
- Business details: `legal_name`, `address`, `gstin`; Grievance officer: `grievance`, `email`

## Schema plan

To be proposed after the option is chosen.

## Design tokens used

- Colors: depends on the look decision (spec §8.7): earlier look = ivory canvas `#F4EEE2`, panel `#EDE4D3`, line `#D8CDB8`, ink `#2A1A1E`, soft ink `#5E4A4E`, terracotta accent `#D4502E`, saffron pill buttons; brand kit = paper/ivory/khadi/stone, wine headings, gold italics, 2px wine buttons
- Typography: `h1` page title, serif 24–26px card/box titles, Geist 14–17px
- Spacing: as above

## Interactions & JS

Native form post, no JS. The side-menu chips scroll horizontally on phones (CSS only); the current page is `aria-current="page"`.

## Reuse check

Dawn `main-page` + `contact-form` cover the form only (different fields and layout). Store details, icons, `.ctm-field`, buttons and the `support`/`about` menus already exist. The shell (banner + side menu) repeats on 10 pages, so it should be reusable.

## Dependencies & risks

- Store details (`dev-project.md` §10) unknown: registered name, address, GSTIN, grievance officer, reply time.
- Look decision for the 10 help pages is open (spec §8.7).
- Shopify contact form sends to the store's sender email (Settings → Notifications).

## QA

- **Last QA run:**
- **Result:**
- **Open issues:**
- **Non-blocking suggestions:**

## Build notes

Brand-kit look chosen 2026-12-14 (not the earlier terracotta look; spec §8.7). Help menus live in Theme settings → Help pages. Form button is wine (brand kit) instead of the preview's saffron pill.

---

## Our Story

**Status:** built (render check pending)
**Node ID:** `L1000–1032` (page body), shell as Contact Us (`wide`: no side menu, full-width content), CSS `L507–546`
**Figma link:** `screenshots/desktop/12-our-story.png`
**Templates:** `page.our-story` (URL `/pages/our-story`)
**Complexity:** medium
**Section file:** banner + `custom-story-intro`, `custom-values`, `custom-page-content`, `custom-fabric-tiles` (reused), `custom-cta-band` (`templates/page.our-story.json`)

## Visual brief

Banner as Contact Us ("Home / About Chundli / Our Story", H1 "Our _Story_", lede "Everyday ethnic, made elegant."), no side menu. Then, full width:

1. **Story intro**: two columns from 860px (gap 28 / 28→64): H2 "Kurtis for every day, _made to feel special_" (32→45px), two 17px paragraphs, primary "Shop All →" button; right, two portrait photos 3:4 (22px radius, top crop) side by side, the second 44px lower.
2. **Values**: 4 panel cards (auto-fit min 210px, gap 14, 22px radius, 24px padding): serif 25px title + 15px text (the last with a "Message us" link).
3. **"In our _words_"**: H2 + the owner's story (2–3 paragraphs; preview shows a dashed placeholder).
4. **"Our _fabrics_"**: the 4 fabric tiles (same as the homepage tiles, no "Shop All" link).
5. **CTA band**: wine box (22px radius, 24→40px padding): H2 "Find your next _favourite_" (italic saffron) + line "Kurtis and kurta sets from ₹999, in sizes S to 3XL.", buttons Shop All (saffron) + New Arrivals (ivory outline).
   Section gaps 44→72px.

## Content elements

- Story intro: heading (2 parts), text, button, 2 images
- Values: 4 × (title, text)
- In our words: the owner's text (the Shopify page's content, per spec §8.7 "page text in Shopify Pages")
- Fabric tiles: 4 collections (live counts and prices)
- CTA band: heading (2 parts), text, 2 buttons

## Schema plan

To be proposed after the option is chosen.

## Design tokens used

As Contact Us (look decision), plus wine/saffron/ivory for the CTA band.

## Interactions & JS

None beyond hover states (tiles reuse the homepage behaviour).

## Reuse check

`custom-fabric-tiles` (homepage) covers "Our fabrics" (link hidden). Shell shared with Contact Us. The hero's buttons and `.ctm-title`/`.content` wrappers cover the CTA band.

## Dependencies & risks

- "In our words" needs the owner's real story (§10); until then an editor-only placeholder.
- Photos are 351×728px (§12), soft at the 3:4 story size.
- Look decision as Contact Us.

## QA

- **Last QA run:**
- **Result:**
- **Open issues:**
- **Non-blocking suggestions:**

## Build notes

Brand-kit look. "In our words" text is the Shopify page's content. Story button is wine (brand kit) instead of the saffron pill.

---

## FAQs

**Status:** built
**Node ID:** `L813–861` (page body), shell as Contact Us, CSS `L492–506` (chips, `.faq`, `.qa`), `L428–439` (`.doc` text), chip filter JS `L1683–1687`
**Figma link:** `chundli-website/chundli-website/screenshots/desktop/07-faqs.png`
**Templates:** `page.faqs` (URL `/pages/faqs`)
**Complexity:** medium
**Section file:** `sections/custom-page-banner.liquid` + `sections/custom-faq.liquid` + `snippets/custom-faq-question.liquid` (`templates/page.faqs.json`)

## Visual brief

Banner as Contact Us ("Home / Customer Support / FAQs", H1 "Frequently Asked _Questions_", lede "Quick answers about orders, delivery, sizing and returns."), side menu from 1000px. Content column (max 780px):

1. **Filter chips**: a wrapping row (gap 8, 30px below): All, Orders & Payment, Shipping, Returns & Exchanges, Sizing & Fit, Fabric & Care. Pill chips, 40px tall, 16px side padding, 1px line border, 14.4px text; the pressed one is filled ink with canvas text. Picking a chip hides the other groups.
2. **5 question groups** (34px apart): serif H2 (25.6px) then questions as `<details>` rows with a bottom line: 56px min height, 14px vertical padding, 500 weight, accent "+" that turns 45° to "×" when open; answer 0 0 18px, soft ink, links underlined in the accent.
3. **CTA band** inside the content column: wine box (22px radius) "Still have a _question?_" + "Write to us and we'll get back to you." and a saffron "Contact Us" button on the right (stacked on phones).

## Content elements

- Banner: group, title + italic word, lede
- Chips: All + one per group (label)
- Groups: heading, chip label, questions (question, answer richtext)
- Answers contain store details: `cod`, `dispatch`, `delivery`, `shipping`, `intl`, `return_window`, `pickup`, `refund_time`, `report_window` (existing settings), with editor-only placeholders when empty
- CTA band: heading (2 parts), text, button

## Schema plan

Option A (question blocks), approved 2026-12-20. Section settings: color scheme, side menu, `show_chips` + `all_label`, contact band (`band_color_scheme`, heading + italic part, text, button label + link), padding, extra class. Blocks: `group` (heading, chip label) and `question` (question, answer richtext with `[token]` store details).

## Design tokens used

Brand-kit look, as Contact Us (wine headings, gold italics, khadi lines, saffron "+" swapped for gold or wine on light ground since saffron is never used on light grounds).

## Interactions & JS

`<details>` rows need no JS. The chip filter needs a small custom element (aria-pressed toggle, hides groups); without JS all groups show.

## Reuse check

Shell: `custom-page-banner` + `custom-help-nav` (side menu). `custom-cta-band` covers the band, but it is full width; here it sits in the content column. Dawn `collapsible-content` has accordions but no grouping or filter chips.

## Dependencies & risks

- Answers quote unconfirmed store details (§10); they must come from Theme settings, not be hard-coded.
- "Cash on delivery available on most PIN codes" and "Free pickup" are unconfirmed claims (§3).
- Page must exist in admin: Online Store → Pages → "FAQs", handle `faqs`, template `page.faqs`.

## QA

- **Last QA run:**
- **Result:**
- **Open issues:**
- **Non-blocking suggestions:**

## Build notes

Built 2026-12-20 with option A. Deviations from the preview (brand-kit look, as Contact Us): pressed chip is wine (preview: ink); the "+" is gold (preview: terracotta); band button is the saffron `.ctm-button` on wine. Chips are rendered `hidden` and revealed by `<faq-filter>`, so without JS every group shows. In the theme editor, selecting a block resets the filter to All. Updated 2026-12-25: on the live store, a question whose answer uses an empty store detail is hidden, along with a group left with no questions and its chip; the theme editor still shows all of them with placeholders. Payment methods and the cash on delivery refund route are store details too (`payment_methods`, `cod_refund`), because both are unconfirmed (§3). The help menu and footer columns fall back to links that exist in the store (`snippets/custom-fallback-links.liquid`) while their menus are missing or empty. Admin: create the page "FAQs" (handle `faqs`) and set its template to `page.faqs`.

---

## Product Page

**Status:** built (2026-12-25; Option A, upgrade the existing section)
**Node ID:** `L1561–1629` (`renderPDP`), CSS `L361–406`; spec `dev-project.md` §8.6
**Figma link:** `chundli-website/chundli-website/screenshots/desktop/16-product-page.png` (no phone screenshot exists)
**Templates:** product
**Complexity:** high
**Section file:** `sections/main-product.liquid` + `sections/related-products.liquid`, `templates/product.json`

## Visual brief

Paper page, 1240px wide. Breadcrumb "Home / Chiffon / Madhu Kurti". From 900px two columns (1.05fr : .95fr, gap 24→52px), stacked below. Left: one 3:4 photo (22px radius, top crop) and, for multi-colour styles, 76×98px thumbnails (12px radius, 10px gap, wine outline when active). Right, sticky at 96px from 900px, 18px gaps: eyebrow, H1 (35→51px, wine), price 22px bold + "incl. of all taxes" 14px stone; Colour pills (44px, 18px dot + name, wine when active; a single static pill for one colour); Size pills (min 54×44px) with "Size guide" on the right; "Add to bag · ₹price" (wine) above "Buy it now" (ghost), both full width; two assurance lines with gold icons; khadi divider; "About this kurti" (serif 21.6px), description, spec list. Below: "You may also _like_", 4 Chundli cards.

## Content elements

- Breadcrumb: Home / fabric collection / product title
- Eyebrow (vendor wording undecided, §6), title, price, tax note
- Colour and Size options, size guide link, "Please choose a size" error
- Add to bag with live price, Buy it now
- Delivery and Returns lines from Store details (`delivery`, `return_window`); hidden while empty
- Description; Fabric, Colour(s), Sizes, Style, In the set (`custom.fabric`, `custom.style`, `custom.set_contents`, options)
- 4 related products

## Schema plan

Approved 2026-12-25.

- **main-product:** `show_breadcrumb`, `padding_top_mobile` (12), `padding_bottom_mobile` (40), `custom_class`
- **variant_picker:** `require_choice`, `size_guide_link` (empty = the page with handle `size-guide`, if it exists)
- **buy_buttons:** `show_price`; **description:** `heading` ("About this style")
- **assurance** (new): `show_delivery`, `show_returns`; **specs** (new, not on the page: descriptions already list the details)
- **related-products:** `chundli_card`, mobile paddings (28/40), `custom_class`

## Design tokens used

- Colors: paper, wine, mulberry, gold, khadi, stone, ink, neel, sindoor
- Typography: `h1`, `.eyebrow`, `.ctm-button`
- Spacing: column gap 24→52px, info gap 18px, pill gap 8px

## Interactions & JS

- Colour changes the photo, the selected name and the URL variant.
- No size is preselected; Add without a size shows "Please choose a size". Sold-out sizes are disabled.
- Add is AJAX, opens the cart drawer and updates the count; toast "Added: Madhu (Pink, M)" (§8.6).

## Reuse check

Dawn `main-product` + `product-info.js`, `product-form.js`, `variant-selects` already handle variants, media, cart and app blocks. `card-product` with `chundli_card: true` covers the related cards.

Gaps in the current page (code review 2026-12-25): stock Dawn look; no breadcrumb, tax note, size guide link, assurance lines or spec list; colour as plain text buttons unless Shopify swatches are set (`custom.swatches` is not read); a size is preselected, so a wrong size can be added; Add is the secondary button without a price; quantity and share are not in the design; photos stacked with `contain`; related products use Dawn's square card instead of the Chundli card; the add-to-cart spinner is still there (shopify-liquid rule).

## Dependencies & risks

- Products with Colour/Size options, a photo per colour, and the §9 metafields; not checked in the store yet (preview server was off).
- Vendor shown to customers is undecided (§6). "incl. of all taxes" must match the tax settings (§14).
- Size guide, Shipping Policy and Returns & Refunds pages do not exist yet; link only when they do.
- Dawn's quick-add popup reuses the product section, so it must be re-tested.

## QA

- **Last QA run:**
- **Result:**
- **Open issues:**
- **Non-blocking suggestions:**

## Build notes

Built 2026-12-25 on Dawn's own section, styled under `.chundli-pdp` in `css/utilities.css`. Checked at 375, 820, 960 and 1280px on products with sizes, without sizes and sold out.

- `<product-choice>` (`assets/custom.js`) stops Add to bag and Buy it now until a size is picked, and keeps the button price in step.
- `price` has a new `short_money` option ("Rs. 2,899", as on the cards). "Add to cart" now reads "Add to bag" everywhere (`locales/en.default.json`).
- Shared product card: long names take the full row and the price drops below; names use the serif font.
- **Known deviations:** no phone design exists, so phones swipe the photo with one row of thumbnails. Sale badge and struck-through price kept (not in the preview). "Rs." comes from the store's currency format. No "Added" toast: the cart drawer opens instead.
- **Not tested (no store data yet):** delivery/returns lines, size guide link, colour pills, the details list, Dawn's quick-add popup, the theme editor.
