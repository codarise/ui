# codarise-ui — Refactor Plan

> Audit performed 2026-07-03 against `skills/SYSTEM.md`, `skills/INTERFACE-DESIGN`,
> `skills/FRONTEND-UI-ENGINEERING`, and `plans/implementation.md`.
>
> **Health:** `npm run typecheck` ✅ · `npm run lint` ✅ · `npx shadcn registry validate` ✅ (67 items).
> The registry *works*. What follows is drift between docs/code/conventions and
> cleanup of cruft — not a broken repo.

---

## How this was audited

- Read all 3 skills + `plans/implementation.md`.
- Read every `registry/*/registry.json` + root `registry.json` + `components.json` + tsconfig + vite config + CI workflow.
- Read showcase app (`Showcase.tsx`, `ShowcaseCard.tsx`, `previews.tsx`, `index.css`).
- Dispatched an explore agent to scan **all** files under `registry/ui`, `registry/custom`,
  `registry/blocks`, `registry/lib` for: absolute `@/components/ui` imports, `forwardRef`,
  missing `data-slot`, missing `"use client"`, `@radix-ui/react-*`, hardcoded colors, `transition-all`.
- Verified git tracking state of generated/stale dirs.
- Ran typecheck + lint + registry validate (all pass).

---

## Decision points (need your call before P1 work)

### D1 — Import convention: relative vs `@/components/ui/...`  *(blocks P1.1)*

The three docs **disagree with each other** and with the code:

| Source | Says |
|---|---|
| `skills/SYSTEM.md` | "Registry files use relative imports… Never `@/components/ui/...` inside `registry/`" |
| `plans/implementation.md` | "Use relative imports — never `@/components/ui/...`" (and: from a block use `../custom/copy-button`) |
| `COMPONENTS.md` | "Import convention: registry files use `@/components/ui`, `@/lib/utils`, etc." |
| **Actual code** | 29 `@/components/ui/...` imports across 17 files (matches COMPONENTS.md, violates the other two) |

