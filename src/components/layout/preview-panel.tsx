import { useState, type ReactNode } from "react"
import { cx } from "@/lib/utils"

const themes = ["Default", "Ocean", "Forest", "Slate", "Rose"]

interface PreviewPanelProps {
  title?: string
  children: ReactNode
  className?: string
}

export function PreviewPanel({
  title,
  children,
  className,
}: PreviewPanelProps) {
  const [theme, setTheme] = useState("Default")
  const [dark, setDark] = useState(false)

  return (
    <div
      className={cx(
        "overflow-hidden rounded-lg border border-brd-subtle",
        className,
      )}
    >
      <div className="flex h-11 items-center gap-3 border-b border-brd-subtle bg-layer-01 px-4">
        {title && (
          <span className="mr-auto text-sm font-medium text-cnt-secondary">
            {title}
          </span>
        )}
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          className="rounded border border-brd-subtle bg-gray-1 px-2 py-1 text-xs text-cnt-secondary focus:outline-none"
        >
          {themes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <button
          onClick={() => setDark((d) => !d)}
          className="rounded border border-brd-subtle bg-gray-1 px-2.5 py-1 text-xs text-cnt-secondary hover:bg-layer-01"
        >
          {dark ? "Dark" : "Light"}
        </button>
      </div>
      <div className="p-4">{children}</div>
    </div>
  )
}
