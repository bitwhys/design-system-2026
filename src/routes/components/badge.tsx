import { type ReactNode } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { PreviewPanel } from "@/components/layout/preview-panel"
import { Badge } from "@/components/ui/badge"
import { cx } from "@/lib/utils"

export const Route = createFileRoute("/components/badge")({
  component: BadgePage,
})

// ── Icons ─────────────────────────────────────────────────────────────────────

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 6l3 3 5-5" />
    </svg>
  )
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    >
      <path d="M2 2l8 8M10 2L2 10" />
    </svg>
  )
}

function AlertIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 1L11 10H1L6 1z" />
      <path d="M6 5v2.5M6 9v.5" />
    </svg>
  )
}

function InfoIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    >
      <circle cx="6" cy="6" r="5" />
      <path d="M6 5.5v3M6 3.5v.5" />
    </svg>
  )
}

function DotIcon({ className }: { className?: string }) {
  return (
    <svg
      className={cx("h-1.5 w-1.5", className)}
      viewBox="0 0 6 6"
      fill="currentColor"
    >
      <circle cx="3" cy="3" r="3" />
    </svg>
  )
}

// ── Section helpers ───────────────────────────────────────────────────────────

function Row({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cx("flex flex-wrap items-center gap-2", className)}>
      {children}
    </div>
  )
}

function Label({ children }: { children: ReactNode }) {
  return (
    <p className="mb-2 text-xs font-medium text-cnt-tertiary">{children}</p>
  )
}

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <Label>{label}</Label>
      {children}
    </div>
  )
}

// ── Examples ──────────────────────────────────────────────────────────────────

function VariantsExample() {
  return (
    <Section label="Variants">
      <Row>
        <Badge variant="default">Default</Badge>
        <Badge variant="neutral">Neutral</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="error">Error</Badge>
      </Row>
    </Section>
  )
}

function WithIconsExample() {
  return (
    <div className="space-y-3">
      <Section label="Leading icon">
        <Row>
          <Badge variant="default">
            <InfoIcon className="h-3 w-3" />
            Info
          </Badge>
          <Badge variant="success">
            <CheckIcon className="h-3 w-3" />
            Verified
          </Badge>
          <Badge variant="error">
            <XIcon className="h-3 w-3" />
            Failed
          </Badge>
          <Badge variant="warning">
            <AlertIcon className="h-3 w-3" />
            Warning
          </Badge>
          <Badge variant="neutral">
            <InfoIcon className="h-3 w-3" />
            Neutral
          </Badge>
        </Row>
      </Section>

      <Section label="Status dot">
        <Row>
          <Badge variant="success">
            <DotIcon />
            Active
          </Badge>
          <Badge variant="warning">
            <DotIcon />
            Pending
          </Badge>
          <Badge variant="error">
            <DotIcon />
            Inactive
          </Badge>
          <Badge variant="neutral">
            <DotIcon />
            Draft
          </Badge>
        </Row>
      </Section>
    </div>
  )
}

function InContextExample() {
  const deployments = [
    {
      id: "dep_a1b2c3",
      env: "Production",
      status: "success" as const,
      label: "Live",
      branch: "main",
    },
    {
      id: "dep_d4e5f6",
      env: "Preview",
      status: "default" as const,
      label: "Building",
      branch: "feat/nav",
    },
    {
      id: "dep_g7h8i9",
      env: "Preview",
      status: "error" as const,
      label: "Failed",
      branch: "fix/auth",
    },
    {
      id: "dep_j0k1l2",
      env: "Staging",
      status: "warning" as const,
      label: "Degraded",
      branch: "release/2.1",
    },
    {
      id: "dep_m3n4o5",
      env: "Preview",
      status: "neutral" as const,
      label: "Cancelled",
      branch: "chore/deps",
    },
  ]

  return (
    <Section label="In context — deployment list">
      <div className="max-w-lg divide-y divide-brd-subtle overflow-hidden rounded-lg border border-brd-subtle">
        {deployments.map((d) => (
          <div key={d.id} className="flex items-center gap-3 px-4 py-2.5">
            <div className="min-w-0 flex-1">
              <p className="truncate font-mono text-xs text-cnt-primary">
                {d.id}
              </p>
              <p className="truncate text-xs text-cnt-tertiary">{d.branch}</p>
            </div>
            <span className="text-xs text-cnt-tertiary">{d.env}</span>
            <Badge variant={d.status}>
              <DotIcon />
              {d.label}
            </Badge>
          </div>
        ))}
      </div>
    </Section>
  )
}

