import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import {
  applyEdits,
  buildBilingualCues,
  decodeText,
  editCue,
  generatePowerShellScript,
  getProjectFiles,
  getScriptFileContent,
  parseSrtTimeToMs,
  parseSrt,
  parseSubtitleSource,
  parseYouTubeTranscript,
  serializeToSrt,
  type PowerShellOptions,
} from '../src/utils/srtEngine';
import { parseSavedProject, type SavedProject } from '../src/utils/projectStorage';

const options = { smartSplit: true, maxCharsPerLine: 42, maxCueDurationSec: 6.5, offsetMs: 0 };
const texts = (raw: string) => parseYouTubeTranscript(raw).map((e) => `${e.timestampLabel} ${e.text}`);

test('una hora dicha al final de una frase no es una marca', () => {
  assert.deepEqual(texts('0:04\nEl tren sale a las 10:30\n0:09\nAdiós'), [
    '0:04 El tren sale a las 10:30',
    '0:09 Adiós',
  ]);
  assert.deepEqual(texts('0:04\nSale a las 10:30\ny llega tarde\n0:09\nAdiós'), [
    '0:04 Sale a las 10:30 y llega tarde',
    '0:09 Adiós',
  ]);
  assert.deepEqual(texts('0:04\nNos vemos a las 10:30'), ['0:04 Nos vemos a las 10:30']);
});

test('una marca pegada al final de una frase se separa', () => {
  assert.deepEqual(texts('2:01\nSúbete al coche. 2:07\n2 minutos y 7 segundos\nVamos.\n2:12\nYa.'), [
    '2:01 Súbete al coche.',
    '2:07 Vamos.',
    '2:12 Ya.',
  ]);
});

test('un SRT exportado se vuelve a importar sin cambios', () => {
  const read = (lang: string) => fs.readFileSync(`src/samples/ejemplo.${lang}.txt`, 'utf8');
  const cues = buildBilingualCues(parseSubtitleSource(read('en')), parseSubtitleSource(read('es')), options);
  const en = serializeToSrt(cues, 'en');
  const es = serializeToSrt(cues, 'es');
  assert.ok(cues.length >= 12);

  const again = buildBilingualCues(parseSubtitleSource(en), parseSubtitleSource(es), options);
  assert.equal(serializeToSrt(again, 'en'), en);
  assert.equal(serializeToSrt(again, 'es'), es);
});

test('lee SRT con BOM, varias líneas, números como texto y la hora con punto', () => {
  const srt = '\uFEFF1\n00:00:01.500 --> 00:00:03,000\nHola\n¿qué tal?\n\n2\n00:00:04,000 --> 00:00:05,000\n42\n';
  assert.deepEqual(
    parseSrt(srt).map(({ startSec, endSec, text }) => ({ startSec, endSec, text })),
    [
      { startSec: 1.5, endSec: 3, text: 'Hola\n¿qué tal?' },
      { startSec: 4, endSec: 5, text: '42' },
    ]
  );
});

test('si falta un subtítulo en el SRT español no se rellena con inglés', () => {
  const block = (n: number, s: number, text: string) => `${n}\n00:00:0${s},000 --> 00:00:0${s + 1},000\n${text}\n\n`;
  const cues = buildBilingualCues(parseSrt(block(1, 1, 'One') + block(2, 3, 'Two')), parseSrt(block(1, 1, 'Uno')), options);
  assert.deepEqual(cues.map((c) => c.esText), ['Uno', '']);
});

test('dos subtítulos con el mismo inicio tienen identificadores distintos', () => {
  const same = '1\n00:00:01,000 --> 00:00:02,000\nA\n\n2\n00:00:01,000 --> 00:00:02,000\nB\n';
  const ids = buildBilingualCues(parseSrt(same), [], options).map((c) => c.id);
  assert.equal(new Set(ids).size, 2);
});

test('un texto sin marcas no da subtítulos', () => {
  assert.deepEqual(parseSubtitleSource('solo texto'), []);
});

test('quita la duración hablada de YouTube en español y en inglés', () => {
  assert.deepEqual(texts('2:07\n2 minutos y 7 segundos\nVamos.'), ['2:07 Vamos.']);
  assert.deepEqual(texts('2:07\n2 minutes, 7 seconds\nCome on.'), ['2:07 Come on.']);
  assert.deepEqual(texts('0:01\n1 second\nHi'), ['0:01 Hi']);
});

test('lee la marca y el texto en la misma línea', () => {
  assert.deepEqual(texts('0:00 Hola\n0:04 Sale a las 10:30'), ['0:00 Hola', '0:04 Sale a las 10:30']);
});

test('un texto muy largo se reparte sin perder palabras, sin solaparse y en dos líneas', () => {
  const long = Array.from({ length: 90 }, (_, i) => `palabra${i}`).join(' ');
  const cues = buildBilingualCues(parseYouTubeTranscript(`0:00\n${long}\n1:00\nFin`), [], options);
  const parts = cues.slice(0, -1);
  assert.equal(parts.map((c) => c.enText.replace(/\n/g, ' ')).join(' '), long);
  for (const [i, cue] of cues.entries()) {
    assert.ok(cue.enText.split('\n').length <= 2, cue.enText);
    assert.ok(cue.endMs - cue.startMs >= 850);
    if (cues[i + 1]) assert.ok(cue.endMs <= cues[i + 1].startMs);
  }
});

