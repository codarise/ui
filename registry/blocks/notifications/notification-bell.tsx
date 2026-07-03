import { Bell, BellRing } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { NotificationCenter, type NotificationCenterProps } from "./notification-center"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

export interface NotificationBellProps
  extends Omit<
    NotificationCenterProps,
    "onClose" | "className"
  > {
  /** Trigger style. `icon` is a compact bell matching the sidebar footer; `button` is a labelled trigger. */
  variant?: "icon" | "button"
  showBadge?: boolean
  /** Trigger size (only affects the `icon` variant). */
  size?: "sm" | "md" | "lg"
  /** Accessible label for the trigger. */
  label?: string
  className?: string
  /** Extra class on the popover content. */
  popoverContentClassName?: string
}

const iconSizes = {
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
} as const

const badgeSizes = {
  sm: "min-w-3 text-[0.6rem]",
  md: "min-w-3.5 text-[0.65rem]",
  lg: "min-w-4 text-xs",
} as const

export function NotificationBell({
  variant = "icon",
  showBadge = true,
  size = "md",
  label = "Notifications",
  className,
  popoverContentClassName,
  ...center
}: NotificationBellProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [hasNewNotifications, setHasNewNotifications] = useState(false)
  const prevUnreadCountRef = useRef<number | undefined>(undefined)

  const unreadCount = center.unreadCount ?? 0

  // Detect new notifications by comparing count changes across renders.
  useEffect(() => {
    if (
      prevUnreadCountRef.current !== undefined &&
      unreadCount > prevUnreadCountRef.current
    ) {
      setHasNewNotifications(true)
      const timer = setTimeout(() => setHasNewNotifications(false), 5000)
      return () => clearTimeout(timer)
    }
    prevUnreadCountRef.current = unreadCount
  }, [unreadCount])

  const handleOpenChange = (open: boolean) => {
    if (open) setHasNewNotifications(false)
    setIsOpen(open)
  }

  const IconComponent =
    hasNewNotifications || unreadCount > 0 ? BellRing : Bell
  const iconSize = iconSizes[size]
  const badgeSize = badgeSizes[size]

  const srLabel =
    unreadCount > 0
      ? `${unreadCount} unread notifications`
      : "No unread notifications"

  const popoverContent = (
    <PopoverContent
      align="end"
      side="bottom"
      className={cn(
        "w-96 max-w-[calc(100vw-2rem)] p-0",
        popoverContentClassName
      )}
      sideOffset={8}
    >
      <NotificationCenter {...center} onClose={() => setIsOpen(false)} />
    </PopoverContent>
  )

  if (variant === "button") {
    return (
      <Popover open={isOpen} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className={cn("relative", className)}
            disabled={center.isLoading}
          >
            <IconComponent className={iconSize} />
            {showBadge && unreadCount > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center p-0 text-xs"
              >
                {unreadCount > 99 ? "99+" : unreadCount}
              </Badge>
            )}
            <span className="sr-only">{srLabel}</span>
          </Button>
        </PopoverTrigger>
        {popoverContent}
      </Popover>
    )
  }

  // Compact `icon` variant — styled to match the SidebarFooter notification bell.
  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={label}
          disabled={center.isLoading}
          className={cn(
            "relative grid size-6 shrink-0 place-content-center rounded-md text-muted-foreground",
            "cursor-pointer transition-[color,background-color] duration-200",
            "hover:bg-muted/60 hover:text-foreground",
            "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
            hasNewNotifications && "animate-pulse text-primary",
            className
          )}
        >
          <IconComponent className={iconSize} />

          {showBadge && unreadCount > 0 && (
            <span
              className={cn(
                "absolute -top-1.75 -right-0.75 grid place-content-center rounded-md",
                "bg-primary px-1.5 py-0.5 font-medium leading-none text-primary-foreground",
                badgeSize
              )}
            >
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}

          {hasNewNotifications && (
            <span className="absolute -top-0.5 -right-0.5 size-2.5 animate-ping rounded-full bg-destructive" />
          )}

          <span className="sr-only">{srLabel}</span>
        </button>
      </PopoverTrigger>
      {popoverContent}
    </Popover>
  )
}

export { NotificationCenter } from "./notification-center"
export { NotificationItem } from "./notification-item"
export { NotificationEmpty } from "./notification-empty"
export {
  formatRelativeTime,
  groupNotificationsByDate,
} from "./notification-utils"
export type {
  NotificationAction,
  NotificationChannel,
  NotificationGroup,
  NotificationIconConfig,
  NotificationItemData,
  NotificationPreference,
  NotificationPriority,
  NotificationType,
} from "./types"
