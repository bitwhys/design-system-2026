import { type ReactNode } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { PreviewPanel } from "@/components/layout/preview-panel"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  RadioCardGroup,
  RadioCardItem,
  RadioCardIndicator,
} from "@/components/ui/radio-card-group"
import { Label } from "@/components/ui/label"
import { cx } from "@/lib/utils"

export const Route = createFileRoute("/components/radio-group")({
  component: RadioGroupPage,
})

// ── Icons ─────────────────────────────────────────────────────────────────────

function CodeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 4L1 8l4 4M11 4l4 4-4 4M9 2L7 14" />
    </svg>
  )
}

function ServerIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="12" height="5" rx="1" />
      <rect x="2" y="9" width="12" height="5" rx="1" />
      <circle cx="5" cy="4.5" r="0.5" fill="currentColor" stroke="none" />
      <circle cx="5" cy="11.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

function CloudIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12.5 9.5a3 3 0 00-2-5.3A4.5 4.5 0 003 7.5 2.5 2.5 0 003 12.5h9.5a2.5 2.5 0 000-3z" />
    </svg>
  )
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="3" width="12" height="10" rx="1" />
      <path d="M2 5l6 4 6-4" />
    </svg>
  )
}

function BellIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 2a5 5 0 00-5 5v2.5L2 11h12l-1-1.5V7a5 5 0 00-5-5z" />
      <path d="M6.5 13a1.5 1.5 0 003 0" />
    </svg>
  )
}

function MessageIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 2h12a1 1 0 011 1v8a1 1 0 01-1 1H5l-3 2V3a1 1 0 011-1z" />
    </svg>
  )
}

function SlackIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
    >
      <path d="M6 2.5A1.5 1.5 0 004.5 4v1.5H6A1.5 1.5 0 006 2.5zM4.5 7v1.5H3A1.5 1.5 0 104.5 10V7zM13.5 5.5A1.5 1.5 0 0012 4v1.5H13.5zM10 4.5A1.5 1.5 0 0010 1.5V3H8.5V1.5A1.5 1.5 0 0010 4.5z" />
      <path d="M10 5.5H8.5V7H10V5.5zM5 10.5A1.5 1.5 0 106.5 9V10.5H5zM6.5 11.5V13A1.5 1.5 0 108 11.5H6.5zM8 9H9.5V7.5H8V9zM11.5 9A1.5 1.5 0 0010 10.5h1.5V9zM13 10.5a1.5 1.5 0 10-1.5 1.5V10.5H13z" />
    </svg>
  )
}

// ── Layout helpers ─────────────────────────────────────────────────────────────

function SectionCaption({ children }: { children: ReactNode }) {
  return (
    <p className="mb-2 text-xs font-medium text-cnt-tertiary">{children}</p>
  )
}

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <SectionCaption>{label}</SectionCaption>
      {children}
    </div>
  )
}

// ── Examples ──────────────────────────────────────────────────────────────────

function BasicExample() {
  const options = [
    { value: "immediately", label: "Immediately" },
    { value: "daily", label: "Daily digest" },
    { value: "weekly", label: "Weekly summary" },
    { value: "never", label: "Never" },
  ]

  return (
    <RadioGroup defaultValue="daily" className="max-w-xs">
      {options.map(({ value, label }) => (
        <div key={value} className="flex items-center gap-2">
          <RadioGroupItem value={value} id={`notif-${value}`} />
          <Label htmlFor={`notif-${value}`}>{label}</Label>
        </div>
      ))}
    </RadioGroup>
  )
}

function HorizontalExample() {
  const sizes = ["XS", "S", "M", "L", "XL", "2XL"]

  return (
    <RadioGroup
      defaultValue="m"
      className="flex flex-wrap items-center gap-x-5 gap-y-2"
    >
      {sizes.map((size) => (
        <div key={size} className="flex items-center gap-2">
          <RadioGroupItem value={size.toLowerCase()} id={`size-${size}`} />
          <Label htmlFor={`size-${size}`}>{size}</Label>
        </div>
      ))}
    </RadioGroup>
  )
}

