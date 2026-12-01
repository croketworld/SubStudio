import { useMemo, useState } from 'react';
import { Check, Copy, Download, Terminal } from 'lucide-react';
import {
  generatePowerShellScript,
  type PowerShellOptions,
} from '../utils/srtEngine';

interface PowerShellPanelProps {
  options: PowerShellOptions;
  onChange: (next: PowerShellOptions) => void;
  onDownloadPs1: () => void;
}

export function PowerShellPanel({
  options,
  onChange,
  onDownloadPs1,
}: PowerShellPanelProps) {
  const [copied, setCopied] = useState(false);

  const script = useMemo(() => generatePowerShellScript(options), [options]);

  const update = <K extends keyof PowerShellOptions>(
    key: K,
    value: PowerShellOptions[K]
  ) => {
    onChange({ ...options, [key]: value });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(script);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Comando PowerShell para FFmpeg
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Genera dos archivos MP4 a partir de <span className="font-mono text-slate-800">{options.inputVideo}</span>, cada uno con su idioma y su archivo <span className="font-mono text-slate-800">.srt</span> incrustado.
          </p>
        </div>

        <div
          role="group"
          aria-label="Modo de incrustación de subtítulos"
          className="inline-flex items-center p-1 bg-slate-100 rounded-lg self-start"
        >
          <button
            type="button"
            onClick={() => update('embedMode', 'softsub')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              options.embedMode === 'softsub'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Pista incrustada (rápido)
          </button>
          <button
            type="button"
            onClick={() => update('embedMode', 'hardsub')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              options.embedMode === 'hardsub'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Quemados en vídeo (hardsub)
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label htmlFor="ffmpeg-path" className="text-xs font-medium text-slate-700 block">
              Ruta de ffmpeg.exe
            </label>
            <input
              id="ffmpeg-path"
              type="text"
              value={options.ffmpegPath}
              onChange={(e) => update('ffmpegPath', e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="work-dir" className="text-xs font-medium text-slate-700 block">
              Carpeta de trabajo (opcional, ej. C:\Videos\38x03)
            </label>
            <input
              id="work-dir"
              type="text"
              value={options.workDir}
              placeholder="Déjalo vacío si ya estás en la carpeta del vídeo"
              onChange={(e) => update('workDir', e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="input-video" className="text-xs font-medium text-slate-700 block">
              Vídeo original
            </label>
            <input
              id="input-video"
              type="text"
              value={options.inputVideo}
              onChange={(e) => update('inputVideo', e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
            />
          </div>

          {options.embedMode === 'hardsub' ? (
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="font-size" className="font-medium text-slate-700">
                  Tamaño de fuente quemada
                </label>
                <span className="font-mono tabular-nums text-slate-900">
                  {options.fontSize} px
                </span>
              </div>
              <input
                id="font-size"
                type="range"
                min={16}
                max={32}
                step={1}
                value={options.fontSize}
                onChange={(e) => update('fontSize', Number(e.target.value))}
                className="w-full mt-2 accent-blue-600"
              />
            </div>
          ) : (
            <div className="space-y-1">
              <span className="text-xs font-medium text-slate-700 block">
                Comportamiento del modo elegido
              </span>
              <p className="text-xs text-slate-600 pt-1.5 leading-relaxed">
                Copia vídeo y audio sin recodificar (<span className="font-mono">-c:v copy -c:a copy</span>) e incrusta el SRT como pista <span className="font-mono">mov_text</span> activada por defecto (<span className="font-mono">eng</span> / <span className="font-mono">spa</span>). Tarda solo unos segundos.
              </p>
            </div>
          )}

          <div className="space-y-1">
            <label htmlFor="en-out" className="text-xs font-medium text-slate-700 block">
              MP4 de salida (Inglés)
            </label>
            <input
              id="en-out"
              type="text"
              value={options.enOutputVideo}
              onChange={(e) => update('enOutputVideo', e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="es-out" className="text-xs font-medium text-slate-700 block">
              MP4 de salida (Español de España)
            </label>
            <input
              id="es-out"
              type="text"
              value={options.esOutputVideo}
              onChange={(e) => update('esOutputVideo', e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
            />
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
            <Terminal className="w-4 h-4 text-slate-400" aria-hidden="true" />
            <span>
              PowerShell ·{' '}
              {options.embedMode === 'softsub'
                ? 'Pista mov_text (sin recodificar)'
                : 'Filtro subtitles (quemado H.264)'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-100 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copiar comando</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onDownloadPs1}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Descargar .ps1</span>
            </button>
          </div>
        </div>

        <pre className="p-5 text-xs sm:text-sm font-mono leading-relaxed text-slate-100 overflow-x-auto">
          {script}
        </pre>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2 text-sm text-slate-700">
        <h2 className="font-semibold text-slate-900">Cómo ejecutarlo en Windows</h2>
        <ol className="list-decimal list-inside space-y-1.5 text-slate-600">
          <li>
            Descarga <span className="font-mono text-slate-800">{options.enSrtName}</span> y{' '}
            <span className="font-mono text-slate-800">{options.esSrtName}</span> en la misma carpeta donde tienes{' '}
            <span className="font-mono text-slate-800">{options.inputVideo}</span>.
          </li>
          <li>
            Abre PowerShell en esa carpeta (clic derecho en la carpeta mientras mantienes <kbd className="px-1.5 py-0.5 text-xs bg-slate-100 border border-slate-200 rounded">Shift</kbd> → «Abrir en Terminal»).
          </li>
          <li>
            Pega el bloque completo y pulsa Intro. Si prefieres usar el modo <strong>Pista incrustada</strong>, el vídeo no pierde calidad y termina en segundos; si lo vas a ver en una TV que no lee pistas <span className="font-mono">mov_text</span>, cambia a <strong>Quemados en vídeo</strong>.
          </li>
        </ol>
      </div>
    </div>
  );
}
