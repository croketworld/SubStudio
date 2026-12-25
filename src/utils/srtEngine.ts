export interface RawTranscriptEntry {
  timestampLabel: string;
  startSec: number;
  /** Only set for entries read from an SRT file, whose timing is kept as is. */
  endSec?: number;
  text: string;
}

export interface SubtitleCue {
  id: string;
  /** Transcript entry this subtitle comes from. A long entry gives several subtitles. */
  entryId: string;
  index: number;
  sourceTimestamp: string;
  startMs: number;
  endMs: number;
  enText: string;
  esText: string;
  edited?: boolean;
}

/** Subtitles of one entry edited by hand. They keep their shape if the options change later. */
export interface EditedEntry {
  offsetMs: number;
  original: SubtitleCue[];
  cues: SubtitleCue[];
}

export type EditedEntries = Record<string, EditedEntry>;
export type CuePatch = Partial<Pick<SubtitleCue, 'startMs' | 'endMs' | 'enText' | 'esText'>>;
export type SubtitleLanguage = 'en' | 'es';

export interface GenerationOptions {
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
  /** Languages that have subtitles. The script only creates these videos. */
  languages?: SubtitleLanguage[];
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
const LEADING_TIMESTAMP_RE = /^((?:\d{1,2}:)?\d{1,2}:\d{2})\s+(\S.*)$/;
const SPOKEN_DURATION_RE =
  /^(\d+\s+(horas?|minutos?|segundos?|hours?|minutes?|seconds?)(\s+(y|and)\s+|\s*,\s*(and\s+)?|\s+)?)+$/i;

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
  const match = value.trim().match(/^(\d{1,2}):([0-5]\d):([0-5]\d)(?:[,.](\d{1,3}))?$/);
  if (!match) return null;
  const [, hh, mm, ss] = match;
  const ms = (match[4] ?? '0').padEnd(3, '0');
  return (
    Number(hh) * 3_600_000 +
    Number(mm) * 60_000 +
    Number(ss) * 1_000 +
    Number(ms)
  );
}

/**
 * A time at the end of a line is a glued YouTube mark only if text follows it and it fits
 * between the previous and the next mark. Otherwise it is speech ("the train leaves at 10:30").
 */
function isGluedMark(ts: string, lines: string[], index: number, lastMarkSec: number): boolean {
  const next = lines[index + 1];
  if (next === undefined || TIMESTAMP_ONLY_RE.test(next)) return false;

  const sec = parseTimestampToSeconds(ts);
  const nextMark = lines.slice(index + 1).find((line) => TIMESTAMP_ONLY_RE.test(line));
  return sec > lastMarkSec && (nextMark === undefined || sec < parseTimestampToSeconds(nextMark));
}

const SRT_TIMING_RE =
  /^(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})/;

/** Parses an SRT file. Returns an empty list if the text has no SRT timing lines. */
export function parseSrt(raw: string): RawTranscriptEntry[] {
  const lines = raw.replace(/^\uFEFF/, '').split(/\r?\n/).map((line) => line.trim());
  const timings = lines.flatMap((line, index) => {
    const match = line.match(SRT_TIMING_RE);
    return match ? [{ index, parts: match.slice(1) }] : [];
  });
  const toSec = ([h, m, s, ms]: string[]) =>
    Number(h) * 3600 + Number(m) * 60 + Number(s) + Number(ms.padEnd(3, '0')) / 1000;

  return timings.map(({ index, parts }, i) => {
    const nextTiming = timings[i + 1]?.index;
    const textLines = lines.slice(index + 1, nextTiming);
    // The last line before the next timing is the number of the next subtitle.
    if (nextTiming !== undefined && /^\d+$/.test(textLines.at(-1) ?? '')) textLines.pop();
    const startSec = toSec(parts.slice(0, 4));
    return {
      timestampLabel: formatSrtTime(startSec * 1000),
      startSec,
      endSec: toSec(parts.slice(4)),
      text: textLines.filter(Boolean).join('\n'),
    };
  });
}

