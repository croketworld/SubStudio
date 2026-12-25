import { useEffect, useState, type ChangeEvent } from 'react';
import { RotateCcw, X } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { decodeText, getFileStem, parseSubtitleSource, sanitizeFileStem } from '../utils/srtEngine';

interface ImportModalProps {
  t: TranslationBundle;
  onClose: () => void;
  initialEn: string;
  initialEs: string;
  initialName: string;
  onApply: (enRaw: string, esRaw: string, name: string) => void;
  onRestoreDefault: () => void;
}

export function ImportModal({
  t,
  onClose,
  initialEn,
  initialEs,
  initialName,
  onApply,
  onRestoreDefault,
}: ImportModalProps) {
  const [enRaw, setEnRaw] = useState(initialEn);
  const [esRaw, setEsRaw] = useState(initialEs);
  const [name, setName] = useState(initialName);
  const [nameTyped, setNameTyped] = useState(false);
  const [invalid, setInvalid] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleFile = (lang: 'en' | 'es') => async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // Without this, choosing the same file again would do nothing.
    e.target.value = '';
    const text = decodeText(new Uint8Array(await file.arrayBuffer()));
    if (lang === 'en') setEnRaw(text);
    else setEsRaw(text);
    if (!nameTyped) setName(getFileStem(file.name));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
    >
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h2
            id="import-modal-title"
            className="text-base font-semibold text-slate-900 dark:text-slate-100"
          >
            {t.importModal.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.importModal.closeAria}
            className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4">
          <div className="space-y-1">
            <label
              htmlFor="import-name"
              className="text-xs font-semibold text-slate-800 dark:text-slate-200 block"
            >
              {t.importModal.nameLabel}
            </label>
            <input
              id="import-name"
              type="text"
              value={name}
              placeholder={t.importModal.defaultName}
              onChange={(e) => {
                setName(e.target.value);
                setNameTyped(true);
              }}
              className="w-full px-3 py-2 text-sm text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 placeholder:text-slate-400 dark:placeholder:text-slate-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="import-en"
                  className="text-xs font-semibold text-slate-800 dark:text-slate-200"
                >
                  {t.importModal.enLabel}
                </label>
                <label className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 cursor-pointer">
                  {t.importModal.loadFile}
                  <input
                    type="file"
                    accept=".txt,.srt"
                    onChange={handleFile('en')}
                    className="hidden"
                  />
                </label>
              </div>
              <textarea
                id="import-en"
                rows={10}
                value={enRaw}
                onChange={(e) => setEnRaw(e.target.value)}
                placeholder={t.importModal.enPlaceholder}
                className="w-full p-3 text-xs font-mono text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 dark:focus:border-blue-500 placeholder:text-slate-400 dark:placeholder:text-slate-500"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="import-es"
                  className="text-xs font-semibold text-slate-800 dark:text-slate-200"
                >
                  {t.importModal.esLabel}
                </label>
                <label className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 cursor-pointer">
                  {t.importModal.loadFile}
                  <input
                    type="file"
                    accept=".txt,.srt"
                    onChange={handleFile('es')}
                    className="hidden"
                  />
                </label>
              </div>
              <textarea
                id="import-es"
                rows={10}
                value={esRaw}
                onChange={(e) => setEsRaw(e.target.value)}
                placeholder={t.importModal.esPlaceholder}
                className="w-full p-3 text-xs font-mono text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 dark:focus:border-blue-500 placeholder:text-slate-400 dark:placeholder:text-slate-500"
              />
            </div>
          </div>
          {invalid && (
            <p role="alert" className="text-sm text-red-700 dark:text-red-400">
              {t.importModal.invalid}
            </p>
          )}
        </div>

        <div className="px-5 py-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-950/70">
          <button
            type="button"
            onClick={() => {
              onRestoreDefault();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.importModal.restoreDefault}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors"
            >
              {t.importModal.cancel}
            </button>
            <button
              type="button"
              onClick={() => {
                const texts = [enRaw, esRaw].filter((text) => text.trim());
                const isValid =
                  texts.length > 0 && texts.every((text) => parseSubtitleSource(text).length > 0);
                setInvalid(!isValid);
                if (!isValid) return;
                onApply(enRaw, esRaw, sanitizeFileStem(name) || t.importModal.defaultName);
                onClose();
              }}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
            >
              {t.importModal.generate}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
