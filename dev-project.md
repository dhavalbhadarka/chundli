# CLAUDE.md: Chundli Shopify store

This file tells Claude Code (and you) everything needed to build and launch the Chundli online store on Shopify.
It is about the Chundli project only. Other files in this folder, such as `appveo-landing.html`, are unrelated.

- **Facts checked:** 2026-12-12. Dev store changed to `g0avjn-qb.myshopify.com` and base theme changed to Dawn on 2026-12-13.
- **Marked (confirm):** must be confirmed with the store owner before it goes live.
- **Keep it current:** when something changes (a detail is confirmed, a step is done), update this file.

**How to start a build session.** Open Claude Code in `/Users/dipen/test` and say:

> "Build the Chundli Shopify site following CLAUDE.md. Start with Phase 0."

---

## 1. Goal

Launch the Chundli store on Shopify, at `g0avjn-qb.myshopify.com`. It needs:

- A custom Online Store 2.0 theme that looks and behaves like the approved website preview, `chundli-website/index.html`.
- Store content: 11 kurti styles with colour and size variants, collections, menus, the 10 help/about pages, policies, payments and shipping.

The aim is that a customer can browse, pick a colour and size, and check out.

## 2. Status on 2026-12-12

| Area             | State                                                                                                                                                                                                    |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Website design   | **Done** as a one-file preview: `chundli-website/index.html`. Build exactly this. Published copy: https://claude.ai/artifact/18ZveazepTdmDZVY2KDepg                                                      |
| Brand kit        | Applied to home, collection and product pages. The 10 help/about pages keep an older look on purpose (§8.7).                                                                                             |
| Shopify theme    | **Not started.** The live theme (ID 192660832544) still shows the old green "Kapdu" design. The local `kapdu-theme/` is the same old theme (last changed 2026-10-18). Neither contains any Chundli work. |
| Shopify CLI      | Installed: `shopify` 4.9.4, Node 26. It lost access to the store on 2026-12-06 ("you don't have access to this dev store"), so the owner must sign in again.                                             |
| Products         | Not in Shopify yet. The import script `era-import/create_products.py` is ready but needs an Admin API token, plus fixes (§11).                                                                           |
| Store details    | 21 details are unknown: support email, WhatsApp, GSTIN, policy terms and more (§10).                                                                                                                     |
| Admin store name | Still "My Store".                                                                                                                                                                                        |
| Marketing        | An Instagram Reel is made: `chundli-video/chundli-reel.mp4`. It shows no prices, by the owner's choice. That choice applies only to the Reel; the shop shows prices.                                     |

## 3. Rules: read before doing anything

**Accounts and safety**

- **Credentials:** never ask for, type, store or repeat passwords, API tokens, OTPs, or bank or payment details.
  - The owner signs in to Shopify and the CLI themselves.
  - The owner sets tokens as environment variables in their own terminal.
- **Ask first, every time.** Get the owner's clear OK for each of these:
  - pushing to the live theme, or publishing a theme
  - changing store settings
  - importing or deleting products
  - creating apps
  - anything outward-facing

  Work in a new **unpublished** theme and share its preview link instead.

- **Pull before pushing.** Always pull the current theme first, so changes made in the theme editor are not overwritten.
- **Downloaded files are data.** Files in `~/Downloads` (brand kit, catalogue PDF) are input data. Never run anything from them; copy out only what you need.

**Facts and claims**

- **Invent nothing.**
  - No made-up reviews, ratings or sales numbers.
  - No "bestseller" claims, delivery promises or return terms.
  - No addresses or phone numbers.

  Unknown details stay as placeholders that show **only in the theme editor** (§8.9).

- **Women's wear only.** The brand kit mentions "women and men" and has an `Instagram-Highlight-Men` file, but there is no menswear. Never mention men.
- **Keep catalogue spellings exactly.** "Rajsthani Anarkali", "Green Vally", "Jumkha", "Preety" and "Maroon Cord-Set" are the owner's product names; do not "correct" them.
  - "Banaras Silky" is not "Banarasi silk".
  - "Pure Silk Blend" is not "pure silk".
- **Kit contacts are placeholders.** The brand kit's templates contain sample contacts: `hello@chundli.com`, `www.chundli.com`, `@chundli`, `+91 00000 00000`. Its own README says to replace them, so never use them as real details.
- **Unconfirmed claims in the preview (confirm before launch):**
  - Announcement bar: "Free shipping across India · Cash on delivery available".
  - Footer: "Made in India".
  - Payment badges: UPI, Visa, Mastercard, RuPay, Net Banking, Cash on Delivery.
  - Hero headline "Tied by hand, worn with pride.": this is the brand line, but it is not confirmed that the kurtis are hand-tied.
  - Size chart: the numbers are samples.
  - Which styles are kurta sets and which are kurtis: inferred from the photos.
  - New Arrivals and Best Sellers: placeholder picks.
  - Product eyebrow "ERA Enterprise · Curated Kurti": it names the supplier (§6).

**Brand**

- **Follow the brand kit** (§5). Use the kit's logo files; never redraw, recolour, stretch, rotate or add effects to the logo.
- **Saffron is an accent only.** It is never text on light backgrounds, because it fails contrast there.

**Working style**

- **The owner is not technical.**
  - Explain in plain words, one decision at a time.
  - Give exact click paths in Shopify admin, for example "Settings → Policies".
- **Check before calling it done.** View it at phone width (390 px) and desktop (1440 px), next to the preview screenshots.

## 4. Where everything is

Paths are relative to `/Users/dipen/test`, unless they start with `~`.

