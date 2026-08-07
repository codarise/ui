import * as React from "react"
import {
  ChevronRight,
  CircleAlert,
  Database,
  Home,
  Key,
  LayoutGrid,
  Mail,
  Settings,
  Sparkles,
  Terminal,
  TriangleAlert,
  User,
  Users,
} from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../registry/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "../../../registry/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../../../registry/ui/alert-dialog"
import {
  Attachment,
  AttachmentContent,
  AttachmentMedia,
} from "../../../registry/ui/attachment"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../registry/ui/avatar"
import { Badge } from "../../../registry/ui/badge"
import { Bubble, BubbleContent } from "../../../registry/ui/bubble"
import { Button } from "../../../registry/ui/button"
import { Calendar } from "../../../registry/ui/calendar"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../registry/ui/card"
import { Checkbox } from "../../../registry/ui/checkbox"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../../registry/ui/collapsible"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../../../registry/ui/command"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../registry/ui/dialog"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../../../registry/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../../registry/ui/dropdown-menu"
import { Empty, EmptyDescription, EmptyTitle } from "../../../registry/ui/empty"
import { Input } from "../../../registry/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "../../../registry/ui/input-group"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "../../../registry/ui/item"
import { Label } from "../../../registry/ui/label"
import {
  Message,
  MessageAvatar,
  MessageContent,
} from "../../../registry/ui/message"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../../registry/ui/popover"
import { Progress } from "../../../registry/ui/progress"
import {
  TenantAvatar,
  type Project,
} from "../../../registry/ui/tenant-avatar"
import { ScrollArea, ScrollBar } from "../../../registry/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../registry/ui/select"
import { Separator } from "../../../registry/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../../../registry/ui/sheet"
import { Skeleton } from "../../../registry/ui/skeleton"
import { Slider } from "../../../registry/ui/slider"
import { Spinner } from "../../../registry/ui/spinner"
import { Switch } from "../../../registry/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../registry/ui/table"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../../registry/ui/tabs"
import { Textarea } from "../../../registry/ui/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../../../registry/ui/tooltip"

import { CopyButton } from "../../../registry/custom/copy-button"
import { GlowBackdrop } from "../../../registry/custom/glow-backdrop"
import { IconWrapper } from "../../../registry/custom/icon-wrapper"
import { Kbd } from "../../../registry/custom/kbd"
import { Marker } from "../../../registry/custom/marker"
import { SearchInput } from "../../../registry/custom/search-input"
import { SparkleSpinner } from "../../../registry/custom/sparklespinner"
import { Stepper } from "../../../registry/custom/stepper"
import { TextShimmer } from "../../../registry/custom/text-shimmer"
import { ThemeToggle } from "../../../registry/custom/theme-toggle"

import {
  ChatBubble,
  ChatBubbleContent,
} from "../../../registry/blocks/chat-bubble"
import { ChatMarker } from "../../../registry/blocks/chat-marker"
import { ChatMessageRow } from "../../../registry/blocks/chat-message-row"
import { BentoCard } from "../../../registry/blocks/bento-card"
import { ErrorState } from "../../../registry/blocks/error-state"
import { FeaturedCard } from "../../../registry/blocks/featured-card"
import { ModelCard } from "../../../registry/blocks/model-card"
import {
  ModelSelect,
  type ModelOption,
} from "../../../registry/blocks/model-select"
import {
  PageContent,
  PageHeader,
  PageLayout,
  PageSection,
} from "../../../registry/blocks/page-layout"
import { ProjectSwitcher } from "../../../registry/blocks/project-switcher"
import { LoadingState } from "../../../registry/blocks/loading-state"
import { ThinkingDisplay } from "../../../registry/blocks/thinking-display"
import { UploadDropzone } from "../../../registry/blocks/upload-dropzone"
import {
  DomainTenantSwitcher,
  type Domain,
  type Tenant,
} from "../../../registry/blocks/domain-tenant-switcher"
import {
  NotificationBell,
  NotificationCenter,
  type NotificationItemData,
} from "../../../registry/blocks/notifications/notification-bell"
import {
  Sidebar,
  SidebarFooter,
  SidebarHeader,
  SidebarNav,
  SidebarProvider,
  type NavigationGroup,
} from "../../../registry/blocks/sidebar"

