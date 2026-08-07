import { Monitor, Moon, Sun } from "lucide-react"
import { useEffect, useState, useSyncExternalStore } from "react"

import { cn } from "@/lib/utils"

type ThemeMode = "system" | "light" | "dark"

const COLOR_SCHEME_QUERY = "(prefers-color-scheme: dark)"

function subscribeSystemTheme(callback: () => void) {
  const mediaQuery = window.matchMedia(COLOR_SCHEME_QUERY)
  mediaQuery.addEventListener("change", callback)
  return () => mediaQuery.removeEventListener("change", callback)
}

function getSystemThemeSnapshot(): "light" | "dark" {
  return window.matchMedia(COLOR_SCHEME_QUERY).matches ? "dark" : "light"
}

function getServerSystemThemeSnapshot(): "light" | "dark" {
  return "light"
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
  const systemTheme = useSyncExternalStore(
    subscribeSystemTheme,
    getSystemThemeSnapshot,
    getServerSystemThemeSnapshot
  )

  useEffect(() => {
    const effective = theme === "system" ? systemTheme : theme
    const root = document.documentElement
    root.classList.remove("light", "dark")
    root.classList.add(effective)
    localStorage.setItem(storageKey, theme)
  }, [theme, systemTheme, storageKey])

  const isSystem = theme === "system"
  const isDark = theme === "dark" || (theme === "system" && systemTheme === "dark")

  const toggleLightDark = () =>
    setTheme((current) => (current === "dark" ? "light" : "dark"))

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
