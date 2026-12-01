import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';

interface SrtRawViewerProps {
  t: TranslationBundle;
  enSrt: string;
  esSrt: string;
  enFilename: string;
  esFilename: string;
  onDownloadEn: () => void;
  onDownloadEs: () => void;
}

export function SrtRawViewer({
  t,
  enSrt,
  esSrt,
  enFilename,
  esFilename,
  onDownloadEn,
  onDownloadEs,
}: SrtRawViewerProps) {
  const [copied, setCopied] = useState<'en' | 'es' | null>(null);

  const copyText = async (text: string, which: 'en' | 'es') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(which);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Fallback ignored if clipboard denied
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          {t.raw.title}
        </h1>
        <p className="mt-1 text-sm text-slate-600">{t.raw.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
        {[
          {
            key: 'en' as const,
            title: enFilename,
            subtitle: t.raw.enSubtitle,
            content: enSrt,
            onDownload: onDownloadEn,
          },
          {
            key: 'es' as const,
            title: esFilename,
            subtitle: t.raw.esSubtitle,
            content: esSrt,
            onDownload: onDownloadEs,
          },
        ].map((pane) => (
          <section
            key={pane.key}
            className="bg-white border border-slate-200 rounded-xl flex flex-col overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h2 className="font-mono text-sm font-semibold text-slate-900 truncate">
                  {pane.title}
                </h2>
                <p className="text-xs text-slate-500 tabular-nums">
                  {pane.subtitle} · {pane.content.split(/\r?\n/).length} {t.raw.linesUnit} · UTF-8
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => copyText(pane.content, pane.key)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  {copied === pane.key ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      <span>{t.raw.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.raw.copy}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={pane.onDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.raw.download}</span>
                </button>
              </div>
            </div>

            <pre className="p-4 text-xs font-mono leading-relaxed text-slate-800 bg-slate-50/60 overflow-auto max-h-[600px] tabular-nums flex-1">
              {pane.content}
            </pre>
          </section>
        ))}
      </div>
    </div>
  );
}