/** Reads either an SRT file or a YouTube transcript. */
export function parseSubtitleSource(raw: string): RawTranscriptEntry[] {
  const srt = parseSrt(raw);
  return srt.length > 0 ? srt : parseYouTubeTranscript(raw);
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

  let sourceLines = rawLines.map((line) => line.replace(/^\uFEFF/, '').trim()).filter(Boolean);
  // Some tools copy "0:04 Hello" on a single line.
  if (!sourceLines.some((line) => TIMESTAMP_ONLY_RE.test(line))) {
    sourceLines = sourceLines.flatMap((line) => line.match(LEADING_TIMESTAMP_RE)?.slice(1) ?? [line]);
  }
  let lastMarkSec = -1;

  for (const [index, trimmed] of sourceLines.entries()) {
    if (TIMESTAMP_ONLY_RE.test(trimmed)) {
      normalizedLines.push(trimmed);
      lastMarkSec = parseTimestampToSeconds(trimmed);
      continue;
    }

    // Check if a timestamp was accidentally glued at the end of a translated line
    const trailing = trimmed.match(TRAILING_TIMESTAMP_RE);
    if (trailing && isGluedMark(trailing[1], sourceLines, index, lastMarkSec)) {
      lastMarkSec = parseTimestampToSeconds(trailing[1]);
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

/**
 * Generates synchronized bilingual SubtitleCue[] from EN and ES YouTube transcripts.
 */
export function buildBilingualCues(
  enEntries: RawTranscriptEntry[],
  esEntries: RawTranscriptEntry[],
  options: GenerationOptions
): SubtitleCue[] {
  // Several entries can share a timestamp, so each one is paired only once.
  const esByTs = new Map<string, RawTranscriptEntry[]>();
  for (const e of esEntries) {
    esByTs.set(e.timestampLabel, [...(esByTs.get(e.timestampLabel) ?? []), e]);
  }

  // Merge timestamps in chronological order. Text missing in one language stays empty.
  const allTimestamps: Array<{ ts: string; startSec: number; endSec?: number; en: string; es: string }> = [];

  for (const en of enEntries) {
    allTimestamps.push({
      ts: en.timestampLabel,
      startSec: en.startSec,
      endSec: en.endSec,
      en: en.text,
      es: esByTs.get(en.timestampLabel)?.shift()?.text ?? '',
    });
  }

  for (const es of [...esByTs.values()].flat()) {
    allTimestamps.push({
      ts: es.timestampLabel,
      startSec: es.startSec,
      endSec: es.endSec,
      en: '',
      es: es.text,
    });
  }

  allTimestamps.sort((a, b) => a.startSec - b.startSec);

  const cues: SubtitleCue[] = [];
  const maxBlockChars = options.maxCharsPerLine * 2;
  const gapMs = 80;

  for (let i = 0; i < allTimestamps.length; i++) {
    const item = allTimestamps[i];
    const nextItem = allTimestamps[i + 1];

    const startMs = Math.round(item.startSec * 1000);
    const entryId = `${item.ts}-${i}`;
    const longestLen = Math.max(item.en.length, item.es.length);
    if (longestLen === 0) continue;

    if (item.endSec !== undefined) {
      cues.push({
        id: `${entryId}-0`,
        entryId,
        index: cues.length + 1,
        sourceTimestamp: item.ts,
        startMs,
        endMs: Math.max(startMs, Math.round(item.endSec * 1000)),
        enText: item.en,
        esText: item.es,
      });
      continue;
    }

    const isShortSoundCue = /^\[[^\]]+\]$/.test((item.en || item.es).trim());
    const needsSplit =
      options.smartSplit &&
      [item.en, item.es].some(
        (text) => wrapSubtitleLines(text, options.maxCharsPerLine).split('\n').length > 2
      );

    // Compute natural end time capped by next cue and max duration
    const readingEstimateMs = isShortSoundCue
      ? 2600
      : Math.max(1800, Math.min(options.maxCueDurationSec * 1000, longestLen * 65 + 1100));

    let naturalEndMs: number;
    if (nextItem) {
      const nextStartMs = nextItem.startSec * 1000;
      const availableMs = Math.max(800, nextStartMs - startMs - gapMs);

      // If text is long and spans across a long segment, use the available time of all its parts
      if (needsSplit) {
        const chunkCount = Math.ceil(longestLen / maxBlockChars);
        const multiLimitMs = Math.max(readingEstimateMs, chunkCount * options.maxCueDurationSec * 1000);
        naturalEndMs = startMs + Math.min(availableMs, multiLimitMs);
      } else {
        // For normal single cues, don't leave subtitle hanging through long silences
        naturalEndMs = startMs + Math.min(availableMs, Math.max(readingEstimateMs, 4200));
      }
    } else {
      naturalEndMs =
        startMs + Math.max(2500, needsSplit ? longestLen * 65 + 1100 : readingEstimateMs);
    }

    if (naturalEndMs <= startMs + 400) {
      naturalEndMs = startMs + 900;
    }

    const totalWindowMs = naturalEndMs - startMs;

    // Each part needs at least one second on screen.
    const maxChunks = Math.floor(totalWindowMs / 1000);
    if (needsSplit && maxChunks >= 2) {
      const split = (count: number) => ({
        enChunks: splitIntoChunks(item.en, count),
        esChunks: splitIntoChunks(item.es, count),
      });
      const fits = (chunks: string[]) =>
        chunks.every((c) => wrapSubtitleLines(c, options.maxCharsPerLine).split('\n').length <= 2);

      let count = Math.min(maxChunks, Math.max(2, Math.ceil(longestLen / maxBlockChars)));
      let { enChunks, esChunks } = split(count);
      while (count < maxChunks && !(fits(enChunks) && fits(esChunks))) {
        count++;
        ({ enChunks, esChunks } = split(count));
      }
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

      const minMs = Math.min(900, totalWindowMs / actualCount);
      const sharedMs = totalWindowMs - minMs * actualCount;
      let cursorMs = startMs;
      for (let k = 0; k < actualCount; k++) {
        const isLastPart = k === actualCount - 1;
        const subStart = cursorMs;
        const nextStart = isLastPart
          ? naturalEndMs
          : Math.round(cursorMs + minMs + (weights[k] / totalWeight) * sharedMs);
        const subEnd = isLastPart ? naturalEndMs : nextStart - 50;

        cues.push({
          id: `${entryId}-${k}`,
          entryId,
          index: cues.length + 1,
          sourceTimestamp: item.ts,
          startMs: subStart,
          endMs: subEnd,
          enText: wrapSubtitleLines(enChunks[k] ?? '', options.maxCharsPerLine),
          esText: wrapSubtitleLines(esChunks[k] ?? '', options.maxCharsPerLine),
        });
        cursorMs = nextStart;
      }
    } else {
      cues.push({
        id: `${entryId}-0`,
        entryId,
        index: cues.length + 1,
        sourceTimestamp: item.ts,
        startMs,
        endMs: naturalEndMs,
        enText: wrapSubtitleLines(item.en, options.maxCharsPerLine),
        esText: wrapSubtitleLines(item.es, options.maxCharsPerLine),
      });
    }
  }

  return shiftCues(cues, options.offsetMs);
}

/** Moves every subtitle. Those that would end before the video starts are left out. */
function shiftCues(cues: SubtitleCue[], deltaMs: number): SubtitleCue[] {
  return cues
    .map((cue) => ({
      ...cue,
      startMs: Math.max(0, cue.startMs + deltaMs),
      endMs: cue.endMs + deltaMs,
    }))
    .filter((cue) => cue.endMs > cue.startMs)
    .map((cue, i) => ({ ...cue, index: i + 1 }));
}

/** Puts the entries edited by hand in place of the generated ones. */
export function applyEdits(
  base: SubtitleCue[],
  edits: EditedEntries,
  offsetMs: number
): SubtitleCue[] {
  const placed = new Set<string>();
  const merged = base.flatMap((cue) => {
    const edit = edits[cue.entryId];
    if (!edit) return [cue];
    if (placed.has(cue.entryId)) return [];
    placed.add(cue.entryId);
    return shiftCues(edit.cues, offsetMs - edit.offsetMs);
  });
  return merged
    .sort((a, b) => a.startMs - b.startMs)
    .map((cue, i) => ({ ...cue, index: i + 1 }));
}

/** Records a manual change to one subtitle. Undoing the change by hand removes the record. */
export function editCue(
  edits: EditedEntries,
  current: SubtitleCue[],
  id: string,
  patch: CuePatch,
  offsetMs: number
): EditedEntries {
  const target = current.find((cue) => cue.id === id);
  if (!target) return edits;

  const siblings = current.filter((cue) => cue.entryId === target.entryId);
  const previous = edits[target.entryId];
  const original = previous
    ? shiftCues(previous.original, offsetMs - previous.offsetMs)
    : siblings;

  const cues = siblings.map((cue) => {
    const next = cue.id === id ? { ...cue, ...patch } : cue;
    const source = original.find((o) => o.id === next.id);
    const edited =
      !source ||
      (['startMs', 'endMs', 'enText', 'esText'] as const).some((key) => source[key] !== next[key]);
    return { ...next, edited };
  });

  const result = { ...edits };
  if (cues.some((cue) => cue.edited)) result[target.entryId] = { offsetMs, original, cues };
  else delete result[target.entryId];
  return result;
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
    // A blank line would end the subtitle early.
    const text = (lang === 'en' ? cue.enText : cue.esText)
      .replace(/\r/g, '')
      .replace(/\n\s*\n/g, '\n')
      .trim();
    if (!text) continue;
    blocks.push(
      `${counter}\r\n${formatSrtTime(cue.startMs)} --> ${formatSrtTime(cue.endMs)}\r\n${text.replace(/\n/g, '\r\n')}`
    );
    counter++;
  }

  return blocks.length > 0 ? blocks.join('\r\n\r\n') + '\r\n' : '';
}

/** Reads a text file. Old subtitle files are often Windows-1252 instead of UTF-8. */
export function decodeText(bytes: Uint8Array): string {
  if (bytes[0] === 0xff && bytes[1] === 0xfe) return new TextDecoder('utf-16le').decode(bytes);
  if (bytes[0] === 0xfe && bytes[1] === 0xff) return new TextDecoder('utf-16be').decode(bytes);
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    return new TextDecoder('windows-1252').decode(bytes);
  }
}

