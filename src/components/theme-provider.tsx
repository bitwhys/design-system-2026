import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react"
import { cx } from "@/lib/utils"

export type ColorMode = "light" | "dark"
export type ModePreference = ColorMode | "system"

// Gray role — pure gray plus the hued-neutral family scales
export type GrayScale = "gray" | "mauve" | "olive" | "sage" | "sand" | "slate"

// All Radix color scales available to chromatic roles
export type ChromaticScale =
  | "gray"
  | "amber"
  | "blue"
  | "bronze"
  | "brown"
  | "crimson"
  | "cyan"
  | "gold"
  | "grass"
  | "green"
  | "indigo"
  | "iris"
  | "jade"
  | "lime"
  | "mint"
  | "orange"
  | "pink"
  | "plum"
  | "purple"
  | "red"
  | "ruby"
  | "sky"
  | "teal"
  | "tomato"
  | "violet"
  | "yellow"

export type RadiusScale = "none" | "small" | "medium" | "large" | "full"
export type ScalingValue = "90%" | "95%" | "100%" | "105%" | "110%"
export type PanelBackground = "solid" | "translucent"

interface ThemeContextValue {
  /** Resolved display mode — never "system" */
  mode: ColorMode
  /** What the user explicitly chose */
  preference: ModePreference
  setPreference: (pref: ModePreference) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider")
  return ctx
}

// Storage is best-effort — extension contexts may restrict localStorage
function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* empty */
  }
}

function resolveSystemMode(): ColorMode {
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light"
  } catch {
    return "light"
  }
}

export interface ThemeProviderProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  /** Starting preference before any stored value is found. Defaults to "system". */
  defaultPreference?: ModePreference
  /** localStorage key used to persist the user's preference. */
  storageKey?: string
  /** Neutral gray family scale */
  gray?: GrayScale
  /** Primary brand color role */
  primary?: ChromaticScale
  /** Accent color role */
  accent?: ChromaticScale
  /** Supporting color role */
  supporting?: ChromaticScale
  /** Corner radius personality */
  radius?: RadiusScale
  /** Global size scaling multiplier */
  scaling?: ScalingValue
  /** Panel background style */
  panelBackground?: PanelBackground
  /**
   * When true, data attributes and mode classes are applied directly to
   * <html> and no wrapper element is rendered. Use for root-level providers
   * in browser extensions or single-page apps where a div wrapper is
   * unnecessary or would break layout.
   */
  targetRoot?: boolean
}

export function ThemeProvider({
  children,
  defaultPreference = "system",
  storageKey = "ds:theme-preference",
  gray,
  primary,
  accent,
  supporting,
  radius,
  scaling,
  panelBackground,
  targetRoot = false,
  className,
  ...props
}: ThemeProviderProps) {
  const [preference, setPreferenceState] = useState<ModePreference>(() => {
    const stored = readStorage(storageKey)
    if (stored === "light" || stored === "dark" || stored === "system")
      return stored
    return defaultPreference
  })

  const [systemMode, setSystemMode] = useState<ColorMode>(resolveSystemMode)

  const mode: ColorMode = preference === "system" ? systemMode : preference

  // Watch the OS-level color scheme preference
  useEffect(() => {
    try {
      const mq = window.matchMedia("(prefers-color-scheme: dark)")
      const handler = (e: MediaQueryListEvent) =>
        setSystemMode(e.matches ? "dark" : "light")
      mq.addEventListener("change", handler)
      return () => mq.removeEventListener("change", handler)
    } catch {
      return undefined
    }
  }, [])

  function setPreference(pref: ModePreference) {
    setPreferenceState(pref)
    writeStorage(storageKey, pref)
  }

  // When targetRoot is true, drive <html> directly instead of a wrapper div.
  // useLayoutEffect avoids a flash of un-themed content on first paint.
  useLayoutEffect(() => {
    if (!targetRoot) return
    const root = document.documentElement

    root.setAttribute("data-theme", "")
    setAttr(root, "data-gray", gray)
    setAttr(root, "data-primary", primary)
    setAttr(root, "data-accent", accent)
    setAttr(root, "data-supporting", supporting)
    setAttr(root, "data-radius", radius)
    setAttr(root, "data-scaling", scaling)
    setAttr(root, "data-panel-background", panelBackground)
    root.classList.toggle("dark", mode === "dark")
    root.classList.toggle("light", mode === "light")

    return () => {
      root.removeAttribute("data-theme")
      root.removeAttribute("data-gray")
      root.removeAttribute("data-primary")
      root.removeAttribute("data-accent")
      root.removeAttribute("data-supporting")
      root.removeAttribute("data-radius")
      root.removeAttribute("data-scaling")
      root.removeAttribute("data-panel-background")
      root.classList.remove("dark", "light")
    }
  }, [
    targetRoot,
    mode,
    gray,
    primary,
    accent,
    supporting,
    radius,
    scaling,
    panelBackground,
  ])

  return (
    <ThemeContext.Provider value={{ mode, preference, setPreference }}>
      {targetRoot ? (
        children
      ) : (
        <div
          data-theme
          data-gray={gray}
          data-primary={primary}
          data-accent={accent}
          data-supporting={supporting}
          data-radius={radius}
          data-scaling={scaling}
          data-panel-background={panelBackground}
          className={cx(mode === "dark" ? "dark" : "light", className)}
          {...props}
        >
          {children}
        </div>
      )}
    </ThemeContext.Provider>
  )
}

function setAttr(el: Element, attr: string, value: string | undefined) {
  if (value !== undefined) el.setAttribute(attr, value)
  else el.removeAttribute(attr)
}
