import { ArrowRight, Download, ExternalLink } from "lucide-react"
import * as React from "react"

import type { NotificationAction, NotificationIconConfig, NotificationItemData } from "./types"
import {
  formatRelativeTime,
  getDefaultNotificationIconConfig,
  getNotificationActions,
} from "./notification-utils"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Delay in ms before marking as read on hover (prevents marking when scrolling).
const HOVER_READ_DELAY = 500

/** Maps notification action styles to button variants. */
function getButtonVariant(
  style?: NotificationAction["style"]
): "default" | "secondary" | "destructive" | "outline" | "ghost" {
  switch (style) {
    case "primary":
      return "default"
    case "destructive":
      return "destructive"
    case "outline":
      return "outline"
    case "ghost":
      return "ghost"
    case "secondary":
    default:
      return "secondary"
  }
}

/** Icon mapping for action button types. */
function getActionIcon(type: NotificationAction["type"]) {
  const iconMap: Record<
    NotificationAction["type"],
    React.ComponentType<{ className?: string }>
  > = {
    link: ArrowRight,
    external_link: ExternalLink,
    download: Download,
  }
  return iconMap[type]
}

export interface NotificationItemProps {
  notification: NotificationItemData
  onMarkAsRead?: (notificationId: string) => void
  /** Called when the notification row (not an action button) is clicked. */
  onViewDetails?: (notification: NotificationItemData) => void
  /** Called when an action button is clicked. Default behaviour (open URL /
   * download) is applied automatically unless `onActionClick` is provided. */
  onActionClick?: (action: NotificationAction, notification: NotificationItemData) => void
  compact?: boolean
  showActions?: boolean
  className?: string
  isSelected?: boolean
  /** Whether to mark as read on hover (with delay). Defaults to true. */
  markAsReadOnHover?: boolean
  /** Override the default type → icon mapping. */
  iconConfig?: Partial<Record<string, NotificationIconConfig>>
}

/** Resolve the icon config for a notification type. */
function resolveIconConfig(
  type: NotificationItemData["type"],
  override?: NotificationItemProps["iconConfig"]
): NotificationIconConfig {
  return override?.[type] ?? getDefaultNotificationIconConfig(type)
}

export function NotificationItem({
  notification,
  onMarkAsRead,
  onViewDetails,
  onActionClick,
  compact = false,
  showActions = false,
  className,
  isSelected = false,
  markAsReadOnHover = true,
  iconConfig,
}: NotificationItemProps) {
  const hoverTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null
  )

  const { icon: IconComponent, bgColor } = resolveIconConfig(
    notification.type,
    iconConfig
  )
  const isUnread = notification.readAt == null
  const relativeTime = formatRelativeTime(notification.createdAt)
  const actions = getNotificationActions(notification)

  const clearHoverTimeout = React.useCallback(() => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
      hoverTimeoutRef.current = null
    }
  }, [])

  const handleMouseEnter = React.useCallback(() => {
    if (!markAsReadOnHover || !isUnread || !onMarkAsRead) return
    hoverTimeoutRef.current = setTimeout(() => {
      onMarkAsRead(notification.id)
    }, HOVER_READ_DELAY)
  }, [markAsReadOnHover, isUnread, onMarkAsRead, notification.id])

  const handleMouseLeave = React.useCallback(() => {
    clearHoverTimeout()
  }, [clearHoverTimeout])

  React.useEffect(() => {
    return () => clearHoverTimeout()
  }, [clearHoverTimeout])

  const handleClick = () => {
    clearHoverTimeout()
    if (isUnread && onMarkAsRead) onMarkAsRead(notification.id)
    onViewDetails?.(notification)
  }

  const handleActionClick = (
    e: React.MouseEvent,
    action: NotificationAction
  ) => {
    e.stopPropagation()
    clearHoverTimeout()
    if (isUnread && onMarkAsRead) onMarkAsRead(notification.id)

    if (onActionClick) {
      onActionClick(action, notification)
      return
    }

    // Default behaviour when no custom handler is provided.
    if (action.type === "external_link" || action.url.startsWith("http")) {
      window.open(action.url, "_blank", "noopener,noreferrer")
    } else if (action.type === "download") {
      window.open(action.url, "_blank", "noopener,noreferrer")
    }
    // Internal links are left to the consumer via onActionClick to avoid
    // coupling to any router.
  }

  return (
    <div
      role="button"
      tabIndex={0}
      className={cn(
        "flex cursor-pointer items-start gap-3 px-4 py-3 transition-colors",
        isUnread ? "bg-background" : "bg-muted/30",
        isSelected && "bg-success/10",
        "hover:bg-accent/50",
        className
      )}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          handleClick()
        }
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Circular icon container */}
      <div
        className={cn(
          "mt-0.5 flex shrink-0 items-center justify-center rounded-full",
          compact ? "size-9" : "size-10",
          bgColor
        )}
      >
        <IconComponent
          className={cn("text-foreground", compact ? "size-4" : "size-5")}
        />
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            {isUnread && (
              <span className="size-2 shrink-0 rounded-full bg-warning" />
            )}
            <h4
              className={cn(
                "truncate text-sm leading-tight",
                isUnread
                  ? "font-semibold text-foreground"
                  : "font-medium text-muted-foreground"
              )}
            >
              {notification.title}
            </h4>
          </div>
          {relativeTime && (
            <span className="shrink-0 text-xs text-muted-foreground">
              {relativeTime}
            </span>
          )}
        </div>

        {!compact && (
          <p className="mt-1 pr-4 text-xs leading-relaxed text-muted-foreground">
            {notification.message}
          </p>
        )}

        {showActions && actions.length > 0 && (
          <div className="mt-3 flex flex-wrap justify-end gap-2">
            {actions.map((action) => {
              const ActionIcon = getActionIcon(action.type)
              return (
                <Button
                  key={action.id}
                  variant={getButtonVariant(action.style)}
                  size="sm"
                  onClick={(e) => handleActionClick(e, action)}
                  className="h-8"
                >
                  <ActionIcon className="mr-1.5 size-3.5" />
                  {action.label}
                </Button>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

/** Re-export the built-in type → icon map for consumers that want to extend it. */
export { getDefaultNotificationIconConfig } from "./notification-utils"
export type {
  NotificationAction,
  NotificationIconConfig,
  NotificationItemData,
} from "./types"
