export interface RawTranscriptEntry {
  timestampLabel: string;
  startSec: number;
  text: string;
}

export interface SubtitleCue {
  id: string;
  index: number;
  sourceTimestamp: string;
  startMs: number;
  endMs: number;
  enText: string;
  esText: string;
  enEdited?: boolean;
  esEdited?: boolean;
}

export interface GenerationOptions {
  applyCorrections: boolean;
  smartSplit: boolean;
  maxCharsPerLine: number;
  maxCueDurationSec: number;
  offsetMs: number;
}

export type TargetPlatform = 'windows' | 'linux';

export const DEFAULT_FFMPEG_PATHS: Record<TargetPlatform, string> = {
  windows: 'C:\\Program Files\\ffmpeg\\bin\\ffmpeg.exe',
  linux: '/usr/bin/ffmpeg',
};

export interface PowerShellOptions {
  platform: TargetPlatform;
  ffmpegPath: string;
  inputVideo: string;
  enSrtName: string;
  esSrtName: string;
  enOutputVideo: string;
  esOutputVideo: string;
  workDir: string;
  embedMode: 'softsub' | 'hardsub';
  fontSize: number;
}

export interface CueDiagnostics {
  enCps: number;
  esCps: number;
  enMaxLine: number;
  esMaxLine: number;
  durationSec: number;
  warnings: string[];
}

const TIMESTAMP_ONLY_RE = /^(\d{1,2}:)?\d{1,2}:\d{2}$/;
const TRAILING_TIMESTAMP_RE = /\s+((\d{1,2}:)?\d{1,2}:\d{2})\s*$/;
const SPOKEN_DURATION_RE =
  /^(\d+\s+(hora|horas|minuto|minutos|segundo|segundos)(\s+y\s+|\s*,\s*|\s+)?)+$/i;

export function parseTimestampToSeconds(ts: string): number {
  const parts = ts.trim().split(':').map((p) => Number(p));
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  return 0;
}

