# PATRON Design System
**South African Premium Streetwear — v1.0.0**

Inspired by **Cozziano**, **Balatron Studio**, and **Big Boss / El Patron** — three SA brands that share a common DNA: locally made, community-rooted, and unapologetically bold.

---

## 1. Brand Philosophy

These three brands share a unified spirit even with distinct identities:

- **Cozziano** — Premium luxury positioning. Logo-centric, refined. Embroidered caps and accessories that sit at the intersection of active lifestyle and street culture.
- **Balatron Studio** — "African-based luxury design house." Founded 2022. Philosophy: *self-expression is a kind of art.* Underground culture, experimental proportions, bold graphics, stone-washed fabrics.
- **Big Boss / El Patron** — Urban authority. Boss energy. Graphic storytelling through apparel (Art of War, El Patron motifs). Full-spectrum from graphic tees to tracksuits to denim sets.

**Synthesis:** The PATRON design system speaks in a single voice — raw, premium, South African. It trusts the product, avoids filler, and never explains itself twice.

---

## 2. Color Palette

### Core Neutrals

| Name | Token | Hex | Usage |
|------|-------|-----|-------|
| Black | `--color-black` | `#080808` | Deepest surface, text on light backgrounds |
| Void | `--color-void` | `#111110` | Page background (primary dark surface) |
| Charcoal | `--color-charcoal` | `#1C1C1A` | Secondary surface, cards |
| Graphite | `--color-graphite` | `#2C2C2A` | Tertiary surface, hover states |
| Stone | `--color-stone` | `#6B6560` | Faint text, disabled states |
| Ash | `--color-ash` | `#9A948E` | Muted text, secondary labels |
| Sand | `--color-sand` | `#C4B49A` | Warm neutral accent, earth tones |
| Cream | `--color-cream` | `#F2EDE4` | Secondary text on dark, warm white |
| White | `--color-white` | `#FAFAF8` | Primary text on dark surfaces |

### Accent Colors

| Name | Token | Hex | Usage |
|------|-------|-----|-------|
| Fire | `--color-fire` | `#D4472A` | Primary CTA, interactive highlights, labels |
| Fire Dim | `--color-fire-dim` | `#9A3420` | Hover state for Fire |
| Gold | `--color-gold` | `#C9A96E` | Premium/luxury tier, gold accents |
| Gold Dim | `--color-gold-dim` | `#8A7240` | Gradient start for gold buttons |

### Semantic Tokens

```css
--bg-primary:    var(--color-void);
--bg-secondary:  var(--color-charcoal);
--bg-tertiary:   var(--color-graphite);
--text-primary:  var(--color-white);
--text-secondary:var(--color-cream);
--text-muted:    var(--color-ash);
--text-faint:    var(--color-stone);
--border:        rgba(255,255,255,0.08);
--border-strong: rgba(255,255,255,0.18);
```

### Color Rules
- **Never** use pure white `#FFFFFF` — always use `--color-cream` or `--color-white` (`#FAFAF8`).
- Fire is the primary action color. Use it on CTAs, active states, error indicators, and section labels. Not decorative filler.
- Gold signals **premium** or **limited** — use sparingly. One gold element per view maximum.
- Maintain a dominant dark palette. Light surfaces are not part of this system by default.

---

## 3. Typography

### Font Stack

| Role | Family | Weights |
|------|--------|---------|
| Display / Headlines | Big Shoulders Display | 700, 800, 900 |
| Body / Prose | Outfit | 300, 400, 500, 600 |
| Labels / Mono / Code | DM Mono | 400, 500 |

```css
--font-display: 'Big Shoulders Display', sans-serif;
--font-body:    'Outfit', sans-serif;
--font-mono:    'DM Mono', monospace;
```

Google Fonts import:
```html
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=DM+Mono:wght@400;500&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet">
```

### Type Scale

| Role | Size | Weight | Line Height | Letter Spacing | Transform |
|------|------|--------|-------------|----------------|-----------|
| Display 1 (Hero) | clamp(5rem, 13vw, 13rem) | 900 | 0.85 | -0.02em | uppercase |
| Display 2 (Section) | clamp(3rem, 6vw, 5.5rem) | 900 | 0.90 | -0.01em | uppercase |
| Display 3 (Feature) | clamp(2rem, 4vw, 3.25rem) | 800 | 1.00 | 0 | uppercase |
| Heading 1 | 2.25rem / 36px | 800 | 1.10 | 0 | uppercase |
| Heading 2 | 1.875rem / 30px | 700 | 1.15 | 0 | uppercase |
| Body Large | 1.125rem / 18px | 400 | 1.70 | 0 | — |
| Body | 1rem / 16px | 400 | 1.65 | 0 | — |
| Label / Overline | 0.75rem / 12px | 500 | — | 0.2em | uppercase |
| Price | 1.5rem / 24px | 900 | — | -0.02em | — |

