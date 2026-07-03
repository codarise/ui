import type { ElementType, ReactNode } from "react"

import { CardDescription, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface FeaturedCardProps {
  heading: string
  description?: string
  icon: ElementType<{ className?: string }>
  iconClassName?: string
  /** Custom action node (button, form, link, etc.) rendered on the trailing side. */
  action?: ReactNode
}

/**
 * Featured strip: gradient frame, headline + custom action.
 */
export function FeaturedCard({
  heading,
  description,
  icon: Icon,
  iconClassName,
  action,
}: FeaturedCardProps) {
  return (
    <section
      data-slot="featured-card"
      className={cn(
        "relative flex w-full items-center overflow-hidden rounded-lg bg-gradient-to-l from-[var(--ai-teal)] to-[var(--ai-green)] p-px text-card-foreground shadow-sm"
      )}
    >
      <div
        className={cn(
          "relative flex h-full w-full flex-wrap items-center justify-between gap-5 rounded-[0.5rem] bg-card p-5"
        )}
      >
        <div className="flex min-w-0 items-center gap-3">
          {Icon ? (
            <Icon
              className={cn(
                "size-5 shrink-0 text-muted-foreground",
                iconClassName
              )}
            />
          ) : null}
          <div>
            <CardTitle className="text-balance text-base">{heading}</CardTitle>
            {description ? (
              <CardDescription className="mt-1 text-pretty">
                {description}
              </CardDescription>
            ) : null}
          </div>
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </section>
  )
}