function WithDescriptionsExample() {
  const plans = [
    {
      value: "monthly",
      label: "Monthly",
      description: "Pay month-to-month, cancel any time.",
    },
    {
      value: "annual",
      label: "Annual",
      description: "Save 20% with a yearly subscription.",
    },
    {
      value: "lifetime",
      label: "Lifetime",
      description: "One-time payment, access forever.",
    },
  ]

  return (
    <RadioGroup defaultValue="annual" className="max-w-xs">
      {plans.map(({ value, label, description }) => (
        <div key={value} className="flex items-start gap-2.5">
          <RadioGroupItem
            value={value}
            id={`plan-${value}`}
            className="mt-0.5"
          />
          <div>
            <Label htmlFor={`plan-${value}`}>{label}</Label>
            <p className="text-xs text-cnt-tertiary">{description}</p>
          </div>
        </div>
      ))}
    </RadioGroup>
  )
}

function StatesExample() {
  return (
    <div className="flex flex-wrap gap-12">
      <Section label="One item disabled">
        <RadioGroup defaultValue="opt1" className="max-w-xs">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="opt1" id="st-a1" />
            <Label htmlFor="st-a1">Available</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="opt2" id="st-a2" disabled />
            <Label htmlFor="st-a2" disabled>
              Unavailable
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="opt3" id="st-a3" />
            <Label htmlFor="st-a3">Also available</Label>
          </div>
        </RadioGroup>
      </Section>

      <Section label="Entire group disabled">
        <RadioGroup defaultValue="opt1" disabled className="max-w-xs">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="opt1" id="st-b1" />
            <Label htmlFor="st-b1" disabled>
              Selected
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="opt2" id="st-b2" />
            <Label htmlFor="st-b2" disabled>
              Not selected
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="opt3" id="st-b3" />
            <Label htmlFor="st-b3" disabled>
              Not selected
            </Label>
          </div>
        </RadioGroup>
      </Section>
    </div>
  )
}

function CardBasicExample() {
  const plans = [
    {
      value: "hobby",
      label: "Hobby",
      description: "For personal projects and side experiments.",
      price: "Free",
    },
    {
      value: "pro",
      label: "Pro",
      description: "For professional work and growing teams.",
      price: "$12/mo",
    },
    {
      value: "enterprise",
      label: "Enterprise",
      description: "For large-scale deployments with SLA.",
      price: "Custom",
    },
  ]

  return (
    <RadioCardGroup defaultValue="pro" className="max-w-sm">
      {plans.map(({ value, label, description, price }) => (
        <RadioCardItem key={value} value={value}>
          <div className="flex items-center gap-3">
            <RadioCardIndicator />
            <div className="flex-1">
              <p className="text-sm font-medium text-cnt-primary">{label}</p>
              <p className="text-xs text-cnt-tertiary">{description}</p>
            </div>
            <span className="text-sm font-medium text-cnt-secondary">
              {price}
            </span>
          </div>
        </RadioCardItem>
      ))}
    </RadioCardGroup>
  )
}

