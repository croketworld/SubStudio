import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import type { Server } from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { chromium, firefox, webkit, type Browser, type Page } from 'playwright-core';
import { preview, type PreviewServer } from 'vite';

// msedge (default), chrome, chromium, firefox or webkit.
const browserName = process.env.SUBSTUDIO_BROWSER ?? 'msedge';

function launch() {
  if (browserName === 'firefox') return firefox.launch();
  if (browserName === 'webkit') return webkit.launch();
  return chromium.launch({ channel: browserName });
}

let server: PreviewServer;
let browser: Browser;
let page: Page;
const pageErrors: string[] = [];
const outside: string[] = [];

before(async () => {
  server = await preview({ preview: { host: '127.0.0.1', port: 0 }, logLevel: 'error' });
  browser = await launch();
  page = await browser.newPage({ locale: 'es-ES', acceptDownloads: true });
  page.setDefaultTimeout(10_000);
  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.protocol.startsWith('http') && url.hostname !== '127.0.0.1') outside.push(url.href);
  });
  await page.goto(server.resolvedUrls!.local[0]);
  await page.locator('textarea').first().waitFor();
});

after(async () => {
  await browser?.close();
  (server?.httpServer as Server | undefined)?.closeAllConnections();
  await server?.close();
});

const file = (name: string, text: string) => ({ name, mimeType: 'text/plain', buffer: Buffer.from(text) });
const cueTexts = () => page.locator('main textarea').evaluateAll((all) => all.map((x) => (x as HTMLTextAreaElement).value));

async function openImport(en: string, es: string, ext: string) {
  await page.getByRole('button', { name: 'Importar transcripciones' }).click();
  const inputs = page.locator('[role=dialog] input[type=file]');
  await inputs.nth(0).setInputFiles(file(`a.en.${ext}`, en));
  await inputs.nth(1).setInputFiles(file(`a.es.${ext}`, es));
  await page.waitForFunction((t) => (document.querySelector('#import-es') as HTMLTextAreaElement).value === t, es.replace(/\r\n/g, '\n'));
  await page.getByRole('button', { name: 'Generar subtítulos' }).click();
}

test('importar, editar, exportar y volver a importar el SRT', async () => {
  await openImport('0:00\nHello\n0:04\nIt leaves at 10:30\n0:09\nBye\n', '0:00\nHola\n0:04\nSale a las 10:30\n0:09\nAdiós\n', 'txt');
  await page.locator('[role=dialog]').waitFor({ state: 'detached' });
  assert.deepEqual(await cueTexts(), ['Hello', 'Hola', 'It leaves at 10:30', 'Sale a las 10:30', 'Bye', 'Adiós']);

  await page.locator('main textarea').nth(1).fill('Texto cambiado');
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('aside button', { hasText: 'a.es-ES.srt' }).click(),
  ]);
  const srt = fs.readFileSync(await download.path(), 'utf8');
  assert.match(srt, /Texto cambiado/);

  await openImport(srt, srt, 'srt');
  await page.locator('[role=dialog]').waitFor({ state: 'detached' });
  assert.equal((await cueTexts())[1], 'Texto cambiado');
  assert.equal((await cueTexts()).length, 6);
});

test('un archivo sin marcas avisa y no borra lo que había', async () => {
  const previous = await cueTexts();
  await openImport('nada', 'nada', 'txt');
  await page.getByRole('alert').waitFor();
  await page.getByRole('button', { name: 'Cancelar' }).click();
  assert.deepEqual(await cueTexts(), previous);
});

test('ninguna pestaña se sale de la pantalla en móvil', async () => {
  for (const width of [320, 375, 768]) {
    await page.setViewportSize({ width, height: 800 });
    for (const tab of await page.locator('header nav button').filter({ hasNotText: 'Tutorial' }).all()) {
      await tab.click();
      const size = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
      assert.ok(size[0] <= size[1], `${await tab.textContent()} a ${width} px: ${size[0]}`);
    }
  }
});

const openTab = (name: string) => page.locator('header nav').getByRole('button', { name }).click();

async function download(click: () => Promise<void>) {
  const [file] = await Promise.all([page.waitForEvent('download'), click()]);
  return { name: file.suggestedFilename(), text: fs.readFileSync(await file.path(), 'utf8') };
}

test('el trabajo sigue ahí después de recargar', async () => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await openTab('Editor');
  await page.locator('main textarea').nth(3).fill('Editado antes de recargar');
  const before = await cueTexts();
  await page.reload();
  await page.locator('main textarea').first().waitFor();
  assert.deepEqual(await cueTexts(), before);
  assert.equal(before[3], 'Editado antes de recargar');
});

test('una marca de tiempo mal escrita avisa y una buena se guarda', async () => {
  const start = page.getByTitle('Editar tiempo de inicio').nth(1);
  const original = await start.textContent();
  await start.click();
  await page.locator('main td input').fill('99:99');
  await page.keyboard.press('Enter');
  await page.getByRole('alert').waitFor();
  await page.keyboard.press('Escape');
  assert.equal(await start.textContent(), original);

  await start.click();
  await page.locator('main td input').fill('00:00:04,250');
  await page.keyboard.press('Enter');
  assert.equal((await start.textContent())?.trim(), '00:00:04,250');
});

