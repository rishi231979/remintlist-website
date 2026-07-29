# Remintlist Design System

This document is the source of truth for the visual language of the Remintlist
marketing site. It translates the brand mark — a hand-illustrated mint/leaf
icon in fresh greens set on a warm amber circle, paired with a dark green
serif wordmark on a warm cream background — into reusable design tokens.

The tokens documented here are implemented as CSS custom properties in
[`src/app/globals.css`](src/app/globals.css) and mirrored into
[`tailwind.config.ts`](tailwind.config.ts) as theme extensions, so every value
below is available as a Tailwind utility (e.g. `bg-cream`, `text-green-deep`,
`bg-amber`).

## 1. Color Palette

The palette is warm and organic rather than clinical. Cream stands in for
white, forest green stands in for near-black, and amber is the single warm
accent that echoes the circle behind the leaf mark.

| Token | Hex | Tailwind class | Usage |
|---|---|---|---|
| `--background` | `#FAF6EC` | `bg-cream` | Primary page background (warm paper tone, never pure white) |
| `--background-alt` | `#F3EBDA` | `bg-cream-alt` | Section alternation, card backgrounds, subtle contrast blocks |
| `--foreground` | `#1B2B1E` | `text-foreground` | Default body/heading text — a near-black deep forest green, not true black |
| `--green-deep` | `#20351F` | `text-green-deep` / `bg-green-deep` | Wordmark, headline text, primary buttons |
| `--green-mid` | `#4C7A4A` | `text-green-mid` / `bg-green-mid` | Secondary text, icons, mid-value UI accents |
| `--green-light` | `#8FBF7F` | `text-green-light` / `bg-green-light` | Illustration highlights, decorative accents, subtle backgrounds |
| `--amber` | `#E3A038` | `bg-amber` / `border-amber` | Secondary accent — CTA/badge backgrounds, borders, the "circle" accent color. **Do not use as text color on cream/cream-alt** — only ~2.1:1 contrast there, well under WCAG AA. Fine as text on `--green-deep` (Footer), ~5.9:1. |
| `--amber-text` | `#8F580C` | `text-amber-text` | Darker amber for TEXT on cream/cream-alt — eyebrow labels, active states, error text. ~4.9–5.5:1 contrast, passes WCAG AA. |
| `--amber-soft` | `#F3D9A4` | `bg-amber-soft` | Amber tints — badges, soft highlight backgrounds, hover states |
| `--border` | `#DCD3BC` | `border-border` | Hairline borders, dividers, input outlines |
| `--muted` | `#746E5B` | `text-muted` | Captions, helper text, de-emphasized copy. ~4.7:1 contrast against `--background` (passes WCAG AA; the original `#7A7461` measured ~4.3:1, just under). |

Guidelines:

- Cream (`--background`) is the default canvas everywhere. `--background-alt`
  is used to gently separate sections without resorting to hard lines.
- `--foreground` (deep forest green) is used the way near-black is used in a
  typical system — default text color, high-contrast headings — but it should
  always read warm, never cold/blue-black.
- Amber is a *secondary* accent, used deliberately (primary CTA, key
  highlights, small decorative details) — not as a dominant color.
- Green tones scale from deep (text, buttons) → mid (secondary UI) → light
  (illustration/decorative), mirroring how the leaf mark itself uses multiple
  greens.

## 2. Typography

Two type families, matching the logo's pairing of confident serif lettering
with clean supporting text:

- **Display / serif — [Fraunces](https://fonts.google.com/specimen/Fraunces)**
  Loaded via `next/font/google`. Used for the wordmark, hero headlines,
  section titles, and any moment the brand's vintage-confident character
  should show through. Fraunces supports optical sizing and a soft italic,
  which suits the hand-illustrated brand feel.
- **Body / UI — [Inter](https://fonts.google.com/specimen/Inter)**
  Loaded via `next/font/google`. Used for paragraph copy, navigation, form
  fields, buttons, and all functional UI text.

Both are exposed as CSS variables (`--font-display`, `--font-sans`) from
`src/app/layout.tsx` and wired into Tailwind as `font-display` / `font-sans`.

### Type scale

| Token | Size / Line-height | Tailwind class | Typical use |
|---|---|---|---|
| `display-xl` | 4.5rem / 1.05 | `text-display-xl` | Hero headline (desktop) |
| `display-lg` | 3.5rem / 1.08 | `text-display-lg` | Section hero / page title |
| `display-md` | 2.75rem / 1.1 | `text-display-md` | Large section headings |
| `display-sm` | 2.125rem / 1.15 | `text-display-sm` | Sub-section headings |
| `heading-lg` | 1.625rem / 1.25 | `text-heading-lg` | Card / feature titles |
| `heading-md` | 1.25rem / 1.35 | `text-heading-md` | Small headings, pull quotes |
| `body-lg` | 1.125rem / 1.6 | `text-body-lg` | Intro paragraphs, lede text |
| `body-md` | 1rem / 1.6 | `text-body-md` | Default paragraph copy |
| `body-sm` | 0.875rem / 1.5 | `text-body-sm` | Captions, labels, helper text |
| `body-xs` | 0.75rem / 1.4 | `text-body-xs` | Fine print, legal text |

All `display-*` and `heading-*` sizes default to `font-display`; all `body-*`
sizes default to `font-sans`.

## 3. Spacing & Grid

- **Base unit:** 8px. All spacing tokens are multiples of 8px
  (Tailwind's default `4px` scale still works for fine adjustments, but
  section/layout rhythm should stick to 8px multiples).
- **Container max-widths:**
  - `container-sm`: 640px (forms, narrow content)
  - `container-md`: 960px (article/body content)
  - `container-lg`: 1140px (standard page content)
  - `container-xl`: 1320px (wide hero/full sections)
- **Section padding:** generous vertical rhythm —
  `section-y-sm` (64px), `section-y-md` (96px), `section-y-lg` (128px) —
  applied as `py-section-y-sm/md/lg`. Sections should feel unhurried, never
  cramped.

## 4. Border Radius

Rounder and more organic than a typical SaaS product, echoing the
hand-illustrated leaf mark:

| Token | Value | Tailwind class | Usage |
|---|---|---|---|
| `radius-sm` | 8px | `rounded-sm` (override) | Inputs, small chips |
| `radius-md` | 16px | `rounded-md` (override) | Buttons, tags |
| `radius-lg` | 24px | `rounded-lg` (override) | Cards, panels |
| `radius-xl` | 32px | `rounded-xl` (override) | Large feature cards, image frames |
| `radius-full` | 999px | `rounded-full` | Pills, avatar/icon circles (e.g. the amber circle motif) |

## 5. Animation Principles

Motion should feel like something natural moving in a breeze — never
mechanical or abrupt.

- **Easing:** use soft, organic curves. Default ease:
  `cubic-bezier(0.22, 1, 0.36, 1)` (a gentle "ease-out" with a natural
  settle) for entrances; `cubic-bezier(0.65, 0, 0.35, 1)` for
  in-place transitions. Avoid `linear` and harsh `ease-in` curves entirely.
- **Durations:**
  - `fast`: 0.2s — micro-interactions (hover, tap, focus)
  - `base`: 0.4s — standard UI transitions (menus, modals, tab switches)
  - `slow`: 0.8s+ — ambient/background motion (3D scene drift, scroll-linked
    reveals, decorative leaf/particle movement)
- **Scroll-linked motion:** driven by Lenis (smooth scroll) + Framer Motion's
  scroll hooks. Reveals should ease in gently as elements enter the viewport,
  not snap into place.
- **`prefers-reduced-motion`:** all non-essential motion (ambient 3D
  background drift, decorative parallax, scroll-linked reveals) must be
  disabled or reduced to instant/opacity-only transitions when
  `prefers-reduced-motion: reduce` is set. This is implemented at two levels:
  - Global CSS: a `@media (prefers-reduced-motion: reduce)` block that
    neutralizes CSS transitions/animations site-wide.
  - JS/Framer Motion & R3F: components that drive ambient motion should read
    `useReducedMotion()` (Framer Motion) and skip/short-circuit continuous
    animation loops accordingly.

## 6. Tokens → Tailwind mapping

All tokens above are defined as CSS custom properties in
`src/app/globals.css` under `:root`, then referenced from
`tailwind.config.ts`'s `theme.extend` so they're usable as ordinary Tailwind
utility classes throughout the app. See that file for the exact mapping.

Each color also has an RGB-triplet mirror (e.g. `--amber-rgb: 227 160 56`)
that `tailwind.config.ts` consumes via `rgb(var(--x-rgb) / <alpha-value>)`.
This is what makes Tailwind's opacity modifiers work (`bg-background/95`,
`text-background/70`, etc.) — a plain hex custom property can't be modified
with a `/opacity` suffix. The hex vars remain the source of truth and are
still what components should reach for when setting a raw CSS color
directly (e.g. SVG `fill="var(--green-mid)"` in `LeafMark.tsx`).