### Typography Rules
- All headlines use **Big Shoulders Display** in **uppercase**. No exceptions.
- Body copy uses **Outfit** at regular weight. Do not bold body text — use a smaller display heading instead.
- Labels, category names, prices, and UI metadata use **DM Mono** in uppercase with generous letter-spacing (0.15–0.2em).
- The "ghost" headline effect (outlined, no fill) is reserved for the largest display size only, used as a secondary layer. CSS: `color: transparent; -webkit-text-stroke: 1px rgba(255,255,255,0.2);`

---

## 4. Spacing

All spacing derives from a **4px base unit** (0.25rem).

| Token | Value | Pixels |
|-------|-------|--------|
| `--sp-1` | 0.25rem | 4px |
| `--sp-2` | 0.5rem | 8px |
| `--sp-3` | 0.75rem | 12px |
| `--sp-4` | 1rem | 16px |
| `--sp-5` | 1.25rem | 20px |
| `--sp-6` | 1.5rem | 24px |
| `--sp-8` | 2rem | 32px |
| `--sp-10` | 2.5rem | 40px |
| `--sp-12` | 3rem | 48px |
| `--sp-16` | 4rem | 64px |
| `--sp-20` | 5rem | 80px |
| `--sp-24` | 6rem | 96px |
| `--sp-32` | 8rem | 128px |

**Section vertical rhythm:** `padding: var(--sp-24) 0` — generous breathing room between major sections.

---

## 5. Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--r-sm` | 2px | Buttons, tight components |
| `--r-md` | 4px | Inputs, icon buttons, small cards |
| `--r-lg` | 8px | Standard component radius |
| `--r-xl` | 16px | Large cards, demo containers |
| `--r-full` | 9999px | Pills, badges |

---

## 6. Components

### Buttons

Four variant types:

| Variant | Background | Text | Use for |
|---------|------------|------|---------|
| Primary | `--color-fire` | White | Primary CTA — Shop, Add to Cart |
| Secondary | `--color-charcoal` + border | White | Secondary actions |
| Ghost | Transparent + border | White | Tertiary / outline actions |
| Premium | Gold gradient | Black | Limited drops, premium tier |

Size modifiers: `.btn-sm`, `.btn-lg`, `.btn-xl`

Rules:
- All button text is **uppercase** using **Big Shoulders Display 800wt**
- Default border-radius is `--r-sm` (2px) — intentionally sharp and industrial
- Hover state always includes `translateY(-2px)` lift + shadow for Primary and Premium
- Never stack two Primary buttons side by side — pair Primary with Ghost

### Badges

| Variant | Class | Use |
|---------|-------|-----|
| Default | `.badge-default` | Category labels |
| Fire | `.badge-fire` | New Drop, Sale, Featured |
| Gold | `.badge-gold` | Premium, Limited |
| Outline | `.badge-outline` | Neutral states |
| Sold | `.badge-sold` | Out of stock (strikethrough) |

Tags (`.tag`) are used for navigational category filters — lower contrast than badges.

### Product Cards

States to implement for every product card:
1. **Default** — visible image, category, name, price, cart icon
2. **New** — Fire badge top-left
3. **Premium** — Gold badge top-left
4. **Sale** — Fire-colored price + strikethrough original price
5. **Sold Out** — 50% image opacity, no overlay, "Notify Me" ghost button

The Quick Add button appears via overlay on card hover (`opacity: 0 → 1`). The overlay itself is a bottom gradient (`rgba(0,0,0,0.65)`).

### Form Inputs

Three states:
- **Default:** `border: 1px solid --border-strong`
- **Focus:** `border-color: --color-fire` + `box-shadow: 0 0 0 3px rgba(212,71,42,0.12)`
- **Error:** `border-color: --color-fire` — no box shadow
- **Success:** `border-color: #4CAF50`

Labels use DM Mono uppercase. Error/hint text sits below the input in DM Mono 10px.

### Navigation

Standard store nav includes:
1. **Announcement bar** — `background: --color-fire`, DM Mono uppercase, 11px
2. **Main nav** — black background, centered brand name in Big Shoulders Display, DM Mono links
3. **Active link** — color: `--color-fire`
4. **Cart indicator** — circular pill with `--color-fire` background + count

---

## 7. Layout Patterns

### Grid System

All grids use CSS Grid. No fixed-column Bootstrap-style grids.

