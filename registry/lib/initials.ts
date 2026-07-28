/**
 * Derive up to two uppercase initials from a name.
 *
 * - "Felix Höbel"    → "FH"
 * - "Codarise"       → "CO"
 * - "acme inc"       → "AI"
 * - "" / whitespace  → "?"
 *
 * Used by `avatar` fallbacks (sidebar, domain-tenant-switcher, …) so every
 * component derives initials the same way instead of each one rolling its own.
 */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return "?"

  // Iterate by code point so emoji / astral-plane chars stay intact.
  const chars = Array.from(parts[0]!)
  const first = chars[0] ?? ""

  // If the name starts with an astral-plane character (emoji, rare CJK),
  // show just that single glyph — it's already a "logo", and stacking a
  // second letter next to it renders cramped / on two lines in the badge.
  if (first.codePointAt(0)! > 0xffff) return first

  if (parts.length === 1) {
    return chars.slice(0, 2).join("").toUpperCase()
  }
  const last = Array.from(parts[parts.length - 1]!)[0] ?? ""
  return (first + last).toUpperCase()
}
