import { Download, RotateCcw, Upload } from 'lucide-react';
import { BRAND_ASSETS } from '../constants/brandAssets';
import type { Locale, TranslationBundle } from '../i18n/translations';
import type { GenerationOptions } from '../utils/srtEngine';

interface SidebarProps {
  t: TranslationBundle;
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  projectLabel: string;
  rawEntryCount: number;
  cueCount: number;
  totalDurationLabel: string;
  options: GenerationOptions;
  onChangeOptions: (next: GenerationOptions) => void;
  onDownloadEn: () => void;
  onDownloadEs: () => void;
  onDownloadPs1Win: () => void;
  onDownloadPs1Linux: () => void;
  onOpenImport: () => void;
  hasCustomEdits: boolean;
  onResetEdits: () => void;
  enFilename: string;
  esFilename: string;
}

export function Sidebar({
  t,
  locale,
  onChangeLocale,
  projectLabel,
  rawEntryCount,
  cueCount,
  totalDurationLabel,
  options,
  onChangeOptions,
  onDownloadEn,
  onDownloadEs,
  onDownloadPs1Win,
  onDownloadPs1Linux,
  onOpenImport,
  hasCustomEdits,
  onResetEdits,
  enFilename,
  esFilename,
}: SidebarProps) {
  const update = <K extends keyof GenerationOptions>(key: K, value: GenerationOptions[K]) => {
    onChangeOptions({ ...options, [key]: value });
  };

  return (
    <aside className="w-full lg:w-72 shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col">
      <div className="p-5 border-b border-slate-200 space-y-3">
        <div className="flex items-center gap-3">
          <img
            src={BRAND_ASSETS.launcher}
            alt="SubStudio"
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-xl object-cover shrink-0 border border-slate-200 bg-[#041824]"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">{projectLabel}</p>
            <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
              {rawEntryCount} {t.sidebar.youtubeMarks} · {cueCount} {t.sidebar.srtBlocks} · {totalDurationLabel}
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label={t.sidebar.languageLabel}
          className="grid grid-cols-2 p-1 bg-slate-100 rounded-lg"
        >
          {(
            [
              { id: 'es-ES', label: 'Español (ES)' },
              { id: 'en-GB', label: 'English (UK)' },
            ] as Array<{ id: Locale; label: string }>
          ).map((item) => {
            const active = locale === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeLocale(item.id)}
                className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-5 space-y-6 flex-1 overflow-y-auto">
        <section className="space-y-4">
          <h2 className="text-sm font-semibold text-slate-900">{t.sidebar.settingsTitle}</h2>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={options.applyCorrections}
              onChange={(e) => update('applyCorrections', e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
            />
            <span className="text-sm leading-snug text-slate-700">
              <span className="font-medium text-slate-900 block">
                {t.sidebar.correctionsTitle}
              </span>
              <span className="text-xs text-slate-500 block mt-0.5">
                {t.sidebar.correctionsDesc}
              </span>
            </span>
          </label>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={options.smartSplit}
              onChange={(e) => update('smartSplit', e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
            />
            <span className="text-sm leading-snug text-slate-700">
              <span className="font-medium text-slate-900 block">
                {t.sidebar.smartSplitTitle}
              </span>
              <span className="text-xs text-slate-500 block mt-0.5">
                {t.sidebar.smartSplitDesc}
              </span>
            </span>
          </label>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="max-chars" className="font-medium text-slate-700">
                {t.sidebar.charsPerLine}
              </label>
              <span className="font-mono tabular-nums text-slate-900">
                {options.maxCharsPerLine}
              </span>
            </div>
            <input
              id="max-chars"
              type="range"
              min={34}
              max={50}
              step={2}
              value={options.maxCharsPerLine}
              onChange={(e) => update('maxCharsPerLine', Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="max-duration" className="font-medium text-slate-700">
                {t.sidebar.maxDuration}
              </label>
              <span className="font-mono tabular-nums text-slate-900">
                {options.maxCueDurationSec.toFixed(1)} s
              </span>
            </div>
            <input
              id="max-duration"
              type="range"
              min={4}
              max={9}
              step={0.5}
              value={options.maxCueDurationSec}
              onChange={(e) => update('maxCueDurationSec', Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="offset-ms" className="font-medium text-slate-700">
                {t.sidebar.globalOffset}
              </label>
              <span className="font-mono tabular-nums text-slate-900">
                {options.offsetMs > 0 ? `+${options.offsetMs}` : options.offsetMs} ms
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1">
              {[-500, -100, 0, 100, 500].map((val) => {
                const active = options.offsetMs === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => update('offsetMs', val)}
                    className={`py-1.5 text-xs font-mono tabular-nums rounded-md border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {val > 0 ? `+${val}` : val}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <hr className="border-slate-200" />

        <section className="space-y-2.5">
          <h2 className="text-sm font-semibold text-slate-900">{t.sidebar.exportTitle}</h2>

          <button
            type="button"
            onClick={onDownloadEn}
            className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-sm font-medium text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
          >
            <span className="font-mono text-xs truncate">{enFilename}</span>
            <Download className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onDownloadEs}
            className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-sm font-medium text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
          >
            <span className="font-mono text-xs truncate">{esFilename}</span>
            <Download className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onDownloadPs1Win}
            className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-sm font-medium text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
          >
            <span className="font-mono text-xs truncate">{t.sidebar.ps1WinFilename}</span>
            <Download className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onDownloadPs1Linux}
            className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-sm font-medium text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
          >
            <span className="font-mono text-xs truncate">{t.sidebar.ps1LinuxFilename}</span>
            <Download className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
          </button>
        </section>

        <hr className="border-slate-200" />

        <section className="space-y-2.5">
          <button
            type="button"
            onClick={onOpenImport}
            className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
          >
            <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.sidebar.importButton}</span>
          </button>

          {hasCustomEdits && (
            <button
              type="button"
              onClick={onResetEdits}
              className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 text-sm font-medium text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.sidebar.resetEditsButton}</span>
            </button>
          )}
        </section>

        <div className="hidden lg:block pt-2">
          <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#041824]">
            <img
              src={BRAND_ASSETS.lateral}
              alt={t.brandKit.assets.lateral.title}
              referrerPolicy="no-referrer"
              className="w-full aspect-[2/3] object-cover"
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
