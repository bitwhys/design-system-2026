import { useState, type ReactNode } from "react"
import { createFileRoute } from "@tanstack/react-router"
import type { CheckedState } from "@radix-ui/react-checkbox"
import { PreviewPanel } from "@/components/layout/preview-panel"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { cx } from "@/lib/utils"

export const Route = createFileRoute("/components/input")({
  component: InputPage,
})

// ── Layout helpers ─────────────────────────────────────────────────────────────

function Row({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cx("flex flex-wrap items-start gap-4", className)}>
      {children}
    </div>
  )
}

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

// ── Field — label + input + helper/error text ─────────────────────────────────

function Field({
  id,
  label,
  hint,
  error,
  disabled,
  className,
  children,
}: {
  id: string
  label: string
  hint?: string
  error?: string
  disabled?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cx("flex flex-col space-y-1.5", className)}>
      <Label htmlFor={id} disabled={disabled}>
        {label}
      </Label>
      {children}
      {(hint || error) && (
        <p
          className={cx(
            "text-xs",
            error ? "text-(--red-11)" : "text-cnt-tertiary",
          )}
        >
          {error ?? hint}
        </p>
      )}
    </div>
  )
}

// ── Examples ──────────────────────────────────────────────────────────────────

function TypesExample() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <Section label="Text">
        <Input type="text" placeholder="Enter text…" />
      </Section>
      <Section label="Email">
        <Input type="email" placeholder="you@example.com" />
      </Section>
      <Section label="Number">
        <Input type="number" defaultValue={42} />
      </Section>
      <Section label="Number (no stepper)">
        <Input type="number" enableStepper={false} defaultValue={42} />
      </Section>
      <Section label="Search">
        <Input type="search" placeholder="Search…" />
      </Section>
      <Section label="Password">
        <Input type="password" placeholder="••••••••" />
      </Section>
    </div>
  )
}

function WithLabelsExample() {
  return (
    <div className="max-w-sm space-y-4">
      <Field
        id="lbl-name"
        label="Full name"
        hint="Your name as it appears on your ID."
      >
        <Input id="lbl-name" type="text" placeholder="Jane Smith" />
      </Field>
      <Field id="lbl-email" label="Email address">
        <Input id="lbl-email" type="email" placeholder="jane@example.com" />
      </Field>
      <Field id="lbl-password" label="Password" hint="At least 8 characters.">
        <Input id="lbl-password" type="password" placeholder="••••••••" />
      </Field>
    </div>
  )
}

function StatesExample() {
  return (
    <div className="space-y-4">
      <Section label="Default">
        <Row>
          <Field id="st-default" label="Email" className="w-64">
            <Input id="st-default" type="email" placeholder="you@example.com" />
          </Field>
        </Row>
      </Section>

      <Section label="Disabled">
        <Row>
          <Field id="st-disabled" label="Email" disabled className="w-64">
            <Input
              id="st-disabled"
              type="email"
              placeholder="you@example.com"
              disabled
            />
          </Field>
        </Row>
      </Section>

      <Section label="Error">
        <Row>
          <Field
            id="st-error"
            label="Email"
            error="Please enter a valid email address."
            className="w-64"
          >
            <Input
              id="st-error"
              type="email"
              defaultValue="not-an-email"
              hasError
            />
          </Field>
        </Row>
      </Section>
    </div>
  )
}