export function formatSecondsShort(sec: number): string {
  const clamped = Math.max(0, Math.floor(sec));
  const h = Math.floor(clamped / 3600);
  const m = Math.floor((clamped % 3600) / 60);
  const s = clamped % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function formatSrtTime(ms: number): string {
  const clamped = Math.max(0, Math.round(ms));
  const hours = Math.floor(clamped / 3_600_000);
  const minutes = Math.floor((clamped % 3_600_000) / 60_000);
  const seconds = Math.floor((clamped % 60_000) / 1_000);
  const millis = clamped % 1_000;
  return (
    `${String(hours).padStart(2, '0')}:` +
    `${String(minutes).padStart(2, '0')}:` +
    `${String(seconds).padStart(2, '0')},` +
    `${String(millis).padStart(3, '0')}`
  );
}

export function parseSrtTimeToMs(value: string): number | null {
  const match = value.trim().match(/^(\d{2}):(\d{2}):(\d{2})[,.](\d{3})$/);
  if (!match) return null;
  const [, hh, mm, ss, ms] = match;
  return (
    Number(hh) * 3_600_000 +
    Number(mm) * 60_000 +
    Number(ss) * 1_000 +
    Number(ms)
  );
}

/**
 * Parses a YouTube copy-pasted transcript.
 * Handles Windows CRLF, blank lines, spoken duration lines ("2 minutos y 7 segundos",
 * even duplicated ones like "5 minutos y 5 minutos y 23 segundos"), and timestamps
 * accidentally glued to the end of a dialogue line ("...Súbete al coche. 2:07").
 */
export function parseYouTubeTranscript(raw: string): RawTranscriptEntry[] {
  const rawLines = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  const normalizedLines: string[] = [];

  for (const rawLine of rawLines) {
    const trimmed = rawLine.trim();
    if (!trimmed) continue;

    if (TIMESTAMP_ONLY_RE.test(trimmed)) {
      normalizedLines.push(trimmed);
      continue;
    }

    // Check if a timestamp was accidentally glued at the end of a translated line
    const trailing = trimmed.match(TRAILING_TIMESTAMP_RE);
    if (trailing) {
      const before = trimmed.slice(0, trailing.index).trim();
      const ts = trailing[1];
      if (before) normalizedLines.push(before);
      normalizedLines.push(ts);
      continue;
    }

    normalizedLines.push(trimmed);
  }

  const entries: RawTranscriptEntry[] = [];
  let currentTs: string | null = null;
  let currentLines: string[] = [];

  const flush = () => {
    if (currentTs !== null) {
      const text = currentLines.join(' ').replace(/\s+/g, ' ').trim();
      entries.push({
        timestampLabel: currentTs,
        startSec: parseTimestampToSeconds(currentTs),
        text,
      });
    }
  };

  for (const line of normalizedLines) {
    if (TIMESTAMP_ONLY_RE.test(line)) {
      flush();
      currentTs = line;
      currentLines = [];
      continue;
    }

    if (currentTs === null) continue;

    // Skip spoken YouTube accessibility duration lines immediately following timestamp
    if (currentLines.length === 0 && SPOKEN_DURATION_RE.test(line)) {
      continue;
    }

    currentLines.push(line);
  }
  flush();

  return entries;
}

/**
 * Wraps a text string into at most 2 balanced lines of up to maxCharsPerLine.
 */
export function wrapSubtitleLines(text: string, maxCharsPerLine: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxCharsPerLine) return clean;

  const words = clean.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxCharsPerLine) {
      current += ' ' + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);

  // If exactly 2 lines, try balancing them aesthetically
  if (lines.length === 2) {
    const target = Math.ceil(clean.length / 2);
    let bestSplit = -1;
    let bestDiff = Infinity;
    let runningLen = 0;

    for (let i = 0; i < words.length - 1; i++) {
      runningLen += (i > 0 ? 1 : 0) + words[i].length;
      const rightLen = clean.length - runningLen - 1;
      if (runningLen <= maxCharsPerLine && rightLen <= maxCharsPerLine) {
        const diff = Math.abs(runningLen - target);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestSplit = i;
        }
      }
    }

    if (bestSplit !== -1) {
      return (
        words.slice(0, bestSplit + 1).join(' ') +
        '\n' +
        words.slice(bestSplit + 1).join(' ')
      );
    }
  }

  return lines.join('\n');
}

/**
 * Splits a long text into N readable subtitle chunks (each <= 2 * maxCharsPerLine)
 * preferring sentence boundaries, commas, and natural pauses.
 */
function splitIntoChunks(text: string, targetChunkCount: number): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (targetChunkCount <= 1 || !clean) return [clean];

  const words = clean.split(' ');
  if (words.length <= targetChunkCount) return [clean];

  const totalLen = clean.length;
  const chunks: string[] = [];
  let wordIdx = 0;

  for (let c = 0; c < targetChunkCount; c++) {
    if (c === targetChunkCount - 1) {
      const rest = words.slice(wordIdx).join(' ').trim();
      if (rest) chunks.push(rest);
      break;
    }

    const remainingChunks = targetChunkCount - c;
    const remainingText = words.slice(wordIdx).join(' ');
    const idealLen = Math.round(remainingText.length / remainingChunks);

    let bestEnd = wordIdx;
    let bestScore = Infinity;
    let accLen = 0;

    for (let i = wordIdx; i < words.length - (remainingChunks - 1); i++) {
      accLen += (i > wordIdx ? 1 : 0) + words[i].length;
      const distance = Math.abs(accLen - idealLen);
      const word = words[i];

      // Reward splitting right after sentence punctuation or commas
      let bonus = 0;
      if (/[.!?…»"]$/.test(word)) {
        bonus = -Math.min(38, totalLen * 0.28);
      } else if (/[,;:—]$/.test(word)) {
        bonus = -12;
      }

      const score = distance + bonus;
      if (score < bestScore) {
        bestScore = score;
        bestEnd = i;
      }
    }

    const chunk = words.slice(wordIdx, bestEnd + 1).join(' ').trim();
    if (chunk) chunks.push(chunk);
    wordIdx = bestEnd + 1;
  }

  return chunks.length > 0 ? chunks : [clean];
}

