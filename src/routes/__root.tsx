import { createRootRoute, Outlet } from "@tanstack/react-router"
import { lazy, Suspense } from "react"
import { ThemeProvider } from "@/components/theme-provider"
import { ExplorerShell } from "@/components/layout/explorer-shell"
import { ModeToggle } from "@/components/mode-toggle"

const RouterDevtools = import.meta.env.DEV
  ? lazy(() =>
      import("@tanstack/router-devtools").then((m) => ({
        default: m.TanStackRouterDevtools,
      })),
    )
  : () => null

export const Route = createRootRoute({
  component: () => (
    <ThemeProvider
      targetRoot
      gray="slate"
      primary="cyan"
      accent="orange"
      supporting="purple"
      radius="medium"
      scaling="100%"
    >
      <ExplorerShell headerRight={<ModeToggle />}>
        <Outlet />
      </ExplorerShell>
      <Suspense>
        <RouterDevtools />
      </Suspense>
    </ThemeProvider>
  ),
})
