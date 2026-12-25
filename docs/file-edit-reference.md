# File Edit Reference

Quick lookup: before editing/searching for any file, check its status and description here first. Full-repo snapshot, taken 2026-12-13 (Chundli on Dawn + Tailwind v4).

## ⚠️ Maintenance rule — keep this file current

**Whenever a new file is created anywhere in this repo (new section, new snippet, new asset, new template), add one line for it to this file in the same edit session — same format, same section of this doc.** Whenever an existing file's purpose changes significantly (rebuilt from scratch, repurposed), update its description line too. Don't let this file go stale — it exists so future edits/searches don't need to re-read every file from scratch.

## Legend

- 🟢 **EDITABLE** — project's own file, safe to edit freely.
- 🟡 **EDIT WITH CAUTION** — editable, but a specific rule applies (append-only, merchant data risk, range-setting limits, etc.) — read the note before touching.
- 🔴 **DAWN ORIGINAL — DO NOT EDIT** — never modify. If it needs new behavior, extend via a `custom-*` file/setting instead.

---

## sections/ — 🟢 EDITABLE (project-authored)

| File                              | What it renders                                                                                                                                                                                                                                                                                                                                     |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `custom-featured-products.liquid` | 2026-12-14. "Featured kurtis": section head ("View all N →"), product grid 2→3 (720)→4 (1060) from a collection, centred "View all N styles" button; N = live product count. Cards via `card-product` + `chundli_card: true`; optional Dawn quick add. Styles `.chundli-grid`, `.chundli-card*`, `.chundli-featured__more` in `css/components.css`. |
| `custom-newsletter.liquid`        | 2026-12-14. Wine sign-up band: brand pattern (hidden <760px), eyebrow, heading + saffron italic, text, Shopify customer form (`newsletter` tag), inline success/error line after reload. No JS. Styles `.chundli-signup*` in `css/utilities.css`.                                                                                                   |
| `custom-page-banner.liquid`       | 2026-12-14. Shared banner for the 10 help/about pages: breadcrumb (Home / group / page), group eyebrow, H1 + italic word (defaults to the page title), lede, phone/tablet help chips. Styles `.chundli-pbanner*`, `.chundli-crumb*` in `css/layout.css`.                                                                                            |
| `custom-contact.liquid`           | 2026-12-14. Contact Us body: help side menu, 3 contact cards (Store details), Shopify contact form (name, email, phone, order number, topic, message), Quick answers (blocks), Business details, Grievance officer. Styles `.chundli-doclay*` (`css/layout.css`), `.chundli-contact*` (`css/utilities.css`).                                        |
| `custom-faq.liquid`               | 2026-12-20. FAQs body: help side menu, filter chips (`<faq-filter>` in `assets/custom.js`), "Question group" + "Question" blocks (flat; a question joins the group above it) as `<details>` rows, `[token]` store details in answers, in-column contact band. Template `page.faqs.json`. Styles `.chundli-faq*` (`css/utilities.css`).              |
| `custom-story-intro.liquid`       | 2026-12-14. Our Story intro: heading + italic part, richtext, button, 2 portrait photos (second offset 44px). Styles `.chundli-story*`.                                                                                                                                                                                                             |
| `custom-values.liquid`            | 2026-12-14. Value cards (block per card, auto-fit grid). Styles `.chundli-values*`.                                                                                                                                                                                                                                                                 |
| `custom-page-content.liquid`      | 2026-12-14. Heading + the Shopify page's own content; editor-only placeholder when empty. Styles `.chundli-pcontent*`.                                                                                                                                                                                                                              |
| `custom-cta-band.liquid`          | 2026-12-14. Rounded wine CTA box: heading + saffron italic, text, saffron + ivory-outline buttons. Styles `.chundli-cta*`.                                                                                                                                                                                                                          |
| `custom-hero.liquid`              | 2026-12-14. Homepage hero: wine band with the brand pattern, eyebrow, two-line H1, text, two buttons, up to 3 product "plate" blocks (live name + price, optional image/label override). CSS-only load/float animation. Styles `.chundli-hero*`, `.chundli-plate*` in `css/utilities.css`.                                                          |
| `custom-marquee.liquid`           | 2026-12-14. Saffron band of scrolling serif phrases (one block per phrase), list rendered twice for a seamless loop (copy `aria-hidden`). Speed + pause-on-hover settings. Styles `.chundli-marquee*`.                                                                                                                                              |
| `custom-fabric-tiles.liquid`      | 2026-12-14. "Shop by fabric": section head + up to 4 collection tiles; "N styles · from ₹X" computed live from each collection. Styles `.chundli-sec-head` (`css/components.css`), `.chundli-tiles`, `.chundli-tile*`.                                                                                                                              |

## sections/ — 🔴 DAWN ORIGINAL — DO NOT EDIT

Standard Dawn theme sections — extend via a new `custom-*` file instead of touching these. List them out once the theme is scaffolded (`announcement-bar.liquid`, `header.liquid`, `footer.liquid`, `main-product.liquid`, etc.).

