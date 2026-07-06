import { Boxes, Plus, Settings } from "lucide-react"
import type { KeyboardEvent } from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { getInitials } from "@/lib/initials"
import { cn } from "@/lib/utils"

import type { Tenant } from "./types"

interface TenantListProps {
  tenants: Tenant[]
  selectedTenantId: string
  /** Tenants whose name matches the active search query (highlighted). */
  matchedTenantIds: Set<string>
  loading: boolean
  error: boolean
  hasSelectedDomain: boolean
  onTenantChange: (tenantId: string) => void
  onCreateTenant: () => void
  onOpenTenantSettings: (tenantId: string) => void
  onRetry: () => void
  onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => void
}

export function TenantList({
  tenants,
  selectedTenantId,
  matchedTenantIds,
  loading,
  error,
  hasSelectedDomain,
  onTenantChange,
  onCreateTenant,
  onOpenTenantSettings,
  onRetry,
  onKeyDown,
}: TenantListProps) {
  return (
    <div
      data-slot="tenant-list"
      className="flex h-full min-w-0 flex-col"
      onKeyDown={onKeyDown}
    >
      <div className="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-border px-4">
        <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Tenants
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onCreateTenant}
          disabled={!hasSelectedDomain}
          className="h-7 gap-1 px-2 text-xs"
        >
          <Plus className="size-3.5" />
          Add
        </Button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-2">
        {loading ? (
          <TenantListSkeleton />
        ) : error ? (
          <TenantListError onRetry={onRetry} />
        ) : !hasSelectedDomain ? (
          <TenantListEmpty
            title="No domain selected"
            description="Select a domain to see its tenants."
          />
        ) : tenants.length === 0 ? (
          <TenantListEmpty
            title="No tenants"
            description="Create a tenant for this domain."
            cta="Create Tenant"
            onCreate={onCreateTenant}
          />
        ) : (
          <ul className="space-y-1" role="listbox" aria-label="Tenants">
            {tenants.map((tenant) => (
              <TenantItem
                key={tenant.id}
                tenant={tenant}
                selected={tenant.id === selectedTenantId}
                matched={matchedTenantIds.has(tenant.id)}
                onSelect={() => onTenantChange(tenant.id)}
                onOpenSettings={() => onOpenTenantSettings(tenant.id)}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

function TenantItem({
  tenant,
  selected,
  matched,
  onSelect,
  onOpenSettings,
}: {
  tenant: Tenant
  selected: boolean
  matched: boolean
  onSelect: () => void
  onOpenSettings: () => void
}) {
  return (
    <li role="none">
      <div
        data-slot="tenant-item"
        role="option"
        aria-selected={selected}
        tabIndex={selected ? 0 : -1}
        onClick={onSelect}
        className={cn(
          "group/tenant relative flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 transition-[color,background-color] duration-150",
          "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
          selected
            ? "bg-primary/10"
            : "hover:bg-muted/60",
          matched && !selected && "ring-1 ring-primary/30"
        )}
      >
        <Avatar
          className="size-12 shrink-0 rounded-xl"
          style={{ borderRadius: "0.75rem" }}
        >
          {tenant.avatar ? (
            <AvatarImage src={tenant.avatar} alt={tenant.name} />
          ) : null}
          <AvatarFallback className="rounded-xl bg-muted text-sm font-semibold">
            {getInitials(tenant.name)}
          </AvatarFallback>
        </Avatar>

        <span className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">
          {tenant.name}
        </span>

        {matched && (
          <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            Match
          </span>
        )}

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              aria-label={`Open settings for ${tenant.name}`}
              onClick={(e) => {
                e.stopPropagation()
                onOpenSettings()
              }}
              onPointerDown={(e) => e.stopPropagation()}
              className={cn(
                "grid size-8 shrink-0 place-content-center rounded-md text-muted-foreground",
                "cursor-pointer transition-[color,background-color] duration-150",
                "hover:bg-background hover:text-foreground",
                "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
              )}
            >
              <Settings className="size-4" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="left">Tenant settings</TooltipContent>
        </Tooltip>
      </div>
    </li>
  )
}

function TenantListSkeleton() {
  return (
    <ul className="space-y-1">
      {Array.from({ length: 4 }).map((_, i) => (
        <li
          key={i}
          className="flex items-center gap-3 rounded-lg px-3 py-2"
        >
          <Skeleton className="size-12 shrink-0 rounded-xl" />
          <Skeleton className="h-4 flex-1" />
        </li>
      ))}
    </ul>
  )
}

function TenantListError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
      <Boxes className="size-5 text-muted-foreground" />
      <p className="text-sm font-medium text-foreground">
        Failed to load tenants.
      </p>
      <Button variant="outline" size="sm" onClick={onRetry}>
        Retry
      </Button>
    </div>
  )
}

function TenantListEmpty({
  title,
  description,
  cta,
  onCreate,
}: {
  title: string
  description: string
  cta?: string
  onCreate?: () => void
}) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
      <Boxes className="size-5 text-muted-foreground" />
      <div className="space-y-1">
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      {cta && onCreate ? (
        <Button variant="outline" size="sm" onClick={onCreate}>
          {cta}
        </Button>
      ) : null}
    </div>
  )
}