| What                               | Where                                                                      | Notes                                                                                                                                                                                                     |
| ---------------------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **The design to build**            | `chundli-website/index.html` (1758 lines)                                  | One file. CSS: lines 14–594. SVG icons and logo: 597–609. Markup for every page: 611–1172. Data and behaviour script: 1174–1758.                                                                          |
| Product photos                     | `chundli-website/*.png` (14)                                               | 351×728 px. Same files as `~/Downloads/era-products/img-000…014.png`, which were cut from the catalogue PDF. Too small for a sharp product page (§12).                                                    |
| Preview screenshots                | `chundli-website/screenshots/desktop/00…17-*.png`, `…/phone/01…05-*.png`   | Visual reference for every page, the open Shop menu, and the phone menu.                                                                                                                                  |
| Banner pattern                     | `chundli-website/Website-Banner-Background-1920x800.svg`                   | Behind the hero and the sign-up band.                                                                                                                                                                     |
| Favicons                           | `chundli-website/favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png` | From the kit.                                                                                                                                                                                             |
| Old theme (reference and base)     | `kapdu-theme/`                                                             | Custom "Kapdu" theme. Not a git repo. Its plumbing works: AJAX cart drawer, product form, collection page, customer account pages, password page. Its design is green. Its README explains its structure. |
| Product import script              | `era-import/create_products.py`                                            | Admin REST API, needs a token. Read §11 before using.                                                                                                                                                     |
| Catalogue (source of the products) | `~/Downloads/ERA_ENTERPRISE_Kurti_Collection_Final (2).pdf`                | From supplier ERA Enterprise. A duplicate copy has "(1)" in its name.                                                                                                                                     |
| Brand guidelines                   | `~/Downloads/Chundli-Brand-Guidelines.pdf`                                 | 17 image-only pages; read them visually.                                                                                                                                                                  |
| Brand kit                          | `~/Downloads/Chundli-Brand-Kit/` (also the `.zip`)                         | 196 files; see below.                                                                                                                                                                                     |
| Instagram Reel                     | `chundli-video/`                                                           | `chundli-reel.mp4` and `chundli-reel-cover.jpg`. Source to re-render: `chundli-video/source/`.                                                                                                            |
| Preview zip                        | `chundli-website.zip`                                                      | Backup of the preview folder.                                                                                                                                                                             |

**Brand kit contents** (`~/Downloads/Chundli-Brand-Kit/`):

- **`01-Logo/`:** Horizontal, Stacked, Stacked-NoTagline, Symbol and Wordmark.
  - Each comes in Wine (main), Ivory (for dark grounds), Gold (foil or festive), Wine-OneColour, Black and White, as SVG, PNG and PDF.
  - Header logo: `Horizontal/Chundli-Horizontal-Wine.svg`. On wine grounds: `…-Ivory.svg`.
- **`02-Colour-Palette/`:** `chundli-colors.css` (names like `--chundli-wine`), `.json`, Tailwind, `.ase` and `.gpl` swatches.
- **`03-Icons-and-Favicons/`:** favicon `.ico`/`.svg` and 16/32/48 px PNGs, apple-touch-icon, android-chrome 192/512, app icons, profile picture.
- **`04-Pattern/`:** seamless tiles in SVG and PNG (Wine-Tone, Gold-on-Wine, Ivory, Blush) and 3000 px sheets.
- **`06-Website-Shopify/`:** `Shopify-Header-Logo-Wine.png`/`.svg`, `-Ivory`, `Social-Share-Image-1200x630.png`, `Email-Header-1200x300.png`, `Website-Banner-Background-1920x800.svg`, favicons.
  - The kit's own quick setup:
    - Theme editor → Logo: `Shopify-Header-Logo-Wine.png`.
    - Favicon: `favicon-32x32.png`.
    - Online Store → Preferences → Social sharing image: `Social-Share-Image-1200x630.png`.
- **`05-Social-Media/`:** Instagram posts and story, highlight covers, Facebook cover.
- **`07-Print/`:** business card, hang tag, sticker, thank-you card, letterhead.
- **`08-Mockups/`:** includes `Chundli-Mockup-Website.jpg` and `Chundli-Brand-Board.png`.

## 5. Brand kit essentials

- **Name:** Chundli. It was called Kapdu until 2026-12-09, so old folder names still say kapdu.
- **Tagline:** Ethnic & Casual Wear.
- **Brand line:** "Tied by hand, worn with pride."
- **Older line:** "Everyday ethnic, made elegant." The footer blurb and the Our Story lede use it.