export interface TextOverrideMap {
  [timestampLabel: string]: {
    en?: string;
    es?: string;
  };
}

/**
 * Generates synchronized bilingual SubtitleCue[] from EN and ES YouTube transcripts.
 */
export function buildBilingualCues(
  enEntries: RawTranscriptEntry[],
  esEntries: RawTranscriptEntry[],
  options: GenerationOptions,
  overrides: TextOverrideMap
): SubtitleCue[] {
  const esByTs = new Map<string, RawTranscriptEntry>();
  for (const e of esEntries) {
    esByTs.set(e.timestampLabel, e);
  }

  // Merge unique timestamps in chronological order
  const allTimestamps: Array<{ ts: string; startSec: number; en: string; es: string }> = [];
  const seen = new Set<string>();

  for (const en of enEntries) {
    seen.add(en.timestampLabel);
    const matchingEs = esByTs.get(en.timestampLabel);
    const ov = options.applyCorrections ? overrides[en.timestampLabel] : undefined;
    allTimestamps.push({
      ts: en.timestampLabel,
      startSec: en.startSec,
      en: ov?.en ?? en.text,
      es: ov?.es ?? matchingEs?.text ?? en.text,
    });
  }

  for (const es of esEntries) {
    if (!seen.has(es.timestampLabel)) {
      const ov = options.applyCorrections ? overrides[es.timestampLabel] : undefined;
      allTimestamps.push({
        ts: es.timestampLabel,
        startSec: es.startSec,
        en: ov?.en ?? '',
        es: ov?.es ?? es.text,
      });
    }
  }

  allTimestamps.sort((a, b) => a.startSec - b.startSec);

  const cues: SubtitleCue[] = [];
  const maxBlockChars = options.maxCharsPerLine * 2;
  const gapMs = 80;

  for (let i = 0; i < allTimestamps.length; i++) {
    const item = allTimestamps[i];
    const nextItem = allTimestamps[i + 1];

    const startMs = Math.max(0, item.startSec * 1000 + options.offsetMs);
    const longestLen = Math.max(item.en.length, item.es.length);
    const isShortSoundCue = /^\[[^\]]+\]$/.test(item.en.trim());

    // Compute natural end time capped by next cue and max duration
    const readingEstimateMs = isShortSoundCue
      ? 2600
      : Math.max(1800, Math.min(options.maxCueDurationSec * 1000, longestLen * 65 + 1100));

    let naturalEndMs: number;
    if (nextItem) {
      const nextStartMs = Math.max(0, nextItem.startSec * 1000 + options.offsetMs);
      const availableMs = Math.max(800, nextStartMs - startMs - gapMs);

      // If text is long and spans across a long segment, allow using available time up to 12s before splitting
      if (options.smartSplit && longestLen > maxBlockChars) {
        const chunkCount = Math.min(3, Math.ceil(longestLen / maxBlockChars));
        const multiLimitMs = Math.max(readingEstimateMs, chunkCount * options.maxCueDurationSec * 1000);
        naturalEndMs = startMs + Math.min(availableMs, multiLimitMs);
      } else {
        // For normal single cues, don't leave subtitle hanging through long silences
        naturalEndMs = startMs + Math.min(availableMs, Math.max(readingEstimateMs, 4200));
      }
    } else {
      naturalEndMs = startMs + Math.max(2500, readingEstimateMs);
    }

    if (naturalEndMs <= startMs + 400) {
      naturalEndMs = startMs + 900;
    }

    const totalWindowMs = naturalEndMs - startMs;

    if (options.smartSplit && longestLen > maxBlockChars && totalWindowMs >= 2200) {
      const chunkCount = Math.min(3, Math.ceil(longestLen / maxBlockChars));
      const enChunks = splitIntoChunks(item.en, chunkCount);
      const esChunks = splitIntoChunks(item.es, chunkCount);
      const actualCount = Math.max(enChunks.length, esChunks.length);

      // Weight each sub-cue duration by average character count
      const weights: number[] = [];
      let totalWeight = 0;
      for (let k = 0; k < actualCount; k++) {
        const w = Math.max(
          10,
          ((enChunks[k]?.length ?? 0) + (esChunks[k]?.length ?? 0)) / 2
        );
        weights.push(w);
        totalWeight += w;
      }

      let cursorMs = startMs;
      for (let k = 0; k < actualCount; k++) {
        const shareMs =
          k === actualCount - 1
            ? naturalEndMs - cursorMs
            : Math.round((weights[k] / totalWeight) * totalWindowMs);
        const subStart = cursorMs;
        const subEnd =
          k === actualCount - 1
            ? naturalEndMs
            : Math.max(subStart + 600, cursorMs + shareMs - 50);

        cues.push({
          id: `${item.ts}-${k}`,
          index: cues.length + 1,
          sourceTimestamp: item.ts,
          startMs: subStart,
          endMs: subEnd,
          enText: wrapSubtitleLines(enChunks[k] ?? '', options.maxCharsPerLine),
          esText: wrapSubtitleLines(esChunks[k] ?? '', options.maxCharsPerLine),
        });
        cursorMs = subEnd + 50;
      }
    } else {
      cues.push({
        id: `${item.ts}-0`,
        index: cues.length + 1,
        sourceTimestamp: item.ts,
        startMs,
        endMs: naturalEndMs,
        enText: wrapSubtitleLines(item.en, options.maxCharsPerLine),
        esText: wrapSubtitleLines(item.es, options.maxCharsPerLine),
      });
    }
  }

  return cues;
}

