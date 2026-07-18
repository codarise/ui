import {
  Bell,
  ChevronLeft,
  ChevronRight,
  Layout,
  LogOut,
  Menu,
  MoreHorizontal,
} from "lucide-react"
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { getInitials } from "@/lib/initials"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export interface NavigationItem {
  name: string
  href: string
  icon: ComponentType<{ className?: string }>
  badge?: string
  description?: string
  children?: NavigationItem[]
  /** When true, only highlights on an exact href match. */
  exact?: boolean
}

export interface NavigationGroup {
  title: string
  icon?: ComponentType<{ className?: string }>
  items: NavigationItem[]
  /**
   * When set, the group trigger renders as a link and navigates to this href
   * while also drilling into the group in a single click.
   */
  href?: string
  /** When true, group starts collapsed. */
  defaultClosed?: boolean
}

export interface SidebarUser {
  name: string
  email?: string
  /**
   * Initials shown in the avatar fallback. When omitted, they are
   * auto-derived from `name` via `getInitials` (e.g. "Felix Höbel" → "FH").
   */
  initials?: string
  /** Optional avatar image URL. Falls back to initials. */
  avatarUrl?: string
  /** Label shown under the name (e.g. "Admin in Project X"). */
  roleLabel?: string
}

export interface SidebarMenuItem {
  label: string
  href: string
  icon?: ComponentType<{ className?: string }>
}

/** Optional notifications bell rendered next to the user trigger. */
export interface SidebarNotificationAction {
  onClick?: () => void
  /** Unread count badge. Hidden when 0/undefined. */
  count?: number
  /** Accessible label for the bell button. Default: "Notifications". */
  label?: string
}

/* ------------------------------------------------------------------ */
/* Provider + Context                                                  */
/* ------------------------------------------------------------------ */

interface SidebarContextValue {
  isOpen: boolean
  isMobile: boolean
  toggle: () => void
  close: () => void
  open: () => void
}

const SidebarContext = createContext<SidebarContextValue | undefined>(undefined)

export interface SidebarProviderProps {
  children: ReactNode
  /** Initial open state (desktop). Default: true on desktop, false on mobile. */
  defaultOpen?: boolean
  /** Persist open state to localStorage under this key. Default: "sidebar-open". */
  storageKey?: string
  /** Mobile breakpoint in px. Default: 1024 (lg). */
  mobileBreakpoint?: number
}

export function SidebarProvider({
  children,
  defaultOpen,
  storageKey = "sidebar-open",
  mobileBreakpoint = 1024,
}: SidebarProviderProps) {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false
    return window.innerWidth < mobileBreakpoint
  })
  const [isOpen, setIsOpen] = useState(() => {
    if (typeof window === "undefined") return true
    if (defaultOpen !== undefined) return defaultOpen
    const saved = localStorage.getItem(storageKey)
    if (saved !== null) {
      try {
        return JSON.parse(saved) as boolean
      } catch {
        // ignore malformed
      }
    }
    return window.innerWidth >= mobileBreakpoint
  })

  useEffect(() => {
    let currentIsMobile = window.innerWidth < mobileBreakpoint
    const checkMobile = () => {
      const nextIsMobile = window.innerWidth < mobileBreakpoint
      if (nextIsMobile === currentIsMobile) return
      currentIsMobile = nextIsMobile
      setIsMobile(nextIsMobile)
      setIsOpen(!nextIsMobile)
    }
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [mobileBreakpoint])

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(isOpen))
  }, [isOpen, storageKey])

  const value: SidebarContextValue = {
    isOpen,
    isMobile,
    toggle: () => setIsOpen((v) => !v),
    close: () => setIsOpen(false),
    open: () => setIsOpen(true),
  }

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  )
}

export function useSidebar() {
  const ctx = useContext(SidebarContext)
  if (!ctx) throw new Error("useSidebar must be used within a SidebarProvider")
  return ctx
}

/* ------------------------------------------------------------------ */
/* Sidebar shell                                                       */
/* ------------------------------------------------------------------ */

export interface SidebarProps {
  children: ReactNode
  className?: string
}