function Row({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-center gap-3">{children}</div>
}

function AlertDialogDemo() {
  const [open, setOpen] = React.useState(false)
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Delete account</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your
            account.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog title</DialogTitle>
          <DialogDescription>
            A window overlaid on the primary window.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button>Confirm</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Open drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Drawer title</DrawerTitle>
          <DrawerDescription>
            A panel that slides in from the bottom.
          </DrawerDescription>
        </DrawerHeader>
        <div className="px-4 pb-4">
          <p className="text-sm text-muted-foreground">Drawer body content.</p>
        </div>
        <DrawerFooter>
          <Button>Submit</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          Menu <ChevronRight className="rotate-90" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Account</DropdownMenuLabel>
        <DropdownMenuItem>
          <User /> Profile
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings /> Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium">Popover content</p>
          <p className="text-xs text-muted-foreground">
            Rich content in a portal.
          </p>
        </div>
      </PopoverContent>
    </Popover>
  )
}

function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open sheet</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Sheet title</SheetTitle>
          <SheetDescription>
            A panel that slides in from the side.
          </SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  )
}

function CollapsibleDemo() {
  const [open, setOpen] = React.useState(true)
  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <div className="flex items-center gap-2">
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm">
            {open ? "Hide" : "Show"} details
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent className="mt-2">
        <p className="text-sm text-muted-foreground">
          Collapsible panel content.
        </p>
      </CollapsibleContent>
    </Collapsible>
  )
}

function SwitchDemo() {
  const [checked, setChecked] = React.useState(true)
  return (
    <div className="flex items-center gap-3">
      <Switch checked={checked} onCheckedChange={setChecked} />
      <Label>Airplane mode</Label>
    </div>
  )
}

function SliderDemo() {
  const [value, setValue] = React.useState([60])
  return (
    <div className="w-full max-w-xs">
      <Slider value={value} onValueChange={setValue} max={100} step={1} />
    </div>
  )
}

const MOCK_NOTIFICATIONS: NotificationItemData[] = [
  {
    id: "n1",
    type: "project_invitation",
    title: "Project invitation",
    message: "You've been invited to join Project Atlas as a maintainer.",
    priority: "high",
    readAt: null,
    createdAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    metadata: {
      actions: [
        {
          id: "accept",
          label: "Accept",
          type: "link",
          url: "#",
          style: "primary",
        },
        {
          id: "decline",
          label: "Decline",
          type: "link",
          url: "#",
          style: "ghost",
        },
      ],
    },
  },
  {
    id: "n2",
    type: "billing_payment_failed",
    title: "Payment failed",
    message: "Your latest invoice payment could not be processed. Update your billing details.",
    priority: "critical",
    readAt: null,
    createdAt: new Date(Date.now() - 55 * 60 * 1000).toISOString(),
    metadata: {
      actions: [
        {
          id: "fix",
          label: "Update payment",
          type: "link",
          url: "#",
          style: "primary",
        },
      ],
    },
  },
  {
    id: "n3",
    type: "api_key_expiring",
    title: "API key expiring soon",
    message: "Your production key expires in 3 days. Rotate it to avoid downtime.",
    priority: "normal",
    readAt: null,
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    metadata: {
      actions: [
        {
          id: "rotate",
          label: "Rotate key",
          type: "link",
          url: "#",
          style: "secondary",
        },
      ],
    },
  },
  {
    id: "n4",
    type: "system_maintenance",
    title: "Scheduled maintenance",
    message: "The platform will be in read-only mode on Sunday from 02:00–04:00 UTC.",
    priority: "low",
    readAt: new Date(Date.now() - 26 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 26 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "n5",
    type: "usage_threshold_warning",
    title: "Usage at 80%",
    message: "You've used 80% of your monthly token quota. Consider upgrading your plan.",
    priority: "normal",
    readAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

function useMockNotifications() {
  const [readIds, setReadIds] = React.useState<Set<string>>(new Set())
  const markAsRead = (id: string) =>
    setReadIds((prev) => {
      const next = new Set(prev)
      next.add(id)
      return next
    })
  const markAllAsRead = () =>
    setReadIds(new Set(MOCK_NOTIFICATIONS.map((n) => n.id)))
  const notifications = MOCK_NOTIFICATIONS.map((n) =>
    readIds.has(n.id)
      ? { ...n, readAt: new Date().toISOString() }
      : n
  )
  const unreadCount = notifications.filter((n) => n.readAt == null).length
  return { notifications, unreadCount, markAsRead, markAllAsRead }
}

function NotificationsPreview() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } =
    useMockNotifications()
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <Row>
        <NotificationBell
          variant="icon"
          notifications={notifications}
          unreadCount={unreadCount}
          onMarkAsRead={markAsRead}
          onMarkAllAsRead={markAllAsRead}
          viewAllHref="#"
          viewAllLabel="View all"
        />
        <NotificationBell
          variant="button"
          notifications={notifications}
          unreadCount={unreadCount}
          onMarkAsRead={markAsRead}
          onMarkAllAsRead={markAllAsRead}
          viewAllHref="#"
          viewAllLabel="View all"
        />
      </Row>
      <div className="w-full max-w-sm overflow-hidden rounded-lg border border-border">
        <NotificationCenter
          notifications={notifications}
          unreadCount={unreadCount}
          onMarkAsRead={markAsRead}
          onMarkAllAsRead={markAllAsRead}
          viewAllHref="#"
          viewAllLabel="View all"
        />
      </div>
    </div>
  )
}