/** "My video.es-ES.srt" → "My video" */
export function getFileStem(filename: string): string {
  return filename
    .replace(/\.(srt|txt|mp4|mkv|mov|webm|avi|m4v|ts|wmv)$/i, '')
    .replace(/[._-](en|es)([_-][a-z]{2})?$/i, '')
    .trim();
}

/** Names of the files of a project, all based on the same name. */
export function getProjectFiles(stem: string, inputVideo = `${stem}.mp4`) {
  const output = (suffix: string) => {
    const name = `${stem}.${suffix}.mp4`;
    // FFmpeg cannot write over the video it is reading.
    return name.toLowerCase() === inputVideo.toLowerCase() ? `${stem}.${suffix}.sub.mp4` : name;
  };
  return {
    inputVideo,
    enSrtName: `${stem}.en.srt`,
    esSrtName: `${stem}.es-ES.srt`,
    enOutputVideo: output('en'),
    esOutputVideo: output('es-ES'),
  };
}

/** Removes the characters that Windows does not allow in file names. */
export function sanitizeFileStem(name: string): string {
  return name.replace(/[<>:"/\\|?*\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().replace(/\.+$/, '');
}

/** PowerShell text that is never expanded: $, ` and quotes in a name are kept as they are. */
function psQuote(value: string): string {
  return `'${value.replace(/[\r\n]+/g, ' ').replace(/['‘’‚‛]/g, '$&$&')}'`;
}

export function generatePowerShellScript(
  opts: PowerShellOptions,
  locale: 'es-ES' | 'en-GB' = 'es-ES'
): string {
  const isLinux = opts.platform === 'linux';
  const eol = isLinux ? '\n' : '\r\n';
  const tr = (es: string, en: string) => (locale === 'en-GB' ? en : es);
  const isSoft = opts.embedMode === 'softsub';
  const workDir = opts.workDir.trim();
  const languages = opts.languages?.length ? opts.languages : (['en', 'es'] as const);

  const jobs = [
    {
      lang: 'en' as const,
      comment: isSoft
        ? tr('Vídeo con pista de subtítulos en inglés', 'Video with an English subtitle track')
        : tr('Vídeo con subtítulos en inglés quemados', 'Video with burned-in English subtitles'),
      srt: opts.enSrtName.trim() || 'ejemplo.en.srt',
      out: opts.enOutputVideo.trim() || 'ejemplo.en.mp4',
      code: 'eng',
      title: 'English',
    },
    {
      lang: 'es' as const,
      comment: isSoft
        ? tr('Vídeo con pista de subtítulos en español de España', 'Video with a Spanish (Spain) subtitle track')
        : tr('Vídeo con subtítulos en español de España quemados', 'Video with burned-in Spanish (Spain) subtitles'),
      srt: opts.esSrtName.trim() || 'ejemplo.es-ES.srt',
      out: opts.esOutputVideo.trim() || 'ejemplo.es-ES.mp4',
      code: 'spa',
      title: 'Español (España)',
    },
  ].filter((job) => languages.includes(job.lang));

  const lines = [
    ...(isLinux ? ['#!/usr/bin/env pwsh'] : []),
    tr(
      '# Creado con SubStudio. No modifica el vídeo original.',
      '# Created with SubStudio. It does not change the original video.'
    ),
    '',
    `$ffmpeg = ${psQuote(opts.ffmpegPath.trim() || DEFAULT_FFMPEG_PATHS[opts.platform])}`,
    `$video  = ${psQuote(opts.inputVideo.trim() || 'ejemplo.mp4')}`,
    workDir
      ? `$folder = ${psQuote(workDir)}`
      : `$folder = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).ProviderPath }`,
    '',
    'function Invoke-FFmpeg([string[]]$Options, [string]$Output) {',
    '  & $ffmpeg -hide_banner -loglevel warning -stats -nostdin -y @Options $Output',
    '  if ($LASTEXITCODE -ne 0) {',
    `    throw "${tr('FFmpeg ha fallado al crear', 'FFmpeg failed to create')}: $Output"`,
    '  }',
    `  Write-Host "${tr('Listo', 'Done')}: $Output"`,
    '}',
    '',
    'if (-not (Get-Command $ffmpeg -ErrorAction SilentlyContinue)) {',
    '  $found = Get-Command ffmpeg -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1',
    `  if (-not $found) { throw '${tr('No se encuentra FFmpeg. Instálalo o corrige la ruta de $ffmpeg.', 'FFmpeg was not found. Install it or correct the $ffmpeg path.')}' }`,
    '  $ffmpeg = $found.Source',
    '}',
    '',
    'Push-Location -LiteralPath $folder -ErrorAction Stop',
    'try {',
    `  foreach ($file in $video, ${jobs.map((job) => psQuote(job.srt)).join(', ')}) {`,
    `    if (-not (Test-Path -LiteralPath $file)) { throw "${tr('Falta este archivo', 'This file is missing')}: $file ($folder)" }`,
    '  }',
  ];

  for (const [i, job] of jobs.entries()) {
    lines.push('', `  # ${i + 1}) ${job.comment}`);
    if (isSoft) {
      lines.push(
        '  Invoke-FFmpeg @(',
        `    '-i', $video, '-sub_charenc', 'UTF-8', '-i', ${psQuote(job.srt)},`,
        "    '-map', '0:v:0', '-map', '0:a?', '-map', '1:0',",
        "    '-c:v', 'copy', '-c:a', 'copy', '-c:s', 'mov_text',",
        `    '-metadata:s:s:0', 'language=${job.code}', '-metadata:s:s:0', 'title=${job.title}',`,
        "    '-disposition:s:0', 'default'",
        `  ) ${psQuote(job.out)}`
      );
    } else {
      const style = `FontName=${isLinux ? 'DejaVu Sans' : 'Arial'},FontSize=${opts.fontSize},PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BorderStyle=1,Outline=1.5,Shadow=0.5,MarginV=24`;
      lines.push(
        `  Copy-Item -LiteralPath ${psQuote(job.srt)} -Destination $temporary`,
        '  Invoke-FFmpeg @(',
        "    '-i', $video, '-map', '0:v:0', '-map', '0:a?',",
        `    '-vf', "subtitles=\${temporary}:charenc=UTF-8:force_style='${style}',scale=trunc(iw/2)*2:trunc(ih/2)*2",`,
        "    '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'copy'",
        `  ) ${psQuote(job.out)}`
      );
    }
  }

  lines.push('} finally {');
  if (!isSoft) {
    lines.push('  Remove-Item -LiteralPath $temporary -ErrorAction SilentlyContinue');
    // A plain name: FFmpeg filters read quotes, colons and brackets in a path as syntax.
    lines.splice(
      lines.indexOf('Push-Location -LiteralPath $folder -ErrorAction Stop'),
      0,
      tr(
        '# Copia temporal del .srt con un nombre que el filtro de FFmpeg siempre acepta',
        '# Temporary copy of the .srt with a name that the FFmpeg filter always accepts'
      ),
      "$temporary = 'substudio-' + [guid]::NewGuid().ToString('N') + '.srt'",
      ''
    );
  }
  lines.push('  Pop-Location', '}');

  return lines.join(eol) + eol;
}

/** Windows PowerShell 5.1 only reads accents in a script that starts with a BOM. */
export function getScriptFileContent(script: string, platform: TargetPlatform): string {
  return platform === 'windows' ? `\uFEFF${script}` : script;
}