# First Startup for Agents

Step-by-step guide to bootstrap a new Polarise project that uses the codarise-ui registry. Follow in order. Every command here is copy-pasteable.

> **What you're building:** a Vite + React 19 + Tailwind v4 SPA, wired to the codarise-ui shadcn registry, with dark mode, path aliases, lint/format, and git hooks. This is the baseline every Polarise frontend starts from.

---

## 0. Prerequisites

- Node 22+ (`node -v`)
- npm 10+ (`npm -v`)
- Git

---

## 1. Scaffold the Vite app

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
```

This gives you React 19, TypeScript, Vite, and **oxlint** out of the box.

> **Heads-up:** recent `create-vite` (9.x) ships [oxlint](https://oxc.rs/docs/guide/usage/linter) instead of ESLint. Step 3 presents a **choice** between the two — pick the path that fits the project. Polarise's default is ESLint (for `eslint-plugin-import` import-ordering + `typescript-eslint`), but oxlint is a fast, zero-config alternative.

---

## 2. Install core dependencies

These are the **non-negotiable** packages every Polarise frontend needs. Sourced from fe-agentic's `package.json`, stripped to essentials.

### Styling (Tailwind v4)

```bash
npm install tailwindcss @tailwindcss/vite @tailwindcss/typography tw-animate-css
```

### Fonts

```bash
npm install @fontsource-variable/inter @fontsource/ibm-plex-mono
```

### shadcn / codarise-ui runtime deps

The registry components depend on these at runtime. Install once — `shadcn add` won't duplicate them.

```bash
npm install class-variance-authority clsx tailwind-merge
npm install radix-ui lucide-react
npm install cmdk vaul sonner next-themes
npm install react-day-picker recharts
```

| Package | Why |
| --- | --- |
| `class-variance-authority` + `clsx` + `tailwind-merge` | The `cn()` helper + variant system. Every component uses these. |
| `radix-ui` | Umbrella package — all primitives (dialog, dropdown, popover, etc.) live here. |
| `lucide-react` | Icon library. Every component imports from here. |
| `cmdk` | `command` palette component. |
| `vaul` | `drawer` component. |
| `sonner` | Toast notifications (`sonner` component). |
| `next-themes` | Theme switching — used by `sonner` for rich colors. Pair with the theme provider below. |
| `react-day-picker` | `calendar` component. |
| `recharts` | `chart` component. |

### Path alias

```bash
npm install -D @types/node
```

---

## 3. Install dev tooling

### Choose your linter

`create-vite` ships **oxlint** by default. Pick **one** path below — keep oxlint, or swap it for the full ESLint stack. The choice carries into step 7 (config file) and step 8 (lint scripts).

| | ESLint (Polarise default) | oxlint |
| --- | --- | --- |
| Speed | Baseline | ~50-100x faster |
| Config | `eslint.config.js` (flat) | `.oxlintrc.json` |
| Import ordering | ✅ `eslint-plugin-import` `import/order` | ❌ not supported |
| `typescript-eslint` rules | ✅ full set | ✅ subset (oxc port) |
| Plugin ecosystem | Large, mature | Growing |

> **Polarise default: ESLint.** The registry's conventions (grouped, alphabetized imports via `import/order`) need `eslint-plugin-import`, which oxlint doesn't support. If you don't rely on import ordering, oxlint is a perfectly valid fast path.

#### Path A — ESLint (default)

Remove oxlint shipped by the Vite template, then install the ESLint stack + formatting + hooks:

```bash
npm uninstall oxlint
rm -f .oxlintrc.json

npm install -D prettier prettier-plugin-tailwindcss
npm install -D "eslint@^9" "@eslint/js@^9" typescript-eslint globals \
  eslint-plugin-react-hooks eslint-plugin-react-refresh eslint-plugin-import