test('dos entradas con la misma marca conservan los dos textos en cada idioma', () => {
  const cues = buildBilingualCues(
    parseYouTubeTranscript('0:05\nOne\n0:05\nTwo'),
    parseYouTubeTranscript('0:05\nUno\n0:05\nDos'),
    options
  );
  assert.deepEqual(cues.map((c) => [c.enText, c.esText]), [['One', 'Uno'], ['Two', 'Dos']]);
});

test('con un solo idioma el otro archivo queda vacío', () => {
  const cues = buildBilingualCues(parseYouTubeTranscript('0:00\nHello'), [], options);
  assert.equal(serializeToSrt(cues, 'es'), '');
});

test('el desfase mueve todo y descarta lo que quedaría antes del vídeo', () => {
  const cues = buildBilingualCues(
    parseSrt('1\n00:00:01,000 --> 00:00:02,000\nA\n\n2\n00:00:04,000 --> 00:00:06,000\nB\n'),
    [],
    { ...options, offsetMs: -5000 }
  );
  assert.deepEqual(cues.map((c) => [c.index, c.startMs, c.endMs, c.enText]), [[1, 0, 1000, 'B']]);
});

test('una edición se conserva al cambiar los ajustes y sigue el desfase', () => {
  const entries = parseYouTubeTranscript(`0:02\n${'hola mundo '.repeat(20)}\n0:20\nFin`);
  const base = buildBilingualCues(entries, [], options);
  const edits = editCue({}, base, base[1].id, { enText: 'CAMBIADO' }, 0);

  const narrow = { ...options, maxCharsPerLine: 34, offsetMs: 500 };
  const cues = applyEdits(buildBilingualCues(entries, [], narrow), edits, 500);
  const same = applyEdits(base, edits, 0);
  assert.equal(cues.filter((c) => c.enText === 'CAMBIADO').length, 1);
  assert.deepEqual(cues.map((c) => c.enText), same.map((c) => c.enText));
  assert.equal(cues[1].startMs, base[1].startMs + 500);
  assert.deepEqual(cues.filter((c) => c.edited).map((c) => c.id), [base[1].id]);

  assert.deepEqual(editCue(edits, same, base[1].id, { enText: base[1].enText }, 0), {});
});

test('una línea en blanco dentro de un subtítulo no rompe el SRT', () => {
  const [cue] = buildBilingualCues(parseSrt('1\n00:00:01,000 --> 00:00:02,000\nA\n'), [], options);
  const srt = serializeToSrt([{ ...cue, enText: 'Uno\n\n\nDos\n' }], 'en');
  assert.equal(srt, '1\r\n00:00:01,000 --> 00:00:02,000\r\nUno\r\nDos\r\n');
});

test('los tiempos escritos a mano se validan', () => {
  assert.equal(parseSrtTimeToMs('00:01:02,5'), 62_500);
  assert.equal(parseSrtTimeToMs('0:00:03'), 3000);
  assert.equal(parseSrtTimeToMs('00:75:00,000'), null);
  assert.equal(parseSrtTimeToMs('hola'), null);
});

test('lee archivos en UTF-8, UTF-16 y Windows-1252', () => {
  assert.equal(decodeText(new Uint8Array(Buffer.from('año', 'utf8'))), 'año');
  assert.equal(decodeText(new Uint8Array(Buffer.from('año', 'latin1'))), 'año');
  assert.equal(decodeText(new Uint8Array(Buffer.from('\uFEFFaño', 'utf16le'))), 'año');
});

const script: PowerShellOptions = {
  platform: 'windows',
  ffmpegPath: 'ffmpeg',
  ...getProjectFiles("a $x 'b’"),
  workDir: '',
  embedMode: 'softsub',
  fontSize: 18,
};

test('los nombres con $ y comillas se escriben literales en el script', () => {
  assert.match(generatePowerShellScript(script), /'a \$x ''b’’\.mp4'/);
});

test('el script de Windows lleva BOM y CRLF; el de Linux, no', () => {
  const windows = getScriptFileContent(generatePowerShellScript(script), 'windows');
  const linux = getScriptFileContent(generatePowerShellScript({ ...script, platform: 'linux' }), 'linux');
  assert.ok(windows.startsWith('\uFEFF') && !/[^\r]\n/.test(windows));
  assert.ok(linux.startsWith('#!') && !linux.includes('\r'));
});

test('el vídeo de salida nunca es el de entrada', () => {
  const files = getProjectFiles('clase', 'clase.en.mp4');
  assert.notEqual(files.enOutputVideo, files.inputVideo);
});

test('un proyecto guardado se recupera y uno dañado se ignora', () => {
  const project: SavedProject = { enRaw: 'a', esRaw: 'b', name: 'c', options, psOptions: script, edits: {} };
  assert.deepEqual(parseSavedProject(JSON.stringify(project), project), project);
  for (const bad of [null, '{', '{}', 'null', JSON.stringify({ ...project, edits: { x: { offsetMs: 0 } } })]) {
    assert.equal(parseSavedProject(bad, project), null);
  }
});
