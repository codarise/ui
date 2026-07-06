import { Globe, Plus, Settings } from "lucide-react"
import type { KeyboardEvent } from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { getInitials } from "@/lib/initials"
import { cn } from "@/lib/utils"

import { roleVariant } from "./helpers"
import type { Domain } from "./types"

interface DomainListProps {
  domains: Domain[]
  selectedDomainId: string
  loading: boolean
  error: boolean
  onDomainChange: (domainId: string) => void
  onCreateDomain: () => void
  onOpenDomainSettings: (domainId: string) => void
  onRetry: () => void
  /** Shared roving-tabindex index range for keyboard nav. */
  onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => void
}

export function DomainList({
  domains,
  selectedDomainId,
  loading,
  error,
  onDomainChange,
  onCreateDomain,
  onOpenDomainSettings,
  onRetry,
  onKeyDown,
}: DomainListProps) {
  return (
    <div
      data-slot="domain-list"
      className={cn(
        "flex h-full min-w-0 flex-col",
        "border-b border-border md:border-b-0 md:border-r"
      )}
      onKeyDown={onKeyDown}
    >
      <div className="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-border px-4">
        <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Your Domains
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onCreateDomain}
          className="h-7 gap-1 px-2 text-xs"
        >
          <Plus className="size-3.5" />
          Add
        </Button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-2">
        {loading ? (
          <DomainListSkeleton />
        ) : error ? (
          <DomainListError onRetry={onRetry} />
        ) : domains.length === 0 ? (
          <DomainListEmpty onCreate={onCreateDomain} />
        ) : (
          <ul className="space-y-1" role="listbox" aria-label="Domains">
            {domains.map((domain) => (
              <DomainItem
                key={domain.id}
                domain={domain}
                selected={domain.id === selectedDomainId}
                onSelect={() => onDomainChange(domain.id)}
                onOpenSettings={() => onOpenDomainSettings(domain.id)}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

function DomainItem({
  domain,
  selected,
  onSelect,
  onOpenSettings,
}: {
  domain: Domain
  selected: boolean
  onSelect: () => void
  onOpenSettings: () => void
}) {
  return (
    <li role="none">
      <div
        data-slot="domain-item"
        role="option"
        aria-selected={selected}
        tabIndex={selected ? 0 : -1}
        onClick={onSelect}
        className={cn(
          "group/domain relative flex cursor-pointer items-center gap-3 rounded-lg py-2 pr-2 pl-3 transition-[color,background-color] duration-150",
          "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
          selected
            ? "bg-primary/10"
            : "hover:bg-muted/60"
        )}
      >
        {/* Left accent border for the selected domain. */}
        {selected && (
          <span
            aria-hidden
            className="absolute top-2 bottom-2 left-0 w-1 rounded-full bg-primary"
          />
        )}

        <Avatar
          className="size-12 shrink-0 rounded-xl"
          style={{ borderRadius: "0.75rem" }}
        >
          {domain.avatar ? (
            <AvatarImage src={domain.avatar} alt={domain.name} />
          ) : null}
          <AvatarFallback className="rounded-xl bg-muted text-sm font-semibold">
            {getInitials(domain.name)}
          </AvatarFallback>
        </Avatar>

        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate text-sm font-semibold text-foreground">
            {domain.name}
          </span>
          <Badge
            variant={roleVariant(domain.role)}
            className="w-fit"
          >
            {domain.role === "Admin" ? "Domain Admin" : domain.role}
          </Badge>
        </div>

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              aria-label={`Open settings for ${domain.name}`}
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
          <TooltipContent side="left">Domain settings</TooltipContent>
        </Tooltip>
      </div>
    </li>
  )
}

function DomainListSkeleton() {
  return (
    <ul className="space-y-1">
      {Array.from({ length: 4 }).map((_, i) => (
        <li
          key={i}
          className="flex items-center gap-3 rounded-lg px-3 py-2"
        >
          <Skeleton className="size-12 shrink-0 rounded-xl" />
          <div className="flex flex-1 flex-col gap-1.5">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3.5 w-20 rounded-full" />
          </div>
        </li>
      ))}
    </ul>
  )
}

function DomainListError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
      <Globe className="size-5 text-muted-foreground" />
      <div className="space-y-1">
        <p className="text-sm font-medium text-foreground">
          Failed to load domains.
        </p>
      </div>
      <Button variant="outline" size="sm" onClick={onRetry}>
        Retry
      </Button>
    </div>
  )
}

function DomainListEmpty({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
      <Globe className="size-5 text-muted-foreground" />
      <div className="space-y-1">
        <p className="text-sm font-medium text-foreground">No domains yet</p>
        <p className="text-xs text-muted-foreground">
          Create your first domain.
        </p>
      </div>
      <Button variant="outline" size="sm" onClick={onCreate}>
        Create Domain
      </Button>
    </div>
  )
}