export function diagnoseCue(
  cue: SubtitleCue,
  maxCharsPerLine: number,
  labels?: {
    fastReading: string;
    moreThanTwoLines: string;
    longLine: (limit: number) => string;
    shortDuration: string;
  }
): CueDiagnostics {
  const durationSec = Math.max(0.1, (cue.endMs - cue.startMs) / 1000);
  const enFlat = cue.enText.replace(/\n/g, ' ').trim();
  const esFlat = cue.esText.replace(/\n/g, ' ').trim();
  const enCps = Number((enFlat.length / durationSec).toFixed(1));
  const esCps = Number((esFlat.length / durationSec).toFixed(1));

  const enLines = cue.enText.split('\n');
  const esLines = cue.esText.split('\n');
  const enMaxLine = Math.max(...enLines.map((l) => l.length), 0);
  const esMaxLine = Math.max(...esLines.map((l) => l.length), 0);

  const l = labels ?? {
    fastReading: 'Lectura rápida (>24 car./s)',
    moreThanTwoLines: 'Más de 2 líneas',
    longLine: (limit: number) => `Línea larga (>${limit} car.)`,
    shortDuration: 'Duración muy corta (<0.9 s)',
  };

  const warnings: string[] = [];
  if (enCps > 24 || esCps > 24) {
    warnings.push(l.fastReading);
  }
  if (enLines.length > 2 || esLines.length > 2) {
    warnings.push(l.moreThanTwoLines);
  }
  if (enMaxLine > maxCharsPerLine + 4 || esMaxLine > maxCharsPerLine + 4) {
    warnings.push(l.longLine(maxCharsPerLine + 4));
  }
  if (durationSec < 0.9) {
    warnings.push(l.shortDuration);
  }

  return { enCps, esCps, enMaxLine, esMaxLine, durationSec, warnings };
}

export function serializeToSrt(cues: SubtitleCue[], lang: 'en' | 'es'): string {
  const blocks: string[] = [];
  let counter = 1;

  for (const cue of cues) {
    const text = (lang === 'en' ? cue.enText : cue.esText).trim();
    if (!text) continue;
    blocks.push(
      `${counter}\r\n${formatSrtTime(cue.startMs)} --> ${formatSrtTime(cue.endMs)}\r\n${text.replace(/\r?\n/g, '\r\n')}`
    );
    counter++;
  }

  return blocks.join('\r\n\r\n') + '\r\n';
}