npm install -D husky lint-staged
```

> **Why pin `eslint@^9` and `@eslint/js@^9`?** As of writing, `eslint-plugin-import` only supports up to ESLint 9, while `@eslint/js@*` resolves to v10. Installing them unpinned triggers `npm error ERESOLVE`. Pin both to `^9` until `eslint-plugin-import` ships ESLint 10 support.

#### Path B — oxlint (keep the Vite default)

Keep oxlint and skip ESLint entirely. Just add formatting + hooks (oxlint is already installed by `create-vite`):

```bash
npm install -D prettier prettier-plugin-tailwindcss husky lint-staged
```

Create `.oxlintrc.json` as shown in step 7. **Skip** the `eslint.config.js` block and the `eslint-plugin-*` installs — but note that the `import/order` rule documented in step 7 is oxlint-incompatible and won't be enforced.

### Install Fallow (code intelligence)

[Fallow](https://www.npmjs.com/package/fallow) provides code intelligence — dead-code detection, dependency auditing, and impact analysis. Every Polarise frontend uses it for code quality checks in CI and during development.

```bash
npm install -D fallow
```

### Optional but recommended

| Package | Why | When to add |
| --- | --- | --- |
| `@tanstack/react-router` + `@tanstack/router-vite-plugin` | File-based routing | Any multi-page app. |
| `@tanstack/react-query` + `@tanstack/react-query-devtools` | Server state / data fetching | Any app with an API. |
| `react-hook-form` + `@hookform/resolvers` + `zod` | Forms + validation | When you need forms. The `form` component requires `react-hook-form`. |
| `axios` | HTTP client | When calling APIs. |
| `framer-motion` | Animations beyond Tailwind | When you need complex motion. |
| `oidc-spa` + `oidc-spa/vite-plugin` | Keycloak/OIDC auth | When integrating with Polarise Keycloak. |
| `vitest` + `@testing-library/react` + `@testing-library/jest-dom` + `jsdom` | Tests | When you start writing tests. |
| `react-markdown` + `remark-gfm` + `rehype-sanitize` | Markdown rendering | Chat/AI features. |
| `react-syntax-highlighter` | Code blocks in markdown | Chat/AI features. |
| `@tiptap/*` + `tiptap-markdown` | Rich text editor | WYSIWYG editing. |
| `react-resizable-panels` | Resizable layouts | Dashboard panels. |
| `@tanstack/react-virtual` | Virtualized lists | Large lists. |
| `diff` | Text diffing | AI diff views. |

---

## 4. Configure Tailwind v4

### `vite.config.ts`

```ts
import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@/components": path.resolve(__dirname, "./src/components"),
      "@/lib": path.resolve(__dirname, "./src/lib"),
      "@/hooks": path.resolve(__dirname, "./src/hooks"),
    },
  },
})
```

### `tsconfig.json` — path aliases

Add to `compilerOptions`:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"],
      "@/components/*": ["./src/components/*"],
      "@/lib/*": ["./src/lib/*"],
      "@/hooks/*": ["./src/hooks/*"]
    }
  }
}
```

Repeat the `paths` block in `tsconfig.app.json` (Vite's template uses a project-references setup — both files need them).

> **No `baseUrl`:** TypeScript 6 deprecates `baseUrl` (emits warning `TS5101`). Leave it out — since TS 4.1, `paths` resolves relative to the `tsconfig` file itself, so `baseUrl` is unnecessary.

### `src/index.css`

Replace the entire file. The theme + fonts come from the registry in the next step — **don't hand-write CSS variables**.

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";
@import "tw-animate-css";
@import "@fontsource-variable/inter";

@custom-variant dark (&:is(.dark *));
@custom-variant pointer-fine (@media (hover: hover) and (pointer: fine));

:root { /* placeholder — theme install fills this */ }
.dark { /* placeholder — theme install fills this */ }

@theme inline { /* placeholder — theme install fills this */ }
```

---

## 5. Init shadcn + install the Polarise theme

### `components.json`

Create this at the project root. This tells the shadcn CLI where to put things and which registry to use.

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "src/index.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "iconLibrary": "lucide",
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  }
}
```

### Install the theme + fonts first

The theme writes all CSS variables, utilities (`scrollbar-*`, `bg-dither`, `shimmer`, `scroll-fade-*`, `wrap-break-word`), keyframes, and base styles into `src/index.css`. **Install it before any component** — components reference tokens like `--success`, `--warning`, `--ai-green`, `--ai-teal` that the theme defines.

```bash
npx shadcn@latest add --yes codarise/ui/polarise-theme
npx shadcn@latest add --yes codarise/ui/font-inter
npx shadcn@latest add --yes codarise/ui/font-ibm-plex-mono
npx shadcn@latest add --yes codarise/ui/utils
```

After this, `src/index.css` will be fully populated with the design system. Don't manually edit the CSS variables — re-run the install to update.

### Install the components you need

```bash
# A sensible starter set
npx shadcn@latest add --yes codarise/ui/button codarise/ui/card codarise/ui/badge
npx shadcn@latest add --yes codarise/ui/dialog codarise/ui/dropdown-menu codarise/ui/sheet
npx shadcn@latest add --yes codarise/ui/input codarise/ui/textarea codarise/ui/label
npx shadcn@latest add --yes codarise/ui/sonner codarise/ui/spinner codarise/ui/skeleton
npx shadcn@latest add --yes codarise/ui/tooltip codarise/ui/scroll-area
npx shadcn@latest add --yes codarise/ui/avatar codarise/ui/separator codarise/ui/tabs

# Blocks (composed patterns)
npx shadcn@latest add --yes codarise/ui/page-layout codarise/ui/sidebar
npx shadcn@latest add --yes codarise/ui/loading-state codarise/ui/error-state codarise/ui/empty
```

