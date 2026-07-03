import { Bell, BellOff, CheckCircle } from "lucide-react"
import type { ComponentType } from "react"

import { Button } from "@/components/ui/button"
import { IconWrapper } from "@/components/ui/icon-wrapper"
import { cn } from "@/lib/utils"

export interface NotificationEmptyProps {
  variant?: "no-notifications" | "all-read" | "filtered"
  title?: string
  description?: string
  action?: {
    label: string
    onClick: () => void
  }
  className?: string
}

interface EmptyState {
  icon: ComponentType<{ className?: string }>
  defaultTitle: string
  defaultDescription: string
  iconColor: string
}

function getEmptyState(variant: NotificationEmptyProps["variant"]): EmptyState {
  switch (variant) {
    case "all-read":
      return {
        icon: CheckCircle,
        defaultTitle: "All caught up!",
        defaultDescription: "You have no unread notifications.",
        iconColor: "text-success",
      }
    case "filtered":
      return {
        icon: BellOff,
        defaultTitle: "No notifications found",
        defaultDescription: "Try adjusting your filters or check back later.",
        iconColor: "text-muted-foreground",
      }
    default:
      return {
        icon: Bell,
        defaultTitle: "No notifications yet",
        defaultDescription:
          "You'll see notifications about projects, billing, and account activity here.",
        iconColor: "text-muted-foreground",
      }
  }
}

export function NotificationEmpty({
  variant = "no-notifications",
  title,
  description,
  action,
  className,
}: NotificationEmptyProps) {
  const { icon: Icon, defaultTitle, defaultDescription, iconColor } =
    getEmptyState(variant)

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center px-6 py-12 text-center",
        className
      )}
    >
      <IconWrapper icon={Icon} iconClassName={iconColor} className="mb-4" />

      <h3 className="mb-2 text-sm font-medium text-muted-foreground">
        {title || defaultTitle}
      </h3>

      <p className="mb-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
        {description || defaultDescription}
      </p>

      {action && (
        <Button onClick={action.onClick} variant="outline" size="sm" className="mt-2">
          {action.label}
        </Button>
      )}
    </div>
  )
}
