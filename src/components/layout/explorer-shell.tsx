import { type ReactNode } from "react"
import { Link } from "@tanstack/react-router"
import { cx } from "@/lib/utils"

interface NavItem {
  label: string
  to?: string
}

interface NavSection {
  section: string
  items: NavItem[]
}

const nav: NavSection[] = [
  {
    section: "Foundations",
    items: [
      { label: "Colors", to: "/colors/gray" },
      { label: "Typography" },
      { label: "Spacing" },
      { label: "Shadows" },
      { label: "Icons" },
    ],
  },
  {
    section: "Components",
    items: [
      { label: "Button", to: "/components/button" },
      { label: "Input", to: "/components/input" },
      { label: "Radio Group", to: "/components/radio-group" },
      { label: "Select" },
      { label: "Badge", to: "/components/badge" },
      { label: "Card", to: "/components/card" },
      { label: "Callout", to: "/components/callout" },
      { label: "Table", to: "/components/table" },
      { label: "Dialog" },
    ],
  },
  {
    section: "Patterns",
    items: [
      { label: "Forms" },
      { label: "Navigation" },
      { label: "Data Display" },
      { label: "Feedback" },
    ],
  },
]

interface ExplorerShellProps {
  children: ReactNode
  className?: string
  headerRight?: ReactNode
}

export function ExplorerShell({ children, className, headerRight }: ExplorerShellProps) {
  return (
    <div className={cx("flex h-screen overflow-hidden bg-gray-1 text-gray-12", className)}>
      <aside className="flex w-56 shrink-0 flex-col border-r border-gray-6">
        <div className="flex h-12 items-center border-b border-gray-6 px-4">
          <span className="text-sm font-semibold tracking-tight">Design System</span>
        </div>
        <nav className="flex-1 overflow-y-auto p-3">
          {nav.map(({ section, items }) => (
            <div key={section} className="mb-5">
              <p className="mb-1 px-2 text-[11px] font-medium uppercase tracking-widest text-gray-9">
                {section}
              </p>
              <ul className="space-y-0.5">
                {items.map((item) =>
                  item.to ? (
                    <li key={item.label}>
                      <Link
                        to={item.to}
                        className="block w-full rounded px-2 py-1.5 text-left text-sm text-gray-11 hover:bg-gray-3 hover:text-gray-12"
                        activeProps={{ className: "bg-gray-3 text-gray-12 font-medium" }}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ) : (
                    <li key={item.label}>
                      <span
                        title="Coming soon"
                        className="block w-full cursor-not-allowed rounded px-2 py-1.5 text-sm text-gray-11 opacity-50 select-none"
                      >
                        {item.label}
                      </span>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </nav>
        {headerRight && (
          <div className="border-t border-gray-6 p-3">
            {headerRight}
          </div>
        )}
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden">{children}</div>
    </div>
  )
}