> **`--yes` is required:** without it, `shadcn add` prompts interactively and hangs non-interactive runs (agents, CI).

> **No import rewriting needed:** blocks ship with `@/components/ui/...` + `@/lib/...` aliases (consumer-safe, shadcn convention). shadcn installs `registry:block` items into `src/components/<name>` and resolves the aliases against your `components.json` paths automatically. Same-repo `registryDependencies` resolve automatically too — adding `dialog` pulls in `button`, adding `sidebar` pulls in `avatar`/`badge`/`button`/`dropdown-menu`/`sheet`/`tooltip`, etc.

Browse all 67 items: see [`COMPONENTS.md`](./COMPONENTS.md), or run `npx shadcn@latest list codarise/ui`.

---

## 6. Wire up the theme provider

Create `src/components/theme-provider.tsx` — a localStorage-backed provider that toggles `.dark` / `.light` on `<html>`:

```tsx
import * as React from "react"

type Theme = "dark" | "light" | "system"
type ThemeProviderState = { theme: Theme; setTheme: (t: Theme) => void }

const ThemeProviderContext = React.createContext<ThemeProviderState | undefined>(undefined)

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "theme",
}: {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}) {
  const [theme, setThemeState] = React.useState<Theme>(
    () => (localStorage.getItem(storageKey) as Theme) || defaultTheme
  )

  React.useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove("light", "dark")
    const resolved = theme === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
      : theme
    root.classList.add(resolved)
  }, [theme])

  const value: ThemeProviderState = {
    theme,
    setTheme: (t: Theme) => {
      localStorage.setItem(storageKey, t)
      setThemeState(t)
    },
  }

  return (
    <ThemeProviderContext.Provider value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const ctx = React.useContext(ThemeProviderContext)
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider")
  return ctx
}
```

### Mount it in `src/main.tsx`

```tsx
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { Toaster } from "@/components/ui/sonner"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
      <Toaster richColors closeButton />
    </ThemeProvider>
  </StrictMode>
)
```

> **`next-themes` vs custom provider:** codarise-ui ships its own provider (above). fe-agentic uses a similar hand-rolled one. If you prefer `next-themes` (the sonner component references it internally for rich-color theming), install it and swap the provider — but the custom one works fine for SPAs.

---

## 7. Linting + formatting + hooks

### `.prettierrc`

```json
{
  "endOfLine": "lf",
  "semi": false,
  "singleQuote": false,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 80,
  "plugins": ["prettier-plugin-tailwindcss"],
  "tailwindStylesheet": "src/index.css",
  "tailwindFunctions": ["cn", "cva"]
}
```

### `.prettierignore`

```
node_modules/
dist/
package-lock.json
```

### `eslint.config.js` (Path A — ESLint only)