**Why this matters / the bug in the documented relative form:** the `custom/` group is a
*source-repo* org convention — custom items are `type: registry:ui` and install to the
consumer's `components/ui/`. So the documented `../custom/copy-button` relative import resolves
correctly in the showcase (`registry/custom/copy-button`) but **breaks for consumers** (resolves
to `components/custom/copy-button`, which doesn't exist). `@/components/ui/copy-button` is
consumer-safe and showcase-safe (Vite aliases `@/components/ui/<custom>` → `registry/custom/`).

**Recommendation:** standardize on **`@/components/ui/...`** for cross-component imports
inside `registry/` (shadcn convention, consumer-safe, already the majority), keep
`@/lib/utils` / `@/lib/model-colors` / `@/lib/project-themes` as the `@/lib/*` exception,
and **fix the docs** (SYSTEM.md + implementation.md) to match. The 17 files using
`@/components/ui/...` are then *correct* — no code change needed.

**Alternative:** convert everything to relative `../ui/...` (never `../custom/...`). Consumer-safe
but high churn (29 rewrites + Vite alias simplification) for no real gain over the recommendation.

### D2 — Should `src/generated/manifest.ts` be gitignored? *(P3.3)*

Currently committed. `predev`/`prebuild` regenerate it. Committing = PR noise (manifest diffs on
every item edit) but the showcase renders without running the generator first. Gitignoring =
clean PRs but every consumer of the showcase checkout must run `gen:manifest` before `dev`.

**Recommendation:** gitignore it (it's literally labelled "AUTO-GENERATED — do not edit by hand")
and rely on `predev`/`prebuild`. Add `src/generated/manifest.ts` to `.gitignore`.

### D3 — CI scope *(P3.4)*

Current workflow runs typecheck + registry validate + shadcn build smoke test. It does **not** run
`npm run lint` or `npm run build` (the Vite showcase build). The showcase can break without CI
catching it.

**Recommendation:** add `npm run lint` and `npm run build` steps to the workflow.

---

## P0 — Correctness / drift that risks consumers

### P0.1 — `bento-card.tsx` hardcoded cyan/blue fallback gradient *(signature violation)*
`registry/blocks/bento-card.tsx:23,25` — `FALLBACK_THEME` uses `bg-gradient-to-t from-cyan-400
via-blue-500 to-blue-600` + `text-white`. This is exactly the "generic AI-default gradient" the
skill warns against, and it bypasses the name-derived `project-themes` system the signature
mandates. Replace with a theme from `project-themes` (e.g. the `drive-agent` polarise-theme
gradient) or derive deterministically — no hardcoded palette fallback.

### P0.2 — `model-select.tsx` block installs to non-standard path
`registry/blocks/registry.json:184-224` registers `model-select` with `target: components/model-select.tsx`
+ `components/model-select/*`. Every other block installs to `components/<name>` (default for
`registry:block`). `implementation.md` table claims blocks → `@/components/ui/<name>` — neither
matches. Either (a) drop the `target` overrides so it installs to the default block path like the
others, or (b) document `model-select` as the one multi-file exception and fix the docs. Pick one
and make docs match reality.

### P0.3 — `badge.tsx` destructive variant hardcodes `text-white`
`registry/ui/badge.tsx:16` — `bg-destructive text-white`. Should be `text-destructive-foreground`
(semantic token, already defined in theme). Breaks dark-mode tuning.

### P0.4 — `slider.tsx` thumb hardcodes `bg-white`
`registry/ui/slider.tsx:54` — `bg-white shadow-sm`. Should be `bg-primary` (or a dedicated
`--slider-thumb` token). Hardcoded white breaks dark mode.

### P0.5 — Favorite-star color hardcoded `amber-400` in 4 places
`registry/blocks/model-select/trigger.tsx:52,58` · `model-list.tsx:176` · `details-panel.tsx:71`.
Add a semantic token (e.g. `--favorite` / `text-warning`) and bind to it. Hardcoded amber is the
"color as sole indicator" anti-pattern the skill flags.

### P0.6 — Overlay scrims use raw `bg-neutral-950/50` / `bg-black/50`
`registry/ui/dialog.tsx:39`, `alert-dialog.tsx:38`, `sheet.tsx:39` (`bg-neutral-950/50`) and
`drawer.tsx:40` (`bg-black/50`). `implementation.md` *sanctions* the `neutral-950` form (fe-agentic),
but `SYSTEM.md` says "never raw literals." Two docs conflict. Resolve by adding a `--overlay`
token (e.g. `oklch(0 0 0 / 0.5)`) and bind all overlays to `bg-overlay` — then both docs agree.

---

## P1 — Convention drift (bulk of the work)

### P1.1 — Resolve the import convention *(see D1)*
After the decision: either (a) update SYSTEM.md + implementation.md to bless `@/components/ui/...`
(zero code change — the 17 files are already correct), or (b) convert all 29 occurrences to
relative `../ui/...`. **Action depends on D1.** Files with the 29 occurrences are enumerated in
the audit (custom: `copy-button.tsx`, `search-input.tsx`; blocks: all 12 top-level + 3 model-select
subfiles).

### P1.2 — Missing `data-slot` (25 files)
Skill + SYSTEM.md: "`data-slot` attributes on all elements." 25 `.tsx` files have none:
- `registry/ui/sonner.tsx`, `registry/ui/spinner.tsx` *(UI primitives — highest priority)*
- All 9 `registry/custom/*` primitives
- All 16 `registry/blocks/*` files (blocks arguably need them less since they compose primitives,
  but the convention says "all elements")

Also: `model-select/model-list.tsx` uses a bespoke `data-model-item` attribute
(`model-list.tsx:89,138`) queried by `use-model-selector.ts:170`. Keep `data-model-item` (it's a
legitimate query hook) **but also** add `data-slot` to the element. Decision: how strict to be on
blocks — add `data-slot` to every block's root, or only to primitives?

### P1.3 — Missing `"use client"` (50 files)
14 files have it; 50 don't (all 9 custom, 25 ui, all 16 blocks). Only matters for Next.js RSC
consumers, but the convention says client components get `"use client"`. Add to all interactive
`.tsx` in `registry/ui` + `registry/custom` + `registry/blocks`. (Pure `registry/lib/*.ts` are
excluded.) Low-risk, mechanical.

### P1.4 — `transition-all` (13 occurrences, 9 files)
SYSTEM.md: "Never `transition: all` — name exact properties." Replace each with the specific
property set:
- `registry/ui/button-variants.ts:4`, `switch.tsx:14`, `accordion.tsx:36`, `progress.tsx:24`,
  `tabs.tsx:39`
- `registry/custom/stepper.tsx:29`
- `registry/blocks/sidebar.tsx:168,331,404`, `bento-card.tsx:129`
- `registry/blocks/model-select/trigger.tsx:51`, `model-list.tsx:94,143`

Most animate only `opacity`/`background-color`/`transform` — name those.

### P1.5 — Hardcoded hex in `text-shimmer.tsx` color variants
`registry/custom/text-shimmer.tsx:21-46` — 12 hex literals for purple/sky color variants.
Decision: are explicit color variants for the shimmer primitive acceptable (it's a utility with
named variants, not a decorative gradient), or should they bind to tokens? Recommend: keep the
named-variant concept but move the hex values into the theme as `--shimmer-purple-*` / `--shimmer-sky-*`
tokens so they're themeable. Lower priority than P0.

### P1.6 — `sparklespinner.tsx` hardcoded `fill="#ffffff"`
`registry/custom/sparklespinner.tsx:49` — `fill="#ffffff"`. Use `fill-current` + `text-foreground`
or a token.

---

## P2 — Repo hygiene / dead code

### P2.1 — Delete stale `src/components/ui/` (31 files on disk)
Gitignored (not tracked) but present locally. The Vite config comment explicitly calls them
"stale copies" and aliases around them. Confusing for anyone opening the repo. `rm -rf
src/components/ui/` — they regenerate via shadcn CLI if ever needed.

### P2.2 — Delete `src/lib/utils.ts` (tracked, dead)
Identical to `registry/lib/utils.ts` (verified). `tsconfig.app.json` aliases `@/lib/utils` →
`./registry/lib/utils`, so `src/lib/utils.ts` is never imported. `git rm src/lib/utils.ts`.

### P2.3 — Remove default Vite template cruft
- `src/assets/react.svg` — tracked, unused (grep finds no imports). `git rm`.
- `index.html:5` references `/vite.svg` — file doesn't exist in `public/` (broken favicon, 404).
  Either add a real favicon or drop the `<link>`.
- `dist/` and `public/r/` on disk — gitignored build output. `rm -rf` to stop confusion
  (they regenerate on build).

### P2.4 — `.fallow/` cache dir
Tooling cache for the `fallow` dev dep. Has its own `.gitignore` (content `2`) so it's untracked.
Fine as-is, but consider moving the cache to `.git/fallow` or `node_modules/.cache/fallow` to keep
the working tree clean. Low priority.

---

## P3 — Doc sync (docs lie about the code today)

### P3.1 — `plans/implementation.md` item counts are stale
Says "65 items", "lib (2)", "blocks (12)", "Total 65". Actual: 67 items, 3 lib, 13 blocks.
Fix the "Repo layout" section + "Quick reference: item counts" table.

### P3.2 — `README.md` line 118 stale
`README.md:118` — "registry/blocks/registry.json # 12 composed blocks". Should be 13. (Line 40
already says 67 correctly; line 77 says "Blocks (13)" correctly — only the comment line is wrong.)

### P3.3 — Reconcile import-convention docs *(see D1)*
Once D1 is decided, update SYSTEM.md §"Repo conventions", `plans/implementation.md` §"Import
rules", and `COMPONENTS.md` §"Import convention" to **agree**. Today they contradict each other.

### P3.4 — CI workflow gaps *(see D3)*
Add `npm run lint` + `npm run build` steps to `.github/workflows/registry-validate.yml`.

### P3.5 — `src/index.css` duplicates `registry/theme/registry.json`
The theme tokens + utilities are hand-defined in BOTH places. Currently in sync but a drift
hazard (a token change in one silently diverges from the other). Two options:
- (a) Add a script that extracts `registry/theme/registry.json` cssVars/css → emits `src/index.css`
  (single source of truth = the registry).
- (b) Add a CI/test step that diffs the two and fails if they diverge.
Recommend (b) as a quick guard now, (a) as a follow-up.

---

## P4 — Nice-to-haves / structural

### P4.1 — No tests for the manifest generator
`scripts/generate-manifest.mjs` is a non-trivial export-extraction parser (handles `export { }`,
`export function`, `export const`, `export type`, `as` aliasing, `type` modifiers). One regex
regression silently breaks the showcase. Add a few snapshot/fixture tests (feed sample .tsx, assert
extracted exports). The repo has zero test infra today.

### P4.2 — `previews.tsx` is a 1091-line monolith
One file holds every preview. Works and is documented, but hard to navigate. Optional: split into
`previews/ui.tsx`, `previews/custom.tsx`, `previews/blocks.tsx` aggregated by an index. Also fix
the 8-space indentation bug at `previews.tsx:985` (third ModelSelect). Low priority.

### P4.3 — `COMPONENTS.md` import-path claim for blocks
`COMPONENTS.md` says blocks/custom import from `@/components/<name>`. `implementation.md` table says
blocks → `@/components/ui/<name>`. Neither is verified against shadcn's actual `registry:block`
default. Verify where `registry:block` items actually install and fix both docs. *(ties into P0.2)*

### P4.4 — `components.json` non-standard fields
`components.json` has `"menuColor": "default"`, `"menuAccent": "subtle"`, empty `"registries": {}`.
These aren't standard shadcn schema fields. If they're from a fork/tool, document why; else drop.

---

## Suggested execution order

1. **Decisions D1, D2, D3** (quick answers).
2. **P2** (hygiene — delete dead code, zero risk, cleans the diff).
3. **P0** (correctness — 6 targeted fixes, consumer-facing).
4. **P3.1, P3.2** (doc count fixes — trivial).
5. **P3.3** (reconcile import docs per D1).
6. **P1** (bulk convention drift — data-slot, use client, transition-all, remaining colors).
7. **P3.4, P3.5** (CI + theme-drift guard).
8. **P4** (tests, splits — optional, later).

Each step ends with: `npm run typecheck && npm run lint && npm run build &&
npx shadcn@latest registry validate ./registry.json` — all four must stay green.
