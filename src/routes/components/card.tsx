import { createFileRoute } from "@tanstack/react-router"
import { PreviewPanel } from "@/components/layout/preview-panel"

export const Route = createFileRoute("/components/card")({
  component: CardPage,
})

// ── Primitives ──────────────────────────────────────────────────────────────

function Card({
  children,
  className = "",
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={`rounded-lg border border-brd-strong bg-surface dark:bg-layer-01 ${className}`}
    >
      {children}
    </div>
  )
}

function CardHeader({ children }: { children: React.ReactNode }) {
  return <div className="border-b border-brd-subtle px-4 py-3">{children}</div>
}

function CardBody({
  children,
  className = "",
}: {
  children: React.ReactNode
  className?: string
}) {
  return <div className={`px-4 py-3 ${className}`}>{children}</div>
}

function CardFooter({ children }: { children: React.ReactNode }) {
  return <div className="border-t border-brd-subtle px-4 py-3">{children}</div>
}

function Avatar({
  initials,
  size = "md",
}: {
  initials: string
  size?: "sm" | "md" | "lg"
}) {
  const sizes = {
    sm: "h-7 w-7 text-xs",
    md: "h-9 w-9 text-sm",
    lg: "h-12 w-12 text-base",
  }
  return (
    <div
      className={`${sizes[size]} flex shrink-0 items-center justify-center rounded-full font-medium`}
      style={{
        backgroundColor: "var(--color-primary-a3)",
        color: "var(--color-primary-11)",
      }}
    >
      {initials}
    </div>
  )
}

