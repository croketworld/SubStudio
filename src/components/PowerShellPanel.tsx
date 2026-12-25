import { useMemo, useState } from 'react';
import { Check, Copy, Download, Terminal } from 'lucide-react';
import { BRAND_ASSETS } from '../constants/brandAssets';
import type { Locale, TranslationBundle } from '../i18n/translations';
import { copyToClipboard } from '../utils/browser';
import {
  DEFAULT_FFMPEG_PATHS,
  generatePowerShellScript,
  type PowerShellOptions,
  type TargetPlatform,
} from '../utils/srtEngine';

interface PowerShellPanelProps {
  t: TranslationBundle;
  locale: Locale;
  options: PowerShellOptions;
  onChange: (next: PowerShellOptions) => void;
  onDownloadPs1: (platform?: TargetPlatform) => void;
}

export function PowerShellPanel({
  t,
  locale,
  options,
  onChange,
  onDownloadPs1,
}: PowerShellPanelProps) {
  const [copied, setCopied] = useState(false);

  const script = useMemo(
    () => generatePowerShellScript(options, locale),
    [options, locale]
  );

  const isLinux = options.platform === 'linux';

  const update = <K extends keyof PowerShellOptions>(
    key: K,
    value: PowerShellOptions[K]
  ) => {
    onChange({ ...options, [key]: value });
  };

  const handlePlatformChange = (nextPlatform: TargetPlatform) => {
    if (nextPlatform === options.platform) return;
    const prevDefault = DEFAULT_FFMPEG_PATHS[options.platform];
    const currentTrimmed = options.ffmpegPath.trim();
    const shouldSwapPath =
      currentTrimmed === '' ||
      currentTrimmed === prevDefault ||
      currentTrimmed === DEFAULT_FFMPEG_PATHS.windows ||
      currentTrimmed === DEFAULT_FFMPEG_PATHS.linux;

    onChange({
      ...options,
      platform: nextPlatform,
      ffmpegPath: shouldSwapPath
        ? DEFAULT_FFMPEG_PATHS[nextPlatform]
        : options.ffmpegPath,
    });
  };

  const handleCopy = async () => {
    if (await copyToClipboard(script)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const linuxFilename = t.sidebar.ps1LinuxFilename;

  return (
    <div className="space-y-6">
      <div data-tour="ps-controls" className="space-y-5">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {t.powershell.title}
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.powershell.subtitlePrefix}
              <span className="font-mono text-slate-800 dark:text-slate-200">
                {options.inputVideo}
              </span>
              {t.powershell.subtitleMiddle}
              <span className="font-mono text-slate-800 dark:text-slate-200">.srt</span>
              {t.powershell.subtitleSuffix}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start xl:self-auto max-w-full">
            <div
              role="group"
              aria-label={t.powershell.platformGroupAria}
              className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg max-w-full overflow-x-auto"
            >
              <button
                type="button"
                onClick={() => handlePlatformChange('windows')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  !isLinux
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {t.powershell.platformWindows}
              </button>
              <button
                type="button"
                onClick={() => handlePlatformChange('linux')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  isLinux
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {t.powershell.platformLinux}
              </button>
            </div>

            <div
              role="group"
              aria-label={t.powershell.modeGroupAria}
              className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg max-w-full overflow-x-auto"
            >
              <button
                type="button"
                onClick={() => update('embedMode', 'softsub')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  options.embedMode === 'softsub'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {t.powershell.modeSoftsub}
              </button>
              <button
                type="button"
                onClick={() => update('embedMode', 'hardsub')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  options.embedMode === 'hardsub'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {t.powershell.modeHardsub}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label
                htmlFor="ffmpeg-path"
                className="text-xs font-medium text-slate-700 dark:text-slate-300 block"
              >
                {isLinux ? t.powershell.ffmpegPathLabelLinux : t.powershell.ffmpegPathLabelWin}
              </label>
              <input
                id="ffmpeg-path"
                type="text"
                value={options.ffmpegPath}
                onChange={(e) => update('ffmpegPath', e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 dark:focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="work-dir"
                className="text-xs font-medium text-slate-700 dark:text-slate-300 block"
              >
                {isLinux ? t.powershell.workDirLabelLinux : t.powershell.workDirLabelWin}
              </label>
              <input
                id="work-dir"
                type="text"
                value={options.workDir}
                placeholder={t.powershell.workDirPlaceholder}
                onChange={(e) => update('workDir', e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 dark:focus:border-blue-500 placeholder:text-slate-400 dark:placeholder:text-slate-500"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="input-video"
                className="text-xs font-medium text-slate-700 dark:text-slate-300 block"
              >
                {t.powershell.inputVideoLabel}
              </label>
              <input
                id="input-video"
                type="text"
                value={options.inputVideo}
                onChange={(e) => update('inputVideo', e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 dark:focus:border-blue-500"
              />
            </div>

            {options.embedMode === 'hardsub' ? (
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="font-size"
                    className="font-medium text-slate-700 dark:text-slate-300"
                  >
                    {t.powershell.fontSizeLabel}
                  </label>
                  <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
                    {options.fontSize}
                  </span>
                </div>
                <input
                  id="font-size"
                  type="range"
                  min={12}
                  max={30}
                  step={1}
                  value={options.fontSize}
                  onChange={(e) => update('fontSize', Number(e.target.value))}
                  className="w-full mt-2 accent-blue-600"
                />
              </div>
            ) : (
              <div className="space-y-1">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300 block">
                  {t.powershell.behaviorLabel}
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-400 pt-1.5 leading-relaxed">
                  {t.powershell.softsubDescBefore}
                  <span className="font-mono text-slate-800 dark:text-slate-200">
                    -c:v copy -c:a copy
                  </span>
                  {t.powershell.softsubDescMiddle}
                  <span className="font-mono text-slate-800 dark:text-slate-200">mov_text</span>
                  {t.powershell.softsubDescAfter}
                </p>
              </div>
            )}

            <div className="space-y-1">
              <label
                htmlFor="en-out"
                className="text-xs font-medium text-slate-700 dark:text-slate-300 block"
              >
                {t.powershell.enOutLabel}
              </label>
              <input
                id="en-out"
                type="text"
                value={options.enOutputVideo}
                onChange={(e) => update('enOutputVideo', e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 dark:focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="es-out"
                className="text-xs font-medium text-slate-700 dark:text-slate-300 block"
              >
                {t.powershell.esOutLabel}
              </label>
              <input
                id="es-out"
                type="text"
                value={options.esOutputVideo}
                onChange={(e) => update('esOutputVideo', e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 dark:focus:border-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
            <Terminal className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
            <span>
              {isLinux ? t.powershell.terminalPrefixLinux : t.powershell.terminalPrefixWin}
              {' · '}
              {options.embedMode === 'softsub'
                ? t.powershell.terminalSoftsub
                : t.powershell.terminalHardsub}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-100 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  <span>{t.powershell.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.powershell.copyCommand}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onDownloadPs1(options.platform)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {isLinux ? t.powershell.downloadPs1Linux : t.powershell.downloadPs1Win}
              </span>
            </button>
          </div>
        </div>

        <pre className="p-5 text-xs sm:text-sm font-mono leading-relaxed text-slate-100 overflow-x-auto">
          {script}
        </pre>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden text-sm text-slate-700 dark:text-slate-300">
        <div className="bg-[#041824] border-b border-slate-200 dark:border-slate-800">
          <img
            src={BRAND_ASSETS.soporte}
            alt={t.powershell.supportAlt}
            referrerPolicy="no-referrer"
            className="w-full h-36 sm:h-44 object-cover"
          />
        </div>
        <div className="p-5 space-y-2">
          <h2 className="font-semibold text-slate-900 dark:text-slate-100">
            {isLinux ? t.powershell.howToTitleLinux : t.powershell.howToTitleWin}
          </h2>
          <ol className="list-decimal list-inside space-y-1.5 text-slate-600 dark:text-slate-400">
            <li>
              {t.powershell.step1Part1}
              <span className="font-mono text-slate-800 dark:text-slate-200">
                {options.enSrtName}
              </span>
              {t.powershell.step1Part2}
              <span className="font-mono text-slate-800 dark:text-slate-200">
                {options.esSrtName}
              </span>
              {t.powershell.step1Part3}
              <span className="font-mono text-slate-800 dark:text-slate-200">
                {options.inputVideo}
              </span>
              .
            </li>
            {isLinux ? (
              <li>
                {t.powershell.linuxStep2Part1}
                <code className="px-1.5 py-0.5 text-xs font-mono bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-800 dark:text-slate-200">
                  pwsh ./{linuxFilename}
                </code>
                {t.powershell.linuxStep2Part2}
                <code className="px-1.5 py-0.5 text-xs font-mono bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-800 dark:text-slate-200">
                  chmod +x {linuxFilename}
                </code>
                {t.powershell.linuxStep2Part3}
              </li>
            ) : (
              <li>
                {t.powershell.step2Part1}
                <kbd className="px-1.5 py-0.5 text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-800 dark:text-slate-200">
                  Shift
                </kbd>
                {t.powershell.step2Part2}
                <code className="px-1.5 py-0.5 text-xs font-mono bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-800 dark:text-slate-200 break-all">
                  powershell -ExecutionPolicy Bypass -File .\{t.sidebar.ps1WinFilename}
                </code>
                .
              </li>
            )}
            <li>
              {t.powershell.step3Part1}
              <strong className="text-slate-900 dark:text-slate-100">
                {t.powershell.step3StrongSoft}
              </strong>
              {t.powershell.step3Part2}
              <span className="font-mono text-slate-800 dark:text-slate-200">mov_text</span>
              {t.powershell.step3Part3}
              <strong className="text-slate-900 dark:text-slate-100">
                {t.powershell.step3StrongHard}
              </strong>
              {t.powershell.step3End}
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
