import type { VariantProps } from "class-variance-authority"

import type { badgeVariants } from "@/components/ui/badge-variants"
import type { Domain, DomainRole, Tenant } from "./types"

type BadgeVariant = VariantProps<typeof badgeVariants>["variant"]

/** @deprecated Use `getInitials` from `@/lib/initials` instead. Re-exported for convenience during migration. */
export { getInitials } from "@/lib/initials"

/** Subsequence fuzzy match — every char of `needle` appears in `haystack` in order. */
export function fuzzyMatch(haystack: string, needle: string): boolean {
  if (!needle) return true
  const h = haystack.toLowerCase()
  const n = needle.toLowerCase()
  let i = 0
  for (const ch of h) {
    if (ch === n[i]) i++
    if (i === n.length) return true
  }
  return false
}

const roleBadgeVariant: Record<DomainRole, BadgeVariant> = {
  Owner: "default",
  Admin: "secondary",
  Member: "outline",
}

export function roleVariant(role: DomainRole): BadgeVariant {
  return roleBadgeVariant[role]
}

export interface FilterResult {
  /** Domains whose name matches the query OR that own at least one matching tenant. */
  domains: Domain[]
  /** Tenant ids that match the query (used to highlight matches in the right column). */
  matchedTenantIds: Set<string>
}

/**
 * Filter domains and tenants by a single query.
 *
 * - A domain is kept if its name matches OR any of its tenants match.
 * - Matched tenant ids are returned so the right column can highlight them.
 */
export function filterDomainsAndTenants(
  domains: Domain[],
  tenants: Tenant[],
  query: string
): FilterResult {
  const q = query.trim()
  if (!q) {
    return { domains, matchedTenantIds: new Set() }
  }

  const matchedTenantIds = new Set<string>()
  const matchingDomainIds = new Set<string>()

  for (const tenant of tenants) {
    if (fuzzyMatch(tenant.name, q)) {
      matchedTenantIds.add(tenant.id)
      matchingDomainIds.add(tenant.domainId)
    }
  }

  const filteredDomains = domains.filter(
    (d) => matchingDomainIds.has(d.id) || fuzzyMatch(d.name, q)
  )

  return { domains: filteredDomains, matchedTenantIds }
}