const SHOWCASE_NAV_GROUPS: NavigationGroup[] = [
  {
    title: "Project",
    icon: LayoutGrid,
    items: [
      { name: "Dashboard", href: "/projects/1", icon: LayoutGrid, exact: true },
      { name: "Agents", href: "/projects/1/agents", icon: Sparkles, badge: "3" },
      { name: "Members", href: "/projects/1/members", icon: Users },
    ],
  },
  {
    title: "Settings",
    icon: Settings,
    items: [
      { name: "API Keys", href: "/projects/1/api-keys", icon: Key },
      { name: "Integrations", href: "/projects/1/integrations", icon: Settings },
    ],
  },
]

const SHOWCASE_STATS = [
  { label: "Total agents", value: "12" },
  { label: "Active runs", value: "4" },
  { label: "Tokens used", value: "1.2M" },
  { label: "Avg latency", value: "420ms" },
]

const SHOWCASE_AGENTS = [
  {
    name: "research-assistant",
    model: "llama-3.1-405b",
    updated: "updated 2h ago",
    icon: Sparkles,
    badge: "Active" as const,
    badgeVariant: "secondary" as const,
  },
  {
    name: "code-reviewer",
    model: "mistral-medium",
    updated: "updated 1d ago",
    icon: Terminal,
    badge: "Idle" as const,
    badgeVariant: "outline" as const,
  },
]

const TENANT_AVATAR_SIZES = ["sm", "md", "lg", "xl"] as const

/**
 * A realistic app-shell demo combining `sidebar` + `page-layout` + `card`.
 * Showcases PageHeader (back button, title, description, actions),
 * PageSection, and the staggered PageContent enter animation.
 */
function ShowcaseLayout() {
  return (
    <div className="w-full overflow-hidden rounded-lg border border-border">
      <SidebarProvider defaultOpen>
        <div className="flex h-[28rem]">
          <Sidebar className="!relative !w-60 !translate-x-0 border-r border-border">
            <SidebarHeader
              logo={
                <span className="flex items-center gap-2 text-sm font-semibold">
                  codarise<span className="text-muted-foreground">-ui</span>
                </span>
              }
            />
            <ScrollArea className="min-h-0 flex-1">
              <SidebarNav groups={SHOWCASE_NAV_GROUPS} activeHref="/projects/1/agents" />
            </ScrollArea>
            <SidebarFooter
              user={{
                name: "Felix Höbel",
                initials: "FH",
                avatarUrl: "https://github.com/felixhoebel.png",
                roleLabel: "Owner in Codarise",
              }}
              menuItems={[
                { label: "Profile", href: "/settings", icon: User },
                { label: "Billing", href: "/billing", icon: Mail },
              ]}
              onLogout={() => {}}
            />
          </Sidebar>

          <div className="min-w-0 flex-1 overflow-hidden">
            <PageLayout maxWidth="full" padding="sm" className="h-full">
              <PageHeader
                backButton
                onBack={() => {}}
                title="Agents"
                description="Deploy, monitor, and iterate on your AI agents."
              >
                <Button variant="outline" size="sm">
                  Import
                </Button>
                <Button size="sm">
                  <Sparkles className="size-4" />
                  New agent
                </Button>
              </PageHeader>

              <PageContent spacing="sm">
                <PageSection
                  title="Overview"
                  description="Activity across all agents this week."
                >
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {SHOWCASE_STATS.map((s) => (
                      <Card key={s.label} className="gap-1 p-3">
                        <p className="text-xs text-muted-foreground">{s.label}</p>
                        <p className="text-lg font-semibold">{s.value}</p>
                      </Card>
                    ))}
                  </div>
                </PageSection>

                <PageSection
                  title="Recent agents"
                  description="Recently updated agents in this project."
                >
                  <div className="grid gap-3">
                    {SHOWCASE_AGENTS.map((a) => (
                      <Card key={a.name} className="gap-0 p-3">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-3">
                            <IconWrapper icon={a.icon} />
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium">
                                {a.name}
                              </p>
                              <p className="truncate text-xs text-muted-foreground">
                                {a.model} · {a.updated}
                              </p>
                            </div>
                          </div>
                          <Badge variant={a.badgeVariant}>{a.badge}</Badge>
                        </div>
                      </Card>
                    ))}
                  </div>
                </PageSection>
              </PageContent>
            </PageLayout>
          </div>
        </div>
      </SidebarProvider>
    </div>
  )
}