export function Sidebar({ children, className }: SidebarProps) {
  const { isOpen } = useSidebar()
  return (
    <aside
      data-slot="sidebar"
      className={cn(
        "fixed top-0 left-0 z-40 h-full bg-sidebar",
        "transition-[width,transform] duration-300 ease-in-out",
        "lg:relative lg:translate-x-0",
        isOpen
          ? "w-72 translate-x-0"
          : "w-16 -translate-x-full lg:translate-x-0",
        className
      )}
    >
      <div className="flex h-full flex-col overflow-hidden">{children}</div>
    </aside>
  )
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

export interface SidebarHeaderProps {
  /** Logo / brand shown when sidebar is open. */
  logo?: ReactNode
  /** Compact brand shown when sidebar is collapsed. */
  collapsedLogo?: ReactNode
  className?: string
}

export function SidebarHeader({
  logo,
  collapsedLogo,
  className,
}: SidebarHeaderProps) {
  const { isOpen, toggle } = useSidebar()
  return (
    <div data-slot="sidebar-header" className="pt-px">
      <div
        className={cn(
          "relative flex h-12 items-center justify-between fade-in px-3",
          className
        )}
      >
        {isOpen ? (
          <>
            {logo}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggle}
              className="hidden size-8 sm:block"
              aria-label="Collapse sidebar"
            >
              <Layout className="size-4 text-muted-foreground" />
            </Button>
          </>
        ) : (
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={toggle}
                aria-label="Open sidebar"
                className="rounded-full ring-1 ring-border focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none"
              >
                {collapsedLogo ?? (
                  <Badge
                    variant="outline"
                    className="text-brand-gradient flex size-9 cursor-pointer items-center justify-center rounded-full text-xs"
                  >
                    D
                  </Badge>
                )}
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">Open sidebar</TooltipContent>
          </Tooltip>
        )}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Nav                                                                 */
/* ------------------------------------------------------------------ */

export interface SidebarNavProps {
  groups: NavigationGroup[]
  /** Optional top-level items rendered above the groups (always visible). */
  items?: NavigationItem[]
  /** Current path used for active-item highlighting. */
  activeHref?: string
  onItemClick?: () => void
  className?: string
}

export function SidebarNav({
  groups,
  items,
  activeHref = "",
  onItemClick,
  className,
}: SidebarNavProps) {
  const { isOpen } = useSidebar()
  const groupsRef = useRef(groups)
  groupsRef.current = groups
  const [drilledGroup, setDrilledGroup] = useState<number | null>(() => {
    if (!activeHref) return null
    const idx = groups.findIndex((group) => groupContainsActive(group, activeHref))
    return idx === -1 ? null : idx
  })
  const [exitingGroup, setExitingGroup] = useState<number | null>(null)
  const [userInteracted, setUserInteracted] = useState(false)
  const isCollapsed = !isOpen

  useEffect(() => {
    if (userInteracted || !activeHref) return
    const idx = groupsRef.current.findIndex((group) => groupContainsActive(group, activeHref))
    setDrilledGroup((current) => (idx === -1 ? current : idx))
  }, [activeHref, userInteracted])

  const handleDrillIn = (index: number) => {
    setExitingGroup(null)
    setDrilledGroup(index)
    setUserInteracted(true)
  }

  const handleBack = () => {
    if (drilledGroup === null) return
    setExitingGroup(drilledGroup)
    setDrilledGroup(null)
    setUserInteracted(true)
  }

  const handleTransitionEnd = () => {
    if (drilledGroup === null) setExitingGroup(null)
  }

  if (isCollapsed) {
    return (
      <nav
        data-slot="sidebar-nav"
        className={cn("flex-1 space-y-3 px-3 pb-3", className)}
      >
        {items?.length ? (
          <div className="space-y-1">
            {items.map((item) => (
              <SidebarItem
                key={item.href}
                item={item}
                isCollapsed
                activeHref={activeHref}
                onClick={onItemClick}
              />
            ))}
          </div>
        ) : null}
        {groups.map((group, index) => (
          <div key={`${group.title}-${index}`} className="space-y-1">
            {group.items.map((item) => (
              <SidebarItem
                key={item.href}
                item={item}
                isCollapsed
                activeHref={activeHref}
                onClick={onItemClick}
              />
            ))}
          </div>
        ))}
      </nav>
    )
  }

  const drilledIndex = drilledGroup ?? exitingGroup
  const isDrilling = drilledGroup !== null

  return (
    <nav
      data-slot="sidebar-nav"
      className={cn("flex-1 px-3 pb-5", className)}
    >
      {items?.length ? (
        <div className="space-y-1 pb-3">
          {items.map((item) => (
            <SidebarItem
              key={item.href}
              item={item}
              activeHref={activeHref}
              onClick={onItemClick}
            />
          ))}
        </div>
      ) : null}
      <div className="relative grid overflow-hidden [grid-template-areas:'stack']">
        <div
          onTransitionEnd={handleTransitionEnd}
          className={cn(
            "[grid-area:stack] w-full space-y-3 motion-reduce:transition-none",
            "transition-[transform,opacity,filter] duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
            isDrilling && "pointer-events-none opacity-0 blur-[2px]"
          )}
          style={{
            transform: isDrilling ? "translateX(-8px)" : "translateX(0)",
          }}
        >
          {groups.map((group, index) => (
            <SidebarGroupTrigger
              key={`${group.title}-${index}`}
              group={group}
              activeHref={activeHref}
              onDrillIn={() => handleDrillIn(index)}
            />
          ))}
        </div>
        <div
          className={cn(
            "[grid-area:stack] w-full space-y-3 motion-reduce:transition-none",
            "transition-[transform,opacity,filter] duration-200 ease-[cubic-bezier(0.2,0,0,1)]"
          )}
          style={{
            transform: isDrilling ? "translateX(0)" : "translateX(100%)",
            opacity: isDrilling ? 1 : 0,
          }}
        >
          {drilledIndex !== null ? (
            <SidebarDrilledView
              group={groups[drilledIndex]}
              activeHref={activeHref}
              onItemClick={onItemClick}
              onBack={handleBack}
            />
          ) : null}
        </div>
      </div>
    </nav>
  )
}

/* ------------------------------------------------------------------ */
/* Group trigger (drill-in)                                            */
/* ------------------------------------------------------------------ */

interface SidebarGroupTriggerProps {
  group: NavigationGroup
  activeHref?: string
  onDrillIn: () => void
}

function SidebarGroupTrigger({
  group,
  activeHref = "",
  onDrillIn,
}: SidebarGroupTriggerProps) {
  const { isMobile, close } = useSidebar()
  const Icon = group.icon
  const active = group.href
    ? isHrefActive(group.href, activeHref) &&
      !groupHasActiveChild(group, activeHref)
    : false
  const Trigger = group.href ? "a" : "button"
  return (
    <div className="w-full">
      <Trigger
        {...(group.href ? { href: group.href } : { type: "button" })}
        onClick={() => {
          onDrillIn()
          if (group.href && isMobile) close()
        }}
        className={cn(
          "group flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 transition-[color,background-color] duration-200",
          "cursor-pointer hover:bg-muted/50 hover:text-accent-foreground",
          "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
          active && "bg-muted/50 text-accent-foreground"
        )}
      >
        <span className="flex min-w-0 items-center gap-2">
          {Icon ? (
            <Icon className={cn(
              "size-4 shrink-0 transition-colors",
              active
                ? "text-foreground/50"
                : "text-muted-foreground group-hover:text-accent-foreground"
            )} />
          ) : null}
          <span className="truncate text-sm font-medium text-foreground">
            {group.title}
          </span>
        </span>
        <ChevronRight className="size-4 shrink-0 text-foreground/25 group-hover:text-accent-foreground" />
      </Trigger>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Drilled-in group view                                              */
/* ------------------------------------------------------------------ */

interface SidebarDrilledViewProps {
  group: NavigationGroup
  activeHref?: string
  onItemClick?: () => void
  onBack: () => void
}

function SidebarDrilledView({
  group,
  activeHref = "",
  onItemClick,
  onBack,
}: SidebarDrilledViewProps) {
  return (
    <div className="w-full">
      <button
        type="button"
        onClick={onBack}
        className={cn(
          "group flex w-full items-center gap-1 rounded-lg p-0 transition-[color,background-color] duration-200",
          "cursor-pointer hover:bg-muted/50 hover:text-accent-foreground",
          "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
        )}
      >
        <span className="flex size-9 shrink-0 place-content-center items-center">
          <ChevronLeft className="size-4 shrink-0 text-muted-foreground group-hover:text-accent-foreground" />
        </span>
        <span className="flex-1 truncate text-center text-sm font-medium text-foreground">
          {group.title}
        </span>
        <span className="size-9 shrink-0" aria-hidden="true" />
      </button>
      <div className="mt-1 space-y-1">
        {group.items.map((item) => (
          <SidebarItem
            key={item.href}
            item={item}
            activeHref={activeHref}
            onClick={onItemClick}
          />
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Item                                                                */
/* ------------------------------------------------------------------ */

interface SidebarItemProps {
  item: NavigationItem
  isCollapsed?: boolean
  activeHref?: string
  onClick?: () => void
}

function isHrefActive(href: string, activeHref: string, exact = false): boolean {
  if (exact) return activeHref === href
  if (activeHref === href) return true
  if (href === "/") return false
  if (activeHref.startsWith(href)) {
    const nextChar = activeHref.charAt(href.length)
    return nextChar === "/" || nextChar === "?" || nextChar === ""
  }
  return false
}

function isItemActive(item: NavigationItem, activeHref: string): boolean {
  return isHrefActive(item.href, activeHref, item.exact)
}

function itemContainsActive(item: NavigationItem, activeHref: string): boolean {
  if (isItemActive(item, activeHref)) return true
  return (item.children ?? []).some((child) => itemContainsActive(child, activeHref))
}

function groupContainsActive(group: NavigationGroup, activeHref: string): boolean {
  if (group.href && isHrefActive(group.href, activeHref)) return true
  return group.items.some((item) => itemContainsActive(item, activeHref))
}

function groupHasActiveChild(group: NavigationGroup, activeHref: string): boolean {
  return group.items.some((item) => itemContainsActive(item, activeHref))
}

function SidebarItem({
  item,
  isCollapsed = false,
  activeHref = "",
  onClick,
}: SidebarItemProps) {
  const { isMobile, close } = useSidebar()
  const Icon = item.icon
  const childItems = item.children ?? []
  const hasChildren = childItems.length > 0
  const active =
    isItemActive(item, activeHref) &&
    !(hasChildren && childItems.some((c) => itemContainsActive(c, activeHref)))
  const sectionActive =
    hasChildren &&
    (activeHref === item.href || activeHref.startsWith(`${item.href}/`))

  const handleClick = () => {
    onClick?.()
    if (isMobile) close()
  }

  const content = (
    // NOTE: Uses a plain <a> — replace with your router's <Link> in your app.
    <a
      href={item.href}
      onClick={handleClick}
      className={cn(
        "group flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-[color,background-color] duration-200",
        "hover:bg-muted/50 hover:text-accent-foreground",
        "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
        active ? "bg-muted/50 text-accent-foreground" : "text-foreground"
      )}
    >
      <Icon
        className={cn(
          "size-4 shrink-0 transition-colors",
          active
            ? "text-foreground/50"
            : "text-muted-foreground group-hover:text-accent-foreground"
        )}
      />
      {!isCollapsed && (
        <>
          <span className="line-clamp-1 truncate">{item.name}</span>
          {item.badge && (
            <Badge
              variant="secondary"
              className="ml-auto bg-background/50 shadow-sm"
            >
              {item.badge}
            </Badge>
          )}
        </>
      )}
    </a>
  )

  if (isCollapsed) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>{content}</TooltipTrigger>
        <TooltipContent side="right">{item.name}</TooltipContent>
      </Tooltip>
    )
  }

  if (hasChildren) {
    return (
      <div className="space-y-1">
        {content}
        {sectionActive && (
          <div className="ml-4 space-y-1 border-l border-border/40 pl-2">
            {childItems.map((child) => (
              <SidebarItem
                key={child.href}
                item={child}
                activeHref={activeHref}
                onClick={onClick}
              />
            ))}
          </div>
        )}
      </div>
    )
  }

  return content
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export interface SidebarFooterProps {
  user: SidebarUser
  /** Extra nodes rendered in the dropdown header (e.g. theme toggle). */
  extra?: ReactNode
  menuItems?: SidebarMenuItem[]
  onLogout?: () => void
  /** Optional notifications bell rendered next to the user trigger. */
  notifications?: SidebarNotificationAction
  /**
   * Custom notification node rendered in place of the default bell
   * (e.g. a popover-backed NotificationBell). Lets you drop in a richer
   * notifications experience without coupling the sidebar to a specific
   * notifications implementation. Ignored when the sidebar is collapsed.
   */
  notificationsNode?: ReactNode
  className?: string
}

export function SidebarFooter({
  user,
  extra,
  menuItems = [],
  onLogout,
  notifications,
  notificationsNode,
  className,
}: SidebarFooterProps) {
  const { isOpen, isMobile, close } = useSidebar()

  const handleNavigationClick = () => {
    if (isMobile) close()
  }

  const initials = user.initials ?? getInitials(user.name)

  const avatar = (
    <Avatar size="sm">
      {user.avatarUrl ? (
        <AvatarImage src={user.avatarUrl} alt={user.name} />
      ) : null}
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  )

  const collapsedAvatar = (
    <Avatar>
      {user.avatarUrl ? (
        <AvatarImage src={user.avatarUrl} alt={user.name} />
      ) : null}
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  )

  return (
    <div
      data-slot="sidebar-footer"
      className={cn(
        "mx-auto w-full px-3 pb-3 md:right-0 md:bottom-0 md:left-0",
        className
      )}
    >
      <DropdownMenu>
        <div
          className={cn(
            "flex items-center gap-1",
            !isOpen && "justify-center"
          )}
        >
          <DropdownMenuTrigger asChild>
            {isOpen ? (
              <button
                type="button"
                className={cn(
                  "group/row relative flex h-9 w-full min-w-0 items-center gap-2 rounded-lg pl-2.5 pr-2",
                  "cursor-pointer transition-[color,background-color] duration-200",
                  "hover:bg-muted/60 hover:text-accent-foreground",
                  "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
                  "data-[state=open]:bg-muted/60 data-[state=open]:text-accent-foreground"
                )}
              >
                {avatar}
                <span className="flex-1 truncate text-left text-sm font-medium text-foreground">
                  {user.name}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-6 shrink-0 place-content-center rounded-md border border-border bg-background text-muted-foreground",
                    "transition-[color,background-color] duration-200",
                    "group-hover/row:bg-muted group-hover/row:text-foreground"
                  )}
                >
                  <MoreHorizontal className="size-3" />
                </span>
              </button>
            ) : (
              <button
                type="button"
                aria-label="User menu"
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-lg",
                  "cursor-pointer transition-[color,background-color] duration-200",
                  "hover:bg-muted/60 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                )}
              >
                {collapsedAvatar}
              </button>
            )}
          </DropdownMenuTrigger>

          {isOpen && notificationsNode
            ? notificationsNode
            : isOpen && notifications
              ? (
                <button
                  type="button"
                  onClick={notifications.onClick}
                  aria-label={notifications.label ?? "Notifications"}
                  className={cn(
                    "relative grid size-6 shrink-0 place-content-center rounded-md text-muted-foreground",
                    "cursor-pointer transition-[color,background-color] duration-200",
                    "hover:bg-muted/60 hover:text-foreground",
                    "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                  )}
                >
                  <Bell className="size-4" />
                  {notifications.count ? (
                    <span
                      className={cn(
                        "absolute -top-1.75 -right-0.75 grid min-w-3.5 place-content-center rounded-md",
                        "bg-primary px-1.5 py-0.5 text-[0.75rem] font-medium leading-none text-primary-foreground"
                      )}
                    >
                      {notifications.count > 99 ? "99+" : notifications.count}
                    </span>
                  ) : null}
                </button>
              )
              : null}
        </div>
        <DropdownMenuContent
          align="end"
          className="w-72 space-y-1"
          side="top"
          sideOffset={8}
        >
          {(user.email || user.roleLabel) && (
            <DropdownMenuLabel className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 flex-col gap-0.5">
                  {user.roleLabel && (
                    <span className="truncate text-xs text-muted-foreground">
                      {user.roleLabel}
                    </span>
                  )}
                  {user.email && (
                    <span className="truncate text-xs text-muted-foreground">
                      {user.email}
                    </span>
                  )}
                </div>
                {extra}
              </div>
            </DropdownMenuLabel>
          )}
          {menuItems.length > 0 && (
            <>
              {(user.email || user.roleLabel) && <DropdownMenuSeparator />}
              {menuItems.map((menuItem) => {
                const ItemIcon = menuItem.icon
                return (
                  <DropdownMenuItem key={menuItem.href} asChild>
                    <a
                      href={menuItem.href}
                      onClick={handleNavigationClick}
                      className="flex cursor-pointer items-center gap-2"
                    >
                      {ItemIcon && (
                        <ItemIcon className="size-4 text-muted-foreground" />
                      )}
                      <span className="truncate">{menuItem.label}</span>
                    </a>
                  </DropdownMenuItem>
                )
              })}
            </>
          )}
          {onLogout && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={onLogout}
                className="cursor-pointer text-destructive focus:text-destructive"
              >
                <LogOut className="mr-2 size-4 opacity-50" />
                Sign out
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Mobile                                                              */
/* ------------------------------------------------------------------ */

export interface SidebarMobileProps {
  children: ReactNode
}

export function SidebarMobile({ children }: SidebarMobileProps) {
  const { isOpen, close, isMobile } = useSidebar()
  if (!isMobile) return null

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && close()}>
      <SheetContent side="left">
        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
        <SheetDescription className="sr-only">
          Main navigation menu
        </SheetDescription>
        <div className="flex h-full flex-col overflow-y-auto">{children}</div>
      </SheetContent>
    </Sheet>
  )
}

/* ------------------------------------------------------------------ */
/* Toggle                                                              */
/* ------------------------------------------------------------------ */

export interface SidebarToggleProps {
  className?: string
}

export function SidebarToggle({ className }: SidebarToggleProps) {
  const { toggle, isMobile } = useSidebar()
  if (!isMobile) return null

  return (
    <Button
      data-slot="sidebar-toggle"
      variant="ghost"
      size="sm"
      onClick={toggle}
      className={className}
      aria-label="Toggle navigation menu"
    >
      <Menu className="size-5" />
    </Button>
  )
}
