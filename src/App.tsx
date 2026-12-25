import { useCallback, useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { ImportModal } from './components/ImportModal';
import { PowerShellPanel } from './components/PowerShellPanel';
import { PreviewPlayer, type PreviewVideo } from './components/PreviewPlayer';
import { Sidebar } from './components/Sidebar';
import { SrtRawViewer } from './components/SrtRawViewer';
import { SubtitleEditor } from './components/SubtitleEditor';
import { TopBar, type WorkspaceTab } from './components/TopBar';
import { TutorialOverlay } from './components/TutorialOverlay';
import { TRANSLATIONS, type Locale, type ThemeMode } from './i18n/translations';
import enSample from './samples/ejemplo.en.txt?raw';
import esSample from './samples/ejemplo.es.txt?raw';
import { downloadTextFile } from './utils/browser';
import { loadProject, saveProject, type SavedProject } from './utils/projectStorage';
import {
  applyEdits,
  buildBilingualCues,
  DEFAULT_FFMPEG_PATHS,
  editCue,
  formatSecondsShort,
  generatePowerShellScript,
  getProjectFiles,
  getScriptFileContent,
  parseSubtitleSource,
  serializeToSrt,
  type CuePatch,
  type PowerShellOptions,
  type SubtitleLanguage,
  type TargetPlatform,
} from './utils/srtEngine';

const SAMPLE_NAME = 'ejemplo';
const LOCALE_STORAGE_KEY = 'substudio_locale';
const THEME_STORAGE_KEY = 'substudio_theme';

function getSampleProject(): SavedProject {
  const isLinux = /linux/i.test(navigator.userAgent) && !/android/i.test(navigator.userAgent);
  const platform: TargetPlatform = isLinux ? 'linux' : 'windows';
  return {
    enRaw: enSample,
    esRaw: esSample,
    name: SAMPLE_NAME,
    options: { smartSplit: true, maxCharsPerLine: 42, maxCueDurationSec: 6.5, offsetMs: 0 },
    psOptions: {
      platform,
      ffmpegPath: DEFAULT_FFMPEG_PATHS[platform],
      ...getProjectFiles(SAMPLE_NAME),
      workDir: '',
      embedMode: 'softsub',
      fontSize: 18,
    },
    edits: {},
  };
}

function getInitialProject(): SavedProject {
  const sample = getSampleProject();
  return loadProject(sample) ?? sample;
}

function getInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'es-ES' || saved === 'en-GB') return saved;
  } catch {
    // Ignore storage restriction
  }
  return 'es-ES';
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'system' || saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage restriction
  }
  return 'system';
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const t = TRANSLATIONS[locale];

  const [activeTab, setActiveTab] = useState<WorkspaceTab>('editor');
  const [project, setProject] = useState<SavedProject>(getInitialProject);
  const { enRaw, esRaw, name, options, psOptions, edits } = project;
  const [saved, setSaved] = useState(true);
  const [video, setVideo] = useState<PreviewVideo | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [downloadedFeedback, setDownloadedFeedback] = useState(false);
  const [tutorialOpen, setTutorialOpen] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(0);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.documentTitle;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage restriction
    }
  }, [locale, t.documentTitle]);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage restriction
    }

    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const shouldBeDark = theme === 'dark' || (theme === 'system' && mediaQuery.matches);
      root.classList.toggle('dark', shouldBeDark);
    };

    applyTheme();

    if (theme === 'system') {
      mediaQuery.addEventListener('change', applyTheme);
      return () => mediaQuery.removeEventListener('change', applyTheme);
    }
  }, [theme]);

  // Saves shortly after the last change, and at once if the page is closed before that.
  useEffect(() => {
    const save = () => setSaved(saveProject(project));
    const timer = window.setTimeout(save, 300);
    window.addEventListener('pagehide', save);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pagehide', save);
    };
  }, [project]);

  useEffect(() => {
    return () => {
      if (video) URL.revokeObjectURL(video.url);
    };
  }, [video]);

  const updateProject = useCallback((patch: Partial<SavedProject>) => {
    setProject((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleVideoChange = useCallback((file: File | null) => {
    setVideo(file && { url: URL.createObjectURL(file), name: file.name });
    if (file) {
      setProject((prev) => ({
        ...prev,
        psOptions: { ...prev.psOptions, ...getProjectFiles(prev.name, file.name) },
      }));
    }
  }, []);

  const enEntries = useMemo(() => parseSubtitleSource(enRaw), [enRaw]);
  const esEntries = useMemo(() => parseSubtitleSource(esRaw), [esRaw]);

  const cues = useMemo(
    () => applyEdits(buildBilingualCues(enEntries, esEntries, options), edits, options.offsetMs),
    [enEntries, esEntries, options, edits]
  );

  const enSrt = useMemo(() => serializeToSrt(cues, 'en'), [cues]);
  const esSrt = useMemo(() => serializeToSrt(cues, 'es'), [cues]);

  const totalDurationLabel = useMemo(() => {
    if (cues.length === 0) return '0:00';
    return formatSecondsShort(cues.reduce((max, c) => Math.max(max, c.endMs), 0) / 1000);
  }, [cues]);

  // The script only asks for the languages that have subtitles.
  const scriptOptions = useMemo<PowerShellOptions>(() => {
    const languages: SubtitleLanguage[] = [];
    if (enSrt) languages.push('en');
    if (esSrt) languages.push('es');
    return { ...psOptions, languages };
  }, [psOptions, enSrt, esSrt]);

  const handleUpdateCue = (id: string, patch: CuePatch) =>
    updateProject({ edits: editCue(edits, cues, id, patch, options.offsetMs) });

  const handleDownloadEn = () => {
    if (enSrt) downloadTextFile(psOptions.enSrtName, enSrt, 'application/x-subrip;charset=utf-8');
  };

  const handleDownloadEs = () => {
    if (esSrt) downloadTextFile(psOptions.esSrtName, esSrt, 'application/x-subrip;charset=utf-8');
  };

  const handleDownloadBoth = () => {
    handleDownloadEn();
    setTimeout(handleDownloadEs, 200);
    setDownloadedFeedback(true);
    setTimeout(() => setDownloadedFeedback(false), 2200);
  };

  const handleDownloadPs1 = (platform: TargetPlatform = psOptions.platform) => {
    const isDefaultPath = ['', ...Object.values(DEFAULT_FFMPEG_PATHS)].includes(
      psOptions.ffmpegPath.trim()
    );
    const script = generatePowerShellScript(
      {
        ...scriptOptions,
        platform,
        ffmpegPath: isDefaultPath ? DEFAULT_FFMPEG_PATHS[platform] : psOptions.ffmpegPath,
      },
      locale
    );
    downloadTextFile(
      platform === 'linux' ? t.sidebar.ps1LinuxFilename : t.sidebar.ps1WinFilename,
      getScriptFileContent(script, platform),
      'text/plain;charset=utf-8'
    );
  };

  const handleStartTutorial = useCallback(() => {
    setTutorialStep(0);
    setTutorialOpen(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <TopBar
        t={t}
        locale={locale}
        onChangeLocale={setLocale}
        theme={theme}
        onChangeTheme={setTheme}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onStartTutorial={handleStartTutorial}
        onDownloadBoth={handleDownloadBoth}
        downloadedFeedback={downloadedFeedback}
      />

      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        <Sidebar
          t={t}
          projectLabel={name}
          rawEntryCount={Math.max(enEntries.length, esEntries.length)}
          cueCount={cues.length}
          totalDurationLabel={totalDurationLabel}
          options={options}
          onChangeOptions={(next) => updateProject({ options: next })}
          onDownloadEn={handleDownloadEn}
          onDownloadEs={handleDownloadEs}
          onDownloadPs1Win={() => handleDownloadPs1('windows')}
          onDownloadPs1Linux={() => handleDownloadPs1('linux')}
          onOpenImport={() => setImportOpen(true)}
          hasCustomEdits={Object.keys(edits).length > 0}
          onResetEdits={() => updateProject({ edits: {} })}
          enFilename={psOptions.enSrtName}
          esFilename={psOptions.esSrtName}
        />

        <main className="flex-1 min-w-0 p-5 lg:p-8 max-w-[1280px] w-full mx-auto">
          {!saved && (
            <p
              role="alert"
              className="mb-5 px-4 py-3 text-sm text-amber-900 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 rounded-xl"
            >
              {t.app.notSaved}
            </p>
          )}

          {activeTab === 'editor' && (
            <SubtitleEditor
              t={t}
              cues={cues}
              maxCharsPerLine={options.maxCharsPerLine}
              onUpdateCue={handleUpdateCue}
            />
          )}

          {activeTab === 'preview' && (
            <PreviewPlayer
              t={t}
              cues={cues}
              videoLabel={psOptions.inputVideo}
              video={video}
              onVideoChange={handleVideoChange}
            />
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
              options={scriptOptions}
              onChange={(next) => updateProject({ psOptions: next })}
              onDownloadPs1={handleDownloadPs1}
            />
          )}
        </main>
      </div>

      <Footer t={t} />

      {importOpen && (
        <ImportModal
          t={t}
          onClose={() => setImportOpen(false)}
          initialEn={enRaw}
          initialEs={esRaw}
          initialName={name === SAMPLE_NAME ? '' : name}
          onApply={(nextEn, nextEs, nextName) =>
            updateProject({
              enRaw: nextEn,
              esRaw: nextEs,
              name: nextName,
              psOptions: { ...psOptions, ...getProjectFiles(nextName, video?.name) },
              edits: {},
            })
          }
          onRestoreDefault={() => {
            setVideo(null);
            setProject(getSampleProject());
          }}
        />
      )}

      <TutorialOverlay
        t={t}
        isOpen={tutorialOpen}
        stepIndex={tutorialStep}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onStepChange={setTutorialStep}
        onClose={() => setTutorialOpen(false)}
      />
    </div>
  );
}