| Pattern | CSS | Use case |
|---------|-----|----------|
| Split 50/50 | `grid-template-columns: 1fr 1fr` | Editorial, campaign hero |
| Thirds | `grid-template-columns: 1fr 1fr 1fr` | Product grids |
| Quarters | `grid-template-columns: repeat(4, 1fr)` | Dense product grids |
| Feature 3:2 | `grid-template-columns: 1.55fr 1fr` | Hero + stacked products |

**Container:** max-width `1160px`, centered, `padding: 0 var(--sp-6)`

### Hero Pattern

Hero sections always include:
- Eyebrow label (DM Mono, Fire color, with `::before` line element)
- Large Display 1 headline in uppercase (often with a ghost/outlined secondary word)
- Background radial gradient using Fire color at ~9% opacity
- Subtle grid of 72×72px lines at 1.8% opacity
- Ghost text watermark in background (200px+ opacity ~2.5%)

---

## 8. Motion

| Token | Value | Use |
|-------|-------|-----|
| `--ease-fast` | 120ms ease | Hover states, micro-interactions |
| `--ease-base` | 220ms ease | Card transitions, overlays |
| `--ease-slow` | 400ms ease | Drawers, modals, page reveals |
| `--ease-spring` | 300ms cubic-bezier(0.34,1.56,0.64,1) | Playful bounce — use sparingly |

**Page load animation:** Stagger entry animations across hero elements using `animation-delay`:
- Eyebrow: 0.1s delay, slide from left
- Headline: 0.2s delay, fade up
- Body/footer: 0.38s delay, fade up

Never animate more than 3–4 elements in sequence. Restraint is the rule.

---

## 9. Brand Voice & Copywriting

### Personality

| Trait | Description |
|-------|-------------|
| **Bold** | Short, declarative statements. No hedging. |
| **Local** | Speak from South Africa. Reference the culture, not the country as a backdrop. |
| **Premium** | Confident, never boastful. Let the quality speak. |
| **Minimal** | Remove every unnecessary word. One idea per line. |

### Headline Formula

Good headlines in this system follow a pattern:
- **Verb + Noun** — *Redefine The Future. Wear What You Believe.*
- **Product + Identity** — *El Patron. Pieces For The Urban.*
- **Action + Outcome** — *Shop Today. Shipped Nationwide.*

### Write Like This

- "Redefine The Future, TODAY."
- "Get your inspiration — pieces designed for the urban."
- "Self-expression is a kind of art."
- "Premium. Local. Unapologetic."
- "Art of War. W'26 Collection. Drop Now."

### Not Like This

- "Check out our amazing new range of clothing items."
- "We have a variety of options for your fashion needs."
- "Quality products at affordable prices for everyone!"

### Pricing Copy

Always display prices in the format `R 1,499.00` (space after R, comma thousands separator).
Free shipping threshold: `Free shipping on all orders over R4,500`.

---

## 10. Texture & Atmosphere

### Grain Overlay

Apply a subtle SVG noise grain across the entire page using a fixed `::after` pseudo-element. Opacity: `0.022`. This gives depth and avoids the flat, sterile look of pure CSS backgrounds.

```css
body::after {
  content: '';
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9999;
  background-image: url("data:image/svg+xml,...fractalNoise...");
  opacity: 0.022;
}
```

### Background Radial Gradients

Hero and feature sections use layered radial gradients:
```css
background:
  radial-gradient(ellipse 80% 60% at 65% 25%, rgba(212,71,42,0.09) 0%, transparent 60%),
  radial-gradient(ellipse 50% 70% at 15% 85%, rgba(201,169,110,0.06) 0%, transparent 55%),
  var(--color-void);
```

### Grid Lines

Structural grid lines for hero/landing sections:
```css
background-image:
  linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
  linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px);
background-size: 72px 72px;
```

---

## 11. Scrollbar & Selection

Maintain brand consistency in browser chrome:

```css
/* Scrollbar */
::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: var(--color-void); }
::-webkit-scrollbar-thumb { background: var(--color-graphite); border-radius: 3px; }

/* Selection */
::selection {
  background: rgba(212, 71, 42, 0.3);
  color: var(--text-primary);
}
```

---

## 12. Imagery Guidelines

Based on the three source brands:

- **Photography style:** High-contrast, natural light or studio black. Avoid bright, overexposed lifestyle shots.
- **Model styling:** Urban, authentic, SA street culture. Not polished catalogue poses.
- **Product shots:** Clean square crops, consistent backgrounds (white or black), hover to reveal alternate angle.
- **Aspect ratio:** `1:1` for product cards, `16:9` or `3:2` for editorial/hero images.
- **Colour treatment:** Allow images to breathe — no heavy filters. Stone-wash textures and raw denim photograph naturally within this palette.

---

*PATRON Design System — v1.0.0 — 2026*
*Inspired by: Cozziano · Balatron Studio · Big Boss (El Patron)*