const MOCK_DOMAINS: Domain[] = [
  {
    id: "codarise",
    name: "Codarise",
    avatar: "https://github.com/codarise.png",
    role: "Owner",
  },
  {
    id: "acme",
    name: "Acme Inc",
    avatar: "https://github.com/github.png",
    role: "Admin",
  },
  {
    id: "sidekick",
    name: "Sidekick Labs",
    role: "Member",
  },
]

const MOCK_TENANTS: Tenant[] = [
  { id: "codarise-prod", domainId: "codarise", name: "Production" },
  { id: "codarise-staging", domainId: "codarise", name: "Staging" },
  { id: "codarise-dev", domainId: "codarise", name: "Development" },
  { id: "acme-prod", domainId: "acme", name: "Production" },
  { id: "acme-eu", domainId: "acme", name: "EU Region" },
  { id: "sidekick-main", domainId: "sidekick", name: "Main" },
]

function DomainTenantSwitcherPreview() {
  const [domainId, setDomainId] = React.useState("codarise")
  const [tenantId, setTenantId] = React.useState("codarise-prod")
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <DomainTenantSwitcher
        domains={MOCK_DOMAINS}
        tenants={MOCK_TENANTS}
        selectedDomainId={domainId}
        selectedTenantId={tenantId}
        onDomainChange={setDomainId}
        onTenantChange={setTenantId}
        onCreateDomain={() => {}}
        onCreateTenant={() => {}}
        onOpenDomainSettings={() => {}}
        onOpenTenantSettings={() => {}}
      />
      <p className="text-center text-xs text-muted-foreground">
        Open the switcher and try the search — it filters domains and tenants
        at once.
      </p>
    </div>
  )
}

const MOCK_PROJECTS: Project[] = [
  {
    id: "atlas",
    name: "Project Atlas",
    themeId: "ocean-blue",
    memberCount: 8,
    isActive: true,
  },
  {
    id: "nimbus",
    name: "Nimbus AI",
    themeId: "cyberpunk",
    memberCount: 3,
    isActive: true,
  },
  {
    id: "forge",
    name: "Forge",
    themeId: "emerald-green",
    memberCount: 0,
    isActive: false,
  },
  {
    id: "quantum",
    name: "Quantum Labs",
    themeId: "aurora-borealis",
    memberCount: 12,
    isActive: true,
  },
]

function TenantAvatarPreview() {
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <Row>
        {MOCK_PROJECTS.slice(0, 4).map((p, i) => (
          <TenantAvatar key={p.id} project={p} size={TENANT_AVATAR_SIZES[i]} />
        ))}
      </Row>
      <Row>
        <TenantAvatar project={MOCK_PROJECTS[0]} size="sm" showTooltip />
        <TenantAvatar project={MOCK_PROJECTS[1]} size="md" showTooltip />
        <TenantAvatar project={{ id: "x", name: "Untitled" }} size="md" />
      </Row>
    </div>
  )
}

function ProjectSwitcherPreview() {
  const [projectId, setProjectId] = React.useState("atlas")
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-2">
      <ProjectSwitcher
        projects={MOCK_PROJECTS}
        currentProjectId={projectId}
        onSelectProject={setProjectId}
        onViewAllProjects={() => {}}
        onCreateProject={() => {}}
      />
      <p className="text-center text-xs text-muted-foreground">
        Open the switcher and search — picking a project swaps the trigger.
      </p>
    </div>
  )
}

/**
 * Map of item name → preview component.
 * Items absent from this map render a tasteful placeholder in the showcase.
 * Add a component to registry.json and it shows up automatically; author a
 * preview here to replace the placeholder.
 */
