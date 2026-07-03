import { Check, Copy } from "lucide-react"
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

async function copyTextToClipboard(text: string): Promise<void> {
  await navigator.clipboard.writeText(text)
}

export type CopyButtonVariant =
  | "default"
  | "ghost"
  | "outline"
  | "secondary"
  | "destructive"
  | "link"

export type CopyButtonProps = Omit<
  ComponentProps<typeof Button>,
  "onClick" | "children" | "variant"
> & {
  /**
   * CopyButton variant. `"ghost"` is a muted icon that brightens on hover and
   * shows a success-colored check — for unobtrusive inline copy actions.
   * All other values pass through to the underlying Button.
   * Default: `"default"` (Button's own variant).
   */
  variant?: CopyButtonVariant
  /** Text to copy, or a getter for dynamic/async content. */
  text: string | (() => string | Promise<string>)
  /** Called after a successful copy. */
  onCopied?: () => void
  /** Called when copy fails. */
  onCopyError?: (error: unknown) => void
  /** How long to show the success state (ms). Default 2000. */
  copiedDurationMs?: number
  /** Applied to the default Copy / Check icons (when `children` is not used). */
  iconClassName?: string
  /** Merged into `className` while the success state is visible. */
  copiedClassName?: string
  /**
   * Custom content. If omitted, renders Copy / Check icons only.
   */
  children?: (copied: boolean) => ReactNode
}

export function CopyButton({
  variant = "default",
  text,
  onCopied,
  onCopyError,
  copiedDurationMs = 2000,
  iconClassName,
  copiedClassName,
  className,
  children,
  disabled,
  title = "Copy",
  type = "button",
  size,
  ...buttonProps
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    },
    []
  )

  const resolveText = useCallback(async () => {
    return typeof text === "function" ? await text() : text
  }, [text])

  const handleClick = async (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    try {
      const value = await resolveText()
      await copyTextToClipboard(value)
      setCopied(true)
      onCopied?.()
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => setCopied(false), copiedDurationMs)
    } catch (err) {
      onCopyError?.(err)
    }
  }

  const isGhost = variant === "ghost"

  const resolvedButtonVariant = variant === "default" ? undefined : variant
  const resolvedSize = size ?? (isGhost ? "icon-sm" : (children ? "default" : "icon"))
  const resolvedIconClassName = iconClassName ?? (isGhost ? "size-3" : "size-4")
  const ghostClassName = isGhost ? "text-muted-foreground hover:text-foreground" : undefined
  const ghostCopiedIconClassName = isGhost ? "text-success" : undefined

  const content = children ? (
    children(copied)
  ) : copied ? (
    <Check
      className={cn(resolvedIconClassName, ghostCopiedIconClassName)}
      aria-hidden
    />
  ) : (
    <Copy className={cn(resolvedIconClassName)} aria-hidden />
  )

  return (
    <Button
      data-slot="copy-button"
      data-variant={variant}
      type={type}
      title={title}
      aria-label={title}
      disabled={disabled}
      variant={resolvedButtonVariant}
      size={resolvedSize}
      className={cn(ghostClassName, className, copied && copiedClassName)}
      onClick={handleClick}
      {...buttonProps}
    >
      {content}
    </Button>
  )
}
