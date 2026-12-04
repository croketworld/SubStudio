import { useCallback, useEffect, useMemo, useState } from 'react';
import { BrandKitPanel } from './components/BrandKitPanel';
import { ImportModal } from './components/ImportModal';
import { PowerShellPanel } from './components/PowerShellPanel';
import { PreviewPlayer } from './components/PreviewPlayer';
import { Sidebar } from './components/Sidebar';
import { SrtRawViewer } from './components/SrtRawViewer';
import { SubtitleEditor } from './components/SubtitleEditor';
import { TopBar, type WorkspaceTab } from './components/TopBar';
import { EPISODE_38X03_OVERRIDES } from './data/esEsOverrides';
import { TRANSLATIONS, type Locale } from './i18n/translations';
import {
  buildBilingualCues,
  DEFAULT_FFMPEG_PATHS,
  formatSecondsShort,
  generatePowerShellScript,
  parseYouTubeTranscript,
  serializeToSrt,
  type GenerationOptions,
  type PowerShellOptions,
  type SubtitleCue,
  type TargetPlatform,
} from './utils/srtEngine';

const DEFAULT_EN_ASSET = '/assets/aistudio/38x03transcripcion-en_64dbccf0.txt';
const DEFAULT_ES_ASSET = '/assets/aistudio/38x03transcripcion-es_9a1f6bdd.txt';
const LOCALE_STORAGE_KEY = 'substudio_locale';

function getInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'es-ES' || saved === 'en-GB') return saved;
  } catch {
    // Ignore storage restriction
  }
  return 'es-ES';
}

