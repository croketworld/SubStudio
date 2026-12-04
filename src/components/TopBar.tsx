import { Download } from 'lucide-react';
import { BRAND_ASSETS } from '../constants/brandAssets';
import type { TranslationBundle } from '../i18n/translations';

export type WorkspaceTab = 'editor' | 'preview' | 'raw' | 'powershell' | 'brand';

interface TopBarProps {
  t: TranslationBundle;
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  onDownloadBoth: () => void;
  downloadedFeedback: boolean;
}

export function TopBar({
  t,
  activeTab,
  onSelectTab,
  onDownloadBoth,
  downloadedFeedback,
}: TopBarProps) {
  const navItems: Array<{ id: WorkspaceTab; label: string }> = [
    { id: 'editor', label: t.nav.editor },
    { id: 'preview', label: t.nav.preview },
    { id: 'raw', label: t.nav.raw },
    { id: 'powershell', label: t.nav.powershell },
    { id: 'brand', label: t.nav.brand },
  ];

  return (
    <header className="sticky top-0 z-30 h-14 bg-white border-b border-slate-200 px-4 lg:px-6 flex items-center justify-between gap-8">
      <button
        type="button"
        onClick={() => onSelectTab('editor')}
        className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
      >
        <img
          src={BRAND_ASSETS.logo}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="w-7 h-7 rounded-full object-cover shrink-0"
        />
        <span>SubStudio</span>
      </button>

      <nav
        aria-label={t.nav.ariaLabel}
        className="flex items-center gap-5 lg:gap-7 overflow-x-auto"
      >
        {navItems.map((item) => {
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
          <span>{downloadedFeedback ? t.nav.downloadedFeedback : t.nav.downloadBoth}</span>
        </button>
      </div>
    </header>
  );
}
