import { createRootRoute, Outlet } from "@tanstack/react-router"
import { lazy, Suspense, useState } from "react"
import { ThemeProvider } from "@/components/theme-provider"
import { ExplorerShell } from "@/components/layout/explorer-shell"
import { ModeToggle } from "@/components/mode-toggle"
import { ThemeControls, DEFAULT_THEME_CONFIG, type ThemeConfig } from "@/components/theme-controls"

const RouterDevtools = import.meta.env.DEV
  ? lazy(() =>
      import("@tanstack/router-devtools").then((m) => ({
        default: m.TanStackRouterDevtools,
      })),
    )
  : () => null

function Root() {
  const [config, setConfig] = useState<ThemeConfig>(DEFAULT_THEME_CONFIG)

  return (
    <ThemeProvider
      targetRoot
      gray={config.gray}
      primary={config.primary}
      accent={config.accent}
      supporting={config.supporting}
      radius={config.radius}
      scaling={config.scaling}
    >
      <ExplorerShell
        headerRight={
          <div className="space-y-3">
            <ThemeControls config={config} onChange={setConfig} />
            <ModeToggle />
          </div>
        }
      >
        <Outlet />
      </ExplorerShell>
      <Suspense>
        <RouterDevtools />
      </Suspense>
    </ThemeProvider>
  )
}

export const Route = createRootRoute({ component: Root })