function Badge({
  children,
  variant = "neutral",
}: {
  children: React.ReactNode
  variant?: "neutral" | "success" | "warning" | "danger"
}) {
  const styles = {
    neutral: "bg-gray-a3 text-gray-11",
    success: "bg-(--green-a3) text-(--green-11)",
    warning: "bg-(--amber-a3) text-(--amber-11)",
    danger: "bg-(--red-a3) text-(--red-11)",
  }
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${styles[variant]}`}
    >
      {children}
    </span>
  )
}

// ── Example layouts ──────────────────────────────────────────────────────────

function BasicCard() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <h3 className="text-sm font-semibold text-cnt-primary">Card Title</h3>
        <p className="mt-0.5 text-xs text-cnt-tertiary">
          Supporting description text
        </p>
      </CardHeader>
      <CardBody>
        <p className="text-sm text-cnt-secondary leading-relaxed">
          Card body content goes here. This area can hold any combination of
          text, media, or interactive elements.
        </p>
      </CardBody>
      <CardFooter>
        <div className="flex gap-2">
          <button
            className="rounded px-3 py-1.5 text-xs font-medium text-gray-1"
            style={{ backgroundColor: "var(--color-primary-9)" }}
          >
            Primary
          </button>
          <button className="rounded border border-gray-6 px-3 py-1.5 text-xs font-medium text-gray-11 hover:bg-gray-3">
            Cancel
          </button>
        </div>
      </CardFooter>
    </Card>
  )
}

function StatCards() {
  const stats = [
    { label: "Total Revenue", value: "$48,295", delta: "+12.5%", up: true },
    { label: "Active Users", value: "3,842", delta: "+4.1%", up: true },
    { label: "Churn Rate", value: "2.4%", delta: "+0.3%", up: false },
    { label: "Avg. Session", value: "4m 32s", delta: "-0.8%", up: false },
  ]
  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      {stats.map((s) => (
        <Card key={s.label}>
          <CardBody>
            <p className="text-xs text-gray-10">{s.label}</p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-gray-12">
              {s.value}
            </p>
            <p
              className="mt-1 text-xs font-medium"
              style={{ color: s.up ? "var(--green-11)" : "var(--red-11)" }}
            >
              {s.delta} vs last month
            </p>
          </CardBody>
        </Card>
      ))}
    </div>
  )
}

function ProfileCards() {
  const people = [
    {
      name: "Ada Lovelace",
      role: "Engineering Lead",
      initials: "AL",
      status: "Online",
    },
    {
      name: "Grace Hopper",
      role: "Principal Engineer",
      initials: "GH",
      status: "Away",
    },
    {
      name: "Alan Turing",
      role: "Research Scientist",
      initials: "AT",
      status: "Offline",
    },
  ]
  return (
    <div className="flex flex-wrap gap-3">
      {people.map((p) => (
        <Card key={p.name} className="w-56">
          <CardBody className="flex items-center gap-3">
            <Avatar initials={p.initials} size="lg" />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-gray-12">
                {p.name}
              </p>
              <p className="truncate text-xs text-gray-10">{p.role}</p>
              <Badge
                variant={
                  p.status === "Online"
                    ? "success"
                    : p.status === "Away"
                      ? "warning"
                      : "neutral"
                }
              >
                {p.status}
              </Badge>
            </div>
          </CardBody>
        </Card>
      ))}
    </div>
  )
}

function ListCard() {
  const items = [
    {
      title: "Design token audit",
      assignee: "AL",
      priority: "High",
      status: "danger" as const,
    },
    {
      title: "Component library setup",
      assignee: "GH",
      priority: "Med",
      status: "warning" as const,
    },
    {
      title: "Accessibility review",
      assignee: "AT",
      priority: "Low",
      status: "success" as const,
    },
    {
      title: "Documentation pass",
      assignee: "AL",
      priority: "Low",
      status: "neutral" as const,
    },
  ]
  return (
    <Card className="max-w-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-12">Active Tasks</h3>
          <Badge variant="neutral">{items.length}</Badge>
        </div>
      </CardHeader>
      <div className="divide-y divide-gray-6">
        {items.map((item) => (
          <div key={item.title} className="flex items-center gap-3 px-4 py-2.5">
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm text-gray-12">{item.title}</p>
            </div>
            <Avatar initials={item.assignee} size="sm" />
            <Badge variant={item.status}>{item.priority}</Badge>
          </div>
        ))}
      </div>
    </Card>
  )
}

function MediaCard() {
  return (
    <Card className="max-w-xs overflow-hidden">
      <div
        className="flex h-36 items-center justify-center"
        style={{ backgroundColor: "var(--color-primary-a3)" }}
      >
        <div
          className="h-10 w-10 rounded-lg"
          style={{ backgroundColor: "var(--color-primary-9)" }}
        />
      </div>
      <CardBody>
        <p className="text-sm font-semibold text-gray-12">Feature Highlight</p>
        <p className="mt-1 text-xs leading-relaxed text-gray-10">
          A card pattern with a visual media area, suitable for feature
          announcements or product showcases.
        </p>
      </CardBody>
      <CardFooter>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-9">Design System</span>
          <button
            className="text-xs font-medium"
            style={{ color: "var(--color-primary-11)" }}
          >
            Learn more →
          </button>
        </div>
      </CardFooter>
    </Card>
  )
}

function HorizontalCard() {
  return (
    <Card className="max-w-lg">
      <div className="flex gap-4 p-4">
        <div
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg"
          style={{ backgroundColor: "var(--primary-a3)" }}
        >
          <div
            className="h-7 w-7 rounded"
            style={{ backgroundColor: "var(--primary-9)" }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-semibold text-gray-12">
              Horizontal Layout
            </p>
            <Badge variant="success">New</Badge>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-gray-10">
            Side-by-side media and content. Works well for notifications, feed
            items, or search results.
          </p>
          <div className="mt-2 flex gap-2">
            <button
              className="rounded px-2.5 py-1 text-xs font-medium text-gray-1"
              style={{ backgroundColor: "var(--primary-9)" }}
            >
              Action
            </button>
            <button className="rounded px-2.5 py-1 text-xs text-gray-10 hover:text-gray-12">
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </Card>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────

function CardPage() {
  return (
    <>
      <div className="flex h-12 shrink-0 items-center border-b border-gray-6 px-6">
        <h1 className="text-sm font-medium text-gray-12">Card</h1>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-6 p-6">
          <PreviewPanel title="Basic card">
            <BasicCard />
          </PreviewPanel>

          <PreviewPanel title="Stat cards">
            <StatCards />
          </PreviewPanel>

          <PreviewPanel title="Profile cards">
            <ProfileCards />
          </PreviewPanel>

          <PreviewPanel title="List card">
            <ListCard />
          </PreviewPanel>

          <PreviewPanel title="Media card">
            <MediaCard />
          </PreviewPanel>

          <PreviewPanel title="Horizontal card">
            <HorizontalCard />
          </PreviewPanel>
        </div>
      </div>
    </>
  )
}
