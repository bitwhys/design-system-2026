import { useState, type ReactNode, type ComponentProps } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { PreviewPanel } from "@/components/layout/preview-panel"
import { CardHeader, CardFooter, CardContent, Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button.tsx"
import { cx } from "@/lib/utils"

export const Route = createFileRoute("/components/card")({
  component: CardPage,
})

// ── Primitives ──────────────────────────────────────────────────────────────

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
  children: ReactNode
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
    <Card className="max-w-sm" data-size="sm">
      <CardHeader>
        <h3 className="text-sm font-semibold text-cnt-primary">Card Title</h3>
        <p className="mt-0.5 text-xs text-cnt-tertiary">
          Supporting description text
        </p>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-cnt-secondary leading-relaxed">
          Card body content goes here. This area can hold any combination of
          text, media, or interactive elements.
        </p>
      </CardContent>
      <CardFooter>
        <div className="flex gap-2">
          <Button>Primary</Button>
          <Button variant="ghost">Cancel</Button>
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
          <CardContent>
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
          </CardContent>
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
        <Card key={p.name} className="w-56" data-size="sm">
          <CardContent className="flex items-center gap-3">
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
          </CardContent>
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
      <div className="divide-y divide-brd-subtle">
        {items.map((item) => (
          <div key={item.title} className="flex items-center gap-3 px-4 py-2.5">
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm text-cnt-primary">{item.title}</p>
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
    <Card className="max-w-xs overflow-hidden pt-0">
      <div className="flex h-36 items-center justify-center bg-primary-a3">
        <div className="h-10 w-10 rounded-lg bg-primary-9" />
      </div>
      <CardContent className="">
        <p className="text-sm font-semibold text-gray-12">Feature Highlight</p>
        <p className="mt-1 text-xs leading-relaxed text-gray-10">
          A card pattern with a visual media area, suitable for feature
          announcements or product showcases.
        </p>
      </CardContent>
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
            <Button>Action</Button>
            <Button variant="outline">Dismiss</Button>
          </div>
        </div>
      </div>
    </Card>
  )
}

// ── Auth card primitives ──────────────────────────────────────────────────────

function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      className={cx(
        "w-full rounded-lg border border-brd-subtle bg-transparent px-3.5 py-2.5",
        "text-sm text-cnt-primary placeholder:text-cnt-disabled",
        "outline-none transition-colors",
        "focus:border-primary-8 focus:ring-2 focus:ring-primary-a4",
        className,
      )}
      {...props}
    />
  )
}

function PersonIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="10" cy="7" r="3.5" />
      <path d="M3 18c0-3.866 3.134-7 7-7s7 3.134 7 7" />
    </svg>
  )
}

function PersonPlusIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="8" cy="7" r="3" />
      <path d="M2 17c0-3.314 2.686-6 6-6s6 2.686 6 6" />
      <path d="M15 10v5M12.5 12.5h5" />
    </svg>
  )
}

function PersonAccountsIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="7" cy="7" r="3" />
      <path d="M1 17c0-3.314 2.686-6 6-6 1.04 0 2.02.265 2.87.73" />
      <circle cx="14" cy="14" r="4" />
      <path d="M14 12v4M12 14h4" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="9" width="12" height="9" rx="2" />
      <path d="M7 9V6.5a3 3 0 016 0V9" />
      <circle cx="10" cy="14" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 8s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z" />
      <circle cx="8" cy="8" r="2" />
    </svg>
  ) : (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 2l12 12M6.7 6.7A2 2 0 0010 10.3M9.5 3.7A6 6 0 0115 8s-.8 1.7-2.3 3M1 8s2-4 7-4" />
    </svg>
  )
}

function PowerIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
      <line x1="12" y1="2" x2="12" y2="12" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="M1 1l8 8M9 1L1 9" />
    </svg>
  )
}

function AuthCardHeader({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <div className="flex items-start gap-3">
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 ring-primary-a6"
        style={{
          backgroundColor: "var(--primary-a3)",
          color: "var(--primary-11)",
        }}
      >
        {icon}
      </div>
      <span className="flex-1 pt-1 text-xl font-bold text-cnt-primary leading-tight">
        {title}
      </span>
      <button
        type="button"
        aria-label="Close"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-brd-subtle text-cnt-tertiary hover:bg-layer-02"
      >
        <CloseIcon />
      </button>
    </div>
  )
}

// ── Auth card examples ────────────────────────────────────────────────────────

