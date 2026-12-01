import { useState, type ChangeEvent } from 'react';
import { RotateCcw, X } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';

interface ImportModalProps {
  t: TranslationBundle;
  isOpen: boolean;
  onClose: () => void;
  initialEn: string;
  initialEs: string;
  onApply: (enRaw: string, esRaw: string, label: string) => void;
  onRestoreDefault: () => void;
}

export function ImportModal({
  t,
  isOpen,
  onClose,
  initialEn,
  initialEs,
  onApply,
  onRestoreDefault,
}: ImportModalProps) {
  const [enRaw, setEnRaw] = useState(initialEn);
  const [esRaw, setEsRaw] = useState(initialEs);
  const [label, setLabel] = useState('');

  if (!isOpen) return null;

  const handleFile = (lang: 'en' | 'es') => async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    if (lang === 'en') setEnRaw(text);
    else setEsRaw(text);
    setLabel(file.name.replace(/\.[^.]+$/, ''));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/50 flex items-center justify-center p-4"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 id="import-modal-title" className="text-base font-semibold text-slate-900">
            {t.importModal.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.importModal.closeAria}
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="import-en" className="text-xs font-semibold text-slate-800">
                  {t.importModal.enLabel}
                </label>
                <label className="text-xs font-medium text-blue-600 hover:text-blue-700 cursor-pointer">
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
                className="w-full p-3 text-xs font-mono text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="import-es" className="text-xs font-semibold text-slate-800">
                  {t.importModal.esLabel}
                </label>
                <label className="text-xs font-medium text-blue-600 hover:text-blue-700 cursor-pointer">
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
                className="w-full p-3 text-xs font-mono text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
              />
            </div>
          </div>
        </div>

        <div className="px-5 py-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50">
          <button
            type="button"
            onClick={() => {
              onRestoreDefault();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 hover:text-slate-900 bg-white border border-slate-200 rounded-lg"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.importModal.restoreDefault}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 rounded-lg"
            >
              {t.importModal.cancel}
            </button>
            <button
              type="button"
              onClick={() => {
                onApply(enRaw, esRaw, label || t.importModal.customLabel);
                onClose();
              }}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg"
            >
              {t.importModal.generate}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
