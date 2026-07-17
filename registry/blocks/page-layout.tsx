import { ChevronLeft } from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface PageLayoutProps {
  children: ReactNode
  className?: string
  maxWidth?: "narrow" | "default" | "wide" | "full"
  padding?: "none" | "sm" | "default"
}

export function PageLayout({
  children,
  className,
  maxWidth = "default",
  padding = "default",
}: PageLayoutProps) {
  const maxWidthClasses = {
    narrow: "max-w-3xl mx-auto",
    default: "max-w-5xl mx-auto",
    wide: "max-w-7xl mx-auto",
    full: "max-w-none",
  }

  const paddingClasses = {
    none: "",
    sm: "px-4 py-4 sm:px-6",
    default: "px-4 py-6 sm:px-6 lg:px-10",
  }

  return (
    <div
      data-slot="page-layout"
      className="flex min-h-0 flex-1 flex-col antialiased"
    >
      <div
        className={cn(
          "mx-auto flex min-h-0 w-full flex-1 flex-col",
          maxWidthClasses[maxWidth],
          paddingClasses[padding],
          className
        )}
      >
        {children}
      </div>
    </div>
  )
}

interface PageHeaderProps {
  title: string
  description?: string
  children?: ReactNode
  /** `true` = default back button; or a custom control (e.g. `<Link>` with search params). */
  backButton?: boolean | ReactNode
  /**
   * Called when the default back button is clicked. Defaults to
   * `window.history.back()`. Pass a router-aware handler for SPAs.
   */
  onBack?: () => void
  className?: string
  /** Eyebrow label rendered above the title (e.g. breadcrumb / project name). */
  subItem?: ReactNode
  /** Leading icon rendered beside the title. */
  icon?: ReactNode
}

export function PageHeader({
  title,
  subItem,
  description,
  children,
  backButton,
  onBack,
  className,
  icon,
}: PageHeaderProps) {
  const showBackButton = backButton != null && backButton !== false
  const handleBack = onBack ?? (() => window.history.back())

  return (
    <div
      data-slot="page-header"
      className={cn(
        "flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between",
        "mb-6 lg:mb-8",
        className
      )}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3">
        {showBackButton &&
          (backButton === true ? (
            <Button
              variant="outline"
              size="icon"
              type="button"
              onClick={handleBack}
              className="group shrink-0 transition-transform duration-150 ease-out active:scale-[0.96]"
              aria-label="Go back"
            >
              <ChevronLeft className="size-4 transition-transform duration-150 ease-out group-hover:-translate-x-0.5" />
            </Button>
          ) : (
            backButton
          ))}
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          {subItem && (
            <span className="text-xs font-medium text-muted-foreground">
              {subItem}
            </span>
          )}
          <div className="flex items-center gap-2.5">
            {icon}
            <h1 className="text-balance text-xl font-medium tracking-tight sm:text-2xl">
              {title}
            </h1>
          </div>
          {description && (
            <p className="max-w-2xl text-pretty text-sm text-muted-foreground sm:text-base">
              {description}
            </p>
          )}
        </div>
      </div>
      {children && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center lg:shrink-0">
          {children}
        </div>
      )}
    </div>
  )
}

interface PageSectionProps {
  title?: string
  description?: string
  children: ReactNode
  className?: string
  spacing?: "sm" | "md" | "lg"
}

export function PageSection({
  title,
  description,
  children,
  className,
  spacing = "md",
}: PageSectionProps) {
  const spacingClasses = {
    sm: "mb-6",
    md: "mb-8 sm:mb-10",
    lg: "mb-10 sm:mb-12 lg:mb-16",
  }

  return (
    <section data-slot="page-section" className={cn(spacingClasses[spacing], className)}>
      {(title || description) && (
        <div className="mb-4 sm:mb-6">
          {title && (
            <h2 className="mb-2 text-balance text-base font-medium tracking-tight sm:text-lg">
              {title}
            </h2>
          )}
          {description && (
            <p className="text-pretty text-sm text-muted-foreground sm:text-base">
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  )
}

interface PageContentProps {
  children: ReactNode
  className?: string
  spacing?: "sm" | "md" | "lg"
  /** When false, skips the default page fade-in (use when children handle their own entrance). */
  enterAnimation?: boolean
}

export function PageContent({
  children,
  className,
  spacing = "md",
  enterAnimation = true,
}: PageContentProps) {
  const spacingClasses = {
    sm: "space-y-3",
    md: "space-y-3 sm:space-y-5",
    lg: "space-y-5 sm:space-y-8 lg:space-y-10",
  }

  return (
    <div
      data-slot="page-content"
      className={cn(
        enterAnimation && [
          "[&>*]:animate-in [&>*]:fade-in [&>*]:slide-in-from-bottom-2 [&>*]:fill-mode-both [&>*:last-child]:pb-10",
          "[&>*:nth-child(2)]:delay-100",
          "[&>*:nth-child(3)]:delay-200",
          "[&>*:nth-child(4)]:delay-300",
          "[&>*:nth-child(5)]:delay-400",
          "[&>*:nth-child(6)]:delay-500",
        ],
        spacingClasses[spacing],
        className
      )}
    >
      {children}
    </div>
  )
}
