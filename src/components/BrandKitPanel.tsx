import { useState } from 'react';
import { Download } from 'lucide-react';
import {
  BRAND_ASSETS,
  BRAND_ASSET_LIST,
  type BrandAssetItem,
} from '../constants/brandAssets';
import type { TranslationBundle } from '../i18n/translations';

interface BrandKitPanelProps {
  t: TranslationBundle;
}

export function BrandKitPanel({ t }: BrandKitPanelProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const handleDownload = async (item: BrandAssetItem) => {
    try {
      const response = await fetch(item.src);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = item.downloadName;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
    } catch {
      // Fallback: no-op if fetch blocked
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          {t.brandKit.title}
        </h1>
        <p className="mt-1 text-sm text-slate-600">{t.brandKit.subtitle}</p>
      </div>

      <section className="bg-[#041824] border border-slate-800 rounded-xl overflow-hidden">
        {!failedImages.heroBanner ? (
          <img
            src={BRAND_ASSETS.banner}
            alt={t.brandKit.assets.banner.title}
            referrerPolicy="no-referrer"
            onError={() => markFailed('heroBanner')}
            className="w-full aspect-[21/9] object-cover"
          />
        ) : (
          <div className="w-full aspect-[21/9] flex items-center justify-center bg-gradient-to-br from-[#041824] to-[#0a2a3f] text-sky-200 font-bold text-3xl tracking-tight">
            SubStudio
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {BRAND_ASSET_LIST.map((item) => {
          const meta = t.brandKit.assets[item.key];
          const isFailed = Boolean(failedImages[item.key]);

          return (
            <article
              key={item.key}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="bg-[#041824] flex items-center justify-center p-4 h-56 overflow-hidden">
                {!isFailed ? (
                  <img
                    src={item.src}
                    alt={meta.title}
                    referrerPolicy="no-referrer"
                    onError={() => markFailed(item.key)}
                    className={`max-h-full max-w-full object-contain rounded-lg ${
                      item.key === 'logo' ? 'bg-white p-2' : ''
                    }`}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#041824] to-[#0e2d44] text-sky-200 rounded-lg">
                    <span className="text-sm font-semibold">{meta.title}</span>
                    <span className="text-xs text-sky-300/70 font-mono mt-1">
                      {item.ratioLabel}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="text-sm font-semibold text-slate-900">
                      {meta.title}
                    </h2>
                    <span className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
                      {item.ratioLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {meta.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <span className="text-xs font-mono text-slate-500 truncate">
                    {item.downloadName}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleDownload(item)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.brandKit.download}</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
