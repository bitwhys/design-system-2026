import { useState, type ReactNode } from "react"
import { cx } from "@/lib/utils"

const themes = ["Default", "Ocean", "Forest", "Slate", "Rose"]

interface PreviewPanelProps {
  title?: string
  children: ReactNode
  className?: string
}

export function PreviewPanel({ title, children, className }: PreviewPanelProps) {
  const [theme, setTheme] = useState("Default")
  const [dark, setDark] = useState(false)

  return (
    <div className={cx("overflow-hidden rounded-lg border border-gray-200", className)}>
      <div className="flex h-11 items-center gap-3 border-b border-gray-200 bg-gray-50 px-4">
        {title && (
          <span className="mr-auto text-sm font-medium text-gray-700">{title}</span>
        )}
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          className="rounded border border-gray-200 bg-white px-2 py-1 text-xs text-gray-600 focus:outline-none"
        >
          {themes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <button
          onClick={() => setDark((d) => !d)}
          className="rounded border border-gray-200 bg-white px-2.5 py-1 text-xs text-gray-600 hover:bg-gray-100"
        >
          {dark ? "Dark" : "Light"}
        </button>
      </div>
      <div className="p-4">{children}</div>
    </div>
  )
}