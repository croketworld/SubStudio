import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
} from 'react';
import {
  Film,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { BRAND_ASSETS } from '../constants/brandAssets';
import type { TranslationBundle } from '../i18n/translations';
import { formatSecondsShort, formatSrtTime, type SubtitleCue } from '../utils/srtEngine';

export interface PreviewVideo {
  url: string;
  name: string;
}

interface PreviewPlayerProps {
  t: TranslationBundle;
  cues: SubtitleCue[];
  videoLabel: string;
  video: PreviewVideo | null;
  onVideoChange: (file: File | null) => void;
}

type PreviewLang = 'es' | 'en' | 'dual';

export function PreviewPlayer({
  t,
  cues,
  videoLabel,
  video,
  onVideoChange,
}: PreviewPlayerProps) {
  const videoUrl = video?.url ?? null;
  const cuesMaxMs = useMemo(() => {
    if (cues.length === 0) return 60_000;
    return cues.reduce((max, c) => Math.max(max, c.endMs), 0) + 2000;
  }, [cues]);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoError, setVideoError] = useState(false);
  const [videoDurationMs, setVideoDurationMs] = useState<number>(0);
  const [isDragging, setIsDragging] = useState(false);

  const [currentMs, setCurrentMs] = useState<number>(() => (video ? 0 : (cues[0]?.startMs ?? 0)));
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [speed, setSpeed] = useState<1 | 2 | 4>(1);
  const [lang, setLang] = useState<PreviewLang>('es');

  const maxMs = useMemo(() => {
    if (videoUrl && videoDurationMs > 0) {
      return Math.max(videoDurationMs, cuesMaxMs);
    }
    return cuesMaxMs;
  }, [videoUrl, videoDurationMs, cuesMaxMs]);

  // Sync playbackRate and muted state onto real <video>
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.playbackRate = speed;
    vid.muted = isMuted;
  }, [speed, isMuted, videoUrl]);

  // Real video frame-accurate subtitle sync loop OR simulated clock
  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;

    if (videoUrl && videoRef.current) {
      const syncFromVideo = () => {
        if (videoRef.current) {
          setCurrentMs(videoRef.current.currentTime * 1000);
        }
        rafId = requestAnimationFrame(syncFromVideo);
      };
      rafId = requestAnimationFrame(syncFromVideo);
      return () => cancelAnimationFrame(rafId);
    }

    let last = performance.now();
    const tick = (now: number) => {
      const delta = (now - last) * speed;
      last = now;
      setCurrentMs((prev) => {
        const next = prev + delta;
        if (next >= maxMs) {
          setIsPlaying(false);
          return maxMs;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed, maxMs, videoUrl]);

  const activeCue = useMemo(() => {
    return cues.find((c) => currentMs >= c.startMs && currentMs <= c.endMs) ?? null;
  }, [cues, currentMs]);

  const loadLocalVideoFile = (file: File | null) => {
    onVideoChange(file);
    setVideoError(false);
    setVideoDurationMs(0);
    setIsPlaying(false);
    if (file) setCurrentMs(0);
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      loadLocalVideoFile(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) loadLocalVideoFile(file);
  };

  const seekToMs = (ms: number) => {
    const clamped = Math.max(0, Math.min(ms, maxMs));
    setCurrentMs(clamped);
    if (videoRef.current && videoUrl) {
      videoRef.current.currentTime = clamped / 1000;
    }
  };

  const togglePlay = () => {
    if (videoRef.current && videoUrl) {
      if (videoRef.current.paused) {
        // onPlay updates the button once the video really starts.
        videoRef.current.play().catch(() => setIsPlaying(false));
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }
    if (!isPlaying && currentMs >= maxMs) setCurrentMs(0);
    setIsPlaying((p) => !p);
  };

  const jumpRelative = (dir: -1 | 1) => {
    if (cues.length === 0) return;
    if (dir === 1) {
      const next = cues.find((c) => c.startMs > currentMs + 50);
      if (next) seekToMs(next.startMs + 20);
    } else {
      const prevs = cues.filter((c) => c.startMs < currentMs - 400);
      if (prevs.length > 0) seekToMs(prevs[prevs.length - 1].startMs + 20);
      else seekToMs(cues[0].startMs + 20);
    }
  };

  const displayName = video?.name ?? videoLabel;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {t.preview.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {t.preview.subtitle(displayName)}
          </p>
        </div>

        <div
          role="group"
          aria-label={t.preview.langGroupAria}
          className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg self-start max-w-full sm:shrink-0 overflow-x-auto"
        >
          {(
            [
              { id: 'es', label: t.preview.langEs },
              { id: 'en', label: t.preview.langEn },
              { id: 'dual', label: t.preview.langDual },
            ] as Array<{ id: PreviewLang; label: string }>
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLang(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                lang === item.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Real local video loader bar */}
      <div
        data-tour="video-loader"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <Film className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-900 dark:text-slate-100 truncate">
              {displayName}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {videoUrl ? t.preview.videoLoadedHint : t.preview.simulatedHint}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <label className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap">
            <Film className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{videoUrl ? t.preview.changeVideo : t.preview.loadVideo}</span>
            <input
              type="file"
              accept="video/*"
              onChange={handleFileInput}
              className="hidden"
            />
          </label>

          {videoUrl && (
            <button
              type="button"
              onClick={() => loadLocalVideoFile(null)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.preview.unloadVideo}</span>
            </button>
          )}
        </div>
      </div>

      <div
        data-tour="preview-stage"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
      >
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`relative aspect-video bg-[#041824] flex flex-col justify-between p-5 sm:p-6 select-none overflow-hidden ${
            isDragging ? 'ring-2 ring-inset ring-sky-400' : ''
          }`}
        >
          {videoUrl ? (
            <video
              ref={videoRef}
              src={videoUrl}
              playsInline
              onClick={togglePlay}
              onLoadedMetadata={(e) => {
                const dur = e.currentTarget.duration;
                if (Number.isFinite(dur) && dur > 0) {
                  setVideoDurationMs(dur * 1000);
                }
                e.currentTarget.playbackRate = speed;
                e.currentTarget.muted = isMuted;
              }}
              onTimeUpdate={(e) => {
                setCurrentMs(e.currentTarget.currentTime * 1000);
              }}
              onError={() => {
                setVideoError(true);
                setIsPlaying(false);
              }}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              className="absolute inset-0 w-full h-full object-contain bg-black cursor-pointer"
            />
          ) : (
            <>
              <img
                src={BRAND_ASSETS.welcome}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/65 pointer-events-none"
              />
            </>
          )}

          {videoError && (
            <div
              role="alert"
              className="absolute inset-0 z-10 bg-slate-950 flex items-center justify-center p-6"
            >
              <p className="max-w-md text-center text-sm text-slate-200">{t.preview.videoError}</p>
            </div>
          )}

          {isDragging && (
            <div className="absolute inset-0 z-20 bg-slate-950/80 flex items-center justify-center pointer-events-none">
              <p className="text-sm font-medium text-sky-300">
                {t.preview.dropVideoHint}
              </p>
            </div>
          )}

          <div className="relative z-10 flex items-center justify-between text-xs font-mono text-slate-200 tabular-nums pointer-events-none">
            <span className="px-2 py-0.5 rounded bg-black/55 truncate max-w-[60%]">
              {displayName}
            </span>
            <span className="px-2 py-0.5 rounded bg-black/55">
              {formatSrtTime(currentMs)} / {formatSrtTime(maxMs)}
            </span>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-end pb-3 min-h-[110px] gap-2 text-center pointer-events-none">
            {activeCue ? (
              <>
                {(lang === 'en' || lang === 'dual') && (
                  <div className="max-w-2xl px-4 py-1.5 rounded bg-black/80 text-white text-lg md:text-2xl font-medium leading-snug whitespace-pre-line tracking-wide">
                    {activeCue.enText}
                  </div>
                )}
                {(lang === 'es' || lang === 'dual') && (
                  <div
                    className={`max-w-2xl px-4 py-1.5 rounded bg-black/80 whitespace-pre-line leading-snug tracking-wide ${
                      lang === 'dual'
                        ? 'text-amber-300 text-base md:text-xl font-medium'
                        : 'text-white text-lg md:text-2xl font-medium'
                    }`}
                  >
                    {activeCue.esText}
                  </div>
                )}
              </>
            ) : !videoUrl ? (
              <span className="text-xs font-mono text-slate-400">
                {t.preview.noActiveDialogue}
              </span>
            ) : null}
          </div>
        </div>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <input
            type="range"
            min={0}
            max={maxMs}
            step={100}
            value={Math.min(currentMs, maxMs)}
            aria-label={t.preview.timelineAria}
            onChange={(e) => seekToMs(Number(e.target.value))}
            className="w-full accent-blue-600"
          />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => jumpRelative(-1)}
                className="p-2 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                aria-label={t.preview.prevCueAria}
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" aria-hidden="true" />
                    <span>{t.preview.pause}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>{t.preview.play}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => jumpRelative(1)}
                className="p-2 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                aria-label={t.preview.nextCueAria}
              >
                <SkipForward className="w-4 h-4" />
              </button>

              {videoUrl && (
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  className="p-2 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                  aria-label={isMuted ? t.preview.unmuteAria : t.preview.muteAria}
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
              )}

              <span className="ml-2 text-xs font-mono text-slate-600 dark:text-slate-400 tabular-nums">
                {formatSecondsShort(currentMs / 1000)} / {formatSecondsShort(maxMs / 1000)}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {t.preview.speed}
              </span>
              <div className="inline-flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg">
                {([1, 2, 4] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSpeed(s)}
                    className={`px-2.5 py-1 text-xs font-mono rounded-md transition-colors ${
                      speed === s
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    {s}x
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
          {t.preview.jumpTitle}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2 max-h-48 overflow-y-auto pr-1">
          {cues.map((cue) => {
            const isCurrent = activeCue?.id === cue.id;
            const snippet = (lang === 'en' ? cue.enText : cue.esText).replace(/\n/g, ' ');
            return (
              <button
                key={cue.id}
                type="button"
                onClick={() => seekToMs(cue.startMs + 20)}
                className={`px-2.5 py-1.5 text-left rounded-lg border text-xs transition-colors ${
                  isCurrent
                    ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-600 dark:border-sky-400 text-blue-900 dark:text-sky-200'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <div className="font-mono tabular-nums font-medium">
                  #{cue.index} · {cue.sourceTimestamp}
                </div>
                <div className="truncate text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {snippet}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
