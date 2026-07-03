import { ArrowLeft } from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface PageLayoutProps {
  children: ReactNode
  className?: string
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full" | "none"
  padding?: "none" | "sm" | "md" | "lg"
}

export function PageLayout({
  children,
  className,
  maxWidth = "2xl",
  padding = "lg",
}: PageLayoutProps) {
  const maxWidthClasses = {
    sm: "max-w-2xl mx-auto",
    md: "max-w-4xl mx-auto",
    lg: "max-w-6xl mx-auto",
    xl: "max-w-7xl mx-auto",
    "2xl": "max-w-screen-2xl",
    full: "max-w-none",
    none: "",
  }

  const paddingClasses = {
    none: "",
    sm: "px-4 py-4",
    md: "px-6 py-6",
    lg: "px-4 py-6 sm:px-6 sm:py-6 lg:px-14 lg:py-14",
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
  /** `true` = browser back; or a custom control (e.g. `<Link>` with search params). */
  backButton?: boolean | ReactNode
  className?: string
  subItem?: ReactNode
  icon?: ReactNode
}

export function PageHeader({
  title,
  subItem,
  description,
  children,
  backButton,
  className,
  icon,
}: PageHeaderProps) {
  const showBackButton = backButton != null && backButton !== false

  return (
    <div
      data-slot="page-header"
      className={cn(
        "flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between",
        "mb-5 sm:mb-6 lg:mb-8",
        className
      )}
    >
      {showBackButton &&
        (backButton === true ? (
          <Button
            variant="outline"
            size="icon-lg"
            type="button"
            onClick={() => window.history.back()}
            className="active:scale-[0.96]"
          >
            <ArrowLeft className="size-4" />
          </Button>
        ) : (
          backButton
        ))}
      <div className="flex-1 space-y-2 overflow-hidden">
        <div className="flex items-start gap-4">
          {subItem && (
            <div className="flex items-center gap-2 font-medium">
              <span className="text-xs text-muted-foreground">{subItem}</span>
            </div>
          )}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              {icon}
              <h1 className="line-clamp-1 truncate text-lg font-medium sm:text-xl lg:text-2xl lg:leading-tight">
                {title}
              </h1>
            </div>
            {description && (
              <p className="line-clamp-2 max-w-3xl text-pretty text-sm text-muted-foreground sm:text-base">
                {description}
              </p>
            )}
          </div>
        </div>
      </div>
      {children && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center lg:flex-shrink-0">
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
          "[&>*]:animate-in [&>*]:fade-in [&>*]:slide-in-from-bottom-2 [&>*]:fill-mode-both",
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
