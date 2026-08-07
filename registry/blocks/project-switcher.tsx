import { Building2, Check, ChevronsUpDown, FolderOpen, Plus } from "lucide-react"
import { useId, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Skeleton } from "@/components/ui/skeleton"
import { TenantAvatar, type Project } from "@/components/ui/tenant-avatar"
import { cn } from "@/lib/utils"

export interface ProjectSwitcherProps {
  /** All projects the user can switch to. */
  projects: Project[]
  /** Id of the currently active project (or `null` for "no project"). */
  currentProjectId?: string | null
  /** Called when the user picks a project. Wire to context + router nav. */
  onSelectProject?: (projectId: string) => void
  /** "View all Projects" action — typically navigates to a projects index. */
  onViewAllProjects?: () => void
  /** "Create Project" action shown in the empty state. */
  onCreateProject?: () => void
  /** Show a skeleton matching the trigger's dimensions while projects load. */
  loading?: boolean
  /** Placeholder label when no project is selected. */
  label?: string
  className?: string
}

/**
 * ProjectSwitcher — a compact project picker for a sidebar / top nav.
 *
 * Combobox trigger shows the current project's avatar + name (or a "Select
 * Project" fallback); popover opens a searchable `Command` list of projects
 * with member count + inactive badge, plus a "View all Projects" action.
 * Renders a loading skeleton while `loading`, and a dashed empty state with a
 * "Create Project" button when there are no projects.
 *
 * Framework-agnostic and data-driven — no router or project-context coupling.
 * Wire `onSelectProject` / `onViewAllProjects` / `onCreateProject` to your
 * app's navigation + context store. Ported from fe-agentic's
 * `ProjectSwitcher`, decoupled from `@tanstack/react-router` + `ProjectContext`.
 */
export function ProjectSwitcher({
  projects,
  currentProjectId,
  onSelectProject,
  onViewAllProjects,
  onCreateProject,
  loading = false,
  label = "Select Project",
  className,
}: ProjectSwitcherProps) {
  const [open, setOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const listboxId = useId()

  const currentProject = currentProjectId
    ? projects.find((p) => p.id === currentProjectId)
    : undefined
  const isProjectContext = currentProject !== undefined

  const handleSelect = (projectId: string) => {
    // Visual feedback for the context switch.
    const button = document.querySelector('[role="combobox"]')
    if (button) {
      button.classList.add("animate-pulse")
      setTimeout(() => button.classList.remove("animate-pulse"), 500)
    }

    onSelectProject?.(projectId)
    setOpen(false)
    setSearchQuery("")
  }

  if (loading) {
    return <ProjectSwitcherSkeleton className={className} />
  }

  if (projects.length === 0) {
    return (
      <Empty className={cn("mb-4 border bg-muted/50 fade-in", className)}>
        <EmptyHeader>
          <EmptyTitle>No projects found</EmptyTitle>
          <EmptyDescription>
            Create a new project to get started.
          </EmptyDescription>
        </EmptyHeader>
        {onCreateProject && (
          <Button onClick={onCreateProject}>
            <Plus className="size-4" />
            Create Project
          </Button>
        )}
      </Empty>
    )
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          className={cn(
            "flex h-11 w-full cursor-pointer items-center justify-between gap-2",
            "rounded-lg px-3 py-2 text-sm font-medium",
            "transition-[color,background-color] duration-200",
            "hover:bg-muted/50",
            "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
            isProjectContext
              ? "bg-muted/50"
              : "mb-4 border border-border shadow-sm",
            className
          )}
        >
          <div className="flex items-center gap-3 line-clamp-1">
            {isProjectContext && currentProject ? (
              <>
                <TenantAvatar project={currentProject} size="sm" />
                <span className="line-clamp-1 truncate">
                  {currentProject.name}
                </span>
              </>
            ) : (
              <>
                <div className="flex size-6 items-center justify-center rounded-full bg-muted">
                  <Building2 className="h-3 w-3 text-muted-foreground" />
                </div>
                <span>{label}</span>
              </>
            )}
          </div>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-0">
        <Command id={listboxId}>
          <CommandInput
            placeholder="Search projects..."
            value={searchQuery}
            onValueChange={setSearchQuery}
          />
          <CommandList>
            <CommandEmpty>No projects found.</CommandEmpty>

            <CommandGroup heading="Projects">
              {projects.map((project) => (
                <CommandItem
                  key={project.id}
                  value={`${project.id}-${project.name}`}
                  onSelect={() => handleSelect(project.id)}
                  className="flex items-center space-x-2"
                >
                  <TenantAvatar project={project} size="sm" />
                  <div className="flex-1 overflow-hidden text-ellipsis">
                    <div className="flex items-center space-x-2">
                      <span className="truncate">{project.name}</span>
                      {currentProject?.id === project.id && (
                        <Check className="h-4 w-4" />
                      )}
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <span>{project.memberCount ?? 0} members</span>
                      {project.isActive === false && (
                        <Badge variant="secondary" className="text-xs">
                          Inactive
                        </Badge>
                      )}
                    </div>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandSeparator />
            <CommandGroup>
              <CommandItem
                onSelect={() => {
                  setOpen(false)
                  onViewAllProjects?.()
                }}
                className="flex items-center justify-center text-sm font-medium"
              >
                <FolderOpen className="mr-1 h-4 w-4 text-muted-foreground" />
                View all Projects
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

/**
 * Loading state for the switcher — matches the trigger's dimensions to
 * prevent cumulative layout shift while projects load.
 */
function ProjectSwitcherSkeleton({ className }: { className?: string }) {
  return (
    <div
      data-slot="project-switcher-skeleton"
      className={cn(
        "flex w-full min-w-[200px] items-center justify-between px-4 py-6",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <Skeleton className="size-6 rounded-full bg-muted/50" />
        <Skeleton className="h-4 w-32 bg-muted/50" />
      </div>
      <Skeleton className="size-4 bg-muted/50" />
    </div>
  )
}
