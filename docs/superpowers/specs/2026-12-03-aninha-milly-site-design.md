# Aninha & Milly Confeitaria ("Casa Rosa") — Design Spec

**Date:** 2026-12-03
**Brand:** Aninha & Milly Confeitaria (`@aninhamillycake`)
**Location:** Av. Getúlio Vargas, 4ª travessa, 05, Centro — Conceição do Jacuípe, BA

## Intent & Goal
Build a modern, warm, responsive website for **Aninha & Milly Confeitaria** that brings the iconic **"Casa Rosa"** storefront experience online. The site complements their active daily delivery channel (**Yooga**) while solving custom cake, gift box, and party inquiries via a guided WhatsApp order composer.

## Goals
- Express the real visual identity observed on `@aninhamillycake` and `delivery.yooga.app/aninhamillycake`.
- Present the real daily menu (Mini Vulcão, Salgados & Sonhos, Kits Congelados, Bebidas) with instant category filtering and direct Yooga ordering.
- Showcase signature Instagram offerings (**Bolos Decorados**, **Festival de Fatias**, **Cestas Comemorativas**) with custom editorial photography.
- Provide an interactive **Montador de Encomenda** (custom order composer) that generates a clean, ready-to-send WhatsApp message and supports one-click copy.
- Display real-time open/closed status (Bahia timezone `America/Bahia`), store hours, delivery neighborhood fees, and address.

## Non-Goals
- No custom backend, database, or payment gateway (daily delivery checkout stays on Yooga; custom orders route to WhatsApp).
- No heavy frontend framework or build toolchain (`node_modules`) where vanilla HTML/CSS/ES modules deliver instant load and zero maintenance overhead.

## Visual System ("Casa Rosa")
- **Palette:**
  - `--rosa-casa`: `#EC3B83` (primary brand berry pink)
  - `--rosa-blush`: `#FFF2F7` (Casa Rosa soft blush surface)
  - `--rosa-cetim`: `#F7B6D2` (satin ribbon borders & subtle accents)
  - `--cacau`: `#4A2318` (rich cocoa headings & high-contrast ink)
  - `--chantilly`: `#FFFFFF` (clean card & negative-space surface)
  - `--taupe`: `#6E585B` (secondary copy from logo subtitle)
  - `--morango`: `#D62839` (fresh strawberry seasonal/status accent)
- **Typography:** `Fraunces` (expressive patisserie display serif) + `Plus Jakarta Sans` (clean humanist UI & body sans).
- **Copy Rules:** Conversational Brazilian Portuguese, sentence case, active CTAs, no ALL-CAPS decorative eyebrows, no arrow symbols (`→`) appended to buttons, authentic slogan *"O sabor que abraça, o carinho que fica!"*.

## Approach Picked
- **Option 1 (Vitrine + Cardápio Filtrável + Orçamento de Encomendas)** built as zero-dependency static **HTML5 + CSS3 + ES Modules** with Node built-in `node --test` unit tests for all pure business logic.
- *Alternatives considered:* (2) Full site-owned cart duplicating Yooga inventory; (3) Minimal static portfolio without interactive menu filtering or custom order composer. Option 1 avoids duplicating Yooga operations while directly solving custom orders.

## Store Data (Verified)
- **Hours:** Ter–Sáb `13:00–19:00`, Dom `12:00–19:00`, Seg `Fechado` (`America/Bahia`, UTC-3).
- **Yooga Delivery URL:** `https://delivery.yooga.app/aninhamillycake`
- **Instagram URL:** `https://www.instagram.com/aninhamillycake/`
- **WhatsApp:** `5575981045406` (`(75) 98104-5406`)
- **Delivery Fees:** Centro `R$ 6,00`, Beco da Carniça `R$ 6,00`, 7 de Setembro `R$ 7,00`, Caiçara `R$ 7,00`, Guedes `R$ 7,00`, Outros bairros `R$ 7,00` (Retirada na loja: Grátis, ~30 min).
