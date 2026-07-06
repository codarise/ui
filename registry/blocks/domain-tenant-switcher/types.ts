export type DomainRole = "Owner" | "Admin" | "Member"

export interface Domain {
  id: string
  name: string
  /** Optional avatar image URL. Falls back to initials. */
  avatar?: string
  role: DomainRole
}

export interface Tenant {
  id: string
  /** Id of the domain this tenant belongs to. */
  domainId: string
  name: string
  /** Optional avatar image URL. Falls back to initials. */
  avatar?: string
}

export interface DomainTenantSwitcherContentProps {
  domains: Domain[]
  /** All tenants across all domains. Filtered internally by the selected domain. */
  tenants: Tenant[]
  selectedDomainId: string
  selectedTenantId: string
  onDomainChange: (domainId: string) => void
  onTenantChange: (tenantId: string) => void
  onCreateDomain: () => void
  /** Called with the currently selected domain id. */
  onCreateTenant: (domainId: string) => void
  onOpenDomainSettings: (domainId: string) => void
  onOpenTenantSettings: (tenantId: string) => void
  /** Per-column loading state — renders skeleton rows. */
  loadingDomains?: boolean
  loadingTenants?: boolean
  /** Per-column error state — renders an error retry card. */
  domainsError?: boolean
  tenantsError?: boolean
  /** Retry callbacks for the error states. */
  onRetryDomains?: () => void
  onRetryTenants?: () => void
  /** Called when the popover/sheet should close (e.g. after a tenant switch). */
  onClose?: () => void
  className?: string
}
