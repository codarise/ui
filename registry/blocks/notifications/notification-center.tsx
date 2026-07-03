import { Check } from "lucide-react"

import { groupNotificationsByDate } from "./notification-utils"
import { NotificationEmpty } from "./notification-empty"
import {
  NotificationItem,
  type NotificationItemProps,
} from "./notification-item"
import type { NotificationItemData } from "./types"

import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

export interface NotificationCenterProps {
  /** Notifications to render (already fetched). */
  notifications: NotificationItemData[]
  /** Unread count used for the "mark all as read" affordance. */
  unreadCount?: number
  /** Loading state renders a skeleton placeholder. */
  isLoading?: boolean
  /** Mutations */
  onMarkAsRead?: (notificationId: string) => void
  onMarkAllAsRead?: () => void
  /** Whether the "mark all as read" mutation is in-flight. */
  isMarkingAll?: boolean
  /** Called when a notification row is clicked. */
  onNotificationClick?: (notification: NotificationItemData) => void
  /** Forwarded to each NotificationItem. */
  itemProps?: Omit<NotificationItemProps, "notification" | "onMarkAsRead" | "onViewDetails">
  /** Show action buttons on each item. Defaults to true. */
  showActions?: boolean
  /** Max height of the scroll area. Default "400px". */
  maxHeight?: string
  /** Render a "View all" / "Settings" footer link. Provide a href or on ViewAll handler. */
  viewAllLabel?: string
  viewAllHref?: string
  onViewAll?: () => void
  /** Called when the popover/content should close (e.g. after a click). */
  onClose?: () => void
  className?: string
}

export function NotificationCenter({
  notifications,
  unreadCount = 0,
  isLoading = false,
  onMarkAsRead,
  onMarkAllAsRead,
  isMarkingAll = false,
  onNotificationClick,
  itemProps,
  showActions = true,
  maxHeight = "400px",
  viewAllLabel = "View Settings",
  viewAllHref,
  onViewAll,
  onClose,
  className,
}: NotificationCenterProps) {
  const groupedNotifications = groupNotificationsByDate(notifications)

  const handleMarkAsRead = (notificationId: string) => {
    onMarkAsRead?.(notificationId)
  }

  const handleMarkAllAsRead = () => {
    onMarkAllAsRead?.()
  }

  const handleNotificationClick = (notification: NotificationItemData) => {
    onNotificationClick?.(notification)
    onClose?.()
  }

  if (isLoading) {
    return (
      <div
        className={cn(
          "w-full overflow-hidden rounded-xl bg-background shadow-lg",
          className
        )}
      >
        <div className="border-b px-4 py-3">
          <div className="flex items-center justify-between">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-4 w-20" />
          </div>
        </div>
        <div className="p-0">
          <div className="px-4 py-2">
            <Skeleton className="h-4 w-12" />
          </div>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-start gap-3 px-4 py-3">
              <Skeleton className="size-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-full" />
              </div>
            </div>
          ))}
        </div>
        <div className="border-t px-4 py-3">
          <Skeleton className="mx-auto h-4 w-32" />
        </div>
      </div>
    )
  }

  return (
    <div className={cn("w-full overflow-hidden shadow-lg", className)}>
      {/* Header */}
      <div className="border-b px-4 py-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">
            Notifications
          </h2>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleMarkAllAsRead}
              disabled={isMarkingAll || !onMarkAllAsRead}
            >
              <Check className="mr-1 size-4" />
              Mark all as read
            </Button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-0">
        {notifications.length === 0 ? (
          <div className="py-12">
            <NotificationEmpty
              variant="no-notifications"
              title="No notifications"
              description="You're all caught up!"
            />
          </div>
        ) : (
          <div className="overflow-y-auto" style={{ maxHeight }}>
            {groupedNotifications.map((group) => (
              <div key={group.label}>
                <div className="sticky top-0 z-10 bg-muted/30 px-4 py-2">
                  <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {group.label}
                  </span>
                </div>
                <div className="divide-y divide-border/50">
                  {group.notifications.map((notification) => (
                    <NotificationItem
                      key={notification.id}
                      notification={notification}
                      onMarkAsRead={handleMarkAsRead}
                      onViewDetails={handleNotificationClick}
                      compact={false}
                      showActions={showActions}
                      {...itemProps}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      {notifications.length > 0 && (viewAllHref || onViewAll) && (
        <div className="border-t px-4 py-3">
          {viewAllHref ? (
            <a
              href={viewAllHref}
              onClick={() => onClose?.()}
              className="block text-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {viewAllLabel}
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                onViewAll?.()
                onClose?.()
              }}
              className="block w-full text-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {viewAllLabel}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