**Exception (2026-12-15, owner decision): the header and footer are Dawn's own files, redesigned in place** — no `custom-header`/`custom-footer`. Edited: `sections/header.liquid` (Bag `data-label`, `show_counts`, phone-menu settings, "Menu image card" blocks), `sections/footer.liquid` (menu columns as `<details>` accordions in `<footer-accordions>`, brand-block contact list, one-row bottom bar, `payment_label` / `copyright_note` / `show_powered_by`), `snippets/header-mega-menu.liquid` (counts + image cards), `snippets/header-drawer.liquid` (counts, 2 extra menus, Get in touch), `snippets/header-search.liquid` ("Search" label). Styles: `css/layout.css` (Header / Footer). JS: Dawn's, plus `<footer-accordions>` in `assets/custom.js`. The header logo comes from the admin (Theme settings → Logo). In the footer, the admin brand image is used if one is set; otherwise `snippets/logo.liquid` (project-authored, the inline SVG lock-up in `currentColor`) renders Ivory on Wine at 40px (2026-12-14).

**Exception (2026-12-25, owner decision): the product page is Dawn's own `main-product.liquid` and `related-products.liquid`, upgraded in place.** Also edited for it: `snippets/product-variant-picker.liquid`, `product-variant-options.liquid`, `buy-buttons.liquid`, `price.liquid` (`short_money`). Styles: `.chundli-pdp*`, `.chundli-choice*`, `.chundli-assure*`, `.chundli-specs` in `css/utilities.css`; script: `<product-choice>` in `assets/custom.js`. `header.liquid` also gained `show_account`.

🟡 **Dawn sections with the team schema trio added (carve-out):** `announcement-bar.liquid` — 2026-12-14: `padding_*` + `custom_class` settings, color scheme default `scheme-3`; markup otherwise Dawn's. Styling in `css/utilities.css`.

🟡 **EDIT WITH CAUTION** — `header-group.json`, `footer-group.json`: real saved merchant customizer data, not source code. Don't hand-edit content; check saved range-setting values before changing schema min/max/step.

## snippets/ — 🟢 EDITABLE (project-authored)

| File                           | What it renders                                                                                                                                                                                                                                                           |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `custom-card-chundli.liquid`   | 2026-12-14. The Chundli product card (3:4 photo, hover to next colour, "N colours" badge, name/price row, fabric + colour dots from `custom.fabric` / `custom.swatches`, optional Dawn quick add). Only rendered through `card-product.liquid` with `chundli_card: true`. |
| `custom-help-nav.liquid`       | 2026-12-14. Help/about menu from Theme settings → Help pages (`help_support_menu`, `help_about_menu`): `side` (sticky side menu, ≥1000px) or `chips` (scrolling row, <1000px); current page `aria-current`.                                                               |
| `custom-faq-question.liquid`   | 2026-12-20. One FAQ question `<details>` row for `custom-faq`; replaces `[token]` store-detail tokens in the answer via `store-detail`.                                                                                                                                   |
| `custom-fallback-links.liquid` | 2026-12-25. "Title\|URL" links for the `shop`, `support` or `about` group when its Shopify menu is missing or empty; lists only pages and collections that exist. Used by `custom-help-nav` and `sections/footer.liquid` (block setting `fallback_links`).                |
| `icons.liquid`                 | One line icon from the preview set by `name` (mail, whatsapp, instagram, clock, search, menu, caret, truck, return); always `aria-hidden`.                                                                                                                                |
| `store-detail.liquid`          | One store detail from Theme settings → Store details; dashed placeholder in the theme editor when empty, nothing on the live store.                                                                                                                                       |

## snippets/ — 🔴 DAWN ORIGINAL — DO NOT EDIT

🟡 **Documented exception:** `card-product.liquid` — 2026-12-14: one `{% doc %}` param (`chundli_card`) and an `if chundli_card` → `render 'custom-card-chundli'` / `else` wrapper around Dawn's untouched card, both marked `Chundli: card-layout hook`. No other edits.

List Dawn's stock snippets here once identified for this project (`card-product.liquid`, `facets.liquid`, `price.liquid`, etc.) — reuse via `render`, don't rebuild.

## assets/

🟢 **EDITABLE**:

- `chundli-pattern.svg` — 2026-12-14, the brand pattern (copied from `chundli-website/…/Website-Banner-Background-1920x800.svg`), used as the hero background.
- `chundli-pattern.svg` is also used by the sign-up band.
- `custom.js` — created 2026-12-13, loaded in `theme.liquid`. The ONE shared file for all team-authored JS (sliders, accordions, popups, cart interactions for every `custom-*` section). Never create per-section JS files.

🟡 **EDIT WITH CAUTION**:

- `application.css.liquid` — BUILD OUTPUT (Tailwind-compiled from `css/application.css`). Never hand-edit; edit the source and let the watcher regenerate this.

🟡 **Documented exception:** `base.css` (Dawn) — its heading (`h1`–`h6`, `.h0`–`.h5`), `blockquote` and `.caption` rules are commented out (not deleted), marked `Chundli: Dawn typography commented out`, per tailwind-css skill §1.4/§1.8. Typography now lives in `css/base.css`. No other edits to this file.