function downloadTextFile(filename: string, content: string, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

type ManualEditsMap = Record<
  string,
  Partial<Pick<SubtitleCue, 'startMs' | 'endMs' | 'enText' | 'esText'>>
>;

export default function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const t = TRANSLATIONS[locale];

  const [activeTab, setActiveTab] = useState<WorkspaceTab>('editor');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [enRaw, setEnRaw] = useState('');
  const [esRaw, setEsRaw] = useState('');
  const [isDefaultEpisode, setIsDefaultEpisode] = useState(true);
  const [projectLabel, setProjectLabel] = useState('38.03.mp4 (38x03)');

  const [options, setOptions] = useState<GenerationOptions>({
    applyCorrections: true,
    smartSplit: true,
    maxCharsPerLine: 42,
    maxCueDurationSec: 6.5,
    offsetMs: 0,
  });

  const [psOptions, setPsOptions] = useState<PowerShellOptions>(() => {
    const isLinuxBrowser =
      typeof navigator !== 'undefined' &&
      /linux/i.test(navigator.userAgent) &&
      !/android/i.test(navigator.userAgent);
    const platform: TargetPlatform = isLinuxBrowser ? 'linux' : 'windows';
    return {
      platform,
      ffmpegPath: DEFAULT_FFMPEG_PATHS[platform],
      inputVideo: '38.03.mp4',
      enSrtName: '38.03.en.srt',
      esSrtName: '38.03.es-ES.srt',
      enOutputVideo: '38.03.en.mp4',
      esOutputVideo: '38.03.es-ES.mp4',
      workDir: '',
      embedMode: 'softsub',
      fontSize: 22,
    };
  });

  const [manualEdits, setManualEdits] = useState<ManualEditsMap>({});
  const [importOpen, setImportOpen] = useState(false);
  const [downloadedFeedback, setDownloadedFeedback] = useState(false);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.documentTitle;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage restriction
    }
  }, [locale, t.documentTitle]);

  const loadDefaultTranscripts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [enRes, esRes] = await Promise.all([
        fetch(DEFAULT_EN_ASSET),
        fetch(DEFAULT_ES_ASSET),
      ]);
      if (!enRes.ok || !esRes.ok) {
        throw new Error('fetch_failed');
      }
      const [enText, esText] = await Promise.all([enRes.text(), esRes.text()]);
      setEnRaw(enText);
      setEsRaw(esText);
      setIsDefaultEpisode(true);
      setProjectLabel('38.03.mp4 (38x03)');
      setManualEdits({});
    } catch (err) {
      setError(err instanceof Error && err.message === 'fetch_failed' ? 'fetch' : 'generic');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDefaultTranscripts();
  }, [loadDefaultTranscripts]);

  const enEntries = useMemo(() => parseYouTubeTranscript(enRaw), [enRaw]);
  const esEntries = useMemo(() => parseYouTubeTranscript(esRaw), [esRaw]);

  const baseCues = useMemo(() => {
    return buildBilingualCues(
      enEntries,
      esEntries,
      options,
      isDefaultEpisode ? EPISODE_38X03_OVERRIDES : {}
    );
  }, [enEntries, esEntries, options, isDefaultEpisode]);

  const cues = useMemo(() => {
    return baseCues.map((cue) => {
      const patch = manualEdits[cue.id];
      if (!patch) return cue;
      return {
        ...cue,
        ...patch,
        enEdited: patch.enText !== undefined && patch.enText !== cue.enText,
        esEdited: patch.esText !== undefined && patch.esText !== cue.esText,
      };
    });
  }, [baseCues, manualEdits]);

  const enSrt = useMemo(() => serializeToSrt(cues, 'en'), [cues]);
  const esSrt = useMemo(() => serializeToSrt(cues, 'es'), [cues]);

  const totalDurationLabel = useMemo(() => {
    if (cues.length === 0) return '0:00';
    const maxSec = Math.max(...cues.map((c) => c.endMs)) / 1000;
    return formatSecondsShort(maxSec);
  }, [cues]);

  const handleUpdateCue = useCallback(
    (
      id: string,
      patch: Partial<Pick<SubtitleCue, 'startMs' | 'endMs' | 'enText' | 'esText'>>
    ) => {
      setManualEdits((prev) => ({
        ...prev,
        [id]: { ...prev[id], ...patch },
      }));
    },
    []
  );

  const handleDownloadEn = useCallback(() => {
    downloadTextFile(psOptions.enSrtName, enSrt, 'application/x-subrip;charset=utf-8');
  }, [enSrt, psOptions.enSrtName]);

  const handleDownloadEs = useCallback(() => {
    downloadTextFile(psOptions.esSrtName, esSrt, 'application/x-subrip;charset=utf-8');
  }, [esSrt, psOptions.esSrtName]);

  const handleDownloadBoth = useCallback(() => {
    handleDownloadEn();
    setTimeout(() => {
      handleDownloadEs();
    }, 200);
    setDownloadedFeedback(true);
    setTimeout(() => setDownloadedFeedback(false), 2200);
  }, [handleDownloadEn, handleDownloadEs]);

  const handleDownloadPs1 = useCallback(
    (targetPlatform?: TargetPlatform) => {
      const effectivePlatform = targetPlatform ?? psOptions.platform;
      const isDefaultPath =
        !psOptions.ffmpegPath.trim() ||
        psOptions.ffmpegPath.trim() === DEFAULT_FFMPEG_PATHS.windows ||
        psOptions.ffmpegPath.trim() === DEFAULT_FFMPEG_PATHS.linux;

      const resolvedOpts: PowerShellOptions = {
        ...psOptions,
        platform: effectivePlatform,
        ffmpegPath: isDefaultPath
          ? DEFAULT_FFMPEG_PATHS[effectivePlatform]
          : psOptions.ffmpegPath,
      };
      const script = generatePowerShellScript(resolvedOpts, locale);
      const filename =
        effectivePlatform === 'linux'
          ? t.sidebar.ps1LinuxFilename
          : t.sidebar.ps1WinFilename;
      downloadTextFile(filename, script, 'text/plain;charset=utf-8');
    },
    [psOptions, locale, t.sidebar.ps1LinuxFilename, t.sidebar.ps1WinFilename]
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        t={t}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onDownloadBoth={handleDownloadBoth}
        downloadedFeedback={downloadedFeedback}
      />

      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        <Sidebar
          t={t}
          locale={locale}
          onChangeLocale={setLocale}
          projectLabel={projectLabel}
          rawEntryCount={Math.max(enEntries.length, esEntries.length)}
          cueCount={cues.length}
          totalDurationLabel={totalDurationLabel}
          options={options}
          onChangeOptions={setOptions}
          onDownloadEn={handleDownloadEn}
          onDownloadEs={handleDownloadEs}
          onDownloadPs1Win={() => handleDownloadPs1('windows')}
          onDownloadPs1Linux={() => handleDownloadPs1('linux')}
          onOpenImport={() => setImportOpen(true)}
          hasCustomEdits={Object.keys(manualEdits).length > 0}
          onResetEdits={() => setManualEdits({})}
          enFilename={psOptions.enSrtName}
          esFilename={psOptions.esSrtName}
        />

        <main className="flex-1 min-w-0 p-5 lg:p-8 max-w-[1280px] w-full mx-auto">
          {loading ? (
            <div className="space-y-4">
              <div className="h-8 w-64 bg-slate-200 rounded animate-pulse" />
              <div className="h-4 w-96 bg-slate-200 rounded animate-pulse" />
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 mt-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="h-12 bg-slate-100 rounded animate-pulse" />
                ))}
              </div>
            </div>
          ) : error ? (
            <div className="bg-white border border-red-200 rounded-xl p-6 max-w-xl">
              <h2 className="text-base font-semibold text-red-900">
                {t.app.loadErrorTitle}
              </h2>
              <p className="mt-1 text-sm text-red-700">
                {error === 'fetch' ? t.app.loadErrorFetch : t.app.loadErrorFallback}
              </p>
              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => void loadDefaultTranscripts()}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg"
                >
                  {t.app.retry}
                </button>
                <button
                  type="button"
                  onClick={() => setImportOpen(true)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg"
                >
                  {t.app.manualImport}
                </button>
              </div>
            </div>
          ) : (
            <>
              {activeTab === 'editor' && (
                <SubtitleEditor
                  t={t}
                  cues={cues}
                  maxCharsPerLine={options.maxCharsPerLine}
                  onUpdateCue={handleUpdateCue}
                />
              )}

              {activeTab === 'preview' && (
                <PreviewPlayer t={t} cues={cues} videoLabel={psOptions.inputVideo} />
              )}

              {activeTab === 'raw' && (
                <SrtRawViewer
                  t={t}
                  enSrt={enSrt}
                  esSrt={esSrt}
                  enFilename={psOptions.enSrtName}
                  esFilename={psOptions.esSrtName}
                  onDownloadEn={handleDownloadEn}
                  onDownloadEs={handleDownloadEs}
                />
              )}

              {activeTab === 'powershell' && (
                <PowerShellPanel
                  t={t}
                  locale={locale}
                  options={psOptions}
                  onChange={setPsOptions}
                  onDownloadPs1={handleDownloadPs1}
                />
              )}

              {activeTab === 'brand' && <BrandKitPanel t={t} />}
            </>
          )}
        </main>
      </div>

      <ImportModal
        t={t}
        isOpen={importOpen}
        onClose={() => setImportOpen(false)}
        initialEn={enRaw}
        initialEs={esRaw}
        onApply={(nextEn, nextEs, label) => {
          setEnRaw(nextEn);
          setEsRaw(nextEs);
          setIsDefaultEpisode(false);
          setProjectLabel(label);
          setManualEdits({});
        }}
        onRestoreDefault={() => {
          void loadDefaultTranscripts();
        }}
      />
    </div>
  );
}
