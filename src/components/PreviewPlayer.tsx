import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { BRAND_ASSETS } from '../constants/brandAssets';
import type { TranslationBundle } from '../i18n/translations';
import { formatSecondsShort, formatSrtTime, type SubtitleCue } from '../utils/srtEngine';

interface PreviewPlayerProps {
  t: TranslationBundle;
  cues: SubtitleCue[];
  videoLabel: string;
}

type PreviewLang = 'es' | 'en' | 'dual';

export function PreviewPlayer({ t, cues, videoLabel }: PreviewPlayerProps) {
  const maxMs = useMemo(() => {
    if (cues.length === 0) return 60_000;
    return Math.max(...cues.map((c) => c.endMs)) + 2000;
  }, [cues]);

  const [currentMs, setCurrentMs] = useState<number>(() => cues[0]?.startMs ?? 0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<1 | 2 | 4>(1);
  const [lang, setLang] = useState<PreviewLang>('es');

  useEffect(() => {
    if (!isPlaying) return;
    let last = performance.now();
    let rafId = 0;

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
  }, [isPlaying, speed, maxMs]);

  const activeCue = useMemo(() => {
    return cues.find((c) => currentMs >= c.startMs && currentMs <= c.endMs) ?? null;
  }, [cues, currentMs]);

  const jumpRelative = (dir: -1 | 1) => {
    if (cues.length === 0) return;
    if (dir === 1) {
      const next = cues.find((c) => c.startMs > currentMs + 50);
      if (next) setCurrentMs(next.startMs);
    } else {
      const prevs = cues.filter((c) => c.startMs < currentMs - 400);
      if (prevs.length > 0) setCurrentMs(prevs[prevs.length - 1].startMs);
      else setCurrentMs(cues[0].startMs);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {t.preview.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.preview.subtitle(videoLabel)}</p>
        </div>

        <div
          role="group"
          aria-label={t.preview.langGroupAria}
          className="inline-flex items-center p-1 bg-slate-100 rounded-lg self-start"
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
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="relative aspect-video bg-[#041824] flex flex-col justify-between p-6 select-none overflow-hidden">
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
          <div className="relative z-10 flex items-center justify-between text-xs font-mono text-slate-300 tabular-nums">
            <span>{videoLabel}</span>
            <span>
              {formatSrtTime(currentMs)} / {formatSrtTime(maxMs)}
            </span>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-end pb-4 min-h-[120px] gap-2 text-center">
            {activeCue ? (
              <>
                {(lang === 'en' || lang === 'dual') && (
                  <div className="max-w-2xl px-4 py-1.5 rounded bg-black/75 text-white text-lg md:text-2xl font-medium leading-snug whitespace-pre-line tracking-wide">
                    {activeCue.enText}
                  </div>
                )}
                {(lang === 'es' || lang === 'dual') && (
                  <div
                    className={`max-w-2xl px-4 py-1.5 rounded bg-black/75 whitespace-pre-line leading-snug tracking-wide ${
                      lang === 'dual'
                        ? 'text-amber-300 text-base md:text-xl font-medium'
                        : 'text-white text-lg md:text-2xl font-medium'
                    }`}
                  >
                    {activeCue.esText}
                  </div>
                )}
              </>
            ) : (
              <span className="text-xs font-mono text-slate-600">
                {t.preview.noActiveDialogue}
              </span>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-slate-200 space-y-3">
          <input
            type="range"
            min={0}
            max={maxMs}
            step={100}
            value={Math.min(currentMs, maxMs)}
            aria-label={t.preview.timelineAria}
            onChange={(e) => setCurrentMs(Number(e.target.value))}
            className="w-full accent-blue-600"
          />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => jumpRelative(-1)}
                className="p-2 text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                aria-label={t.preview.prevCueAria}
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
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
                className="p-2 text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                aria-label={t.preview.nextCueAria}
              >
                <SkipForward className="w-4 h-4" />
              </button>

              <span className="ml-2 text-xs font-mono text-slate-600 tabular-nums">
                {formatSecondsShort(currentMs / 1000)} / {formatSecondsShort(maxMs / 1000)}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500">{t.preview.speed}</span>
              <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg">
                {([1, 2, 4] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSpeed(s)}
                    className={`px-2.5 py-1 text-xs font-mono rounded-md transition-colors ${
                      speed === s
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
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

      <div className="bg-white border border-slate-200 rounded-xl p-4">
        <h2 className="text-sm font-semibold text-slate-900 mb-3">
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
                onClick={() => setCurrentMs(cue.startMs + 20)}
                className={`px-2.5 py-1.5 text-left rounded-lg border text-xs transition-colors ${
                  isCurrent
                    ? 'bg-blue-50 border-blue-600 text-blue-900'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="font-mono tabular-nums font-medium">
                  #{cue.index} · {cue.sourceTimestamp}
                </div>
                <div className="truncate text-[11px] text-slate-500 mt-0.5">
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
