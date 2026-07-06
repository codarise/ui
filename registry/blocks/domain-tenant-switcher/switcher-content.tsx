import { Search, X } from "lucide-react"
import { useMemo, useState, type KeyboardEvent } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

import { DomainList } from "./domain-list"
import { filterDomainsAndTenants } from "./helpers"
import { TenantList } from "./tenant-list"
import type { DomainTenantSwitcherContentProps } from "./types"

export function DomainTenantSwitcherContent({
  domains,
  tenants,
  selectedDomainId,
  selectedTenantId,
  onDomainChange,
  onTenantChange,
  onCreateDomain,
  onCreateTenant,
  onOpenDomainSettings,
  onOpenTenantSettings,
  loadingDomains = false,
  loadingTenants = false,
  domainsError = false,
  tenantsError = false,
  onRetryDomains,
  onRetryTenants,
  onClose,
  className,
}: DomainTenantSwitcherContentProps) {
  const [query, setQuery] = useState("")

  const { domains: filteredDomains, matchedTenantIds } = useMemo(
    () => filterDomainsAndTenants(domains, tenants, query),
    [domains, tenants, query]
  )

  const selectedDomainTenants = useMemo(
    () => tenants.filter((t) => t.domainId === selectedDomainId),
    [tenants, selectedDomainId]
  )

  const visibleTenants = useMemo(() => {
    const q = query.trim()
    if (!q) return selectedDomainTenants
    return selectedDomainTenants.filter((t) => matchedTenantIds.has(t.id))
  }, [selectedDomainTenants, matchedTenantIds, query])

  const handleDomainChange = (domainId: string) => {
    onDomainChange(domainId)
  }

  const handleTenantChange = (tenantId: string) => {
    onTenantChange(tenantId)
    onClose?.()
  }

  const handleDomainKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault()
      const items = (
        e.currentTarget as HTMLElement
      ).querySelectorAll("[role='option']")
      const list = Array.from(items) as HTMLElement[]
      if (list.length === 0) return
      const currentIndex = list.findIndex(
        (el) => el === document.activeElement
      )
      const next =
        e.key === "ArrowDown"
          ? currentIndex < list.length - 1
            ? currentIndex + 1
            : currentIndex
          : currentIndex > 0
            ? currentIndex - 1
            : 0
      list[next]?.focus()
    } else if (e.key === "Enter") {
      const target = document.activeElement as HTMLElement
      target?.click()
    } else if (e.key === "Escape") {
      onClose?.()
    }
  }

  return (
    <div
      data-slot="domain-tenant-switcher-content"
      className={cn("flex flex-col", className)}
    >
      {/* Search header — 64px, full width, leading search icon. */}
      <div className="flex h-16 shrink-0 items-center gap-2 border-b border-border px-3">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="h-10 pl-9 pr-9"
            aria-label="Search domains and tenants"
          />
          {query && (
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-1.5 -translate-y-1/2"
            >
              <X className="size-3.5" />
            </Button>
          )}
        </div>
      </div>

      {/* Two equal columns; tablet 40/60; mobile stacks. */}
      <div className="flex max-h-[70vh] min-h-0 flex-col gap-0 md:flex-row">
        <div className="h-full min-w-0 md:w-2/5 lg:w-1/2">
          <DomainList
            domains={filteredDomains}
            selectedDomainId={selectedDomainId}
            loading={loadingDomains}
            error={domainsError}
            onDomainChange={handleDomainChange}
            onCreateDomain={onCreateDomain}
            onOpenDomainSettings={onOpenDomainSettings}
            onRetry={onRetryDomains ?? (() => {})}
            onKeyDown={handleDomainKeyDown}
          />
        </div>
        <div className="h-full min-w-0 md:w-3/5 lg:w-1/2">
          <TenantList
            tenants={visibleTenants}
            selectedTenantId={selectedTenantId}
            matchedTenantIds={matchedTenantIds}
            loading={loadingTenants}
            error={tenantsError}
            hasSelectedDomain={!!selectedDomainId}
            onTenantChange={handleTenantChange}
            onCreateTenant={() => onCreateTenant(selectedDomainId)}
            onOpenTenantSettings={onOpenTenantSettings}
            onRetry={onRetryTenants ?? (() => {})}
            onKeyDown={handleDomainKeyDown}
          />
        </div>
      </div>
    </div>
  )
}
