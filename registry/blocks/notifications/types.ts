/**
 * Notification delivery channels.
 */
export type NotificationChannel = "email" | "in_app" | "webhook" | "sms"

/**
 * Default notification type catalog. Consumer apps can extend this with their
 * own string values — pass an `iconConfig` override to `NotificationItem` /
 * `NotificationCenter` to map custom types to icons.
 */
export type NotificationType =
  | "project_invitation"
  | "project_member_added"
  | "project_member_removed"
  | "project_role_changed"
  | "billing_invoice_generated"
  | "billing_payment_due"
  | "billing_payment_failed"
  | "usage_threshold_warning"
  | "usage_limit_exceeded"
  | "api_key_expiring"
  | "api_key_expired"
  | "security_login_failed"
  | "security_suspicious_activity"
  | "system_maintenance"
  | "system_outage"
  // Allow arbitrary custom types without forcing consumers to redeclare.
  | (string & {})

/** Priority levels influence default toast/tooltip styling. */
export type NotificationPriority = "low" | "normal" | "high" | "critical"

/**
 * Action button attached to a notification (rendered when `showActions` is on).
 */
export interface NotificationAction {
  id: string
  label: string
  type: "link" | "external_link" | "download"
  url: string
  style?: "primary" | "secondary" | "destructive" | "outline" | "ghost"
}

/**
 * Framework-agnostic notification record. Map your API response onto this
 * shape — field names are camelCase by convention.
 */
export interface NotificationItemData {
  id: string
  type: NotificationType
  title: string
  message: string
  priority?: NotificationPriority
  /** Timestamp (ISO string or epoch ms) when the notification was read. `null`/`undefined` = unread. */
  readAt?: string | number | null
  /** Timestamp (ISO string or epoch ms) when the notification was created. */
  createdAt: string | number
  /** Optional expiry timestamp. */
  expiresAt?: string | number | null
  /** Optional related context (e.g. "project"). */
  contextType?: string | null
  /** Optional id of the related context object. */
  contextId?: string | null
  /** Optional metadata blob — may contain an `actions` array. */
  metadata?: Record<string, unknown> | null
}

export interface NotificationGroup {
  label: string
  notifications: NotificationItemData[]
}

/**
 * Per-type icon config. Override the default mapping by passing a custom object
 * to `NotificationItem` / `NotificationCenter`.
 */
export interface NotificationIconConfig {
  icon: React.ComponentType<{ className?: string }>
  bgColor: string
}

export interface NotificationPreference {
  notificationType: NotificationType
  enabled: boolean
  channels: NotificationChannel[]
}
