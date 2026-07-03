import { Monitor, Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

type ThemeMode = "system" | "light" | "dark"

const COLOR_SCHEME_QUERY = "(prefers-color-scheme: dark)"

function getSystemTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light"
  return window.matchMedia(COLOR_SCHEME_QUERY).matches ? "dark" : "light"
}

function getInitialTheme(storageKey: string): ThemeMode {
  if (typeof window === "undefined") return "system"
  const stored = localStorage.getItem(storageKey) as ThemeMode | null
  return stored ?? "system"
}

export type ThemeToggleProps = {
  className?: string
  /** localStorage key used to persist the choice. Default: "theme". */
  storageKey?: string
}

/**
 * A self-contained dark / light / system theme toggle.
 *
 * Persists the choice to localStorage and toggles the `.dark` / `.light` class
 * on `<html>`. Works with or without a theme provider — it shares the same
 * `theme` storage key and DOM class convention as the documented
 * `ThemeProvider`, so the two stay in sync at the DOM level.
 *
 * Ported from fe-agentic.
 */
export function ThemeToggle({
  className,
  storageKey = "theme",
}: ThemeToggleProps) {
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme(storageKey))
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const effective = theme === "system" ? getSystemTheme() : theme
    const root = document.documentElement
    root.classList.remove("light", "dark")
    root.classList.add(effective)
    localStorage.setItem(storageKey, theme)
  }, [theme, mounted, storageKey])

  useEffect(() => {
    if (!mounted || theme !== "system") return

    const mediaQuery = window.matchMedia(COLOR_SCHEME_QUERY)
    const handleChange = () => {
      const preferred = getSystemTheme()
      const root = document.documentElement
      root.classList.remove("light", "dark")
      root.classList.add(preferred)
    }

    mediaQuery.addEventListener("change", handleChange)
    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [theme, mounted])

  const isSystem = theme === "system"
  const isDark =
    theme === "dark" || (theme === "system" && getSystemTheme() === "dark")

  const toggleLightDark = () =>
    setTheme((current) => (current === "dark" ? "light" : "dark"))

  if (!mounted) {
    return (
      <div
        data-slot="theme-toggle"
        className={cn("flex items-center gap-1 rounded-md", className)}
        aria-hidden
      >
        <div className="bg-background text-foreground p-2 rounded-md shadow-sm">
          <Monitor className="size-4" />
        </div>
        <div className="text-muted-foreground p-2 rounded-md">
          <Sun className="size-4" />
        </div>
        <div className="text-muted-foreground p-2 rounded-md">
          <Moon className="size-4" />
        </div>
      </div>
    )
  }

  return (
    <div
      data-slot="theme-toggle"
      className={cn(
        "flex items-center gap-1 justify-start rounded-md p-1",
        className
      )}
      role="group"
      aria-label="Theme"
    >
      <button
        type="button"
        onClick={() => setTheme("system")}
        className={cn(
          "rounded-md p-2 transition-colors",
          isSystem
            ? "bg-background text-foreground shadow-sm"
            : "text-muted-foreground hover:bg-background/50 hover:text-foreground hover:cursor-pointer"
        )}
        aria-pressed={isSystem}
        aria-label="Use system theme"
        title="Use system theme (follows your OS preference)"
        data-slot="theme-toggle-system"
      >
        <Monitor className="size-4" />
      </button>
      <button
        type="button"
        onClick={() =>
          isSystem ? setTheme(isDark ? "light" : "dark") : toggleLightDark()
        }
        className={cn(
          "rounded-md p-2 transition-colors",
          !isSystem
            ? "bg-muted text-foreground shadow-sm"
            : "text-muted-foreground hover:bg-muted/50 hover:text-foreground hover:cursor-pointer"
        )}
        aria-pressed={!isSystem}
        aria-label={isDark ? "Use light theme" : "Use dark theme"}
        title={isDark ? "Switch to light theme" : "Switch to dark theme"}
        data-slot="theme-toggle-toggle"
      >
        {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </button>
    </div>
  )
}
