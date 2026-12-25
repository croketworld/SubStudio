import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Search } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import {
  diagnoseCue,
  formatSrtTime,
  parseSrtTimeToMs,
  type CuePatch,
  type SubtitleCue,
} from '../utils/srtEngine';

interface SubtitleEditorProps {
  t: TranslationBundle;
  cues: SubtitleCue[];
  maxCharsPerLine: number;
  onUpdateCue: (id: string, patch: CuePatch) => void;
}

type FilterMode = 'all' | 'warnings' | 'edited';

export function SubtitleEditor({
  t,
  cues,
  maxCharsPerLine,
  onUpdateCue,
}: SubtitleEditorProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterMode>('all');
  const [editingTime, setEditingTime] = useState<{
    id: string;
    field: 'startMs' | 'endMs';
    value: string;
    invalid?: boolean;
  } | null>(null);
  // The row being edited stays visible even if it stops matching the filter.
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const enriched = useMemo(() => {
    return cues.map((cue) => ({
      cue,
      diag: diagnoseCue(cue, maxCharsPerLine, t.diagnostics),
    }));
  }, [cues, maxCharsPerLine, t.diagnostics]);

  const stats = useMemo(() => {
    if (enriched.length === 0) {
      return { avgCps: 0, warningCount: 0, editedCount: 0 };
    }
    let cpsSum = 0;
    let warningCount = 0;
    let editedCount = 0;
    for (const row of enriched) {
      cpsSum += Math.max(row.diag.enCps, row.diag.esCps);
      if (row.diag.warnings.length > 0) warningCount++;
      if (row.cue.edited) editedCount++;
    }
    return {
      avgCps: Number((cpsSum / enriched.length).toFixed(1)),
      warningCount,
      editedCount,
    };
  }, [enriched]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enriched.filter(({ cue, diag }) => {
      if (cue.id === focusedId) return true;
      if (filter === 'warnings' && diag.warnings.length === 0) return false;
      if (filter === 'edited' && !cue.edited) return false;
      if (!q) return true;
      return (
        cue.enText.toLowerCase().includes(q) ||
        cue.esText.toLowerCase().includes(q) ||
        cue.sourceTimestamp.includes(q) ||
        String(cue.index) === q
      );
    });
  }, [enriched, filter, query, focusedId]);

  const commitTimeEdit = (keepIfInvalid: boolean) => {
    if (!editingTime) return;
    const cue = cues.find((c) => c.id === editingTime.id);
    const parsed = parseSrtTimeToMs(editingTime.value);
    const valid =
      cue !== undefined &&
      parsed !== null &&
      (editingTime.field === 'startMs' ? parsed < cue.endMs : parsed > cue.startMs);

    if (valid) onUpdateCue(cue.id, { [editingTime.field]: parsed });
    setEditingTime(!valid && keepIfInvalid ? { ...editingTime, invalid: true } : null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {t.editor.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {t.editor.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          <span>
            <strong className="font-semibold text-slate-900 dark:text-slate-100">
              {cues.length}
            </strong>{' '}
            {t.editor.subtitlesCount}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {t.editor.avgSpeed}{' '}
            <strong className="font-semibold text-slate-900 dark:text-slate-100">
              {stats.avgCps}
            </strong>{' '}
            {t.editor.cpsUnit}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="font-semibold text-slate-900 dark:text-slate-100">
              {stats.warningCount}
            </strong>{' '}
            {t.editor.readingWarnings}
          </span>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-800 rounded-xl">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.editor.searchPlaceholder}
            className="w-full pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
          />
        </div>

        <div
          role="group"
          aria-label={t.editor.filterAriaLabel}
          className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg self-start md:self-auto max-w-full overflow-x-auto"
        >
          {(
            [
              { id: 'all', label: `${t.editor.filterAll} (${cues.length})` },
              { id: 'warnings', label: `${t.editor.filterWarnings} (${stats.warningCount})` },
              { id: 'edited', label: `${t.editor.filterEdited} (${stats.editedCount})` },
            ] as Array<{ id: FilterMode; label: string }>
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap tabular-nums ${
                  active
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center">
          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
            {t.editor.emptyTitle}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {t.editor.emptyDesc}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setFilter('all');
            }}
            className="mt-4 px-4 py-2 text-sm font-medium text-blue-600 dark:text-sky-400 hover:text-blue-700 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 rounded-lg transition-colors"
          >
            {t.editor.showAllButton}
          </button>
        </div>
      ) : (
        <div
          data-tour="subtitle-table"
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <th className="py-3 pl-4 pr-2 w-12">{t.editor.colIndex}</th>
                  <th className="py-3 px-3 w-44">{t.editor.colTime}</th>
                  <th className="py-3 px-3 min-w-[260px]">{t.editor.colEn}</th>
                  <th className="py-3 px-3 min-w-[260px]">{t.editor.colEs}</th>
                  <th className="py-3 pl-3 pr-4 w-36 text-right">{t.editor.colReading}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filtered.map(({ cue, diag }) => {
                  const isEditingStart =
                    editingTime?.id === cue.id && editingTime.field === 'startMs';
                  const isEditingEnd =
                    editingTime?.id === cue.id && editingTime.field === 'endMs';
                  const hasWarning = diag.warnings.length > 0;

                  return (
                    <tr
                      key={cue.id}
                      className="align-top hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-3 pl-4 pr-2 font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        <div>{cue.index}</div>
                        <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                          {cue.sourceTimestamp}
                        </div>
                      </td>

                      <td className="py-3 px-3 font-mono text-xs tabular-nums">
                        <div className="space-y-1">
                          {isEditingStart ? (
                            <input
                              type="text"
                              autoFocus
                              value={editingTime.value}
                              onChange={(e) =>
                                setEditingTime({ ...editingTime, value: e.target.value, invalid: false })
                              }
                              onBlur={() => commitTimeEdit(false)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') commitTimeEdit(true);
                                if (e.key === 'Escape') setEditingTime(null);
                              }}
                              aria-invalid={editingTime.invalid}
                              title={editingTime.invalid ? t.editor.invalidTime : undefined}
                              className="w-32 px-1.5 py-0.5 border border-blue-600 aria-invalid:border-red-600 aria-invalid:text-red-700 dark:aria-invalid:text-red-400 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none"
                            />
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                setEditingTime({
                                  id: cue.id,
                                  field: 'startMs',
                                  value: formatSrtTime(cue.startMs),
                                })
                              }
                              title={t.editor.editStartTitle}
                              className="block text-left text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-sky-400 focus-visible:outline-none focus-visible:underline"
                            >
                              {formatSrtTime(cue.startMs)}
                            </button>
                          )}

                          {isEditingEnd ? (
                            <input
                              type="text"
                              autoFocus
                              value={editingTime.value}
                              onChange={(e) =>
                                setEditingTime({ ...editingTime, value: e.target.value, invalid: false })
                              }
                              onBlur={() => commitTimeEdit(false)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') commitTimeEdit(true);
                                if (e.key === 'Escape') setEditingTime(null);
                              }}
                              aria-invalid={editingTime.invalid}
                              title={editingTime.invalid ? t.editor.invalidTime : undefined}
                              className="w-32 px-1.5 py-0.5 border border-blue-600 aria-invalid:border-red-600 aria-invalid:text-red-700 dark:aria-invalid:text-red-400 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none"
                            />
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                setEditingTime({
                                  id: cue.id,
                                  field: 'endMs',
                                  value: formatSrtTime(cue.endMs),
                                })
                              }
                              title={t.editor.editEndTitle}
                              className="block text-left text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-sky-400 focus-visible:outline-none focus-visible:underline"
                            >
                              {formatSrtTime(cue.endMs)}
                            </button>
                          )}

                          {editingTime?.id === cue.id && editingTime.invalid && (
                            <p role="alert" className="w-32 font-sans text-[11px] text-red-700 dark:text-red-400">
                              {t.editor.invalidTime}
                            </p>
                          )}

                          <div className="text-[11px] text-slate-400 dark:text-slate-500">
                            {diag.durationSec.toFixed(1)} s
                          </div>
                        </div>
                      </td>

                      <td className="py-2.5 px-3">
                        <textarea
                          rows={Math.max(2, cue.enText.split('\n').length)}
                          value={cue.enText}
                          aria-label={`${t.editor.enAriaPrefix} ${cue.index}`}
                          onFocus={() => setFocusedId(cue.id)}
                          onBlur={() => setFocusedId(null)}
                          onChange={(e) =>
                            onUpdateCue(cue.id, { enText: e.target.value })
                          }
                          className="w-full px-2.5 py-1.5 text-sm leading-snug text-slate-900 dark:text-slate-100 bg-transparent hover:bg-white dark:hover:bg-slate-800 focus:bg-white dark:focus:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 focus:border-blue-600 rounded-md resize-y focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                        />
                      </td>

                      <td className="py-2.5 px-3">
                        <textarea
                          rows={Math.max(2, cue.esText.split('\n').length)}
                          value={cue.esText}
                          aria-label={`${t.editor.esAriaPrefix} ${cue.index}`}
                          onFocus={() => setFocusedId(cue.id)}
                          onBlur={() => setFocusedId(null)}
                          onChange={(e) =>
                            onUpdateCue(cue.id, { esText: e.target.value })
                          }
                          className="w-full px-2.5 py-1.5 text-sm leading-snug text-slate-900 dark:text-slate-100 bg-transparent hover:bg-white dark:hover:bg-slate-800 focus:bg-white dark:focus:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 focus:border-blue-600 rounded-md resize-y focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                        />
                      </td>

                      <td className="py-3 pl-3 pr-4 text-right text-xs tabular-nums">
                        <div className="font-mono text-slate-700 dark:text-slate-300">
                          {Math.max(diag.enCps, diag.esCps)} {t.editor.cpsUnit}
                        </div>
                        {hasWarning ? (
                          <div
                            className="mt-1 inline-flex items-center justify-end gap-1 text-amber-700 dark:text-amber-400 font-medium"
                            title={diag.warnings.join(' · ')}
                          >
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{t.editor.statusReview}</span>
                          </div>
                        ) : (
                          <div className="mt-1 inline-flex items-center justify-end gap-1 text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{t.editor.statusOk}</span>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
