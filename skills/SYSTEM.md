# Polarise — Interface System

> Living document for the `codarise-ui` (Polarise) registry. This is the project-specific
> instantiation of the generic `INTERFACE-DESIGN` craft skill — all decisions below are
> **made**, not open. When the skill runs here, it reads this file first and holds to it.
>
> Companion docs: `README.md` (registry catalog), `COMPONENTS.md` (per-component reference),
> `plans/implementation.md` (repo conventions, imports, TS strictness). Source of truth for
> tokens: `registry/theme/registry.json` + `src/index.css`.

---

## How to use this file

- **Before designing/building UI in this repo:** read this. Decisions are locked here so you
  don't re-litigate them. Reach for `COMPONENTS.md` to pick the block/primitive that fits.
- **When you make a new decision** (token added, pattern promoted, signature extended): append
  it to the relevant section **and** add a one-line entry to the [Decisions log](#decisions-log).
- **When you find drift** (a value off-grid, a reinvented pattern, a second accent creeping in):
  fix the code to match this file, or update this file with reasoning. Never silently diverge.
- **The checks at the bottom must pass** before any UI work is presented.

This is an ongoing paper — it is never "done." It gets more accurate as the system matures.

---

## What this is

`codarise-ui` is a **shadcn/ui registry** (`codarise/ui`) built on the `new-york` preset. It
distributes React components, blocks, primitives, a theme, and fonts directly from GitHub
source. The repo is also a Vite showcase playground rendering every registered item.

**73 items across 5 registries:** 40 UI primitives · 10 custom primitives · 4 lib · 1 theme + 2
fonts · 16 blocks.

The system is **AI-tooling oriented**: the world is agent dashboards, model pickers, chat /
reasoning surfaces, upload zones, bento dashboards. The look serves that world — not generic SaaS.

---

## Direction & feel

**Cold like a terminal, warmed by a single teal→green AI accent.**

- **The human:** a builder/operator of AI tooling — between investor calls, debugging at
  midnight, or scanning a model picker at 7am. Technical, fast-moving, density-tolerant.
  They want signal, not chrome.
- **The verb:** pick a model, read a reasoning trace, scan a dashboard, ship/grade runs.
  Everything else defers to the active surface.
- **The feel:** quiet, technical, instrument-grade. Achromatic structure (pure neutral grays,
  oklch chroma 0) with one deliberate color story — the AI brand gradient — used only where
  intelligence is present. Not "clean and modern" (that means nothing). Calm-density.

Intent is **systemic**: the achromatic neutrals + single AI gradient carry through surfaces,
text, borders, semantic colors, type, and motion. If a new screen introduces a second hue,
that is drift — reject it.

---

## Color world

The physical space this lives in: a dim studio with a single CRT, debug LEDs, and phosphor
traces. Structure is concrete and paper; color is light, used sparingly to mean something.

### Primitives (achromatic neutrals, oklch)

Light mode — structure steps up from near-white canvas to pure-white card:

| Token | Value | Role |
|---|---|---|
| `--background` | `oklch(0.9851 0 0)` | canvas |
| `--card` | `oklch(1 0 0)` | lifted surface (pure white) |
| `--popover` | `oklch(0.9851 0 0)` | floating layer |
| `--secondary` / `--muted` | `oklch(0.9551 0 0)` / `oklch(0.9219 0 0)` | recessed fills |
| `--accent` | `oklch(0.9551 0 0)` | hover/active tint |
| `--input` | `oklch(0.9219 0 0)` | **darker than surroundings** (inset) |
| `--border` | `oklch(0.9461 0 0)` | whisper edge |
| `--foreground` | `oklch(0.2603 0 0)` | primary text |
| `--muted-foreground` | `oklch(0.5897 0 0)` | secondary text |
| `--primary` | `oklch(0.1448 0 0)` | near-black accent / default button fill |

Dark mode — same hue (0), only lightness shifts. Whisper-quiet elevation steps:

| Token | Value | Role |
|---|---|---|
| `--background` | `oklch(0.1776 0 0)` | canvas |
| `--popover` | `oklch(0.1448 0 0)` | floating layer (one step **darker** than card) |
| `--card` | `oklch(0.2178 0 0)` | lifted surface |
| `--secondary` / `--muted` | `oklch(0.2603 0 0)` | recessed |
| `--accent` | `oklch(0.3211 0 0)` | hover tint |
| `--input` | `oklch(0.2603 0 0)` | inset |
| `--border` | `oklch(0.2393 0 0)` | edge |
| `--foreground` / `--primary` | `oklch(0.9851 0 0)` | text / inverted button |

**Elevation in dark:** `popover (0.1448) < background (0.1776) < border (0.2393) < card (0.2178)`.
Popovers sit *below* the canvas lightness but *above* by contrast — the float reads through
layering, not brightness. Hold this; don't introduce a sixth step.

### The one color story (AI brand + semantic)

| Token | Light | Dark | Meaning |
|---|---|---|---|
| `--ai-teal` | `#28a7b8` | `#28a7b8` | AI brand, start of gradient |
| `--ai-green` | `#4eaf84` | `#4eaf84` | AI brand, end of gradient |
| `--success` | `oklch(0.63 0.17 149)` | `oklch(0.8 0.18 152)` | positive state |
| `--warning` | `oklch(0.77 0.16 70)` | `oklch(0.88 0.15 92)` | caution state |
| `--destructive` | `oklch(0.6368 0.2078 25.3313)` | same | destructive action |

**Brand gradient:** `linear-gradient(to left, var(--ai-teal), var(--ai-green))` — exposed as
`.text-brand-gradient` (clipped to text). This is the **only** decorative gradient in the
system. Everything else is structural. **No generic `bg-brand-gradient` utility** — a reusable
bg token would invite decorative use and dilute the gradient's meaning ("intelligence present").
It stays limited to `.text-brand-gradient` + explicit per-component application (bento/model card
headers via `project-themes` / `model-colors`, where the gradient is name-derived, not decorative).

**Chart palette (5, fixed):** blue `208` · green `162` · purple `260` · amber `70` · red `354`
(oklch). **Hold at 5** — adding a 6th hue dilutes focus and signals "more colors = better design,"
which is the opposite of craft. If a chart needs >5 series, that's an information-architecture
problem: aggregate, filter, or repeat the 5 with opacity/pattern differentiation. Don't reach for
a 6th color.

**Two color stories, kept separate:**
1. **AI gradient** (teal→green) — reserved for AI surfaces (model cards, reasoning, AI labels).
2. **Navigation accent** — `--sidebar-primary` = chart-1 desaturated blue
   `oklch(0.6701 0.1066 208.6333)`. The sidebar is navigation, **not** an AI surface, so it does
   **not** get the AI gradient. This scarcity is what makes the gradient mean something.

### Rules

- **~60/30/10:** dominant neutral surface, secondary neutral tone, ~10% color. Color is scarce.
- **One accent story** (teal→green) for AI moments. Semantic colors mean state, never decoration.
- **No second hue for surfaces.** Same hue (0), shift only lightness.
- **No decorative gradients.** The AI gradient is the only gradient, and only where intelligence
  is present. Reaching for a gradient to "add visual interest" is the AI aesthetic — reject it.
- **Bind to semantic tokens** in code (`bg-card`, `text-muted-foreground`, `border-border`),
  never raw `gray-200` / `#fff`. Hardcoded literals break theming + dark mode.
- **Dark mode:** shadows are weak — lean on borders. Desaturate semantic colors slightly (already
  tuned in tokens — don't re-tune per component).

---

## Signature

**The AI brand gradient + sparkle motion.** The single element that could only belong to a
system about intelligence:

- `.text-brand-gradient` — teal→green on text, for AI labels/wordmarks.
- `sparklespinner` — SVG spinner with twinkling dots on a deterministic loop. The loading
  indicator for *AI* moments specifically (plain `spinner` for generic loads).
- `text-shimmer` — animated shimmer sweep, used by `thinking-display` to signal generation.
- `bento-card` / `model-card` — gradient headers derived from `project-themes` / `model-colors`,
  so each model/dashboard card gets a *deterministic, name-derived* color identity.
- `glow-backdrop` — centered radial glow behind hero/empty states.

The signature test: point to five places where the AI-gradient or sparkle motion appears. If you
can't, the screen is generic — fix it. If a non-AI surface uses the brand gradient, that's drift.

---

## Depth strategy

**Layered shadows (light) + always-present borders (both modes).** Pick one — Polarise picked
*layered shadows with a quiet border backbone*. Don't mix strategies.

### Shadow scale (light, near-black, layered)

```
--shadow-2xs / --shadow-xs   0px 5px 10px -6.5px hsl(0 0% 3.92% / 0.05)
--shadow-sm / --shadow       (2 layers) … / 0.1, + 0px 1px 2px -7.5px … / 0.1
--shadow-md                  + 0px 2px 4px -7.5px
--shadow-lg                  + 0px 4px 6px -7.5px
--shadow-xl                  + 0px 8px 10px -7.5px
--shadow-2xl                 … / 0.25  (the only high-opacity step)
```

Single shadow recipe (y=5, blur=10, spread=-6.5, opacity 0.05–0.1). Composed by stacking depths.
On dark, these collapse toward a 1px ring `rgba(255,255,255,0.08)` — depth shadows don't read on
near-black, so **borders carry elevation in dark mode**.

### Rules

- **Borders:** `* { border-color: var(--border) }` is set globally — every element gets the
  edge by default. Use `border` (1px) for dividers, `ring` for focus. Don't reach for a
  brighter border when the default already separates.
- **Inputs are inset:** `--input` is *darker* than the surrounding surface. Never make inputs
  lighter — that reverses the inset signal.
- **Popovers:** must read as **one level above their parent surface** — or they blend in and
  layering is lost (skill rule). Light mode: `--popover` (0.9851) sits above `--card` (1.0 is
  pure white; popover matches canvas, reads above via shadow). Dark mode: `--popover`
  (`oklch(0.1448)`) is *darker* than `--card` (`0.2178`) — a deliberate "recessed stage" so
  content pops forward, but this **only works with a ring**. Every dark-mode popover MUST render
  with `border` + a shadow ring (`0 0 0 1px rgba(255,255,255,0.08)`). A naked dark popover blends
  down — that's a bug, not a style. If a popover still blends in any usage, bump its lightness to
  match `--card` (`0.2178`) so it sits one step above canvas by the standard rule.
- **Sidebars:** same background as canvas, separated by a border only. Never a different color —
  that fragments the space into "sidebar world" and "content world."
- **Squint test:** blur your eyes — hierarchy still readable, nothing jumping. If a shadow is
  the first thing you see, it's too strong.

---

## Spacing & density

**Workbench-tight.** Tailwind v4 base unit is overridden:

- `--spacing: 0.22rem` (≈3.52px) — **tighter than the 0.25rem default**. The entire numeric
  scale shifts: `p-2` ≈ 7px · `p-3` ≈ 10.5px · `p-4` ≈ 14px · `p-5` ≈ 17.6px · `p-6` ≈ 21px ·
  `p-8` ≈ 28px.
- Use **multiples of the scale only**. Random `13px` / `2.3rem` values signal no system.
- **Density is chosen, not accidental:** control heights are pinned (see Component patterns),
  card padding follows the scale, section gaps use the larger steps. Hold the 0.22rem base
  everywhere — don't hand-tune per screen.
- **Breathe unevenly:** dense control zones (forms, tables) give way to open content (hero,
  empty states). Group tightly-related things; put real air between groups.
- **Section vs. component density:** the 0.22rem base is for *controls* (buttons, inputs, card
  padding). For *section/major* gaps (between groups, between page areas), step up the scale —
  `gap-8` (≈28px) / `gap-12` (≈42px) / `gap-16` (≈56px). Don't change the base; use the scale's
  upper end for content areas. Equal generous padding everywhere destroys hierarchy — tight
  controls + open sections is the goal.

### Pinned control heights (fe-agentic is source of truth)

| Control | Height |
|---|---|
| `Input` | `h-10` |
| `Select` trigger | `h-10` (content `h-9`) |
| `Button` default | `h-10` |
| `Button` sm / lg | `h-9` / `h-11` |
| `Button` icon / icon-lg / icon-sm / icon-xs | `size-9` / `size-10` / `size-8` / `size-6` |
| Hit area minimum | 40px (44×44 WCAG ideal — extend with pseudo-element if visible control is smaller) |

When syncing a component, **fe-agentic wins** over new-york defaults. Always diff against
`/Users/flx/Documents/GitHub/fe-agentic/src/components/ui/`.

---

## Typography

**Inter Variable (sans) + IBM Plex Mono (mono).** No system fonts, no Inter-only fallback.

- `--font-sans: 'Inter Variable', ui-sans-serif, sans-serif, system-ui`
- `--font-mono: 'IBM Plex Mono', ui-monospace, monospace`
- `--font-serif: ui-serif, Georgia, …` (rare — doc moments only)
- `-webkit-font-smoothing: antialiased` on `body` (macOS renders heavy otherwise — already set).

### Hierarchy levers

**Weight + color do more work than size.** Build from three levers together (size, weight,
opacity), never size alone. shadcn new-york default body is `text-sm` (14px). Don't flatten to
one size + one weight.

| Tier | Use | Lever combo |
|---|---|---|
| Display / hero number | the figure the screen is about | large size + `font-semibold` + `tabular-nums` + primary |
| H1 / page title | one per page | size up + 600 + primary |
| H2 / section | section heading | size up + 500 + primary |
| H3 / subsection | sub heading | size up + 500 + secondary |
| Body | default text | `text-sm` / `text-base` + 400 + primary |
| Label | field/control labels | `text-sm` + 500 + secondary, or 11px tracked uppercase for metadata |
| Meta | timestamps, counts | `text-xs` + 400 + muted |

- **Tabular numbers** on any dynamic figure (counters, prices, table columns) — prevents layout
  shift. `font-variant-numeric: tabular-nums`.
- **Optical sizing on large type:** tighten letter-spacing as size grows; loosen line-height
  on body (~1.5) for readability.
- **Text wrapping:** `text-wrap: balance` on headings; `text-wrap: pretty` on body/captions.
- **Type scale ratio:** target ~1.25 (minor third) for product UI. Round to whole pixels and to
  the spacing grid. If 15/16/17 are indistinguishable, the scale is too flat.

---

## Radius

A **scale**, not one value. `--radius: 0.625rem` (10px) is the base; everything derives from it:

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | `calc(var(--radius) - 4px)` = 6px | small controls, inputs, buttons (`rounded-md` maps here) |
| `--radius-md` | `calc(var(--radius) - 2px)` = 8px | buttons default, small chips |
| `--radius-lg` | `var(--radius)` = 10px | cards |
| `--radius-xl` | `calc(var(--radius) + 4px)` = 14px | modals, large surfaces |

**Concentric radius:** nested rounded elements follow `outerRadius = innerRadius + padding`.
Same radius on parent and child is the most common thing that makes UI feel off. Don't mix sharp
and soft randomly. Never put a large radius on a small element.

---

## Motion

**Felt, not watched.** Fast, purposeful, never in the way. Durations < 300ms for UI.

### Easing tokens (already match the craft standard — use them, don't reinvent)

| Token | Curve | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | entering / interactive |
| `--ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | on-screen movement |
| `--ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | drawer / sheet |

**Never `ease-in`** (delays the first frame, feels sluggish). **Never `transition: all`** — name
exact properties. **Only animate `transform` and `opacity`** (GPU-composited). Animating
width/height/margin/padding triggers layout + paint and drops frames.

### Keyframes & utility classes (from `polarise-theme`)

- `fadeIn`, `fadeInUp`, `fadeInWithBlur` — entrance animations.
- `border-rotate`, `text-shimmer-move`, `border-shimmer-rotate` — signature motion (gradients,
  shimmer, rotating borders).
- `shimmer` utility — `linear-gradient` sweep, `1.6s ease-in-out infinite`, used for loading
  text/bars.
- `scroll-fade-b` / `scroll-fade-x` — scroll-driven mask fades (top/bottom and horizontal).
- `.fade-in` = `fadeInWithBlur 0.15s ease-out` · `.fade-in-up` = `fadeInUp 0.6s ease-out` ·
  `.streaming-content-fade` = `fadeIn 0.3s ease-in`.

### Rules

- **Should it animate at all?** Actions repeated 100+×/day (keyboard shortcuts, command palette)
  get **no** animation — it makes them feel slow. Occasional surfaces (modals, drawers, toasts)
  get standard. Rare/first-run moments can add delight.
- **Durations:** button press 100–160ms · tooltip/popover 125–200ms · dropdown 150–250ms ·
  modal/drawer 200–500ms.
- **Press feedback:** `transform: scale(0.97)` on `:active` (never below 0.95).
- **Never animate from `scale(0)`.** Start at `scale(0.95)` + `opacity: 0`.
- **Origin-aware popovers:** scale from the trigger (`transform-origin` set to trigger), not
  center. Modals are the exception — centered.
- **Stagger entrances** 30–80ms between items; exits faster and subtler than enters.
- **`prefers-reduced-motion`:** keep opacity/color transitions, drop movement. The theme already
  disables `.fade-in*` under reduced motion — extend this to any new motion you add.

---

## Component patterns

Pinned measurements for components used 2+ times. Reuse, don't reinvent. Full reference:
`COMPONENTS.md`.

### Button (`registry/ui/button.tsx` + `button-variants.ts`)

- **Default variant is a gradient:** `bg-gradient-to-t from-foreground to-foreground/85
  text-background shadow-inner` — near-black gradient with an inner shadow. This is a signature
  choice, not a default shadcn button.
- Sizes: `default h-10 px-4 py-2 rounded-md` · `sm h-9 px-3 rounded-md` · `lg h-11 px-8 rounded-lg`
  · `icon size-9` · `icon-lg size-10` · `icon-sm size-8` · `icon-xs size-6`.
- `text-sm font-medium leading-none`, `gap-2` (icon gap `gap-1.5` inside content).
- `loading` state overlays a `Spinner` (`size-4`) and hides children. `asChild` via Radix Slot.
- Variants: `default` (gradient) · `destructive` (10% fill, ring on focus) · `outline`
  (backdrop-blur) · `secondary` (muted gradient) · `ghost` · `link`.
- Focus: `focus-visible:ring-[3px] focus-visible:ring-ring/50`.

### Input (`registry/ui/input.tsx`)

- `h-10`, inset (darker fill via `--input`), `rounded-md`. Base for `search-input`, `input-group`.
- Autofill is globally tamed (see `@layer base` in theme) — fills with `--card`/`--input`, never
  the browser yellow.

### Card (`registry/ui/card.tsx`)

- `bg-card text-card-foreground`, `rounded-lg` (10px), layered shadow from the scale.
- Compose: `CardHeader` / `CardTitle` / `CardContent` / `CardFooter`.

### Blocks (the composed patterns — prefer over hand-rolling)

- **`bento-card`** — gradient header (`project-themes` id) + `bg-dither` PNG noise + animated
  blur blobs. Layout: `grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 auto-rows-min`.
- **`model-card`** — gradient derived from model name via `model-colors`.
- **`loading-state`** (blocking) vs `skeleton` (non-blocking) vs `spinner` (inline) vs
  `sparklespinner` (AI moment). Don't cross-use.
- **`error-state`** / **`empty`** — centered, with icon via `icon-wrapper`, retry/custom action.
- **`thinking-display`** — collapsible reasoning panel, streaming-aware, shimmer label, scroll
  fade, copy button. Depends on `copy-button` + `text-shimmer`.
- **`sidebar`** — full system (provider + collapsible shell + header/nav/footer + mobile sheet +
  toggle). Uses plain `<a>` — swap for router `Link` in the consumer app.
- **`page-layout`** — `PageLayout` / `PageHeader` (with back button) / `PageSection` /
  `PageContent`. Router-agnostic.
- **`model-select`** — popover list + keyboard nav + favorites (localStorage) + optional
  details panel.
- **`project-avatar`** / **`project-switcher`** — project identity swatch (theme-derived
  gradient via `project-themes`) + compact sidebar/top-nav picker (combobox trigger,
  searchable `Command` list, member count, inactive badge, loading skeleton, dashed empty
  state). Framework-agnostic: wire `onSelectProject` / `onViewAllProjects` /
  `onCreateProject`. Ported from fe-agentic, decoupled from router + `ProjectContext`.

### Controls: native → primitive → hand-roll

1. **Native HTML first** where it works (`<button>`, `<a>`, `<dialog>`, `<details>`). Never
   `<div onClick>` something the platform gives you.
2. **Headless primitive** (Radix UI, via the unified `radix-ui` import) for anything stateful:
   select, combobox, dialog, popover, tooltip, dropdown menu, tabs, date picker. Style it to
   direction — don't rewrite the behavior.
3. **Hand-roll only as last resort** — then owe the full contract: keyboard nav, focus trap/
   return, ARIA roles/state, click-outside, scroll-lock.

### Styling: system → component → token → utility

1. Use the registry's existing variants before writing a one-off.
2. When a styled element repeats, extract a component (on the 2nd real reuse).
3. Bind to semantic tokens (`bg-card border-border text-muted-foreground`), not literals.
4. Inline utilities are for genuine one-offs. The same long className sprayed everywhere is a
   missing component, not styling.

---

## Defaults rejected

The obvious AI-template choices, and what Polarise does instead:

| Default | Rejected for |
|---|---|
| Purple/indigo accent for "AI" | Achromatic neutrals + one teal→green gradient |
| `rounded-2xl` everywhere | A radius *scale* (6/8/10/14px), concentric nesting |
| Maximum rounding "friendly" | Tight 10px base radius, technical feel |
| Shadow-heavy layered depth | Layered shadows only on light; borders carry dark |
| Oversized padding | `--spacing: 0.22rem` workbench-tight base |
| Stock card grids (uniform) | Bento layout with name-derived gradient headers |
| System/Inter-only typography | Inter Variable + IBM Plex Mono pairing |
| `transition: all` + `ease` | Named properties + `--ease-out` / `--ease-in-out` tokens |
| Generic spinner for everything | `sparklespinner` for AI moments, plain `spinner` otherwise |
| Hand-rolled dropdowns/menus | Radix primitives via unified `radix-ui` import |
| Relative `../custom/` imports in registry files | `@/components/ui/...` alias (consumer-safe; `../custom/` breaks on install since custom installs to `components/ui/`) |

---

## Repo conventions (don't break these)

- **Registry files use the `@/` alias** for cross-component imports (`@/components/ui/button`,
  `@/lib/utils`, `@/lib/model-colors`, `@/lib/project-themes`). These resolve to the consumer's
  installed paths (shadcn convention) and to the showcase `registry/` source via Vite/tsconfig
  aliases. **Never relative `../custom/`** — the `custom/` group is a source-repo org convention;
  custom items are `type: registry:ui` and install to `components/ui/`, so `../custom/` resolves to
  a non-existent `components/custom/` on the consumer side.
- **Function components**, not `React.forwardRef`. `data-slot` on every element. `data-variant` /
  `data-state` / `data-size` for variant-aware styling. Unified `radix-ui` import (not
  `@radix-ui/react-*`).
- **TypeScript strict:** `noUnusedLocals` + `noUnusedParameters` (prefix `_` if intentional) +
  `verbatimModuleSyntax` (`import type` for type-only) + `strict`. Unused imports fail the build.
- **`registryDependencies`:** same-repo items use the full address `codarise/ui/<name>`; bare
  names mean official shadcn. File `type` must match item `type` (`registry:ui` / `registry:block`).
- **Blocks must be self-contained** — plain `<a>` or accept coupling as a prop. No router/API
  coupling inside a block.
- **Verify:** `npm run typecheck` · `npm run lint` · `npm run build` ·
  `npx shadcn@latest registry validate ./registry.json`. All four must pass.
- **After changing any `registry.json`:** run `npm run gen:manifest` (or `npm run dev`/`build`
  which trigger it) so the showcase picks up the change.

---

## The checks (before showing any UI)

Run these against output. If any fails, iterate before presenting.

- **Swap test** — swap your typeface for system, your layout for a template: would anything feel
  different? Where swapping wouldn't matter is where you defaulted.
- **Squint test** — blur your eyes: hierarchy still readable? Nothing jumping out harshly?
- **Signature test** — point to five specific elements where the AI-gradient / sparkle motion /
  name-derived gradient appears. "The overall feel" doesn't count.
- **Token test** — read your CSS variables aloud: do they belong to *this* product's world, or
  to any project? Hardcoded `gray-200` / `#fff` / raw `px` fail this.
- **Density test** — every spacing value is a multiple of the 0.22rem scale; every control height
  matches the pinned table.
- **States test** — every interactive element has default/hover/active/focus/disabled; every
  data view has loading/empty/error.
- **Reduced-motion test** — motion still usable with `prefers-reduced-motion: reduce`.

---

## Decisions log

Append-only. One line per decision, newest at the bottom. Format:
`[YYYY-MM-DD] area — decision (reason)`.

- `[2026-07-03] Direction — Cold-terminal + single teal→green AI accent as the system's one
  color story (reject purple-AI default).`
- `[2026-07-03] Spacing — `--spacing: 0.22rem` workbench-tight base, pin control heights to
  fe-agentic (Input/Select/Button h-10).`
- `[2026-07-03] Depth — Layered shadows (light) + always-present borders (dark). No mixed
  strategies.`
- `[2026-07-03] Typography — Inter Variable + IBM Plex Mono. Weight/color do hierarchy work
  over size.`
- `[2026-07-03] Radius — Scale from `--radius: 0.625rem` (sm 6 / md 8 / lg 10 / xl 14). Concentric
  nesting enforced.`
- `[2026-07-03] Motion — Use `--ease-out`/`--ease-in-out`/`--ease-drawer` tokens; no `ease-in`,
  no `transition: all`; only transform/opacity animated.`
- `[2026-07-03] Button — Default variant is a near-black gradient (`from-foreground
  to-foreground/85`) with `shadow-inner`. Signature, not default.`
- `[2026-07-03] Loading — `sparklespinner` reserved for AI moments; `spinner`/`skeleton`/
  `loading-state` for everything else. Don't cross-use.`
- `[2026-07-03] Imports — Registry files use the `@/` alias (`@/components/ui/...`, `@/lib/*`) for
  cross-component imports; relative `../custom/` is forbidden (breaks on install — custom is
  `registry:ui`, lands in `components/ui/`). Blocks stay router-agnostic.`
- `[2026-07-03] AI gradient — No generic `bg-brand-gradient` utility; gradient stays limited to
  `.text-brand-gradient` + per-component name-derived usage (gradients must mean intelligence,
  not decoration — INTERFACE-DESIGN "color should mean something").`
- `[2026-07-03] Chart palette — Hold at 5 oklch colors. >5 series is an IA problem (aggregate/
  filter/repeat-with-opacity), not a palette problem ("one accent beats five without thought").`
- `[2026-07-03] Spacing scale — 0.22rem base is for controls; section/major gaps step UP the
  scale (gap-8/12/16). Equal padding everywhere destroys hierarchy (FRONTEND-UI-ENGINEERING).`
- `[2026-07-03] Dark popover — `--popover` darker than card is a deliberate recessed-stage
  choice; MANDATORY `border` + ring on every dark popover, else bump to card lightness
  ("one level above parent, or layering is lost").`
- `[2026-07-03] Sidebar accent — `--sidebar-primary` = chart-1 blue, separate from the AI
  gradient. Sidebar is navigation, not an AI surface. Two color stories, kept distinct.`
- `[2026-07-07] Project switcher — Ported `project-avatar` (registry:ui) + `project-switcher`
  (registry:block) from fe-agentic. Decoupled from `@tanstack/react-router` + `ProjectContext`:
  no router navigate, no context hooks, no `ProjectResponse` type — props + callbacks
  (`onSelectProject` / `onViewAllProjects` / `onCreateProject`) + a generic `Project`
  (`{ id, name, themeId }`). `themeId` is read flat off the project (consumers map their own
  `settings.theme.themeId` onto it). `ProjectAvatar` resolves via `project-themes`'
  `getThemeById`. Holds the "blocks must be self-contained" rule (pitfall #6).`

---

## Open questions

Resolved 2026-07-03 — all five original open questions promoted to decisions above. This
section stays for new unknowns. When one arises, add it here; when resolved, move the decision
into the relevant section + log it, then delete the question.

