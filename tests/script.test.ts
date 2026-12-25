// Runs the generated scripts with FFmpeg on a small video. Needs ffmpeg, ffprobe and PowerShell.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, test } from 'node:test';
import {
  generatePowerShellScript,
  getProjectFiles,
  getScriptFileContent,
  type PowerShellOptions,
  type TargetPlatform,
} from '../src/utils/srtEngine';

const platform: TargetPlatform = process.platform === 'win32' ? 'windows' : 'linux';
const shells = platform === 'windows' ? ['powershell', 'pwsh'] : ['pwsh'];
const stem = "Año $5 `niño` l'été [1], 100% ok";
const SRT = '1\r\n00:00:00,500 --> 00:00:01,500\r\n¡Añádelo, niño!\r\n';

const run = (command: string, args: string[], cwd?: string) =>
  spawnSync(command, args, { cwd, encoding: 'utf8', windowsHide: true });

const probe = (file: string) =>
  JSON.parse(run('ffprobe', ['-v', 'error', '-show_streams', '-of', 'json', file]).stdout)
    .streams as Array<{ codec_type: string; codec_name: string; tags?: Record<string, string> }>;

/** Brightest pixel in the lower third at a given second. The test video is dark blue. */
function brightness(file: string, second: number): number {
  const { stdout } = spawnSync(
    'ffmpeg',
    ['-v', 'error', '-ss', String(second), '-i', file, '-frames:v', '1', '-vf', 'crop=iw:ih/3:0:ih*2/3', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'],
    { windowsHide: true, maxBuffer: 1 << 26 }
  );
  assert.ok(stdout.length > 0);
  return stdout.reduce((max, value) => Math.max(max, value), 0);
}

for (const shell of shells) {
  const available = run(shell, ['-NoProfile', '-Command', 'exit 0']).status === 0;

  describe(`script en ${platform} con ${shell}`, { skip: !available && `${shell} no está instalado` }, () => {
    let dir: string;
    const files = getProjectFiles(stem);

    const runScript = (patch: Partial<PowerShellOptions>) => {
      const script = path.join(dir, 'script.ps1');
      const options: PowerShellOptions = {
        platform,
        ffmpegPath: 'no-existe/ffmpeg',
        ...files,
        workDir: '',
        embedMode: 'softsub',
        fontSize: 18,
        ...patch,
      };
      fs.writeFileSync(script, getScriptFileContent(generatePowerShellScript(options), platform));
      // Started from another folder on purpose.
      const args = ['-NoProfile', ...(platform === 'windows' ? ['-ExecutionPolicy', 'Bypass'] : []), '-File', script];
      return run(shell, args, os.tmpdir());
    };

    before(() => {
      dir = fs.mkdtempSync(path.join(os.tmpdir(), 'substudio ñ '));
      const made = run('ffmpeg', [
        '-v', 'error', '-f', 'lavfi', '-i', 'color=c=0x000040:s=641x361:d=3:r=10', '-f', 'lavfi', '-i', 'sine=d=3',
        '-c:v', 'libx264', '-pix_fmt', 'yuv444p', '-c:a', 'aac', path.join(dir, files.inputVideo),
      ]);
      assert.equal(made.status, 0, made.stderr);
      fs.writeFileSync(path.join(dir, files.enSrtName), SRT);
      fs.writeFileSync(path.join(dir, files.esSrtName), SRT);
    });
    after(() => fs.rmSync(dir, { recursive: true, force: true }));

    test('pista incrustada: vídeo, audio y subtítulos con su idioma', () => {
      const result = runScript({});
      assert.equal(result.status, 0, result.stderr);
      for (const [file, language] of [[files.enOutputVideo, 'eng'], [files.esOutputVideo, 'spa']]) {
        const output = path.join(dir, file);
        const streams = probe(output);
        assert.deepEqual(streams.map((s) => s.codec_type), ['video', 'audio', 'subtitle']);
        assert.equal(streams[2].codec_name, 'mov_text');
        assert.equal(streams[2].tags?.language, language);
        const text = run('ffmpeg', ['-v', 'error', '-i', output, '-map', '0:s:0', '-f', 'srt', '-']).stdout;
        assert.match(text, /¡Añádelo, niño!/);
      }
    });

    test('subtítulos quemados: se ven solo mientras dura el texto', () => {
      const result = runScript({ embedMode: 'hardsub' });
      assert.equal(result.status, 0, result.stderr);
      for (const file of [files.enOutputVideo, files.esOutputVideo]) {
        const output = path.join(dir, file);
        assert.deepEqual(probe(output).map((s) => s.codec_type), ['video', 'audio']);
        assert.ok(brightness(output, 1) > 200);
        assert.ok(brightness(output, 2.5) < 80);
      }
      assert.deepEqual(fs.readdirSync(dir).filter((name) => name.startsWith('substudio-')), []);
    });

    test('con un solo idioma crea un solo vídeo', () => {
      fs.rmSync(path.join(dir, files.enOutputVideo), { force: true });
      const result = runScript({ languages: ['es'], enSrtName: 'no-existe.srt' });
      assert.equal(result.status, 0, result.stderr);
      assert.ok(!fs.existsSync(path.join(dir, files.enOutputVideo)));
    });

    test('si falta un archivo o FFmpeg falla, lo dice y no termina bien', () => {
      const missing = runScript({ inputVideo: 'no-existe.mp4' });
      assert.notEqual(missing.status, 0);
      assert.match(missing.stderr, /Falta este archivo/);

      const broken = path.join(dir, 'roto.mp4');
      fs.writeFileSync(broken, 'esto no es un vídeo');
      const failed = runScript({ inputVideo: 'roto.mp4' });
      assert.notEqual(failed.status, 0);
      assert.match(failed.stderr, /FFmpeg ha fallado/);
    });
  });
}