export const previewComponents: Record<string, React.ComponentType> = {
  accordion: () => (
    <Accordion type="single" defaultValue="i1" className="w-full max-w-sm">
      <AccordionItem value="i1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>
          Yes. It adheres to WAI-ARIA patterns.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="i2">
        <AccordionTrigger>Is it styled?</AccordionTrigger>
        <AccordionContent>Yes. Comes with polarise tokens.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  alert: () => (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Alert>
        <Terminal />
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>You can add components to your app.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <TriangleAlert />
        <AlertTitle>Warning</AlertTitle>
        <AlertDescription>Check your configuration.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <CircleAlert />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>Something went wrong.</AlertDescription>
      </Alert>
    </div>
  ),
  "alert-dialog": AlertDialogDemo,
  attachment: () => (
    <Attachment className="w-full max-w-sm">
      <AttachmentMedia>
        <Mail className="size-4" />
      </AttachmentMedia>
      <AttachmentContent>
        <p className="text-sm font-medium">report.pdf</p>
        <p className="text-xs text-muted-foreground">2.4 MB</p>
      </AttachmentContent>
    </Attachment>
  ),
  avatar: () => (
    <Row>
      <Avatar>
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>FX</AvatarFallback>
      </Avatar>
    </Row>
  ),
  badge: () => (
    <Row>
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="destructive">Destructive</Badge>
    </Row>
  ),
  bubble: () => (
    <Bubble className="max-w-xs">
      <BubbleContent>
        <p className="text-sm">Hey! How can I help you today?</p>
      </BubbleContent>
    </Bubble>
  ),
  button: () => (
    <Row>
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Delete</Button>
      <Button loading>Saving</Button>
    </Row>
  ),
  calendar: () => (
    <Calendar
      mode="single"
      selected={new Date()}
      className="rounded-md border"
    />
  ),
  card: () => (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Card title</CardTitle>
        <CardDescription>Card description text.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm">Main content goes here.</p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm">Action</Button>
        <Button variant="ghost" size="sm">
          Cancel
        </Button>
      </CardFooter>
    </Card>
  ),
  checkbox: () => (
    <Row>
      <Checkbox defaultChecked />
      <Checkbox />
    </Row>
  ),
  collapsible: CollapsibleDemo,
  command: () => (
    <Command className="w-full max-w-sm rounded-md border">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>
            <User /> Profile
          </CommandItem>
          <CommandItem>
            <Settings /> Settings
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
  dialog: DialogDemo,
  drawer: DrawerDemo,
  "dropdown-menu": DropdownMenuDemo,
  empty: () => (
    <Empty className="w-full max-w-sm">
      <EmptyTitle>No results</EmptyTitle>
      <EmptyDescription>Try adjusting your search or filters.</EmptyDescription>
    </Empty>
  ),
  input: () => <Input placeholder="Email" type="email" className="max-w-xs" />,
  "input-group": () => (
    <InputGroup className="max-w-xs">
      <InputGroupAddon>
        <InputGroupText>
          <Mail />
        </InputGroupText>
      </InputGroupAddon>
      <InputGroupInput placeholder="you@example.com" />
    </InputGroup>
  ),
  item: () => (
    <Item className="w-full max-w-sm">
      <ItemMedia>
        <User className="size-4" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Alex Carter</ItemTitle>
        <ItemDescription>Product designer</ItemDescription>
      </ItemContent>
    </Item>
  ),
  label: () => (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="demo-email">Email</Label>
      <Input
        id="demo-email"
        placeholder="you@example.com"
        className="max-w-xs"
      />
    </div>
  ),
  message: () => (
    <Message className="max-w-sm">
      <MessageAvatar>
        <Avatar>
          <AvatarFallback>FX</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <p className="text-sm">This is a chat message.</p>
      </MessageContent>
    </Message>
  ),
  popover: PopoverDemo,
  progress: () => <Progress value={62} className="max-w-xs" />,
  "tenant-avatar": TenantAvatarPreview,
  "scroll-area": () => (
    <ScrollArea className="max-h-40 w-full max-w-xs rounded-md border bg-card p-4">
      <div className="flex flex-col gap-2 text-sm">
        {Array.from({ length: 12 }).map((_, i) => (
          <p key={i}>Item #{i + 1}</p>
        ))}
      </div>
      <ScrollBar />
    </ScrollArea>
  ),
  select: () => (
    <Select defaultValue="apple">
      <SelectTrigger className="w-full max-w-xs">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="cherry">Cherry</SelectItem>
      </SelectContent>
    </Select>
  ),
  separator: () => (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <span className="text-sm">Above</span>
      <Separator />
      <span className="text-sm">Below</span>
    </div>
  ),
  sheet: SheetDemo,
  skeleton: () => (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  ),
  slider: SliderDemo,
  spinner: () => (
    <Row>
      <Spinner className="size-4" />
      <Spinner className="size-6" />
      <Spinner className="size-8" />
    </Row>
  ),
  switch: SwitchDemo,
  table: () => (
    <Table className="max-w-md">
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Role</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Alex</TableCell>
          <TableCell>Designer</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Sam</TableCell>
          <TableCell>Engineer</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
  tabs: () => (
    <Tabs defaultValue="a" className="w-full max-w-sm">
      <TabsList>
        <TabsTrigger value="a">Account</TabsTrigger>
        <TabsTrigger value="b">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="a" className="mt-2 text-sm">
        Account settings.
      </TabsContent>
      <TabsContent value="b" className="mt-2 text-sm">
        Password settings.
      </TabsContent>
    </Tabs>
  ),
  textarea: () => (
    <Textarea placeholder="Write a message..." className="max-w-xs" />
  ),
  tooltip: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Hover me</Button>
      </TooltipTrigger>
      <TooltipContent>Tooltip content</TooltipContent>
    </Tooltip>
  ),

  "glow-backdrop": () => (
    <div className="relative flex h-32 w-full max-w-sm items-center justify-center overflow-hidden rounded-md border">
      <GlowBackdrop />
      <span className="relative text-sm font-medium">Centered glow</span>
    </div>
  ),
  kbd: () => (
    <Row>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
      <span className="text-xs text-muted-foreground">then</span>
      <Kbd>Enter</Kbd>
    </Row>
  ),
  sparklespinner: () => (
    <Row>
      <SparkleSpinner className="size-8" />
      <SparkleSpinner className="size-6" />
    </Row>
  ),
  "text-shimmer": () => (
    <div className="flex flex-col gap-1">
      <TextShimmer>Polarise UI</TextShimmer>
    </div>
  ),
  "copy-button": () => (
    <Row>
      <CopyButton text="copied-from-showcase" />
      <CopyButton
        text="import { CopyButton } from '@/components/ui/copy-button'"
        variant="outline"
      >
        {(copied) => copied ? "Copied!" : "Copy import"}
      </CopyButton>
    </Row>
  ),
  "icon-wrapper": () => (
    <Row>
      <IconWrapper icon={Sparkles} />
      <IconWrapper icon={Settings} />
    </Row>
  ),
  marker: () => (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Marker variant="default">Section label</Marker>
      <Marker variant="separator">Separator</Marker>
      <Marker variant="border">Border</Marker>
    </div>
  ),
  stepper: () => (
    <Stepper
      steps={[
        { id: "1", label: "Plan" },
        { id: "2", label: "Build" },
        { id: "3", label: "Ship" },
      ]}
      currentIndex={1}
    />
  ),
  "search-input": () => (
    <SearchInput
      value=""
      onChange={() => {}}
      placeholder="Search components..."
      className="max-w-xs"
    />
  ),
  "theme-toggle": () => (
    <Row>
      <ThemeToggle />
    </Row>
  ),
  "featured-card": () => (
    <FeaturedCard
      heading="New feature available"
      description="Check out the latest updates to your workspace."
      icon={Sparkles}
      iconClassName="size-5"
      action={
        <Button variant="link" asChild className="group/link">
          <a href="#">
            Learn more about this feature
            <ChevronRight className="size-4 transition-transform duration-200 ease-out group-hover/link:translate-x-0.5" />
          </a>
        </Button>
      }
    />
  ),
  "bento-card": () => (
    <div className="grid w-full max-w-md grid-cols-2 gap-4">
      <BentoCard
        title="API Keys"
        description="Secure project access."
        icon={Key}
        gradient="golden-yellow"
        onClick={() => {}}
      />
      <BentoCard
        title="Knowledge Base"
        description="Context for your AI."
        icon={Database}
        gradient="ocean-blue"
        onClick={() => {}}
      />
      <BentoCard
        title="Agents"
        description="Automate workflows."
        icon={Sparkles}
        gradient="emerald-green"
        featured
        onClick={() => {}}
      />
    </div>
  ),
  "loading-state": () => (
    <LoadingState
      title="Don't worry, we are loading!"
      description="We are fetching your data"
      className="min-h-0 py-4"
    />
  ),
  "error-state": () => (
    <ErrorState
      title="Failed to load"
      description="Something went wrong"
      onRetry={() => {}}
      className="min-h-0 py-4"
    />
  ),
  "chat-bubble": () => (
    <Row>
      <ChatBubble variant="muted" align="end">
        <ChatBubbleContent>Hello! How can I help?</ChatBubbleContent>
      </ChatBubble>
      <ChatBubble variant="ghost" align="start">
        <ChatBubbleContent>I have a question about the API.</ChatBubbleContent>
      </ChatBubble>
    </Row>
  ),
  "chat-marker": () => (
    <Row>
      <ChatMarker icon={<Terminal className="size-3" />}>Today</ChatMarker>
    </Row>
  ),
  "chat-message-row": () => (
    <div className="w-full space-y-2">
      <ChatMessageRow
        align="end"
        avatar={{ fallback: <User className="size-3" /> }}
        header="You"
        timestamp="just now"
      >
        <ChatBubble variant="muted" align="end">
          <ChatBubbleContent>Hey there!</ChatBubbleContent>
        </ChatBubble>
      </ChatMessageRow>
      <ChatMessageRow
        align="start"
        avatar={{ fallback: <Sparkles className="size-3" /> }}
        header="Assistant"
        timestamp="1m"
      >
        <ChatBubble variant="ghost" align="start">
          <ChatBubbleContent>Hi! How can I help you today?</ChatBubbleContent>
        </ChatBubble>
      </ChatMessageRow>
    </div>
  ),
  "page-layout": ShowcaseLayout,
  "thinking-display": () => (
    <div className="w-full space-y-4">
      <ThinkingDisplay
        content="Let me analyze the user's request. They want to build a chat interface with streaming responses. I should consider the message ordering, avatar alignment, and how to handle tool call interruptions."
        isStreaming={true}
        defaultOpen={true}
        className="min-h-0"
      />
      <ThinkingDisplay
        content="I considered the message ordering, avatar alignment, and how to handle tool call interruptions. The bubble variant should map by role and the transcript should auto-scroll."
        isStreaming={false}
        defaultOpen={true}
        className="min-h-0"
      />
    </div>
  ),
  "model-card": () => (
    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
      <ModelCard
        title="llama-3.1-405b"
        description="Meta · text-generation"
        badges={
          <>
            <Badge variant="outline" className="text-xs">
              MIT
            </Badge>
            <Badge variant="secondary" className="text-xs">
              405B
            </Badge>
          </>
        }
        metadata={
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Badge variant="secondary" className="gap-1">
              <Sparkles className="size-4" />
              Vision
            </Badge>
            <Badge variant="secondary" className="gap-1">
              <Terminal className="size-4" />
              Tool Calling
            </Badge>
          </div>
        }
        footer={
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Home className="size-3" />
            <span>2 days ago</span>
          </div>
        }
        onClick={() => {}}
      />
      <ModelCard
        title="mistral-medium"
        description="Mistral AI · text-generation"
        color="#f97316"
        badges={
          <>
            <Badge variant="outline" className="text-xs">
              Apache 2.0
            </Badge>
            <Badge variant="secondary" className="text-xs">
              56B
            </Badge>
            <Badge variant="secondary" className="text-xs">
              Free
            </Badge>
          </>
        }
        action={
          <Button variant="secondary" size="sm" className="shrink-0">
            <Terminal className="mr-2 size-4" />
            Test
          </Button>
        }
        footer={
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Home className="size-3" />
            <span>1 week ago</span>
          </div>
        }
      />
    </div>
  ),
  "upload-dropzone": () => (
    <div className="w-full space-y-4">
      <UploadDropzone variant="prominent" onFiles={() => {}} accept="image/*" />
      <UploadDropzone
        variant="compact"
        onFiles={() => {}}
        accept=".md"
        multiple={false}
        label="Drag & drop a .md file, or click to select"
      />
    </div>
  ),
  "model-select": () => {
    const options: ModelOption[] = [
      {
        id: "llama-3.1-405b",
        description: "Meta · text-generation",
        license: "MIT",
        parameterCount: 405_000_000_000,
        capabilities: ["chat", "completion"],
        features: [
          { label: "Vision", icon: Sparkles },
          { label: "Tool Calling", icon: Terminal },
        ],
        pricing: { inputPer1m: 2.5, outputPer1m: 3.0, currency: "EUR" },
        externalUrl: "https://huggingface.co/meta-llama/llama-3.1-405b",
        externalLabel: "HuggingFace",
      },
      {
        id: "mistral-medium",
        description: "Mistral AI · text-generation",
        color: "#f97316",
        license: "Apache 2.0",
        parameterCount: 56_000_000_000,
        capabilities: ["chat"],
        features: [{ label: "Streaming", icon: Terminal }],
        pricing: { inputPer1m: 0, outputPer1m: 0, currency: "EUR" },
      },
      {
        id: "gemma3:latest",
        description: "Google · text-generation",
        parameterCount: 12_000_000_000,
        capabilities: ["chat"],
        features: [{ label: "Vision", icon: Sparkles }],
      },
    ]
    return (
      <div className="flex w-full flex-col items-center gap-3">
        <ModelSelect
          options={options}
          value="llama-3.1-405b"
          onValueChange={() => {}}
          size="sm"
          showDetails={false}
          className="max-w-56"
        />
        <ModelSelect
          options={options}
          value=""
          onValueChange={() => {}}
          size="sm"
          allowClear
          showDetails={false}
          className="max-w-56"
        />
                <ModelSelect
          options={options}
          value=""
          onValueChange={() => {}}
          size="lg"
          allowClear
          showDetails={false}
        />
      </div>
    )
  },
  notifications: NotificationsPreview,
  "domain-tenant-switcher": DomainTenantSwitcherPreview,
  "project-switcher": ProjectSwitcherPreview,
  sidebar: () => {
    const groups: NavigationGroup[] = [
      {
        title: "Project",
        icon: LayoutGrid,
        items: [
          { name: "Dashboard", href: "/projects/1", icon: LayoutGrid },
          {
            name: "Agents",
            href: "/projects/1/agents",
            icon: Sparkles,
            badge: "3",
          },
          { name: "Members", href: "/projects/1/members", icon: Users },
        ],
      },
      {
        title: "Settings",
        icon: Settings,
        items: [
          { name: "API Keys", href: "/projects/1/api-keys", icon: Key },
          {
            name: "Integrations",
            href: "/projects/1/integrations",
            icon: Settings,
          },
        ],
      },
      {
        title: "Global",
        icon: Home,
        items: [{ name: "Overview", href: "/", icon: Home, exact: true }],
      },
    ]
    return (
      <div className="flex w-full gap-4">
        <SidebarProvider defaultOpen>
          <div className="relative h-80 w-64 overflow-hidden rounded-lg border border-border">
            <Sidebar className="!relative w-full !translate-x-0">
              <SidebarHeader
                logo={
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    codarise<span className="text-muted-foreground">-ui</span>
                  </span>
                }
              />
              <ScrollArea className="min-h-0 flex-1">
                <SidebarNav groups={groups} activeHref="/projects/1/agents" />
              </ScrollArea>
              <SidebarFooter
                user={{
                  name: "clown king",
                  email: "clownking@codarise.ai",
                  initials: "CK",
                  avatarUrl: "https://github.com/felixhoebel.png",
                  roleLabel: "Owner in Codarise",
                }}
                menuItems={[
                  { label: "Profile", href: "/settings", icon: User },
                  { label: "Billing", href: "/billing", icon: Mail },
                ]}
                notificationsNode={
                  <NotificationBell
                    variant="icon"
                    notifications={MOCK_NOTIFICATIONS}
                    unreadCount={3}
                    onMarkAsRead={() => {}}
                    onMarkAllAsRead={() => {}}
                    viewAllHref="#"
                    viewAllLabel="View all"
                  />
                }
                onLogout={() => {}}
              />
            </Sidebar>
          </div>
        </SidebarProvider>
        <SidebarProvider defaultOpen={false}>
          <div className="relative h-80 w-16 overflow-hidden rounded-lg border border-border">
            <Sidebar className="!relative w-full !translate-x-0">
              <SidebarHeader />
              <ScrollArea className="min-h-0 flex-1">
                <SidebarNav groups={groups} activeHref="/projects/1/agents" />
              </ScrollArea>
              <SidebarFooter
                user={{ name: "Felix Höbel", initials: "FH" }}
                onLogout={() => {}}
              />
            </Sidebar>
          </div>
        </SidebarProvider>
      </div>
    )
  },
}

/** Names of items whose preview intentionally renders nothing visible
 * (toaster, providers, type-only, etc.) — show placeholder instead. */
export const noPreviewItems = new Set([
  "sonner",
  "form",
  "chart",
  "utils",
  "model-colors",
  "project-themes",
  "polarise-theme",
  "font-inter",
  "font-ibm-plex-mono",
])
