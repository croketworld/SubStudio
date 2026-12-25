import { CircleHelp, Download } from 'lucide-react';
import { BRAND_ASSETS } from '../constants/brandAssets';
import type { Locale, ThemeMode, TranslationBundle } from '../i18n/translations';

export type WorkspaceTab = 'editor' | 'preview' | 'raw' | 'powershell';

interface TopBarProps {
  t: TranslationBundle;
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  onStartTutorial: () => void;
  onDownloadBoth: () => void;
  downloadedFeedback: boolean;
}

export function TopBar({
  t,
  locale,
  onChangeLocale,
  theme,
  onChangeTheme,
  activeTab,
  onSelectTab,
  onStartTutorial,
  onDownloadBoth,
  downloadedFeedback,
}: TopBarProps) {
  const navItems: Array<{ id: WorkspaceTab; label: string }> = [
    { id: 'editor', label: t.nav.editor },
    { id: 'preview', label: t.nav.preview },
    { id: 'raw', label: t.nav.raw },
    { id: 'powershell', label: t.nav.powershell },
  ];

  return (
    <header className="sticky top-0 z-30 min-h-14 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 lg:px-6 flex flex-wrap lg:flex-nowrap items-center justify-between gap-4 lg:gap-8 py-2 lg:py-0">
      <button
        type="button"
        onClick={() => onSelectTab('editor')}
        className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
      >
        <img
          src={BRAND_ASSETS.logo}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="w-7 h-7 rounded-full object-cover shrink-0 bg-white"
        />
        <span>SubStudio</span>
      </button>

      <nav
        aria-label={t.nav.ariaLabel}
        className="order-last lg:order-none w-full lg:w-auto min-w-0 flex items-center gap-5 lg:gap-6 overflow-x-auto"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative py-3 lg:py-4 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
                isActive
                  ? 'text-blue-600 dark:text-sky-400'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {item.label}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-600 dark:bg-sky-400"
                />
              )}
            </button>
          );
        })}

        <button
          type="button"
          onClick={onStartTutorial}
          className="inline-flex items-center gap-1.5 py-3 lg:py-4 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          <CircleHelp className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.nav.tutorial}</span>
        </button>
      </nav>

      <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
        <select
          aria-label={t.nav.languageAria}
          value={locale}
          onChange={(e) => onChangeLocale(e.target.value as Locale)}
          className="h-9 px-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <option value="es-ES">ES · Español</option>
          <option value="en-GB">EN · English</option>
        </select>

        <select
          aria-label={t.nav.themeAria}
          value={theme}
          onChange={(e) => onChangeTheme(e.target.value as ThemeMode)}
          className="h-9 px-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <option value="system">{t.nav.themeSystem}</option>
          <option value="light">{t.nav.themeLight}</option>
          <option value="dark">{t.nav.themeDark}</option>
        </select>

        <button
          type="button"
          data-tour="download-both"
          onClick={onDownloadBoth}
          className="inline-flex items-center gap-2 h-9 px-3.5 text-xs sm:text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
        >
          <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{downloadedFeedback ? t.nav.downloadedFeedback : t.nav.downloadBoth}</span>
        </button>
      </div>
    </header>
  );
}
