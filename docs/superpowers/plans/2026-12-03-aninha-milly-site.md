# Aninha & Milly Confeitaria Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive, zero-dependency patisserie website for Aninha & Milly Confeitaria ("Casa Rosa") with real menu filtering, custom order WhatsApp composer, live open-status indicator, and verified visual presentation.

**Architecture:** Clean static web application with semantic HTML (`index.html`), bespoke CSS design tokens & responsive layouts (`styles.css`), pure testable ES modules for catalog data and business rules (`js/catalog.js`, `js/order.js`), and a thin DOM controller (`js/app.js`). Real Yooga CDN photos pair with locally generated editorial photography in `assets/`.

**Tech Stack:** HTML5, CSS3 (Custom Properties, Grid, Flexbox), Vanilla JavaScript (ES Modules), Node.js built-in test runner (`node --test`).

**Spec:** `docs/superpowers/specs/2026-12-03-aninha-milly-site-design.md`

## Global Constraints
- Brand name: `Aninha & Milly Confeitaria` (`@aninhamillycake`, Casa Rosa).
- Palette tokens verbatim: `#EC3B83`, `#FFF2F7`, `#F7B6D2`, `#4A2318`, `#FFFFFF`, `#6E585B`, `#D62839`.
- Typography: `Fraunces` (display) + `Plus Jakarta Sans` (body/UI).
- Zero `node_modules` / zero runtime dependencies.
- Accessible keyboard navigation, visible focus rings, `prefers-reduced-motion` support, responsive from 360px mobile to 1440px desktop.

## Review Focus
1. Store open/closed status on Monday (closed all day), Sunday 12:00–18:59 (open), Sunday 19:00 (closed), and Tue–Sat boundary times (12:59 closed, 13:00 open) in Bahia time.
2. Custom order message formatting when optional fields (date, notes, customer name) are empty or contain special characters / emojis that must be safely URL-encoded for `wa.me`.
3. Menu filtering when switching categories rapidly or searching with accents/case differences (e.g. `vulcao` matches `Mini Vulcão`, `empadao` matches `Empadão`).
4. Graceful image fallback if any external Yooga CDN image fails to load.
5. Custom order date input rejects past dates visually and formats `YYYY-MM-DD` cleanly into `DD/MM/YYYY` in the Brazilian Portuguese WhatsApp message.

---

### Task 1: Catalog Data & Business Logic (`js/catalog.js`, `js/order.js`)

**Files:**
- Create: `js/catalog.js`
- Create: `js/order.js`
- Test: `tests/order.test.mjs`

**Interfaces:**
- Produces in `js/catalog.js`: `STORE_INFO`, `CATEGORIES`, `MENU_ITEMS`, `SIGNATURE_HIGHLIGHTS`, `DELIVERY_ZONES`, `ORDER_OPTIONS`.
- Produces in `js/order.js`:
  - `formatBRL(value: number): string`
  - `normalizeText(text: string): string`
  - `filterMenuItems(items: Array, category: string, query?: string): Array`
  - `getStoreStatus(date?: Date): { isOpen: boolean, label: string, detail: string }`
  - `formatDateBR(isoDate: string): string`
  - `buildCustomOrderMessage(order: Object): string`
  - `buildWhatsAppUrl(phone: string, message: string): string`

- [ ] **Step 1: Write failing tests in `tests/order.test.mjs`** covering `formatBRL`, accent-insensitive `filterMenuItems`, `getStoreStatus` across Monday/Sunday/Tue-Sat boundaries, `formatDateBR`, `buildCustomOrderMessage` with missing optional fields, and `buildWhatsAppUrl` encoding.
- [ ] **Step 2: Run `node --test tests/order.test.mjs`** and verify it fails because modules do not exist yet.
- [ ] **Step 3: Implement `js/catalog.js` and `js/order.js`** with verified store metadata, Yooga menu items, delivery zones, and pure business functions.
- [ ] **Step 4: Run `node --test tests/order.test.mjs`** and verify all tests pass with 0 failures.

### Task 2: Bespoke Editorial Assets & Visual Stylesheet (`assets/`, `styles.css`)

**Files:**
- Create: `assets/hero-casa-rosa.png`, `assets/festival-fatias.png`, `assets/cesta-comemorativa.png`
- Create: `styles.css`

- [ ] **Step 1: Verify generated editorial photos exist in `assets/`** and match the Casa Rosa palette and aspect ratios.
- [ ] **Step 2: Implement `styles.css`** defining the exact Casa Rosa design tokens, responsive typography scale, header, editorial hero, asymmetric highlights grid, scannable menu layout, interactive order composer, location/schedule band, footer, modal preview, focus-visible styles, and reduced-motion rules.

### Task 3: Semantic HTML & Interactive UI Controller (`index.html`, `js/app.js`)

**Files:**
- Create: `index.html`
- Create: `js/app.js`

**Interfaces:**
- Consumes all exports from `js/catalog.js` and `js/order.js`.

- [ ] **Step 1: Author `index.html`** with semantic landmarks, Google Fonts (`Fraunces` + `Plus Jakarta Sans`), structured meta tags, accessible navigation, hero, signature highlights, interactive menu container, custom order form + live WhatsApp preview, Casa Rosa story & visit section, footer, and product/highlight lightbox modal.
- [ ] **Step 2: Implement `js/app.js`** wiring live store status badge, category filter pills + accent-insensitive search, image error fallback handler, custom order live message preview, WhatsApp link & clipboard copy confirmation, quick-fill buttons from highlights/menu into the order composer, mobile navigation drawer, and lightbox modal (Escape/backdrop close).

### Task 4: Verification (Unit Tests + Live Browser Audit)

- [ ] **Step 1: Run `node --test tests/order.test.mjs`** and confirm 100% pass.
- [ ] **Step 2: Serve workspace locally via a lightweight HTTP server** and inspect in Chrome via the `browser` subagent at desktop (`1440px`) and mobile (`390px`) viewports: verify 0 console errors, 0 broken images, working category filters, working custom order composer preview, and visual polish.
- [ ] **Step 3: Fix any layout, contrast, or asset issue found during browser audit**, then re-verify.
