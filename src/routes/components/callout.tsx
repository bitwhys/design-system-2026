import { type ReactNode } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { PreviewPanel } from "@/components/layout/preview-panel"
import { Callout } from "@/components/ui/callout"

export const Route = createFileRoute("/components/callout")({
  component: CalloutPage,
})

// ── Icons ─────────────────────────────────────────────────────────────────────

function InfoIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="10" cy="10" r="8.5" />
      <path d="M10 9v5M10 6.5v.5" />
    </svg>
  )
}

function CheckCircleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="10" r="8.5" />
      <path d="M6.5 10.5l2.5 2.5 4.5-4.5" />
    </svg>
  )
}

function XCircleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="10" cy="10" r="8.5" />
      <path d="M7 7l6 6M13 7l-6 6" />
    </svg>
  )
}

function AlertTriangleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2L18.5 17H1.5L10 2z" />
      <path d="M10 8v4M10 14.5v.5" />
    </svg>
  )
}

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-xs font-medium text-cnt-tertiary">{label}</p>
      {children}
    </div>
  )
}

// ── Examples ──────────────────────────────────────────────────────────────────

function VariantsExample() {
  return (
    <div className="space-y-3 max-w-lg">
      <Callout variant="default" title="New update available" icon={InfoIcon}>
        Version 3.2.0 includes performance improvements and bug fixes. Refresh
        to apply.
      </Callout>
      <Callout variant="success" title="Deployment successful" icon={CheckCircleIcon}>
        Your changes are live on production. All health checks passed.
      </Callout>
      <Callout variant="error" title="Build failed" icon={XCircleIcon}>
        The build pipeline exited with code 1. Check the logs for details.
      </Callout>
      <Callout variant="warning" title="Approaching rate limit" icon={AlertTriangleIcon}>
        You've used 90% of your monthly API quota. Upgrade your plan to avoid
        disruptions.
      </Callout>
      <Callout variant="neutral" title="Maintenance window" icon={InfoIcon}>
        Scheduled downtime on Sunday 02:00–04:00 UTC. Read-only mode will be
        active during this period.
      </Callout>
    </div>
  )
}

function TitleOnlyExample() {
  return (
    <div className="space-y-3 max-w-lg">
      <Section label="Title only (no body)">
        <div className="space-y-2">
          <Callout variant="default" title="Your session will expire in 10 minutes." icon={InfoIcon} />
          <Callout variant="success" title="Changes saved successfully." icon={CheckCircleIcon} />
          <Callout variant="error" title="Payment method declined." icon={XCircleIcon} />
          <Callout variant="warning" title="This action cannot be undone." icon={AlertTriangleIcon} />
        </div>
      </Section>
    </div>
  )
}

function NoIconExample() {
  return (
    <div className="space-y-3 max-w-lg">
      <Section label="Without icon">
        <div className="space-y-2">
          <Callout variant="default" title="Default callout">
            Informational message with no leading icon. Works well for
            longer-form notices.
          </Callout>
          <Callout variant="success" title="Payment confirmed">
            Your invoice #4821 has been paid. A receipt was sent to your email.
          </Callout>
          <Callout variant="warning" title="Limited availability">
            Only 3 seats remain in this plan. Upgrade before your team hits the
            ceiling.
          </Callout>
        </div>
      </Section>
    </div>
  )
}

function InContextExample() {
  return (
    <div className="space-y-4 max-w-lg">
      <Section label="Form validation feedback">
        <div className="space-y-3">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-cnt-primary">
              New password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full rounded-md border border-brd-subtle bg-transparent px-3 py-2 text-sm text-cnt-primary placeholder:text-cnt-disabled outline-none focus:border-primary-8 focus:ring-2 focus:ring-primary-a4"
            />
          </div>
          <Callout variant="warning" title="Password requirements not met" icon={AlertTriangleIcon}>
            Must be at least 12 characters and include a number and special
            character.
          </Callout>
          <button
            type="button"
            className="w-full rounded-md bg-action-solid px-4 py-2 text-sm font-medium text-white"
          >
            Update password
          </button>
        </div>
      </Section>

      <Section label="Empty state notice">
        <Callout variant="neutral" title="No results found" icon={InfoIcon}>
          Try adjusting your filters or search query. You can also{" "}
          <button
            type="button"
            className="font-medium underline underline-offset-2"
          >
            clear all filters
          </button>{" "}
          to start fresh.
        </Callout>
      </Section>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

function CalloutPage() {
  return (
    <>
      <div className="flex h-12 shrink-0 items-center border-b border-gray-6 px-6">
        <h1 className="text-sm font-medium text-gray-12">Callout</h1>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-6 p-6">
          <PreviewPanel title="Variants">
            <VariantsExample />
          </PreviewPanel>

          <PreviewPanel title="Title only">
            <TitleOnlyExample />
          </PreviewPanel>

          <PreviewPanel title="Without icon">
            <NoIconExample />
          </PreviewPanel>

          <PreviewPanel title="In context">
            <InContextExample />
          </PreviewPanel>
        </div>
      </div>
    </>
  )
}