function InlineExample() {
  return (
    <Section label="Inline with text">
      <div className="space-y-2 text-sm text-cnt-primary">
        <p>
          This feature is currently{" "}
          <Badge variant="success">
            <DotIcon />
            Active
          </Badge>{" "}
          and available to all users.
        </p>
        <p>
          The API endpoint is{" "}
          <Badge variant="warning">
            <AlertIcon className="h-3 w-3" />
            Deprecated
          </Badge>{" "}
          — migrate before v3.0 ships.
        </p>
        <p>
          Your account plan is <Badge variant="default">Pro</Badge>.
        </p>
      </div>
    </Section>
  )
}

type BadgeVariant = "default" | "success" | "warning" | "error" | "neutral"

function NotificationBannerExample() {
  const notifications = [
    {
      label: "Export Request",
      message: "Your export is ready for download:",
      highlight: "263 transactions",
      action: "Download",
      type: "default",
    },
    {
      label: "New Message",
      message: "You have an unread message from:",
      highlight: "Grace Hopper",
      action: "View",
      type: "neutral",
    },
    {
      label: "Invite Sent",
      message: "Invitation delivered to:",
      highlight: "ada@lovelace.io",
      action: "Resend",
      type: "error",
    },
  ] as Array<{
    label: string
    message: string
    highlight: string
    action: string
    type: BadgeVariant
  }>

  const getCustomBadgeColor = (n?: BadgeVariant) => {
    switch (n) {
      case "success":
        return "bg-(--green-a4) [--action-cnt:var(--green-11)] [--action-cnt-hover:var(--green-12)]"
      case "warning":
        return "bg-(--amber-a4) [--action-cnt:var(--amber-11)] [--action-cnt-hover:var(--amber-12)]"
      case "error":
        return "bg-(--red-a4) [--action-cnt:var(--red-11)] [--action-cnt-hover:var(--red-12)]"
      case "neutral":
        return "bg-(--gray-a4) [--action-cnt:var(--gray-11)] [--action-cnt-hover:var(--gray-12)]"
      case "default":
      default:
        return "bg-(--primary-a4) [--action-cnt:var(--primary-11)] [--action-cnt-hover:var(--primary-12)]"
    }
  }

  return (
    <Section label="Notification banner">
      <div className="max-w-xl space-y-2">
        {notifications.map((n) => (
          <div
            key={n.label}
            className={cx(
              "flex items-center justify-between gap-8 rounded-md py-2.5 pl-2.5 pr-4 text-sm",
              getCustomBadgeColor(n.type),
            )}
          >
            <div className="flex min-w-0 items-center gap-2">
              <Badge variant={n.type} className="shrink-0 rounded-full">
                {n.label}
              </Badge>
              <span className="truncate text-(--action-cnt)">
                {n.message} <span className="font-semibold">{n.highlight}</span>
              </span>
            </div>
            <button
              type="button"
              className="shrink-0 font-semibold text-(--action-cnt) hover:text-(--action-cnt-hover)"
            >
              {n.action}
            </button>
          </div>
        ))}
      </div>
    </Section>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

function BadgePage() {
  return (
    <>
      <div className="flex h-12 shrink-0 items-center border-b border-gray-6 px-6">
        <h1 className="text-sm font-medium text-gray-12">Badge</h1>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-6 p-6">
          <PreviewPanel title="Variants">
            <VariantsExample />
          </PreviewPanel>

          <PreviewPanel title="With icons">
            <WithIconsExample />
          </PreviewPanel>

          <PreviewPanel title="In context">
            <InContextExample />
          </PreviewPanel>

          <PreviewPanel title="Inline with text">
            <InlineExample />
          </PreviewPanel>

          <PreviewPanel title="Notification banner">
            <NotificationBannerExample />
          </PreviewPanel>
        </div>
      </div>
    </>
  )
}