🔴 **DAWN ORIGINAL — DO NOT EDIT** — all Dawn component JS (`cart.js`, `global.js`, `product-form.js`, `facets.js`, `predictive-search.js`, `theme-editor.js`, `media-gallery.js`, `product-modal.js`, `quick-order-list.js`, `search-form.js`, `share.js`, etc.), all Dawn component/section CSS (`component-*.css`, `section-*.css`), all Dawn icon SVGs, and other stock assets.

## css/ — 🟢 EDITABLE (project's own Tailwind v4 source)

| File              | What it contains                                                                                                                                                                                                                          |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `application.css` | Entry point: Tailwind import, every Chundli token in `@theme` (colours, fonts, tracking, radii, shadows, breakpoints, animations), `text-*`/`rounded-*` px utilities, then the imports below. Compiles to `assets/application.css.liquid` |
| `base.css`        | Body, `h1`–`h6`/`.h0`–`.h6`, `p`, `a`, `img`; `.ctm-title` + `title-*` and `.content` + `content-*` wrappers; `.page-width` 18px gutter; focus ring; reduced motion                                                                       |
| `components.css`  | `.ctm-button` + `btn-wine`/`btn-saffron`/`btn-ghost`/`btn-ghost-light`/`btn-shine`, `.eyebrow`, `.link-more`, `.ctm-field`, `.detail-fill`                                                                                                |
| `layout.css`      | Header, footer, nav (empty until those sections are built)                                                                                                                                                                                |
| `utilities.css`   | Helpers + Dawn default-section overrides (announcement bar)                                                                                                                                                                               |

Tailwind watcher (`npm run build`) must be running for changes here to reach the compiled output.

## layout/

🟡 **EDIT WITH CAUTION**:

- `theme.liquid` — Dawn's original layout shell (`<head>`, global scripts, font preloads). 2026-12-13: theme-color `#4A1526`; Google Fonts (Instrument Serif, Geist) with preconnect; `custom.js` script tag, after `application.css`. Sitewide performance concerns (preload/preconnect/font-display, new global tags) are legitimately edited here per the performance skill — don't restructure Dawn's existing logic, only add/adjust head-level tags and global hooks.
- `password.liquid` — Dawn's password-page layout, same caution as above.

## config/

🟡 **EDIT WITH CAUTION**:

- `settings_schema.json` — theme-wide settings (colors, typography, layout). Adding a new setting is fine; changing/removing an existing one risks breaking a merchant's saved value — review existing client settings first.
- `settings_data.json` — real live merchant configuration. Never commit client-specific live data. 2026-12-13: `current` turned from the "Dawn" preset name into an object holding the 5 Chundli colour schemes (Paper, Ivory, Wine, Saffron, Blush) and `page_width: 1240`.
- `settings_schema.json` 2026-12-13: `page_width` range step 100 → 10 (so 1240 is valid).

## templates/

🟡 **EDIT WITH CAUTION** — all `*.json` templates (`index.json` = homepage section order, every `page.*.json`, `customers/*.json`, `product.json`, `collection.json`, `cart.json`, `search.json`, `blog.json`, `article.json`, `list-collections.json`, `404.json`, `password.json`) are merchant-authored page layouts/content. Reordering/adding a section reference in `"order"` is fine; never hand-write block content/settings values into these (merchant adds blocks via customizer).

🔴 **DAWN ORIGINAL — DO NOT EDIT** — `gift_card.liquid` (Dawn's stock gift card template).

## locales/

🟡 **EDIT WITH CAUTION** — `en.default.json` / `en.default.schema.json`: append new translation keys whenever a section adds a new `{{ 'key' | t }}` string (required for every user-facing string). Never delete/rename an existing Dawn key.

🔴 **DAWN ORIGINAL — DO NOT EDIT** — every other locale file, unless the project is multi-locale.

## docs/ — 🟢 EDITABLE (project documentation)

| File                          | What it contains                                                                            |
| ----------------------------- | ------------------------------------------------------------------------------------------- |
| `figma-brief.md`              | Section-by-section implementation brief derived from Figma (Phase 2 of the build workflow)  |
| `tailwind-cheatsheet.md`      | Token and class lookup for this project (colours, fonts, breakpoints, typography, wrappers) |
| `site-speed-optimizations.md` | Log of performance changes made, what was checked-and-skipped, and why                      |
| `file-edit-reference.md`      | This file — repo-wide edit-safety map + one-line description per file                       |

---

## Quick decision rule

1. Filename starts with `custom-` (or is one of the named project-authored exceptions above) → 🟢 edit freely.
2. It's `css/*.css`, `assets/custom.js`, or a `docs/*.md` → 🟢 edit freely.
3. It's a settings/template JSON, `theme.liquid`, or a locale default file → 🟡 edit is allowed but read the specific caution note first.
4. Anything else under `sections/`, `snippets/`, or `assets/` → 🔴 it's Dawn's original — don't touch it. Build the new behavior as a `custom-*` file instead.
5. **New file created?** Add its row to the matching table/list in this doc before ending the task.
