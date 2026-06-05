import { type ReactNode } from "react"
import { cx } from "@/lib/utils"

const nav = [
  {
    section: "Foundations",
    items: ["Colors", "Typography", "Spacing", "Shadows", "Icons"],
  },
  {
    section: "Components",
    items: ["Button", "Input", "Select", "Badge", "Card", "Dialog"],
  },
  {
    section: "Patterns",
    items: ["Forms", "Navigation", "Data Display", "Feedback"],
  },
]

interface ExplorerShellProps {
  children: ReactNode
  className?: string
}

export function ExplorerShell({ children, className }: ExplorerShellProps) {
  return (
    <div className={cx("flex h-screen overflow-hidden bg-white text-gray-900", className)}>
      <aside className="flex w-56 shrink-0 flex-col border-r border-gray-200">
        <div className="flex h-12 items-center border-b border-gray-200 px-4">
          <span className="text-sm font-semibold tracking-tight">Design System</span>
        </div>
        <nav className="flex-1 overflow-y-auto p-3">
          {nav.map(({ section, items }) => (
            <div key={section} className="mb-5">
              <p className="mb-1 px-2 text-[11px] font-medium uppercase tracking-widest text-gray-400">
                {section}
              </p>
              <ul className="space-y-0.5">
                {items.map((item) => (
                  <li key={item}>
                    <button className="w-full rounded px-2 py-1.5 text-left text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden">{children}</div>
    </div>
  )
}