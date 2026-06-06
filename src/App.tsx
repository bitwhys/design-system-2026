import { ThemeProvider, useTheme, type GrayScale, type ModePreference } from "@/components/theme-provider"
import { ExplorerShell } from "@/components/layout/explorer-shell"
import { PreviewPanel } from "@/components/layout/preview-panel"

const GRAY_SCALES: GrayScale[] = ["gray", "mauve", "olive", "sage", "sand", "slate"]

const STEPS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const

function GrayScalePreview({ scale }: { scale: GrayScale }) {
  return (
    <div className="space-y-4">
      <div className="flex gap-1">
        {STEPS.map((n) => (
          <div key={n} className="flex flex-1 flex-col items-center gap-1.5">
            <div
              className="h-10 w-full rounded"
              style={{ backgroundColor: `var(--gray-${n})` }}
            />
            <span className="text-[10px] font-mono text-gray-10">{n}</span>
          </div>
        ))}
      </div>
      <div className="rounded-md border border-gray-6 bg-gray-2 p-3 space-y-2">
        <p className="text-sm font-semibold text-gray-12">{scale}</p>
        <p className="text-xs text-gray-10">
          bg-gray-2 · border-gray-6 · text-gray-12 / gray-10
        </p>
        <div className="flex gap-2 pt-1">
          <button
            className="rounded px-3 py-1.5 text-xs font-medium"
            style={{ backgroundColor: "var(--gray-9)", color: "var(--gray-contrast)" }}
          >
            Solid
          </button>
          <button className="rounded border border-gray-7 px-3 py-1.5 text-xs text-gray-11">
            Outline
          </button>
          <button className="rounded bg-gray-a3 px-3 py-1.5 text-xs text-gray-11">
            Ghost
          </button>
        </div>
      </div>
    </div>
  )
}

const PREFERENCES: ModePreference[] = ["light", "system", "dark"]

function ModeToggle() {
  const { preference, setPreference } = useTheme()
  return (
    <div className="flex items-center rounded-md border border-gray-6 bg-gray-2 p-0.5 gap-0.5">
      {PREFERENCES.map((p) => (
        <button
          key={p}
          onClick={() => setPreference(p)}
          className={[
            "rounded px-2.5 py-1 text-xs font-medium capitalize transition-colors",
            preference === p
              ? "bg-gray-1 text-gray-12 shadow-sm border border-gray-6"
              : "text-gray-10 hover:text-gray-12",
          ].join(" ")}
        >
          {p}
        </button>
      ))}
    </div>
  )
}

function App() {
  return (
    <ThemeProvider
      targetRoot
      primary="indigo"
      accent="violet"
      supporting="teal"
      radius="medium"
      scaling="100%"
    >
      <ExplorerShell>
        <div className="flex h-12 shrink-0 items-center border-b border-gray-6 px-6">
          <h1 className="text-sm font-medium text-gray-12">Gray Scales</h1>
          <div className="ml-auto">
            <ModeToggle />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          <div className="space-y-6 p-6">
            {GRAY_SCALES.map((scale) => (
              <ThemeProvider key={scale} gray={scale} storageKey={`ds:test-gray-${scale}`}>
                <PreviewPanel title={`data-gray="${scale}"`}>
                  <GrayScalePreview scale={scale} />
                </PreviewPanel>
              </ThemeProvider>
            ))}
          </div>
        </div>
      </ExplorerShell>
    </ThemeProvider>
  )
}

export default App