function AccountsCard() {
  const accounts = [
    {
      name: "Darrell Steward",
      handle: "@d.steward",
      initials: "DS",
      online: true,
      active: true,
    },
    {
      name: "Pixsellz",
      handle: "@Pixsellz",
      initials: "PX",
      online: false,
      active: false,
    },
  ]

  return (
    <Card className="w-full max-w-sm">
      <CardContent className="space-y-4">
        <AuthCardHeader icon={<PersonAccountsIcon />} title="Accounts" />
        <p className="text-sm leading-relaxed text-cnt-secondary">
          If you have more than one account, you can add them and easily switch
          between.
        </p>

        <div className="overflow-hidden rounded-lg border border-brd-subtle divide-y divide-brd-subtle">
          {accounts.map((account) => (
            <div
              key={account.handle}
              className="flex items-center gap-3 px-3 py-2.5"
            >
              <div className="relative">
                <Avatar initials={account.initials} size="sm" />
                <span
                  className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-surface"
                  style={{
                    backgroundColor: account.online
                      ? "var(--green-9)"
                      : "var(--gray-8)",
                  }}
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-cnt-primary">
                  {account.name}
                </p>
                <p className="truncate text-xs text-cnt-tertiary">
                  {account.handle}
                </p>
              </div>
              {account.active && (
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <circle
                    cx="9"
                    cy="9"
                    r="8"
                    stroke="var(--green-9)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M5.5 9l2.5 2.5 4.5-4.5"
                    stroke="var(--green-9)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          ))}
          <div className="px-3 py-2.5">
            <button
              type="button"
              className="flex items-center gap-1.5 text-sm font-medium"
              style={{ color: "var(--primary-11)" }}
            >
              <span className="text-base leading-none">+</span>
              Add an Existing Account
            </button>
          </div>
        </div>

        <p className="text-xs text-cnt-tertiary">
          You can add up to 5 accounts.{" "}
          <button
            type="button"
            className="font-medium"
            style={{ color: "var(--primary-11)" }}
          >
            Learn more
          </button>
        </p>

        <Button variant="outline" className="w-full gap-2">
          <PowerIcon />
          Log Out @d.steward
        </Button>
      </CardContent>
    </Card>
  )
}

function LoginCard() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <Card className="w-full max-w-sm">
      <CardContent className="space-y-4">
        <AuthCardHeader icon={<PersonIcon />} title="Log in" />
        <p className="text-sm leading-relaxed text-cnt-secondary">
          Become a member — you'll enjoy exclusive deals, offers, invites and
          rewards.
        </p>

        <div className="space-y-3">
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-cnt-primary">
              Email
            </label>
            <Input type="email" placeholder="Your email" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-cnt-primary">
              Password
            </label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Your password"
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-cnt-tertiary hover:text-cnt-primary"
              >
                <EyeIcon open={showPassword} />
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-cnt-secondary">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-brd-subtle"
                style={{ accentColor: "var(--primary-9)" }}
              />
              Remember me
            </label>
            <button
              type="button"
              className="text-sm font-medium"
              style={{ color: "var(--primary-11)" }}
            >
              Forgot password?
            </button>
          </div>
        </div>

        <Button className="h-11 w-full rounded-full">Log in</Button>
      </CardContent>
      <CardFooter className="justify-center">
        <p className="text-sm text-cnt-secondary">
          Don't have an account?{" "}
          <button
            type="button"
            className="font-medium"
            style={{ color: "var(--primary-11)" }}
          >
            Sign up
          </button>
        </p>
      </CardFooter>
    </Card>
  )
}

function SignUpCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardContent className="space-y-4">
        <AuthCardHeader icon={<PersonPlusIcon />} title="Sign up" />
        <p className="text-sm leading-relaxed text-cnt-secondary">
          Become a member — you'll enjoy exclusive deals, offers, invites and
          rewards.
        </p>

        <div className="space-y-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-cnt-primary">
                Email
              </label>
              <span className="text-xs text-cnt-tertiary">Required</span>
            </div>
            <Input type="email" placeholder="example@mail.com" />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-cnt-primary">
                Create a password
              </label>
              <span className="text-xs text-cnt-tertiary">Required</span>
            </div>
            <Input type="password" placeholder="at least 8 characters" />
            <div className="flex gap-1 pt-0.5">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-1 flex-1 rounded-full bg-brd-subtle"
                />
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-cnt-primary">
              Date of birth
            </label>
            <Input type="text" placeholder="at least 8 characters" />
            <p className="text-xs text-cnt-tertiary">
              We want to give you a special treat on your birthday
            </p>
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-sm text-cnt-secondary">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-brd-subtle"
              style={{ accentColor: "var(--primary-9)" }}
            />
            Subscribe to newsletter
          </label>
        </div>

        <Button className="h-11 w-full rounded-full">Become a member</Button>
      </CardContent>
      <CardFooter className="justify-center">
        <p className="text-sm text-cnt-secondary">
          Already have an account?{" "}
          <button
            type="button"
            className="font-medium"
            style={{ color: "var(--primary-11)" }}
          >
            Log in
          </button>
        </p>
      </CardFooter>
    </Card>
  )
}

function ForgotPasswordCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardContent className="space-y-4">
        <AuthCardHeader icon={<LockIcon />} title="Forgot password?" />
        <p className="text-sm leading-relaxed text-cnt-secondary">
          Please enter the email address you used to create your account, and
          we'll send you a link to reset your password.
        </p>

        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-cnt-primary">
            Email
          </label>
          <Input type="email" placeholder="Your email" />
        </div>

        <Button className="h-11 w-full rounded-full">Submit</Button>
      </CardContent>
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

          <PreviewPanel title="Auth / Input cards">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <AccountsCard />
              <SignUpCard />
              <LoginCard />
              <ForgotPasswordCard />
            </div>
          </PreviewPanel>
        </div>
      </div>
    </>
  )
}