export function generatePowerShellScript(
  opts: PowerShellOptions,
  locale: 'es-ES' | 'en-GB' = 'es-ES'
): string {
  const isLinux = opts.platform === 'linux';
  const eol = isLinux ? '\n' : '\r\n';
  const ffmpeg = opts.ffmpegPath.trim() || DEFAULT_FFMPEG_PATHS[opts.platform];
  const input = opts.inputVideo.trim() || '38.03.mp4';
  const enSrt = opts.enSrtName.trim() || '38.03.en.srt';
  const esSrt = opts.esSrtName.trim() || '38.03.es-ES.srt';
  const enOut = opts.enOutputVideo.trim() || '38.03.en.mp4';
  const esOut = opts.esOutputVideo.trim() || '38.03.es-ES.mp4';

  const isEn = locale === 'en-GB';
  const lines: string[] = [];

  if (isLinux) {
    lines.push('#!/usr/bin/env pwsh');
    lines.push('');
  }

  if (opts.workDir.trim()) {
    lines.push(`Set-Location -LiteralPath "${opts.workDir.trim()}"`);
    lines.push('');
  } else {
    lines.push(
      isEn
        ? `# Run this script from the folder containing ${input} and both .srt files`
        : `# Ejecuta este script desde la carpeta donde estan ${input} y los archivos .srt`
    );
    lines.push('');
  }

  lines.push(`$ffmpeg = "${ffmpeg}"`);
  lines.push(`$video  = "${input}"`);
  lines.push('');

  if (opts.embedMode === 'softsub') {
    const c1 = isEn
      ? '# 1) Generate MP4 with embedded English softsub track (no re-encoding)'
      : '# 1) Generar MP4 con subtitulos en ingles incrustados como pista seleccionable (sin recodificar)';
    const c2 = isEn
      ? '# 2) Generate MP4 with embedded Spanish (Spain) softsub track (no re-encoding)'
      : '# 2) Generar MP4 con subtitulos en espanol de Espana incrustados como pista seleccionable (sin recodificar)';

    lines.push(
      c1,
      `& $ffmpeg -y -i $video -sub_charenc UTF-8 -i "${enSrt}" \``,
      '  -map 0:v -map 0:a? -map 1:0 `',
      '  -c:v copy -c:a copy -c:s mov_text `',
      '  -metadata:s:s:0 language=eng -metadata:s:s:0 title="English" `',
      '  -disposition:s:0 default `',
      `  "${enOut}"`,
      '',
      c2,
      `& $ffmpeg -y -i $video -sub_charenc UTF-8 -i "${esSrt}" \``,
      '  -map 0:v -map 0:a? -map 1:0 `',
      '  -c:v copy -c:a copy -c:s mov_text `',
      '  -metadata:s:s:0 language=spa -metadata:s:s:0 title="Espanol (Espana)" `',
      '  -disposition:s:0 default `',
      `  "${esOut}"`
    );
  } else {
    const fontName = isLinux ? 'DejaVu Sans' : 'Arial';
    const style = `FontName=${fontName},FontSize=${opts.fontSize},PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BorderStyle=1,Outline=1.5,Shadow=0.5,MarginV=24`;
    const c1 = isEn
      ? '# 1) Generate MP4 with burned-in English subtitles (always visible)'
      : '# 1) Generar MP4 con subtitulos en ingles quemados en la imagen (siempre visibles)';
    const c2 = isEn
      ? '# 2) Generate MP4 with burned-in Spanish (Spain) subtitles (always visible)'
      : '# 2) Generar MP4 con subtitulos en espanol de Espana quemados en la imagen (siempre visibles)';

    lines.push(
      c1,
      '& $ffmpeg -y -i $video `',
      `  -vf "subtitles='${enSrt}':charenc=UTF-8:force_style='${style}'" \``,
      '  -c:v libx264 -crf 18 -preset medium -c:a copy `',
      '  -metadata language=eng `',
      `  "${enOut}"`,
      '',
      c2,
      '& $ffmpeg -y -i $video `',
      `  -vf "subtitles='${esSrt}':charenc=UTF-8:force_style='${style}'" \``,
      '  -c:v libx264 -crf 18 -preset medium -c:a copy `',
      '  -metadata language=spa `',
      `  "${esOut}"`
    );
  }

  return lines.join(eol) + eol;
}
