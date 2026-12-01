import { Download } from 'lucide-react';

export type WorkspaceTab = 'editor' | 'preview' | 'raw' | 'powershell';

interface TopBarProps {
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  onDownloadBoth: () => void;
  downloadedFeedback: boolean;
}

const NAV_ITEMS: Array<{ id: WorkspaceTab; label: string }> = [
  { id: 'editor', label: 'Editor' },
  { id: 'preview', label: 'Vista previa' },
  { id: 'raw', label: 'Archivos SRT' },
  { id: 'powershell', label: 'PowerShell FFmpeg' },
];

export function TopBar({
  activeTab,
  onSelectTab,
  onDownloadBoth,
  downloadedFeedback,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-14 bg-white border-b border-slate-200 px-4 lg:px-6 flex items-center justify-between gap-8">
      <button
        type="button"
        onClick={() => onSelectTab('editor')}
        className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
      >
        SubStudio
      </button>

      <nav
        aria-label="Secciones principales"
        className="flex items-center gap-5 lg:gap-7 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative py-4 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
                isActive
                  ? 'text-blue-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-600"
                />
              )}
            </button>
          );
        })}
      </nav>

      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={onDownloadBoth}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{downloadedFeedback ? 'SRT descargados' : 'Descargar ambos SRT'}</span>
        </button>
      </div>
    </header>
  );
}
