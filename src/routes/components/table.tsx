import { createFileRoute } from "@tanstack/react-router"
import { PreviewPanel } from "@/components/layout/preview-panel"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFoot,
  TableHead,
  TableHeaderCell,
  TableRoot,
  TableRow,
} from "@/components/ui/table"

export const Route = createFileRoute("/components/table")({
  component: TablePage,
})

// ── Icons ─────────────────────────────────────────────────────────────────────

function DotIcon() {
  return (
    <svg className="h-1.5 w-1.5" viewBox="0 0 6 6" fill="currentColor">
      <circle cx="3" cy="3" r="3" />
    </svg>
  )
}

// ── Examples ──────────────────────────────────────────────────────────────────

function BasicTableExample() {
  const invoices = [
    { id: "INV-001", client: "Acme Corp", amount: "$4,200.00", date: "Jun 1, 2026" },
    { id: "INV-002", client: "Globex Inc.", amount: "$1,850.50", date: "Jun 3, 2026" },
    { id: "INV-003", client: "Initech LLC", amount: "$9,000.00", date: "Jun 5, 2026" },
    { id: "INV-004", client: "Umbrella Co.", amount: "$3,475.00", date: "Jun 6, 2026" },
  ]

  return (
    <TableRoot>
      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>Invoice</TableHeaderCell>
            <TableHeaderCell>Client</TableHeaderCell>
            <TableHeaderCell className="text-right">Amount</TableHeaderCell>
            <TableHeaderCell>Date</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {invoices.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="font-mono">{row.id}</TableCell>
              <TableCell>{row.client}</TableCell>
              <TableCell className="text-right tabular-nums">{row.amount}</TableCell>
              <TableCell>{row.date}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableRoot>
  )
}

function WithStatusBadgesExample() {
  type Status = "success" | "warning" | "error" | "neutral"

  const deployments: {
    id: string
    branch: string
    author: string
    env: string
    status: Status
    label: string
    time: string
  }[] = [
    { id: "dep_a1b2", branch: "main", author: "Ada L.", env: "Production", status: "success", label: "Live", time: "2m ago" },
    { id: "dep_c3d4", branch: "feat/nav", author: "Grace H.", env: "Preview", status: "warning", label: "Building", time: "5m ago" },
    { id: "dep_e5f6", branch: "fix/auth", author: "Alan T.", env: "Preview", status: "error", label: "Failed", time: "12m ago" },
    { id: "dep_g7h8", branch: "release/2.1", author: "Ada L.", env: "Staging", status: "success", label: "Live", time: "1h ago" },
    { id: "dep_i9j0", branch: "chore/deps", author: "Grace H.", env: "Preview", status: "neutral", label: "Cancelled", time: "3h ago" },
  ]

  return (
    <TableRoot>
      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>Deployment</TableHeaderCell>
            <TableHeaderCell>Branch</TableHeaderCell>
            <TableHeaderCell>Author</TableHeaderCell>
            <TableHeaderCell>Environment</TableHeaderCell>
            <TableHeaderCell>Status</TableHeaderCell>
            <TableHeaderCell className="text-right">Time</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {deployments.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="font-mono text-xs">{row.id}</TableCell>
              <TableCell className="font-mono text-xs">{row.branch}</TableCell>
              <TableCell>{row.author}</TableCell>
              <TableCell>{row.env}</TableCell>
              <TableCell>
                <Badge variant={row.status}>
                  <DotIcon />
                  {row.label}
                </Badge>
              </TableCell>
              <TableCell className="text-right tabular-nums text-xs">{row.time}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableRoot>
  )
}

function WithFooterExample() {
  const items = [
    { name: "Design tokens audit", qty: 1, unit: "$2,000.00", total: "$2,000.00" },
    { name: "Component library (20 components)", qty: 20, unit: "$250.00", total: "$5,000.00" },
    { name: "Documentation site", qty: 1, unit: "$1,500.00", total: "$1,500.00" },
    { name: "Accessibility review", qty: 1, unit: "$800.00", total: "$800.00" },
  ]

  return (
    <TableRoot>
      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>Item</TableHeaderCell>
            <TableHeaderCell className="text-right">Qty</TableHeaderCell>
            <TableHeaderCell className="text-right">Unit price</TableHeaderCell>
            <TableHeaderCell className="text-right">Total</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {items.map((row) => (
            <TableRow key={row.name}>
              <TableCell>{row.name}</TableCell>
              <TableCell className="text-right tabular-nums">{row.qty}</TableCell>
              <TableCell className="text-right tabular-nums">{row.unit}</TableCell>
              <TableCell className="text-right tabular-nums">{row.total}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFoot>
          <TableRow>
            <TableCell colSpan={3} className="text-right text-xs font-semibold text-cnt-primary">
              Total
            </TableCell>
            <TableCell className="text-right tabular-nums font-semibold text-cnt-primary">
              $9,300.00
            </TableCell>
          </TableRow>
        </TableFoot>
      </Table>
    </TableRoot>
  )
}

function WithCaptionExample() {
  const metrics = [
    { metric: "Page views", week1: "12,400", week2: "14,850", change: "+19.8%" },
    { metric: "Unique visitors", week1: "3,210", week2: "3,980", change: "+24.0%" },
    { metric: "Bounce rate", week1: "44.2%", week2: "41.7%", change: "−2.5pp" },
    { metric: "Avg. session", week1: "3m 12s", week2: "3m 58s", change: "+23.9%" },
    { metric: "Conversions", week1: "182", week2: "247", change: "+35.7%" },
  ]

  return (
    <TableRoot>
      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>Metric</TableHeaderCell>
            <TableHeaderCell className="text-right">Week 22</TableHeaderCell>
            <TableHeaderCell className="text-right">Week 23</TableHeaderCell>
            <TableHeaderCell className="text-right">Change</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {metrics.map((row) => (
            <TableRow key={row.metric}>
              <TableCell>{row.metric}</TableCell>
              <TableCell className="text-right tabular-nums">{row.week1}</TableCell>
              <TableCell className="text-right tabular-nums">{row.week2}</TableCell>
              <TableCell className="text-right tabular-nums">{row.change}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableCaption>Week-over-week analytics. Data refreshes every 24 hours.</TableCaption>
      </Table>
    </TableRoot>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

function TablePage() {
  return (
    <>
      <div className="flex h-12 shrink-0 items-center border-b border-gray-6 px-6">
        <h1 className="text-sm font-medium text-gray-12">Table</h1>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-6 p-6">
          <PreviewPanel title="Basic table">
            <BasicTableExample />
          </PreviewPanel>

          <PreviewPanel title="With status badges">
            <WithStatusBadgesExample />
          </PreviewPanel>

          <PreviewPanel title="With footer totals">
            <WithFooterExample />
          </PreviewPanel>

          <PreviewPanel title="With caption">
            <WithCaptionExample />
          </PreviewPanel>
        </div>
      </div>
    </>
  )
}