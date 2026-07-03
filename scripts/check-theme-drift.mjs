#!/usr/bin/env node
/**
 * Theme drift guard: verifies that CSS custom properties in src/index.css
 * (:root and .dark) match the cssVars (light and dark) in
 * registry/theme/registry.json.
 *
 * Run: npm run check:theme-drift
 * Exits with code 1 on any mismatch.
 */
import { readFileSync } from "node:fs"
import { resolve, dirname } from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const CSS_PATH = resolve(ROOT, "src/index.css")
const REGISTRY_PATH = resolve(ROOT, "registry/theme/registry.json")

/** Extract `--key: value;` pairs from a CSS block (between selectors). */
function extractCssVars(css, selector) {
  const re = new RegExp(
    String.raw`(?:^|\n)\s*${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\s*\{([^}]*)\}`,
    "g"
  )
  const match = re.exec(css)
  if (!match) return {}
  const body = match[1]
  const vars = {}
  for (const line of body.split(";")) {
    const m = line.match(/^\s*(--[\w-]+)\s*:\s*(.+?)\s*$/)
    if (m) vars[m[1]] = m[2].trim()
  }
  return vars
}

/** Extract key/value pairs from a cssVars sub-object (light or dark). */
function extractRegistryVars(cssVars, mode) {
  const section = cssVars[mode]
  if (!section || typeof section !== "object") return {}
  const vars = {}
  for (const [key, value] of Object.entries(section)) {
    vars[`--${key}`] = String(value)
  }
  return vars
}

function formatDiff(label, cssVars, regVars) {
  const cssKeys = new Set(Object.keys(cssVars))
  const regKeys = new Set(Object.keys(regVars))
  const onlyInCss = [...cssKeys].filter((k) => !regKeys.has(k)).sort()
  const onlyInReg = [...regKeys].filter((k) => !cssKeys.has(k)).sort()
  const valueMismatch = [...cssKeys]
    .filter((k) => regKeys.has(k) && cssVars[k] !== regVars[k])
    .sort()

  const lines = []
  if (onlyInCss.length) {
    lines.push(
      `  Only in index.css (missing from registry.json): ${onlyInCss.join(", ")}`
    )
  }
  if (onlyInReg.length) {
    lines.push(
      `  Only in registry.json (missing from index.css): ${onlyInReg.join(", ")}`
    )
  }
  if (valueMismatch.length) {
    lines.push(`  Value mismatches:`)
    for (const key of valueMismatch) {
      lines.push(`    ${key}:`)
      lines.push(`      index.css     → ${cssVars[key]}`)
      lines.push(`      registry.json → ${regVars[key]}`)
    }
  }
  if (lines.length) {
    return `\n${label}:\n${lines.join("\n")}`
  }
  return ""
}

const css = readFileSync(CSS_PATH, "utf8")
const registry = JSON.parse(readFileSync(REGISTRY_PATH, "utf8"))

// Find the polarise-theme item (type: registry:theme)
const themeItem = registry.items?.find((i) => i.type === "registry:theme")
if (!themeItem) {
  console.error("No registry:theme item found in registry/theme/registry.json")
  process.exit(1)
}

const cssLight = extractCssVars(css, ":root")
const cssDark = extractCssVars(css, ".dark")
const regLight = extractRegistryVars(themeItem.cssVars, "light")
const regDark = extractRegistryVars(themeItem.cssVars, "dark")

const diff =
  formatDiff(":root vs cssVars.light", cssLight, regLight) +
  formatDiff(".dark vs cssVars.dark", cssDark, regDark)

if (diff) {
  console.error("Theme drift detected!" + diff)
  console.error(
    "\nFix: update src/index.css to match registry/theme/registry.json (or vice versa)."
  )
  process.exit(1)
}

console.log("Theme drift check passed — src/index.css matches registry/theme/registry.json.")
