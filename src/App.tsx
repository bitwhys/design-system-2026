import { ContentPlaceholder } from "@/components/content-placeholder"
import { ExplorerShell } from "@/components/layout/explorer-shell"
import { PreviewPanel } from "@/components/layout/preview-panel"

function App() {
  return (
    <ExplorerShell>
      <div className="flex h-12 shrink-0 items-center border-b border-gray-200 px-6">
        <h1 className="text-sm font-medium text-gray-900">Layouts</h1>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-6 p-6">
          <PreviewPanel title="Single Column">
            <ContentPlaceholder className="h-48" />
          </PreviewPanel>

          <PreviewPanel title="Two Column">
            <div className="grid h-48 grid-cols-2 gap-4">
              <ContentPlaceholder />
              <ContentPlaceholder />
            </div>
          </PreviewPanel>

          <PreviewPanel title="Sidebar Layout">
            <div className="flex h-48 gap-4">
              <ContentPlaceholder className="w-44 shrink-0" />
              <ContentPlaceholder className="flex-1" />
            </div>
          </PreviewPanel>

          <PreviewPanel title="Card Grid">
            <div className="grid grid-cols-3 gap-4">
              <ContentPlaceholder className="h-32" />
              <ContentPlaceholder className="h-32" />
              <ContentPlaceholder className="h-32" />
              <ContentPlaceholder className="h-32" />
              <ContentPlaceholder className="h-32" />
              <ContentPlaceholder className="h-32" />
            </div>
          </PreviewPanel>
        </div>
      </div>
    </ExplorerShell>
  )
}

export default App