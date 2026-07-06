import { ChevronDown, ChevronsUpDown } from "lucide-react"
import { useState, type ReactNode } from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { getInitials } from "@/lib/initials"
import { cn } from "@/lib/utils"

import { DomainTenantSwitcherContent } from "./domain-tenant-switcher/switcher-content"
import type { DomainTenantSwitcherContentProps } from "./domain-tenant-switcher/types"

export type {
  Domain,
  DomainRole,
  Tenant,
} from "./domain-tenant-switcher/types"
export { DomainTenantSwitcherContent } from "./domain-tenant-switcher/switcher-content"

export interface DomainTenantSwitcherProps
  extends DomainTenantSwitcherContentProps {
  /**
   * Render a custom trigger instead of the default domain/tenant pill.
   * Receives the current open state. Use when you already have a
   * domain/tenant selector in the top nav.
   */
  trigger?: (open: boolean) => ReactNode
  /** Accessible label for the default trigger. */
  label?: string
  /** Extra classes on the popover content (width overrides). */
  contentClassName?: string
}

/**
 * A domain/tenant switcher popover: global search + two columns (Domains | Tenants).
 *
 * - Left column lists domains (avatar, name, role badge, settings gear).
 *   Selecting a domain loads its tenants in the right column.
 * - Right column lists tenants of the selected domain. Clicking a tenant
 *   switches the active context and closes the popover.
 * - Search filters both lists at once; tenants that match are highlighted
 *   and their parent domain is kept visible on the left.
 * - Loading skeletons, error retry, and empty states are handled per column.
 *
 * Framework-agnostic and data-driven — wire up `onDomainChange`,
 * `onTenantChange`, `onCreate*`, and `onOpen*Settings`. The `+ Add` actions
 * open the appropriate create modal in your app; the gear actions open settings.
 */
export function DomainTenantSwitcher({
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
  trigger,
  label = "Switch domain or tenant",
  contentClassName,
  className,
}: DomainTenantSwitcherProps) {
  const [open, setOpen] = useState(false)

  const selectedDomain = domains.find((d) => d.id === selectedDomainId)
  const selectedTenant = tenants.find(
    (t) => t.id === selectedTenantId && t.domainId === selectedDomainId
  )

  const handleClose = () => setOpen(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        {trigger ? (
          <>{trigger(open)}</>
        ) : (
          <button
            type="button"
            aria-label={label}
            aria-haspopup="dialog"
            aria-expanded={open}
            className={cn(
              "group/switcher inline-flex h-auto max-w-72 items-center gap-2 rounded-lg py-1 pr-2 pl-2.5",
              "cursor-pointer transition-[color,background-color] duration-200",
              "hover:bg-muted/60 hover:text-accent-foreground",
              "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
              "data-[state=open]:bg-muted/60 data-[state=open]:text-accent-foreground",
              className
            )}
          >
            <Avatar size="sm" className="shrink-0">
              {selectedDomain?.avatar ? (
                <AvatarImage
                  src={selectedDomain.avatar}
                  alt={selectedDomain.name}
                />
              ) : null}
              <AvatarFallback>
                {selectedDomain
                  ? getInitials(selectedDomain.name)
                  : <ChevronsUpDown className="size-3" />}
              </AvatarFallback>
            </Avatar>
            <span className="flex min-w-36 flex-col items-start gap-0.5 leading-tight">
              <span className="flex min-w-0 items-baseline gap-1.5">
                <span className="max-w-36 truncate text-sm font-semibold text-foreground">
                  {selectedDomain?.name ?? "Select"}
                </span>
              </span>
              <span className="flex min-w-0 items-baseline gap-1.5">
                <span className="max-w-36 truncate text-xs text-muted-foreground">
                  {selectedTenant?.name ?? "—"}
                </span>
              </span>
            </span>
            <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]/switcher:rotate-180" />
          </button>
        )}
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={8}
        className={cn(
          "w-screen max-w-[calc(100vw-1.5rem)] p-0",
          "min-w-[320px] sm:w-[560px] lg:w-[680px]",
          contentClassName
        )}
      >
        <DomainTenantSwitcherContent
          domains={domains}
          tenants={tenants}
          selectedDomainId={selectedDomainId}
          selectedTenantId={selectedTenantId}
          onDomainChange={onDomainChange}
          onTenantChange={onTenantChange}
          onCreateDomain={onCreateDomain}
          onCreateTenant={onCreateTenant}
          onOpenDomainSettings={onOpenDomainSettings}
          onOpenTenantSettings={onOpenTenantSettings}
          loadingDomains={loadingDomains}
          loadingTenants={loadingTenants}
          domainsError={domainsError}
          tenantsError={tenantsError}
          onRetryDomains={onRetryDomains}
          onRetryTenants={onRetryTenants}
          onClose={handleClose}
        />
      </PopoverContent>
    </Popover>
  )
}