**Logo:** the Bandhan knot (four woven C's with a saffron centre dot) plus the CHUNDLI wordmark.

- **In the header:** the horizontal lock-up at 32 px tall (≈154 px wide), as in the preview. It is drawn in the text colour: Wine on light bars, Ivory on wine.
- **Minimum widths:** Horizontal/Primary 120 px, Stacked 80 px, Wordmark 90 px, Symbol 24 px.
- **Clear space:** the height of the "C" on all sides.
- **In the preview:** an inline `<symbol id="logo">` (viewBox `50 50 1293.7 268`), a lightweight copy of `Chundli-Horizontal-Wine.svg`. It is fine to reuse in the theme.

**Colours** (from the kit's `chundli-colors.css`; the preview uses the short names shown)

| Group      | Name           | Hex       | Preview variable | Use                                                                   |
| ---------- | -------------- | --------- | ---------------- | --------------------------------------------------------------------- |
| Core       | Deep Wine      | `#4A1526` | `--wine`         | Logo, headings, buttons, dark bands (hero, sign-up, announcement bar) |
| Core       | Warm Ivory     | `#F4EEE2` | `--ivory`        | Header bar, panels, text on wine                                      |
| Core       | Saffron (Gold) | `#FFBE1A` | `--saffron`      | Accent only: dots, buttons on wine, sale tags (with Ink text)         |
| Secondary  | Mulberry       | `#6B2A3F` | `--mulberry`     | Hover on wine buttons and links                                       |
| Secondary  | Antique Gold   | `#A87A2E` | `--gold`         | Gold lines, italic words in headings                                  |
| Secondary  | Marigold       | `#E5A600` | `--marigold`     | Hover on saffron                                                      |
| Secondary  | Neel Indigo    | `#2E3F66` | `--neel`         | Links                                                                 |
| Secondary  | Blush          | `#EFDDDA` |                  | Soft backgrounds                                                      |
| Secondary  | Gulabi Rose    | `#C2878F` |                  | In the kit; not used in the preview                                   |
| Neutral    | Paper          | `#FBF8F2` | `--paper`        | Page background                                                       |
| Neutral    | Sand           | `#E7DFD1` |                  | Soft fills                                                            |
| Neutral    | Khadi          | `#CDBFAA` | `--khadi`        | Borders and lines                                                     |
| Neutral    | Stone          | `#75685F` | `--stone`        | Secondary text                                                        |
| Neutral    | Ink            | `#24161B` | `--ink`          | Body text                                                             |
| Functional | Leaf           | `#3D7A55` |                  | Success                                                               |
| Functional | Sindoor        | `#B3261E` | `--sindoor`      | Errors                                                                |

The preview maps these to roles in its `:root` block, such as `--canvas`, `--btn-bg`, `--head` and `--em`. Keep the preview's variable names in the theme, because all of its CSS depends on them.

**Type**

- **Instrument Serif:** headings and the wordmark. Italic `<em>` words in headings are Antique Gold.
- **Geist** 400/500/600: body text. Labels and buttons are Geist Medium capitals with wide letter-spacing (.16–.2em).
- **Loading:** both are free on Google Fonts. The preview loads them like this:
  `https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600&display=swap`

**Buttons**

- **Normal:** Wine with Ivory text, Mulberry on hover. 2 px radius, uppercase Geist Medium 13 px, .16em spacing.
- **On wine grounds:** Saffron with Ink text, Marigold on hover.

**Voice:** "calm boutique, few hues, fine detail". The idea is a printed lookbook: tall portrait plates on ivory paper inside deep wine covers.

## 6. Catalogue: 11 styles

The source of truth is the `P` array in `chundli-website/index.html`, which matches `era-import/create_products.py`. Prices are in INR and include taxes. The product title is "_Name_ Kurti", for example "Madhu Kurti".

| #   | Name               | Price | Fabric (exact)     | Fabric family | Style: what's in the set   | Sizes          | Colours (swatch hex) → photo                                                                                |
| --- | ------------------ | ----- | ------------------ | ------------- | -------------------------- | -------------- | ----------------------------------------------------------------------------------------------------------- |
| 1   | Madhvi             | 999   | Cotton             | Cotton        | Kurta, pant and dupatta    | M L XL XXL 3XL | Brown `#8A4B2B` → `madhvi-brown.png`; Orange `#D9772E` → `madhvi-orange.png`                                |
| 2   | Jumkha             | 999   | Banaras Silky      | Silk          | Kurta, pant and dupatta    | M L XL XXL     | Cream `#EFE6D2` → `jumkha-cream.png`                                                                        |
| 3   | Rajsthani Anarkali | 1,199 | Pure Chiffon       | Chiffon       | Kurti (no set)             | M L XL XXL 3XL | Blue `#1F7A8C` → `rajsthani-anarkali-blue.png`                                                              |
| 4   | Peacock            | 1,399 | Silk               | Silk          | Kurta, palazzo and dupatta | S M L XL XXL   | Cream `#EFE6D2` → `peacock-cream.png`                                                                       |
| 5   | Flower             | 1,399 | Silk               | Silk          | Kurta, palazzo and dupatta | S M L XL XXL   | Cream `#EFE6D2` → `flower-cream.png`                                                                        |
| 6   | Maroon Cord-Set    | 999   | Pure Cotton        | Cotton        | Kurta and pant             | M L XL XXL     | Red `#A8321F` → `maroon-cord-set-red.png`                                                                   |
| 7   | Green Vally        | 999   | Pure Cotton        | Cotton        | Kurta, pant and dupatta    | M L XL XXL     | Green `#4B5D2A` → `green-vally-green.png`                                                                   |
| 8   | Laxmi              | 1,199 | Pure Silk Blend    | Silk          | Kurta, pant and dupatta    | M L XL XXL 3XL | Sky Blue `#7EC8E3` → `laxmi-sky-blue.png`                                                                   |
| 9   | Madhu              | 1,399 | Pure Chiffon Blend | Chiffon       | Kurta, pant and dupatta    | M L XL XXL     | Green `#2E6B45`, Pink `#D23C79`, Purple `#6B3DA6` → `madhu-green.png`, `madhu-pink.png`, `madhu-purple.png` |
| 10  | Preety             | 1,399 | Regular Chanderi   | Chanderi      | Kurta, pant and dupatta    | M L XL XXL     | Red `#D7263D` → `preety-red.png`                                                                            |
| 11  | Sindhu             | 1,299 | Regular Chanderi   | Chanderi      | Kurti (no set)             | M L XL XXL     | Sky Blue & Yellow, a split swatch `#8EDCE6` / `#E8E43A` → `sindhu-sky-blue-yellow.png`                      |

- **Range:** sizes S–3XL across the collection, but not every style comes in every size. Prices from ₹999 to ₹1,399.
- **Descriptions:** copy each style's one-sentence `desc` from the `P` array. They were written from the photos.
- **Kurta set or kurti (confirm):** this was inferred from what the photo shows.
- **Morni (12th style):** Pure Cotton, ₹999, M–3XL, Sky Blue. Left out because its catalogue photo is a copy of Jumkha's. Add it when a real photo arrives, as `img-006.png`.
- **Vendor (decide with the owner):** the supplier is ERA Enterprise. The preview's product eyebrow says "ERA Enterprise · Curated Kurti", and the import script sets vendor "ERA Enterprise". Ask whether customers should see "ERA Enterprise" or "Chundli".
- **Photo numbers in the import script:**
  - Madhvi 0–1, Jumkha 2, Rajsthani Anarkali 3, Peacock 4, Flower 5
  - Morni 6 (duplicate), Maroon Cord-Set 7, Green Vally 8, Laxmi 9
  - Madhu 10–12, Preety 13, Sindhu 14

## 7. Site map: preview to Shopify

The preview is one page with a hash router (`#madhu`, `#kurta-sets/silk`). On Shopify every view becomes a real URL. **Do not port the router.**

| Preview                                     | Page                                              | Shopify URL                                                    | Template                        |
| ------------------------------------------- | ------------------------------------------------- | -------------------------------------------------------------- | ------------------------------- |
| `#`                                         | Home                                              | `/`                                                            | `index.json`                    |
| `#collection`                               | Shop All                                          | `/collections/all`                                             | `collection.json`               |
| `#new-arrivals`                             | New Arrivals                                      | `/collections/new-arrivals`                                    | `collection.json`               |
| `#kurtis`                                   | Kurtis                                            | `/collections/kurtis`                                          | `collection.json`               |
| `#kurta-sets`                               | Kurta Sets                                        | `/collections/kurta-sets`                                      | `collection.json`               |
| `#best-sellers`                             | Best Sellers                                      | `/collections/best-sellers`                                    | `collection.json`               |
| `#cotton`, `#silk`, `#chiffon`, `#chanderi` | Fabric pages, titled e.g. "Cotton _Kurtis_"       | `/collections/cotton` (and silk, chiffon, chanderi)            | `collection.json`               |
| `#kurta-sets/silk`                          | A collection filtered by fabric (the tabs)        | `/collections/kurta-sets?filter.p.m.custom.fabric_family=Silk` | `collection.json`               |
| `#search`                                   | Search                                            | `/search`                                                      | `search.json`                   |
| `#madhu`, etc.                              | Product                                           | `/products/madhu-kurti`                                        | `product.json`                  |
| `#contact`                                  | Contact Us                                        | `/pages/contact`                                               | `page.contact.json`             |
| `#faqs`                                     | FAQs                                              | `/pages/faqs`                                                  | `page.faqs.json`                |
| `#track-order`                              | Track Your Order                                  | `/pages/track-order`                                           | `page.track-order.json`         |
| `#shipping-policy`                          | Shipping Policy                                   | `/pages/shipping-policy`                                       | `page.policy.json`              |
| `#returns-refunds`                          | Returns & Refunds                                 | `/pages/returns-refunds`                                       | `page.policy.json`              |
| `#size-guide`                               | Size Guide                                        | `/pages/size-guide`                                            | `page.size-guide.json`          |
| `#our-story`                                | Our Story                                         | `/pages/our-story`                                             | `page.our-story.json`           |
| `#privacy-policy`                           | Privacy Policy                                    | `/pages/privacy-policy`                                        | `page.policy.json`              |
| `#terms-conditions`                         | Terms & Conditions                                | `/pages/terms-conditions`                                      | `page.policy.json`              |
| `#cancellation-policy`                      | Cancellation Policy                               | `/pages/cancellation-policy`                                   | `page.policy.json`              |
| (bag count only)                            | Cart                                              | `/cart`, plus the drawer                                       | `cart.json`                     |
| (none)                                      | 404, password, gift card, customer accounts, blog | standard                                                       | Keep from kapdu-theme, restyled |

**Keep the owner's 15 page names exactly:** Shop All, New Arrivals, Kurtis, Kurta Sets, Best Sellers, Contact Us, FAQs, Track Your Order, Shipping Policy, Returns & Refunds, Size Guide, Our Story, Privacy Policy, Terms & Conditions, Cancellation Policy.

## 8. Design and behaviour spec

Work with the preview open (`open chundli-website/index.html`) and the screenshots beside you.

- **CSS:** port it as-is wherever possible (tokens, spacing, type, motion) into `assets/chundli.css`.
- **Data and behaviour:** replace the in-page data (`P`, `COLS`, `PAGES`, `DETAILS`) with Shopify objects, settings and Liquid.

### 8.1 Global

- **Layout:** content width 1240 px (`--w`), 18 px side padding that respects the safe area. Radii 14 px and 22 px; pills 999 px.
- **Breakpoints used in the preview:**

  | Width                      | What changes                                             |
  | -------------------------- | -------------------------------------------------------- |
  | 360 px                     | small-phone logo                                         |
  | 560, 640, 700, 760, 860 px | content layouts                                          |
  | 600 px                     | toolbar                                                  |
  | 720 px                     | grid goes to 3 columns                                   |
  | 900 px                     | hero becomes 2 columns; product info column turns sticky |
  | 1000 px                    | desktop nav, filter sidebar, help side menu              |
  | 1060 px                    | grid goes to 4 columns (3 next to the filters)           |
  | 1180 px                    | the "Our Story" nav link appears                         |

- **Motion:** pages fade in, hero plates rise, the marquee scrolls, collection plates fan out. Turn all of it off under `prefers-reduced-motion`.
- **Dark mode:** the preview follows `prefers-color-scheme` (values in its `:root`). Port it after the light design is done.
- **Accessibility:**
  - visible wine focus rings
  - labelled icon buttons
  - Esc closes the mega menu, phone menu and filter drawer
  - footer accordions reachable by keyboard
  - a skip link
  - alt text like "Madhu Kurti in Pink"
- **Icons:** an inline SVG sprite (mail, WhatsApp, Instagram, clock, search, menu, caret, truck, return) at preview lines 598–606; the logo symbol is on line 608. Move them into `snippets/icons.liquid` and `snippets/logo.liquid`.

### 8.2 Header (all pages)

- **Announcement bar:** wine, ivory capitals. Its text is a section setting. The current text is unconfirmed (§3).
- **Header bar:** sticky, ivory, 70 px tall.
  - Left: menu button (phones) and the main nav.
  - Centre: the logo.
  - Right: Search and Bag with a count.
- **Main nav:** **Shop** (opens the mega menu), New Arrivals, Best Sellers, Our Story (shown only from 1180 px).
- **Mega menu** (desktop): opens on hover with a fine pointer, or on click; Esc closes it. Three parts:
  - "Shop" list: Shop All, New Arrivals, Kurtis, Kurta Sets, Best Sellers, each with a product count.
  - "By fabric" list: Cotton, Silk, Chiffon, Chanderi, with counts.
  - Two image cards: Kurta Sets (madhu-purple photo) and New Arrivals (flower-cream photo).
- **Phones (under 1000 px):** a slide-in panel with:
  - logo and close button
  - Shop list with counts
  - Shop by fabric
  - Customer Support
  - About Chundli
  - Get in touch: email, WhatsApp, Instagram
- **In Shopify:** build the lists from menus (Online Store → Navigation):
  - Menu handles: `main-menu`, `shop`, `fabric`, `support`, `about`.
  - Counts: `link.object.products_count` for collection links.
  - The two image cards: section blocks.
- **Bag:** opens the cart drawer. The count updates without a reload.

### 8.3 Home (sections in `index.json`, all editable in the theme editor)

1. **Hero:** wine background with the banner pattern on the right (masked), then:
   - Eyebrow: "New · The Kurti Collection".
   - H1: "Tied by hand, _worn with pride._"
   - Lede: "Curated kurtis in cotton, silk, chiffon and chanderi. Sizes S to 3XL, from ₹999."
   - Buttons: "Shop the collection →" (to `/collections/all`) and "Shop cotton".
   - Collage: three rising photo plates (Madhu in Pink, Sindhu, Laxmi), each labelled "Name · ₹price" and linking to the product.

   Make each plate a product picker, so names and prices stay live.

2. **Marquee:** a saffron band scrolling "The Kurti Collection · Cotton · Silk · Chiffon · Chanderi · Sizes S to 3XL · From ₹999". Each item is a block.
3. **Shop by fabric:**
   - Eyebrow "Collections", H2 "Shop by _fabric_", link "Shop All →".
   - Four tiles: Cotton (madhvi-orange), Silk (peacock-cream), Chiffon (rajsthani-anarkali-blue), Chanderi (preety-red).
   - Each tile reads "N styles · from ₹X", computed from its collection.
4. **Featured kurtis:**
   - Eyebrow "Shop the range", H2 "Featured _kurtis_", "View all 11 →".
   - 8 cards: Madhu, Madhvi, Rajsthani Anarkali, Preety, Jumkha, Sindhu, Peacock, Green Vally.
   - Button: "View all 11 styles".
5. **Sign-up band:**
   - Wine with the pattern. Eyebrow "Join the Chundli circle", H2 "Be first to the _next drop_", text "New kurti drops and restocks, sent to your inbox.", email field and Subscribe button.
   - Use `{% form 'customer' %}` with `contact[tags]=newsletter`, and show the success or error message.

- **Remove preview-only text everywhere:** "Store preview built from your ERA Enterprise catalog…", "Preview only: …", "Placeholder picks", and the collection notes.

### 8.4 Product card (every grid)

- **Image:** portrait, showing the first colour. With two or more colours, the next colour's photo shows on hover, and a "N colours" badge appears.
- **Row 1:** name (without "Kurti") and price.
- **Row 2:** fabric and colour dots.
- **Price format:** ₹ with Indian digit grouping (₹1,399).
- **When filtered by colour:** show the matching colour's photo first.

### 8.5 Collection pages

- **Banner:**
  - Breadcrumb: Home / Collection, plus "/ Fabric" when a fabric is chosen.
  - Eyebrow: "The Kurti Collection".
  - Title with an italic word: "Shop _All_", "Kurta _Sets_", "Silk _Kurtis_".
  - Meta line: "N styles · from ₹X · sizes S–3XL", computed from the collection.
  - Fanned plates: the first 4 product photos, tilted −10°/−4°/4°/10°, hidden under 760 px.
  - Fabric tabs: All, Cotton, Silk, Chiffon, Chanderi, showing only the fabrics present in that collection.
- **Filters:** a sidebar from 1000 px; on phones, a drawer with "Clear all" and "Show results".
  - Groups: Colour (swatches, with counts), Size (S–3XL chips), Price.
  - Active filters show as removable pills, and the Filters button shows how many are on.
  - Empty state: "Nothing matches these filters." with a "Clear filters" button.
- **Toolbar:** result count, a "Search name or colour" box, and Sort: Featured, Price low to high, Price high to low, Name A to Z.
- **In Shopify:**
  - Install the free **Shopify Search & Discovery** app and turn on filters for Colour and Size (variant options), Price, and the `custom.fabric_family` metafield.
  - Render the filters from `collection.filters`: `filter.values`, `value.count`, `value.active`, `value.url_to_add`/`url_to_remove`.
  - Shopify's price filter is a min/max range, not the preview's three price bands. That's fine.
  - Sort with `collection.sort_options` and `collection.sort_by`.
  - The search box can filter the visible grid on the page, or go to `/search`.
  - Sindhu's two-tone colour shows as one value, "Sky Blue & Yellow", in Shopify filters.
- **Grid:** 2 columns on phones, 3 from 720 px, 4 from 1060 px; 3 columns beside the filter sidebar.

### 8.6 Product page

- **Breadcrumb:** Home / Fabric / Name Kurti.
- **Gallery:** the main photo follows the chosen colour; multi-colour styles get thumbnails. Attach each colour's photo to its variants.
- **Info column** (sticky from 900 px):
  - Eyebrow: depends on the vendor decision (§6).
  - H1: "Name Kurti".
  - Price, with "incl. of all taxes" beside it.
  - **Colour:** swatch buttons with names; a single swatch when there is only one colour.
  - **Size:** buttons, a "Size guide" link, and the message "Please choose a size" if Add is pressed with no size. Sold-out sizes are disabled.
  - **Buttons:** "Add to bag · ₹price" (wine) and "Buy it now" (outlined). Use the product form and `{{ form | payment_button }}`.
  - **Adding to the bag:** AJAX, then open or refresh the cart drawer, bump the bag count, and show the toast "Added: Madhu (Pink, M)".
  - **Assurance lines with icons:**
    - "Delivery in {delivery}. Shipping Policy"
    - "Returns within {returnWindow} of delivery. Returns & Refunds"

    The values come from the store-detail settings; hide a line while its value is empty.

  - **"About this kurti":** the description, then Fabric, Colour(s), Sizes, Style (Kurta set or Kurti) and In the set.
- **"You may also like":** 4 products, same fabric first. Use Shopify product recommendations, or the fabric collection.
- **Variants:** Colour × Size options for multi-colour styles, Size only for the rest.

### 8.7 Help and about pages (10)

- **Layout:**
  - Banner: breadcrumb "Home / group / page", a title with one italic word, and a lede.
  - Side menu of all 10 pages from 1000 px (scrolling chips on phones).
  - A content column.
  - Policy pages get an "On this page" contents box built from their `h2[id]` headings.
  - Our Story is full width, with no side menu.
- **Groups:**
  - Customer Support: Contact Us, FAQs, Track Your Order, Shipping Policy, Returns & Refunds, Size Guide.
  - About Chundli: Our Story, Privacy Policy, Terms & Conditions, Cancellation Policy.
- **Text:** in the `<template data-page="…">` blocks, preview lines ≈746–1130.
  - Each `data-k` / `data-link` span in them is a store detail (§10).
  - Put the page text in Shopify Pages, so the owner can edit it.
  - For details that repeat across pages, use tokens such as `[email]` or `[delivery]`, replaced in the section from the store-detail settings with `| replace`.
- **Look (decide at the start):** on 2026-12-11 the owner chose to keep these 10 pages in the earlier look:
  - terracotta `#D4502E` accents
  - saffron pill buttons
  - an ivory page

  The `#info{…}` override block near the top of the preview CSS does this. Ask whether to keep it or move these pages onto the brand kit (deleting that block does it).

- **Contact Us:**
  - Three cards: Email, WhatsApp, Instagram.
  - A message form (name, email, optional phone, optional order number, topic, message) using `{% form 'contact' %}`.
  - Quick-answer links.
  - Business details: registered name, address, GSTIN.
  - Grievance officer: name and email.
- **FAQs:** chips (All, Orders, Shipping, Returns, Sizing, Care) that filter the question groups.
- **Track Your Order:** the preview's lookup form is a mock. Shopify has no built-in guest lookup by order number, so either:
  - point customers to the tracking link in their shipping email and to the account login, or
  - use the tracking page of the courier or shipping app the owner picks.

  Keep the "What each status means" steps and the help list.

- **Size Guide:** a table of S–3XL by bust, waist and hip, with an inches/cm toggle (cm = inches × 2.54).
  - **The numbers are samples** (S 34/28/36 up to 3XL 44/38/46 inches). Get the supplier's real chart.
  - Make the chart editable, using section blocks or a metaobject.
- **Policies:** see §9, step 8.

### 8.8 Footer

- **Brand column:**
  - Logo.
  - Blurb: "Everyday ethnic, made elegant. Curated kurtis and kurta sets in cotton, silk, chiffon and chanderi, sizes S to 3XL."
  - "Get in touch": email, WhatsApp (link `https://wa.me/<digits>`), Instagram (link `https://www.instagram.com/<handle>/`), hours.
- **Columns:** Shop, Customer Support, About Chundli. They become accordions under 640 px.
- **Bottom bar:**
  - "© {current year} Chundli. All rights reserved. · Made in India" (confirm "Made in India").
  - "We accept" followed by **real** payment icons: `shop.enabled_payment_types` with `payment_type_svg_tag`, not the preview's hard-coded list.

### 8.9 Store details and placeholders

- **As settings:** the preview's `DETAILS` object (21 keys, §10) becomes a "Store details" group in `config/settings_schema.json`, so the owner fills them in the theme editor.
- **Empty values:** show the preview's dashed saffron placeholder **only in the theme editor** (`request.design_mode`). On the live store, show nothing. Any empty value is a launch blocker.
- **Example text is not fact:** the preview's placeholder text shows example values ("Mon–Sat, 10 am – 7 pm", "3–7 business days", "7 days", "one business day"). Never let them appear as real terms.

## 9. Shopify admin setup (the owner does or approves each step)

1. **General.** Settings → General.
   - Store name: "Chundli" (now "My Store").
   - Store and sender email, time zone, currency INR.
   - In Settings → Plan, check that the store is on a paid plan; development stores can't take real orders.
2. **Product data fields.** Settings → Custom data → Products, define:
   - `custom.fabric` (single line text, e.g. "Pure Chiffon Blend")
   - `custom.fabric_family` (single line text: Cotton, Silk, Chiffon or Chanderi; filterable)
   - `custom.style` ("Kurti" or "Kurta set")
   - `custom.set_contents` (e.g. "Kurta, pant and dupatta")
   - `custom.swatches` (JSON mapping colour name to hex, from §6)
3. **Products.** Import them (§11): photos, variants, prices, stock, and data fields.
4. **Collections.** Products → Collections. Use these handles:

   | Collection                      | Handle                                  | Type                                  |
   | ------------------------------- | --------------------------------------- | ------------------------------------- |
   | Shop All                        | built-in `/collections/all`             | automatic                             |
   | Kurtis                          | `kurtis`                                | automatic, `custom.style` = Kurti     |
   | Kurta Sets                      | `kurta-sets`                            | automatic, `custom.style` = Kurta set |
   | Cotton, Silk, Chiffon, Chanderi | `cotton`, `silk`, `chiffon`, `chanderi` | automatic, on fabric family           |
   | New Arrivals                    | `new-arrivals`                          | manual for now (placeholder picks)    |
   | Best Sellers                    | `best-sellers`                          | manual for now (placeholder picks)    |

   The preview's placeholder picks:
   - New Arrivals: Laxmi, Flower, Maroon Cord-Set, Green Vally, Peacock.
   - Best Sellers: Madhu, Madhvi, Rajsthani Anarkali, Preety, Jumkha, Sindhu.

   Later, switch these two to sort by newest and by best-selling.

5. **Menus.** Online Store → Navigation:
   - `main-menu`: Shop, New Arrivals, Best Sellers, Our Story.
   - `shop`: the 5 Shop collections.
   - `fabric`: the 4 fabrics.
   - `support`: the 6 Customer Support pages.
   - `about`: the 4 About Chundli pages.
6. **Pages.** Online Store → Pages: create the 10 pages with the handles in §7 and assign their templates.
7. **Brand files.**
   - Theme editor → Logo: `Shopify-Header-Logo-Wine.png`.
   - Favicon: `favicon-32x32.png`.
   - Online Store → Preferences: social sharing image `Social-Share-Image-1200x630.png`, home page title, meta description.
8. **Policies.** Settings → Policies: fill in Refund, Privacy, Terms of service, Shipping and Contact information from the preview's policy texts, once the details are known. Checkout and order emails link here.
   - The theme's policy pages can show the same text (`shop.refund_policy`, `shop.privacy_policy`, `shop.terms_of_service`, `shop.shipping_policy`), so there's one source.
   - Cancellation Policy is a normal page.
9. **Payments.** Settings → Payments.
   - Shopify Payments has not been offered to stores in India (check what the page shows).
   - Add a provider that works in India, such as Razorpay, PayU or Cashfree.
   - Add Cash on Delivery as a manual method if the owner wants it.
   - The owner signs up and does bank/KYC steps themselves.
10. **Shipping and delivery.** India zone and rates (free shipping is unconfirmed), COD rules, and optionally a shipping app (Shiprocket, Delhivery, …). The owner chooses.
11. **Taxes.** Settings → Taxes and duties: GST and the GSTIN. Prices include tax, matching "incl. of all taxes" on the product page. Rates come from the owner's CA.
12. **Customer accounts.** Settings → Customer accounts. New customer accounts don't use theme templates; legacy accounts use `templates/customers/*` (in kapdu-theme).
13. **Notifications.** Settings → Notifications: logo or `Email-Header-1200x300.png`, wine accent colour.
14. **Apps.**
    - Needed: Shopify Search & Discovery (filters).
    - Optional: the Facebook & Instagram channel (tag products in posts and Reels), a WhatsApp chat button, a reviews app (real reviews only).
15. **Domain.** Connect the owner's own domain if they have one (unknown; don't assume chundli.com).
16. **Legal (India).** The Consumer Protection (E-Commerce) Rules, 2020 expect the seller's legal name, address, customer-care contact and a grievance officer. The preview has slots for all of them. The owner should check the policy wording with their CA or lawyer.
17. **Launch.**
    - Keep the password page on until ready (Online Store → Preferences).
    - Place test orders: COD, and the gateway's test mode.
    - The owner publishes the theme and removes the password.

## 10. Store details still needed (ask the owner; never invent)

| Key               | What it is                          | Format example only           |
| ----------------- | ----------------------------------- | ----------------------------- |
| `email`           | Support email                       | care@yourstore.in             |
| `whatsapp`        | WhatsApp number with country code   | +91 98765 43210               |
| `instagram`       | Instagram handle, without the @     |                               |
| `hours`           | Support hours                       | Mon–Sat, 10 am – 7 pm         |
| `replyTime`       | Email reply time                    | one business day              |
| `legalName`       | Registered business name            |                               |
| `address`         | Registered business address         |                               |
| `gstin`           | GSTIN                               |                               |
| `city`            | City whose courts handle disputes   |                               |
| `grievance`       | Grievance officer's name            |                               |
| `updated`         | Date the policies were last updated |                               |
| `dispatch`        | Dispatch time                       | 1–2 business days             |
| `delivery`        | Delivery time                       | 3–7 business days             |
| `shipping`        | Shipping charges                    | free on all orders            |
| `cod`             | Cash on delivery                    | available on most PIN codes   |
| `intl`            | International shipping              | not available yet             |
| `returnWindow`    | Return window                       | 7 days                        |
| `refundTime`      | Refund time                         | 5–7 business days             |
| `reportWindow`    | Window to report damage             | 48 hours                      |
| `pickup`          | Return pickup                       | Free pickup from your address |
| `cancelWindow`    | Cancellation window                 | until your order ships        |
| `payment_methods` | Payment methods named in the FAQs   | UPI, cards and net banking    |
| `cod_refund`      | Where cash on delivery refunds go   | bank account or UPI ID        |

Also waiting on the owner:

- the real size chart
- set vs kurti per style
- the New Arrivals and Best Sellers picks
- the announcement bar text
- the payment methods
- "Made in India"
- the vendor name shown (ERA Enterprise or Chundli)
- higher-resolution photos
- whether the help pages move onto the brand kit

## 11. Getting the products into Shopify

**Option A: CSV import (no token; easiest for the owner)**

1. Shopify admin → Products → Import. Download Shopify's current **sample CSV** and use exactly its column headers; they change over time.
2. Build `chundli-products.csv` with one row per variant (Colour × Size):
   - title "Name Kurti" and the description (from `desc`)
   - option 1 Colour and option 2 Size (or Size only)
   - price
   - inventory settings as the owner decides
   - tags (fabric family, style)
   - vendor as the owner decides
3. **Photos:** a CSV can only point to public image URLs. Either:
   - upload the 14 photos to Content → Files first and use their URLs, or
   - import without images, then add photos per product and assign each colour's photo to its variants.
4. Fill in the product data fields (§9, step 2) after the import, or include their columns if the sample CSV offers them.

**Option B: the script `era-import/create_products.py` (Admin REST API)**

- **Token:** it needs an Admin API access token with `write_products`, from a custom app (Settings → Apps and sales channels → Develop apps; Shopify may send you to its Dev Dashboard instead).
  - The owner creates the token and runs, in their own terminal: `SHOPIFY_TOKEN=… python3 era-import/create_products.py`.
  - Never paste the token into chat.
- **Fix these before running it, and test on one product first:**
  - **API version:** `API = "2024-10"` is past Shopify's 12-month support window. Use a current version (see shopify.dev, "API versioning"), or switch to the GraphQL `productSet` mutation.
  - **Stock:** it turns on inventory tracking with overselling denied (`inventory_policy: deny`) but sets **no stock**, so every size would show **Sold out**. Set quantities, or turn tracking off; the owner decides.
  - **Wording:**
    - Titles become "Name Kurti" and the vendor is "ERA Enterprise". The description is generic: "Curated kurti from the ERA Enterprise collection."
    - Switch to the preview's descriptions and the vendor the owner picks.
    - Also set the data fields and tags for fabric family, style and set.
- **How it behaves:** it reads photos from `~/Downloads/era-products/img-NNN.png` and attaches each colour's photo to that colour's variants. It skips titles that already exist, so it is safe to re-run.

## 12. Images

- **Too small:** every product photo is 351×728 px, cut from the catalogue PDF. That's too small for a sharp product page or zoom on modern phones.
  - Ask the owner or supplier for the originals: ideally 1600 px tall or more, with the same tall portrait framing.
  - Until then, use them as they are. Don't upscale them with AI without telling the owner.
- **In Liquid:** use `image_url` with `image_tag`, with widths/srcset, explicit width and height, and lazy loading below the fold.

## 13. Building the theme, step by step

**Base (decided by the owner on 2026-12-13):** the current **Dawn** theme in this repo, styled with **Tailwind CSS v4** (`css/*.css` → `assets/application.css.liquid` via `npm run build`).

- This replaces the earlier plan to start from `kapdu-theme`.
- Dawn supplies the plumbing (cart drawer, product form, customer accounts, password page); the Chundli look and the new sections are built on top, following the skills in `.claude/skills/`.
- Design tokens, sections and build status live in `docs/figma-brief.md`.

**Phase 0: setup, with the owner**

1. The owner signs in: `shopify theme list --store g0avjn-qb.myshopify.com` opens a browser login.
   - Confirm the live theme's ID (192660832544 on 2026-12-06) and its name.
   - If access is still refused, the owner checks in Shopify admin that their account has theme permissions on this store.
2. Pull the live theme into a **new** folder:
   `shopify theme pull --store g0avjn-qb.myshopify.com --theme 192660832544 --path chundli-theme`
   - Compare it with `kapdu-theme/` (`diff -r kapdu-theme chundli-theme`) to see theme-editor changes.
   - Leave `kapdu-theme/` untouched as a backup.
3. Suggest putting `chundli-theme/` under git, so every step can be undone. Commit only with the owner's OK.
4. **If the CLI can't sign in:** copy `kapdu-theme/` to `chundli-theme/`, build there, and deliver a zip to upload in Online Store → Themes → Add theme → Upload zip.

**Phase 1: foundation**

- Rename everything from Kapdu to Chundli.
  - Kapdu text is in: theme name (`theme_info`), header and footer defaults, the newsletter eyebrow, gift card, the main-page eyebrow, and `assets/kapdu.js`.
  - Set version 2.0.0.
- `layout/theme.liquid`:
  - fonts, `chundli.css`, `chundli.js`, favicon, SEO and social meta
  - header and footer **section groups** (`sections/header-group.json`, `footer-group.json`)
  - skip link, cart drawer, toast
- `assets/chundli.css`: the preview CSS. Keep its variable names. Drop rules that only served the hash router.
- `config/settings_schema.json`: groups for Colours (core tokens), Logo, Store details (§10), Social, Announcement. `settings_data.json` holds the kit's values.
- `locales/en.default.json`: every UI string.
- Snippets: `icons`, `logo`, `product-card`, `price` (₹, Indian grouping), `swatch`, `detail` (setting value, or a design-mode placeholder), `breadcrumbs`, `help-nav`.

**Phase 2:** header (nav, mega menu, phone menu, search, bag), footer, menus.
**Phase 3:** home sections (§8.3).
**Phase 4:** collection template (§8.5), search page.
**Phase 5:** product template (§8.6) and recommendations.
**Phase 6:** cart drawer and cart page (restyle kapdu-theme's), 404, password page (wine splash with the pattern), gift card, customer pages.
**Phase 7:** the 10 page templates (§8.7).
**Phase 8:** admin content with the owner (§9, §11).
**Phase 9:** QA (§14). Push as an **unpublished** theme named "Chundli", share the preview link, fix feedback. The owner publishes.

**Commands** (CLI 4.9.4 on this Mac; check flags with `shopify theme <command> --help`):

```bash
shopify theme dev --store g0avjn-qb.myshopify.com --path chundli-theme                 # live local preview, hot reload
shopify theme check --path chundli-theme                                                # lint; fix all errors
shopify theme push --unpublished --store g0avjn-qb.myshopify.com --path chundli-theme   # new unpublished theme (name it Chundli)
shopify theme package --path chundli-theme                                              # zip for manual upload
```

Never use `--live`, `--allow-live` or `--publish` without the owner's explicit OK.

## 14. Quality check before launch

- **Theme check:** `shopify theme check` reports no errors.
- **Visual:** every template in §7 checked at 390×844 and 1440×900, against the preview screenshots.
- **Header and footer:** mega menu, phone menu, sticky header, Esc closes things; footer accordions on phones.
- **Product page:**
  - each colour switches the photo
  - Add is blocked until a size is chosen
  - sold-out sizes are disabled
  - Add updates the drawer and the count
  - Buy it now reaches checkout
- **Collections:** filters with counts, pills, sort, empty state, fabric tabs, breadcrumbs.
- **Forms:** a contact form message reaches the store email; newsletter sign-up creates a subscribed customer; the size guide toggles units.
- **No placeholder or preview text on the live store:** no dashed placeholders, no "Preview only", no "Placeholder picks", no "Store preview built from…", no kit sample contacts.
- **Claims:** no unconfirmed claims (§3). Prices use ₹ with Indian grouping, and "incl. of all taxes" matches the tax settings.
- **Accessibility:**
  - Header, menus, filters and the product form all work by keyboard, with visible focus.
  - Every photo has alt text.
  - No saffron text on light backgrounds.
- **Speed:** a Lighthouse mobile run shows no big problems. Images are sized and lazy-loaded below the fold; fonts are preconnected.
- **Orders:** test orders with COD and the gateway's test mode; check the order emails.
- **SEO:** titles like "Madhu Kurti · Chundli", meta descriptions, the social sharing image.

## 15. Lessons so far

- **CLI access:** the CLI's access to the store can lapse; the owner signs in again. Pull before every push.
- **Screenshots:** plain headless Chrome `--screenshot` can't do phone widths. Use the DevTools protocol (`Emulation.setDeviceMetricsOverride`), `shopify theme dev` with a phone-sized browser, or a real phone.
- **Colour variable names:** the kit uses `--chundli-*` names, while the preview uses short ones (`--wine`, `--paper`). Keep the preview's names.
- **Republishing the preview:** the preview artifact is republished with the claude-artifacts tools: list its files first, then patch only the changed files. Its last version is 1797012000-2086.
- **The Reel:**
  - It re-renders with `node render.mjs` in `chundli-video/source`.
  - This Mac has no ffmpeg; `vidtool.swift` encodes with AVFoundation.
  - Keep it free of prices unless the owner asks.