test('con el filtro de editados se puede seguir escribiendo', async () => {
  await page.getByRole('button', { name: /^Editados/ }).click();
  const rows = await page.locator('main tbody tr').count();
  assert.ok(rows >= 1 && rows < 3);
  await page.getByRole('button', { name: /^Todos/ }).click();
  await page.getByRole('searchbox').fill('editado antes');
  assert.equal(await page.locator('main tbody tr').count(), 1);
  await page.locator('main textarea').nth(1).pressSequentially(' zz');
  await page.locator('main textarea').nth(1).fill('Otro texto');
  assert.equal(await page.locator('main textarea').nth(1).inputValue(), 'Otro texto');
  await page.getByRole('searchbox').fill('');
});

test('descarga los scripts con el nombre del proyecto', async () => {
  await openTab('PowerShell FFmpeg');
  await page.getByRole('button', { name: 'Quemados en vídeo' }).click();
  const windows = await download(() => page.getByRole('button', { name: 'incrustar_subtitulos_win.ps1' }).click());
  const linux = await download(() => page.getByRole('button', { name: 'incrustar_subtitulos_linux.ps1' }).click());
  assert.equal(windows.name, 'incrustar_subtitulos_win.ps1');
  assert.ok(windows.text.startsWith('\uFEFF'));
  assert.match(windows.text, /'a\.mp4'[\s\S]*'a\.es-ES\.srt'[\s\S]*libx264/);
  assert.ok(linux.text.startsWith('#!/usr/bin/env pwsh\n'));
  assert.match(linux.text, /\/usr\/bin\/ffmpeg/);
});

test('descarga los dos SRT con un botón', async () => {
  const names: string[] = [];
  page.on('download', (file) => names.push(file.suggestedFilename()));
  await page.locator('[data-tour="download-both"]').click();
  await page.waitForTimeout(1500);
  assert.deepEqual(names.sort(), ['a.en.srt', 'a.es-ES.srt']);
});

test('la vista previa reproduce un vídeo real y lo conserva al cambiar de pestaña', async (t) => {
  const video = path.join(os.tmpdir(), `substudio-${process.pid}.webm`);
  const made = spawnSync(
    'ffmpeg',
    ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'testsrc=s=320x180:d=8:r=10', '-c:v', 'libvpx', '-g', '5', video],
    { windowsHide: true }
  );
  if (made.status !== 0) return t.skip('hace falta FFmpeg');
  try {
    await openTab('Vista previa');
    await page.locator('main input[type=file]').setInputFiles(video);
    const time = () => page.locator('video').evaluate((v) => (v as HTMLVideoElement).currentTime);
    await page.waitForFunction(() => (document.querySelector('video')?.readyState ?? 0) >= 2);
    await page.getByRole('button', { name: 'Reproducir', exact: true }).click();
    await page.waitForFunction(() => document.querySelector('video')!.currentTime > 0.5);
    await page.getByRole('button', { name: 'Pausar', exact: true }).click();
    assert.ok((await time()) > 0.5);
    await page.locator('[data-tour="preview-stage"]').getByText('Texto cambiado').first().waitFor();

    await openTab('Editor');
    await openTab('Vista previa');
    assert.equal(await page.locator('video').count(), 1);

    await page.locator('main input[type=file]').setInputFiles(file('roto.mp4', 'no es un vídeo'));
    await page.getByRole('alert').waitFor();
    await page.getByRole('button', { name: 'Quitar vídeo' }).click();
    assert.equal(await page.locator('video').count(), 0);
  } finally {
    fs.rmSync(video, { force: true });
  }
});

test('el tutorial recorre los ocho pasos', async () => {
  await page.getByRole('button', { name: 'Tutorial' }).click();
  const dialog = page.getByRole('dialog');
  for (let step = 1; step <= 8; step++) {
    await dialog.getByText(`Paso ${step} de 8`).waitFor();
    await page.waitForTimeout(400); // The box moves until the page has finished scrolling.
    await dialog.locator('button').nth(2).click();
  }
  await dialog.waitFor({ state: 'detached' });
});

test('el idioma y el tema se conservan', async () => {
  await page.locator('header select').first().waitFor();
  const selects = page.locator('header select');
  for (const select of await selects.all()) {
    const values = await select.locator('option').evaluateAll((all) => all.map((o) => (o as HTMLOptionElement).value));
    await select.selectOption(values.includes('en-GB') ? 'en-GB' : 'dark');
  }
  await page.reload();
  await page.getByRole('button', { name: 'Import transcripts' }).waitFor();
  assert.equal(await page.evaluate(() => document.documentElement.classList.contains('dark')), true);
});

test('restaurar el ejemplo vuelve al principio', async () => {
  await page.getByRole('button', { name: 'Import transcripts' }).click();
  await page.getByRole('button', { name: 'Restore the sample' }).click();
  await page.locator('aside').getByText('ejemplo.en.srt').waitFor();
});

test('sin errores en la página ni conexiones a otros servidores', () => {
  assert.deepEqual(pageErrors, []);
  assert.deepEqual(outside, []);
});