Extend the Vite template and add `import/order` to enforce grouped, alphabetized imports (fe-agentic's convention). Skip this block if you chose Path B (oxlint).

```js
import js from "@eslint/js"
import globals from "globals"
import reactHooks from "eslint-plugin-react-hooks"
import reactRefresh from "eslint-plugin-react-refresh"
import tseslint from "typescript-eslint"
import importPlugin from "eslint-plugin-import"

export default tseslint.config(
  { ignores: ["dist", "node_modules"] },
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: { globals: globals.browser },
    plugins: { import: importPlugin },
    rules: {
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
      "import/order": [
        "error",
        {
          groups: ["builtin", "external", "internal", "parent", "sibling", "index"],
          "newlines-between": "always",
          alphabetize: { order: "asc", caseInsensitive: true },
        },
      ],
    },
  },
)
```

### `.oxlintrc.json` (Path B — oxlint only)

A minimal oxlint config. oxlint is fast and zero-config by default — this just turns on the `typescript`, `react`, `import` and `oxc` rule sets and sets sensible lints. Skip this block if you chose Path A (ESLint).

```json
{
  "$schema": "https://oxc.rs/schema.json",
  "categories": {
    "correctness": "error",
    "perf": "warn",
    "suspicious": "warn"
  },
  "plugins": ["typescript", "react", "import", "oxc"],
  "rules": {
    "no-unused-vars": "warn",
    "react/exhaustive-deps": "warn",
    "react-refresh/only-export-components": [
      "warn",
      { "allowConstantExport": true }
    ]
  },
  "ignorePatterns": ["dist", "node_modules"]
}
```

> **Note:** oxlint's `import` plugin does **not** implement `import/order`. If you chose Path B, imports won't be auto-grouped/alphabetized — enforce that convention by review or by adding a separate tool (e.g. `prettier-plugin-sort-imports`) if needed.

### Git hooks

```bash
git init          # npx husky init aborts if there's no git repo
npx husky init
```

Add to `.husky/pre-commit`:

```sh
npx lint-staged
```

Add to `package.json` (use the `lint`/`lint:fix`/`lint-staged` lines that match your step 3 path):

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "typecheck": "tsc -b --noEmit",
    "preview": "vite preview"
  }
}
```

<details>
<summary>Path A — ESLint scripts + lint-staged</summary>

```json
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint . --fix"
  },
  "lint-staged": {
    "*.{ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.{js,jsx,json,css,md}": ["prettier --write"]
  }
}
```
</details>

<details>
<summary>Path B — oxlint scripts + lint-staged</summary>

```json
{
  "scripts": {
    "lint": "oxlint .",
    "lint:fix": "oxlint . --fix"
  },
  "lint-staged": {
    "*.{ts,tsx,js,jsx}": ["oxlint --fix", "prettier --write"],
    "*.{json,css,md}": ["prettier --write"]
  }
}
```
</details>

> **Why `tsc -b --noEmit` (not `tsc --noEmit`)?** The Vite template uses TypeScript project references (`tsconfig.json` → `tsconfig.app.json` + `tsconfig.node.json`). Plain `tsc --noEmit` on the root is a silent no-op here — it typechecks nothing. `tsc -b` builds the referenced projects in build mode, and `--noEmit` keeps it check-only. The `build` script already uses `tsc -b` for the same reason.

---

## 8. Verify

```bash
npm run dev          # app starts, no console errors, theme toggles
npm run typecheck    # tsc -b --noEmit — clean
npm run lint         # eslint . (Path A) or oxlint . (Path B) — clean
npm run build        # tsc -b && vite build — clean
```

If you see `Cannot find module '@/lib/utils'` — you forgot to install `codarise/ui/utils` (step 5).

If components look unstyled — you forgot to install `polarise-theme` (step 5), or your `src/index.css` doesn't have the `@import "tailwindcss"` line.

---

## 9. Pinning the registry

For reproducible installs across agents/CI, pin to a tag or commit SHA:

```bash
npx shadcn@latest add --yes codarise/ui/button#v1.0.0
npx shadcn@latest add --yes codarise/ui/button#<40-char-sha>
```

Refs are **not** inherited — pin each dependency explicitly if you need fixed versions.

---

## Quick reference: what lives where

| Path | Contents |
| --- | --- |
| `src/index.css` | Tailwind import + all theme tokens (written by `polarise-theme`) |
| `src/lib/utils.ts` | `cn()` helper |
| `src/components/ui/` | shadcn primitives installed via registry |
| `src/components/theme-provider.tsx` | Dark/light mode provider |
| `components.json` | shadcn CLI config (registry aliases, paths) |
| `vite.config.ts` | Tailwind plugin + `@` path alias |
| `tsconfig.app.json` | `paths` mirror of the vite alias |
| `.prettierrc` | Prettier + Tailwind plugin config |

---

## Quick reference: package tiers

### Tier 1 — always install

`react` `react-dom` `tailwindcss` `@tailwindcss/vite` `@tailwindcss/typography` `tw-animate-css` `@fontsource-variable/inter` `@fontsource/ibm-plex-mono` `class-variance-authority` `clsx` `tailwind-merge` `radix-ui` `lucide-react` `cmdk` `vaul` `sonner` `next-themes` `react-day-picker` `recharts`

### Tier 2 — most apps need these

`@tanstack/react-router` `@tanstack/router-vite-plugin` `@tanstack/react-query` `axios` `react-hook-form` `@hookform/resolvers` `zod` `framer-motion`

### Tier 3 — feature-specific

`oidc-spa` (auth) · `@tiptap/*` (rich text) · `react-markdown` + `remark-gfm` + `rehype-sanitize` (markdown) · `react-syntax-highlighter` (code blocks) · `react-resizable-panels` (panels) · `@tanstack/react-virtual` (virtualization) · `diff` (diffing)

### Dev — always install

`typescript` `vite` `@vitejs/plugin-react` `prettier` `prettier-plugin-tailwindcss` `husky` `lint-staged` `@types/node` `@types/react` `@types/react-dom`

### Dev — linter (pick one)

**Path A (ESLint, Polarise default):** `eslint` `@eslint/js` `typescript-eslint` `globals` `eslint-plugin-react-hooks` `eslint-plugin-react-refresh` `eslint-plugin-import`

**Path B (oxlint):** `oxlint` (shipped by `create-vite`)

### Dev — testing

`vitest` `@testing-library/react` `@testing-library/jest-dom` `jsdom`