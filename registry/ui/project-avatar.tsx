import { useMemo } from "react"

import {
  type ProjectTheme,
  getThemeById,
  PROJECT_THEMES,
} from "@/lib/project-themes"
import { cn } from "@/lib/utils"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export interface Project {
  id: string
  name: string
  /**
   * Theme id from `project-themes` (e.g. "ocean-blue", "cyberpunk").
   * Resolved via `getThemeById`; falls back to the first theme if unset/unknown.
   */
  themeId?: string
  /** Shown by `project-switcher` as secondary metadata. */
  memberCount?: number
  /** When `false`, the switcher renders an "Inactive" badge. */
  isActive?: boolean
}

export type ProjectAvatarSize = "page" | "sm" | "md" | "lg" | "xl"

export interface ProjectAvatarProps {
  project: Project
  size?: ProjectAvatarSize
  className?: string
  /** Wrap the swatch in a Tooltip showing the project name. */
  showTooltip?: boolean
  /** Override the resolved theme entirely (skips `project.themeId` lookup). */
  theme?: ProjectTheme
}

const sizeClasses: Record<ProjectAvatarSize, string> = {
  page: "w-1.5 h-5 rounded-xs mt-1.5",
  sm: "w-6 h-6 rounded-sm",
  md: "w-10 h-10 rounded-md",
  lg: "w-16 h-16 rounded-lg",
  xl: "w-24 h-24 rounded-xl",
}

/**
 * Resolve a project's theme: explicit override → `project.themeId` → first theme.
 * Mirrors fe-agentic's `useProjectTheme`, but reads a flattened `themeId` field
 * (consumers map their own `settings.theme.themeId` onto it) instead of a
 * domain-specific `ProjectResponse` shape.
 */
function useProjectTheme(
  project?: Project,
  override?: ProjectTheme
): ProjectTheme {
  return useMemo<ProjectTheme>(() => {
    if (override) return override
    if (project?.themeId) {
      const resolved = getThemeById(project.themeId)
      if (resolved) return resolved
    }
    return PROJECT_THEMES[0]
  }, [project, override])
}

/**
 * ProjectAvatar — a project's theme-derived swatch.
 *
 * Renders a gradient block (from `project-themes`) sized for inline lists,
 * page headers, or large identity slots. Optionally wraps in a Tooltip with
 * the project name. Framework-agnostic — pass a `Project` ({ id, name, themeId }).
 */
export function ProjectAvatar({
  project,
  size = "md",
  className,
  showTooltip = false,
  theme,
}: ProjectAvatarProps) {
  const resolved = useProjectTheme(project, theme)

  const avatar = (
    <div
      data-slot="project-avatar"
      className={cn(
        "flex shrink-0 items-center justify-center shadow-sm",
        resolved.gradient,
        resolved.textColor,
        sizeClasses[size],
        className
      )}
      title={project.name}
    />
  )

  if (!showTooltip) return avatar

  return (
    <Tooltip>
      <TooltipTrigger asChild>{avatar}</TooltipTrigger>
      <TooltipContent>
        <span>{project.name}</span>
      </TooltipContent>
    </Tooltip>
  )
}
