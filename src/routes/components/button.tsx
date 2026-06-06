import { type ReactNode } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { PreviewPanel } from "@/components/layout/preview-panel"
import { Button } from "@/components/ui/button"
import { cx } from "@/lib/utils"

export const Route = createFileRoute("/components/button")({
  component: ButtonPage,
})

// ── Icons ─────────────────────────────────────────────────────────────────────

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M8 2v12M2 8h12" />
    </svg>
  )
}

function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 2v8M5 7l3 3 3-3" />
      <path d="M3 13h10" />
    </svg>
  )
}

function TrashIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 4h12M6 4V2h4v2M5 4l1 9h4l1-9" />
    </svg>
  )
}

function EditIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 2l3 3-8 8H3v-3l8-8z" />
    </svg>
  )
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.5 10.5L14 14" />
    </svg>
  )
}

function ShareIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="3" r="1.5" />
      <circle cx="12" cy="13" r="1.5" />
      <circle cx="4" cy="8" r="1.5" />
      <path d="M5.5 7.1L10.5 4M5.5 8.9l5 3.1" />
    </svg>
  )
}

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 4l4 4-4 4" />
    </svg>
  )
}

function SettingsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="8" r="2" />
      <path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.3 3.3l1.4 1.4M11.3 11.3l1.4 1.4M3.3 12.7l1.4-1.4M11.3 4.7l1.4-1.4" />
    </svg>
  )
}

function BoldIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 8h5a2.5 2.5 0 000-5H4v5zM4 8h5.5a2.5 2.5 0 010 5H4V8z" />
    </svg>
  )
}

function ItalicIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M10 3H6M10 13H6M9 3L7 13" />
    </svg>
  )
}

function UnderlineIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M4 3v5a4 4 0 008 0V3" />
      <path d="M2 13h12" />
    </svg>
  )
}

// ── Section layout helpers ────────────────────────────────────────────────────

function Row({ children, className }: { children: ReactNode; className?: string }) {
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
    <div className="space-y-3">
      <Section label="Variants">
        <Row>
          <Button variant="default">Default</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </Row>
      </Section>
    </div>
  )
}

function SizesExample() {
  return (
    <div className="space-y-4">
      <Section label="Text buttons">
        <Row className="items-end">
          <div className="flex flex-col items-center gap-1.5">
            <Button size="xs">Extra small</Button>
            <span className="text-[10px] text-cnt-tertiary font-mono">xs · h-6</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <Button size="sm">Small</Button>
            <span className="text-[10px] text-cnt-tertiary font-mono">sm · h-7</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <Button size="default">Default</Button>
            <span className="text-[10px] text-cnt-tertiary font-mono">default · h-8</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <Button size="lg">Large</Button>
            <span className="text-[10px] text-cnt-tertiary font-mono">lg · h-9</span>
          </div>
        </Row>
      </Section>

      <Section label="Icon buttons">
        <Row className="items-end">
          <div className="flex flex-col items-center gap-1.5">
            <Button size="icon-xs" variant="outline" aria-label="Search">
              <SearchIcon />
            </Button>
            <span className="text-[10px] text-cnt-tertiary font-mono">icon-xs · 24px</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <Button size="icon-sm" variant="outline" aria-label="Search">
              <SearchIcon />
            </Button>
            <span className="text-[10px] text-cnt-tertiary font-mono">icon-sm · 28px</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <Button size="icon" variant="outline" aria-label="Search">
              <SearchIcon />
            </Button>
            <span className="text-[10px] text-cnt-tertiary font-mono">icon · 32px</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <Button size="icon-lg" variant="outline" aria-label="Search">
              <SearchIcon />
            </Button>
            <span className="text-[10px] text-cnt-tertiary font-mono">icon-lg · 36px</span>
          </div>
        </Row>
      </Section>
    </div>
  )
}

function WithIconsExample() {
  return (
    <div className="space-y-4">
      <Section label="Leading icon">
        <Row>
          <Button>
            <PlusIcon data-icon="inline-start" />
            New item
          </Button>
          <Button variant="outline">
            <DownloadIcon data-icon="inline-start" />
            Download
          </Button>
          <Button variant="ghost">
            <EditIcon data-icon="inline-start" />
            Edit
          </Button>
          <Button variant="destructive">
            <TrashIcon data-icon="inline-start" />
            Delete
          </Button>
        </Row>
      </Section>

      <Section label="Trailing icon">
        <Row>
          <Button>
            Share
            <ShareIcon data-icon="inline-end" />
          </Button>
          <Button variant="outline">
            Continue
            <ChevronRightIcon data-icon="inline-end" />
          </Button>
          <Button variant="ghost" size="sm">
            Settings
            <SettingsIcon data-icon="inline-end" />
          </Button>
        </Row>
      </Section>

      <Section label="Icon-only (all variants)">
        <Row>
          <Button size="icon" aria-label="Add">
            <PlusIcon />
          </Button>
          <Button size="icon" variant="outline" aria-label="Edit">
            <EditIcon />
          </Button>
          <Button size="icon" variant="secondary" aria-label="Share">
            <ShareIcon />
          </Button>
          <Button size="icon" variant="ghost" aria-label="Search">
            <SearchIcon />
          </Button>
          <Button size="icon" variant="destructive" aria-label="Delete">
            <TrashIcon />
          </Button>
        </Row>
      </Section>
    </div>
  )
}