function CardWithIconsExample() {
  const environments = [
    {
      value: "development",
      label: "Development",
      description: "Hot reload, verbose logging, no rate limits.",
      icon: CodeIcon,
      badge: "Local",
    },
    {
      value: "staging",
      label: "Staging",
      description: "Production parity for final QA and testing.",
      icon: ServerIcon,
      badge: "Shared",
    },
    {
      value: "production",
      label: "Production",
      description: "Live traffic. Changes deploy with review gates.",
      icon: CloudIcon,
      badge: "Live",
    },
  ]

  return (
    <RadioCardGroup defaultValue="staging" className="max-w-md">
      {environments.map(({ value, label, description, icon: Icon, badge }) => (
        <RadioCardItem key={value} value={value}>
          <div className="flex items-center gap-4">
            <div
              className={cx(
                "flex size-9 shrink-0 items-center justify-center",
                "rounded-md border border-brd-subtle bg-layer-03 text-cnt-secondary",
                "group-data-[state=checked]:text-primary-11`",
                "group-data-[state=checked]:border-black-a2 group-data-[state=checked]:bg-primary-a3",
                "dark:group-data-[state=checked]:bg-primary-a3",
              )}
            >
              <Icon className="size-4.5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-cnt-primary">{label}</p>
                <span className="rounded px-1.5 py-0.5 text-[10px] font-medium bg-gray-a3 text-cnt-tertiary">
                  {badge}
                </span>
              </div>
              <p className="text-xs text-cnt-tertiary">{description}</p>
            </div>
            <RadioCardIndicator className="shrink-0" />
          </div>
        </RadioCardItem>
      ))}
    </RadioCardGroup>
  )
}

function CardGridExample() {
  const channels = [
    { value: "email", label: "Email", icon: MailIcon },
    { value: "push", label: "Push", icon: BellIcon },
    { value: "sms", label: "SMS", icon: MessageIcon },
    { value: "slack", label: "Slack", icon: SlackIcon },
  ]

  return (
    <RadioCardGroup defaultValue="email" className="grid-cols-2 max-w-sm">
      {channels.map(({ value, label, icon: Icon }) => (
        <RadioCardItem key={value} value={value}>
          <div className="flex flex-col items-start gap-2">
            <div className="flex w-full items-center justify-between">
              <Icon className="size-5 text-cnt-secondary group-data-[state=checked]:text-primary-11" />
              <RadioCardIndicator />
            </div>
            <p className="text-sm font-medium text-cnt-primary">{label}</p>
          </div>
        </RadioCardItem>
      ))}
    </RadioCardGroup>
  )
}

function CardDisabledExample() {
  const tiers = [
    {
      value: "basic",
      label: "Basic",
      description: "Currently active plan.",
      disabled: false,
    },
    {
      value: "pro",
      label: "Pro",
      description: "Requires billing upgrade.",
      disabled: true,
    },
    {
      value: "enterprise",
      label: "Enterprise",
      description: "Contact sales to unlock.",
      disabled: true,
    },
  ]

  return (
    <RadioCardGroup defaultValue="basic" className="max-w-sm">
      {tiers.map(({ value, label, description, disabled }) => (
        <RadioCardItem key={value} value={value} disabled={disabled}>
          <div className="flex items-center gap-3">
            <RadioCardIndicator />
            <div>
              <p className="text-sm font-medium text-cnt-primary">{label}</p>
              <p className="text-xs text-cnt-tertiary">{description}</p>
            </div>
          </div>
        </RadioCardItem>
      ))}
    </RadioCardGroup>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

function RadioGroupPage() {
  return (
    <>
      <div className="flex h-12 shrink-0 items-center border-b border-gray-6 px-6">
        <h1 className="text-sm font-medium text-gray-12">Radio Group</h1>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-6 p-6">
          <PreviewPanel title="Basic">
            <BasicExample />
          </PreviewPanel>

          <PreviewPanel title="Horizontal">
            <HorizontalExample />
          </PreviewPanel>

          <PreviewPanel title="With descriptions">
            <WithDescriptionsExample />
          </PreviewPanel>

          <PreviewPanel title="States">
            <StatesExample />
          </PreviewPanel>

          <PreviewPanel title="Card group — Basic">
            <CardBasicExample />
          </PreviewPanel>

          <PreviewPanel title="Card group — With icons">
            <CardWithIconsExample />
          </PreviewPanel>

          <PreviewPanel title="Card group — Grid">
            <CardGridExample />
          </PreviewPanel>

          <PreviewPanel title="Card group — Disabled items">
            <CardDisabledExample />
          </PreviewPanel>
        </div>
      </div>
    </>
  )
}
