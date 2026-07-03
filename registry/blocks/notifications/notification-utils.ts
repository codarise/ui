import {
  Bell,
  CreditCard,
  Gauge,
  Home,
  Key,
  Settings,
  Shield,
  Users,
} from "lucide-react"

import type {
  NotificationAction,
  NotificationGroup,
  NotificationIconConfig,
  NotificationItemData,
  NotificationType,
} from "./types"

/**
 * Extract action buttons from a notification's metadata blob.
 * Expects `metadata.actions` to be an array of {@link NotificationAction}.
 */
export function getNotificationActions(
  notification: NotificationItemData
): NotificationAction[] {
  const metadata = notification.metadata
  if (!metadata || !Array.isArray(metadata.actions)) return []
  return metadata.actions as NotificationAction[]
}

/**
 * Group notifications into Today / Yesterday / Earlier buckets.
 */
export function groupNotificationsByDate(
  notifications: NotificationItemData[]
): NotificationGroup[] {
  const groups: NotificationGroup[] = []
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  const todayGroup: NotificationItemData[] = []
  const yesterdayGroup: NotificationItemData[] = []
  const olderGroup: NotificationItemData[] = []

  for (const notification of notifications) {
    const date = toDate(notification.createdAt)
    if (!date) {
      olderGroup.push(notification)
      continue
    }
    date.setHours(0, 0, 0, 0)
    if (date.getTime() === today.getTime()) todayGroup.push(notification)
    else if (date.getTime() === yesterday.getTime())
      yesterdayGroup.push(notification)
    else olderGroup.push(notification)
  }

  if (todayGroup.length > 0)
    groups.push({ label: "Today", notifications: todayGroup })
  if (yesterdayGroup.length > 0)
    groups.push({ label: "Yesterday", notifications: yesterdayGroup })
  if (olderGroup.length > 0)
    groups.push({ label: "Earlier", notifications: olderGroup })

  return groups
}

/** Values above this are treated as epoch milliseconds; at or below, as seconds. */
const UNIX_MS_THRESHOLD = 1e12

/**
 * Best-effort conversion of a backend date value to a JS Date.
 * Accepts epoch seconds/ms or ISO strings (with or without trailing `Z`).
 */
export function toDate(input: string | number | null | undefined): Date | null {
  if (input == null || input === "") return null
  if (typeof input === "number") {
    if (!Number.isFinite(input)) return null
    const ms = input > UNIX_MS_THRESHOLD ? input : input * 1000
    const d = new Date(ms)
    return Number.isNaN(d.getTime()) ? null : d
  }
  let normalized = input.trim()
  if (!/[+-]\d{2}:?\d{2}$|Z$/i.test(normalized)) normalized += "Z"
  const d = new Date(normalized)
  return Number.isNaN(d.getTime()) ? null : d
}

/**
 * Format a date as a relative time string (e.g. "2 hours ago"), falling back to
 * a locale date for older values. Dependency-free (no date-fns).
 */
export function formatRelativeTime(
  input: string | number | null | undefined,
  options?: { fallbackFormat?: string; maxHours?: number }
): string {
  const date = toDate(input)
  if (!date) return ""
  const { fallbackFormat = "medium", maxHours = 168 } = options ?? {}
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffSec = Math.round(diffMs / 1000)

  if (diffSec < 0) return "just now"
  if (diffSec < 45) return "just now"
  if (diffSec < 90) return "1 minute ago"
  const diffMin = Math.round(diffSec / 60)
  if (diffMin < 45) return `${diffMin} minutes ago`
  const diffHr = Math.round(diffMin / 60)
  if (diffHr < 24) return diffHr === 1 ? "1 hour ago" : `${diffHr} hours ago`
  const diffDay = Math.round(diffHr / 24)
  if (diffDay < 7) return diffDay === 1 ? "yesterday" : `${diffDay} days ago`

  if (diffMs > maxHours * 60 * 60 * 1000) {
    if (fallbackFormat === "medium" || fallbackFormat === "short") {
      return date.toLocaleDateString()
    }
    try {
      return date.toLocaleString()
    } catch {
      return date.toISOString()
    }
  }
  // Within maxHours but more than a week — use locale date.
  return date.toLocaleDateString()
}

/**
 * Default icon + background-color mapping for the built-in notification types.
 * Pass an override via the `iconConfig` prop to customise.
 */
export function getDefaultNotificationIconConfig(
  type: NotificationType
): NotificationIconConfig {
  const iconMap: Record<NotificationType, NotificationIconConfig> = {
    project_invitation: { icon: Users, bgColor: "bg-blue-500/10" },
    project_member_added: { icon: Users, bgColor: "bg-blue-500/10" },
    project_member_removed: { icon: Users, bgColor: "bg-blue-500/10" },
    project_role_changed: { icon: Users, bgColor: "bg-blue-500/10" },
    billing_invoice_generated: { icon: CreditCard, bgColor: "bg-emerald-500/10" },
    billing_payment_due: { icon: CreditCard, bgColor: "bg-warning/10" },
    billing_payment_failed: { icon: CreditCard, bgColor: "bg-destructive/10" },
    usage_threshold_warning: { icon: Gauge, bgColor: "bg-warning/10" },
    usage_limit_exceeded: { icon: Gauge, bgColor: "bg-destructive/10" },
    api_key_expiring: { icon: Key, bgColor: "bg-warning/10" },
    api_key_expired: { icon: Key, bgColor: "bg-destructive/10" },
    security_login_failed: { icon: Shield, bgColor: "bg-destructive/10" },
    security_suspicious_activity: {
      icon: Shield,
      bgColor: "bg-destructive/10",
    },
    system_maintenance: { icon: Settings, bgColor: "bg-muted" },
    system_outage: { icon: Home, bgColor: "bg-muted" },
  }
  return iconMap[type] ?? { icon: Bell, bgColor: "bg-muted" }
}