function CheckboxStatesExample() {
  const [interactive, setInteractive] = useState<CheckedState>(false)
  const [indeterminate, setIndeterminate] =
    useState<CheckedState>("indeterminate")

  return (
    <div className="space-y-4">
      <Section label="States">
        <div className="flex flex-wrap items-end gap-6">
          {(
            [
              { label: "unchecked", checked: false },
              { label: "checked", checked: true },
              {
                label: "indeterminate",
                checked: "indeterminate" as CheckedState,
              },
              { label: "disabled", checked: false, disabled: true },
              { label: "disabled+checked", checked: true, disabled: true },
            ] as const
          ).map(({ label, checked, disabled }) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <Checkbox checked={checked} disabled={disabled} />
              <span className="font-mono text-[10px] text-cnt-tertiary">
                {label}
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section label="Interactive">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <Checkbox
              id="cb-interactive"
              checked={interactive}
              onCheckedChange={setInteractive}
            />
            <Label htmlFor="cb-interactive">
              {interactive ? "Checked" : "Unchecked"} — click to toggle
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              id="cb-indet"
              checked={indeterminate}
              onCheckedChange={() =>
                setIndeterminate((s) =>
                  s === "indeterminate" ? true : "indeterminate",
                )
              }
            />
            <Label htmlFor="cb-indet">Indeterminate — click to toggle</Label>
          </div>
        </div>
      </Section>
    </div>
  )
}

function CheckboxWithLabelsExample() {
  const [notifications, setNotifications] = useState(true)
  const [marketing, setMarketing] = useState(false)
  const [updates, setUpdates] = useState<CheckedState>("indeterminate")

  return (
    <div className="max-w-sm space-y-4">
      <div className="flex items-start gap-2.5">
        <Checkbox
          id="notif"
          checked={notifications}
          onCheckedChange={(v) => setNotifications(Boolean(v))}
          className="mt-0.5"
        />
        <div className="space-y-0.5">
          <Label htmlFor="notif">Email notifications</Label>
          <p className="text-xs text-cnt-tertiary">
            Receive alerts when something important happens.
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2.5">
        <Checkbox
          id="marketing"
          checked={marketing}
          onCheckedChange={(v) => setMarketing(Boolean(v))}
          className="mt-0.5"
        />
        <div className="space-y-0.5">
          <Label htmlFor="marketing">Marketing emails</Label>
          <p className="text-xs text-cnt-tertiary">
            Receive tips, product updates, and special offers.
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2.5">
        <Checkbox
          id="updates"
          checked={updates}
          onCheckedChange={() =>
            setUpdates((s) => (s === "indeterminate" ? true : "indeterminate"))
          }
          className="mt-0.5"
        />
        <div className="space-y-0.5">
          <Label htmlFor="updates">Product updates</Label>
          <p className="text-xs text-cnt-tertiary">
            Some sub-preferences selected (indeterminate state).
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2.5">
        <Checkbox id="disabled-pref" disabled className="mt-0.5" />
        <div className="space-y-0.5">
          <Label htmlFor="disabled-pref" disabled>
            SMS alerts
          </Label>
          <p className="text-xs text-cnt-disabled">
            Not available on your current plan.
          </p>
        </div>
      </div>
    </div>
  )
}

function FormCompositionExample() {
  const [agree, setAgree] = useState(false)
  const [remember, setRemember] = useState(false)

  return (
    <div className="max-w-sm space-y-4">
      <Row className="gap-3">
        <Field id="form-first" label="First name" className="min-w-0 flex-1">
          <Input id="form-first" type="text" placeholder="Jane" />
        </Field>
        <Field id="form-last" label="Last name" className="min-w-0 flex-1">
          <Input id="form-last" type="text" placeholder="Smith" />
        </Field>
      </Row>

      <Field
        id="form-email"
        label="Email address"
        hint="We'll send a confirmation link."
      >
        <Input id="form-email" type="email" placeholder="jane@example.com" />
      </Field>

      <Field id="form-password" label="Password" hint="At least 8 characters.">
        <Input id="form-password" type="password" placeholder="••••••••" />
      </Field>

      <div className="flex items-start gap-2.5">
        <Checkbox
          id="form-agree"
          checked={agree}
          onCheckedChange={(v) => setAgree(Boolean(v))}
          className="mt-0.5"
        />
        <Label htmlFor="form-agree" className="text-cnt-secondary leading-snug">
          I agree to the{" "}
          <a
            href="#"
            className="text-cnt-accent underline underline-offset-2"
            onClick={(e) => e.preventDefault()}
          >
            Terms of Service
          </a>{" "}
          and{" "}
          <a
            href="#"
            className="text-cnt-accent underline underline-offset-2"
            onClick={(e) => e.preventDefault()}
          >
            Privacy Policy
          </a>
        </Label>
      </div>

      <div className="flex items-center gap-2.5">
        <Checkbox
          id="form-remember"
          checked={remember}
          onCheckedChange={(v) => setRemember(Boolean(v))}
        />
        <Label htmlFor="form-remember">Remember me for 30 days</Label>
      </div>

      <Button className="w-full" disabled={!agree}>
        Create account
      </Button>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

function InputPage() {
  return (
    <>
      <div className="flex h-12 shrink-0 items-center border-b border-gray-6 px-6">
        <h1 className="text-sm font-medium text-gray-12">Input</h1>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-6 p-6">
          <PreviewPanel title="Types">
            <TypesExample />
          </PreviewPanel>

          <PreviewPanel title="With labels">
            <WithLabelsExample />
          </PreviewPanel>

          <PreviewPanel title="States">
            <StatesExample />
          </PreviewPanel>

          <PreviewPanel title="Checkbox">
            <CheckboxStatesExample />
          </PreviewPanel>

          <PreviewPanel title="Checkbox with labels">
            <CheckboxWithLabelsExample />
          </PreviewPanel>

          <PreviewPanel title="Form composition">
            <FormCompositionExample />
          </PreviewPanel>
        </div>
      </div>
    </>
  )
}