function StatesExample() {
  return (
    <div className="space-y-4">
      <Section label="Disabled">
        <Row>
          <Button disabled>Default</Button>
          <Button variant="outline" disabled>Outline</Button>
          <Button variant="secondary" disabled>Secondary</Button>
          <Button variant="ghost" disabled>Ghost</Button>
          <Button variant="destructive" disabled>Destructive</Button>
          <Button variant="link" disabled>Link</Button>
        </Row>
      </Section>

      <Section label="Disabled with icon">
        <Row>
          <Button disabled>
            <DownloadIcon data-icon="inline-start" />
            Download
          </Button>
          <Button size="icon" variant="outline" aria-label="Edit" disabled>
            <EditIcon />
          </Button>
        </Row>
      </Section>
    </div>
  )
}

function ButtonGroupExample() {
  return (
    <div className="space-y-4">
      <Section label="Segmented — outline">
        <div
          data-slot="button-group"
          className="inline-flex divide-x divide-brd-strong overflow-hidden rounded-lg border border-brd-strong"
        >
          {(["Day", "Week", "Month", "Year"] as const).map((label) => (
            <Button
              key={label}
              size="sm"
              variant="ghost"
              className="rounded-none"
              aria-pressed={label === "Week"}
              style={label === "Week" ? { backgroundColor: "var(--layer-02)" } : undefined}
            >
              {label}
            </Button>
          ))}
        </div>
      </Section>

      <Section label="Toolbar — text formatting">
        <div
          data-slot="button-group"
          className="inline-flex divide-x divide-brd-strong overflow-hidden rounded-lg border border-brd-strong"
        >
          <Button size="icon-sm" variant="ghost" className="rounded-none" aria-label="Bold">
            <BoldIcon />
          </Button>
          <Button size="icon-sm" variant="ghost" className="rounded-none" aria-label="Italic">
            <ItalicIcon />
          </Button>
          <Button size="icon-sm" variant="ghost" className="rounded-none" aria-label="Underline">
            <UnderlineIcon />
          </Button>
        </div>
      </Section>

      <Section label="Split button">
        <div
          data-slot="button-group"
          className="inline-flex divide-x divide-action-solid-hover overflow-hidden rounded-md"
        >
          <Button className="rounded-r-none">
            <DownloadIcon data-icon="inline-start" />
            Download
          </Button>
          <Button className="rounded-l-none px-2" aria-label="More download options">
            <ChevronRightIcon className="rotate-90" />
          </Button>
        </div>
      </Section>
    </div>
  )
}

function AsLinkExample() {
  return (
    <Section label="asChild — renders as <a>">
      <Row>
        <Button asChild>
          <a href="#" onClick={(e) => e.preventDefault()}>
            Go somewhere
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href="#" onClick={(e) => e.preventDefault()}>
            <ChevronRightIcon data-icon="inline-start" />
            Learn more
          </a>
        </Button>
        <Button asChild variant="link">
          <a href="#" onClick={(e) => e.preventDefault()}>
            Read the docs
          </a>
        </Button>
      </Row>
    </Section>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

function ButtonPage() {
  return (
    <>
      <div className="flex h-12 shrink-0 items-center border-b border-gray-6 px-6">
        <h1 className="text-sm font-medium text-gray-12">Button</h1>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-6 p-6">
          <PreviewPanel title="Variants">
            <VariantsExample />
          </PreviewPanel>

          <PreviewPanel title="Sizes">
            <SizesExample />
          </PreviewPanel>

          <PreviewPanel title="With icons">
            <WithIconsExample />
          </PreviewPanel>

          <PreviewPanel title="States">
            <StatesExample />
          </PreviewPanel>

          <PreviewPanel title="Button group">
            <ButtonGroupExample />
          </PreviewPanel>

          <PreviewPanel title="As link (asChild)">
            <AsLinkExample />
          </PreviewPanel>
        </div>
      </div>
    </>
  )
}