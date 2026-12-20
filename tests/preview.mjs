import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, fileUrl } from '../scripts/lib/browser.mjs';

const dir = mkdtempSync(join(tmpdir(), 'deck preview '));
const slugs = ['daisy-days', 'pin-and-paper', 'playful'];
const index = join(dir, 'index.html');
const run = (...names) => execFileSync(process.execPath, [
  fileURLToPath(new URL('../scripts/preview.mjs', import.meta.url)), dir,
  ...names, '--title=A & <B>', '--lang=en'
], { stdio: 'pipe' });
try {
  assert.throws(() => run(...slugs), /personalized cover/);
  for (const name of slugs) writeFileSync(join(dir, name + '.html'), '<h1>' + name + '</h1>');
  assert.throws(() => run('playful', 'playful', 'daisy-days'), /Usage/);
  run(...slugs);
  const browser = await launch();
  try {
    const page = await browser.newPage();
    await page.goto(fileUrl(index));
    assert.equal(await page.$eval('h1', h => h.textContent), 'A & <B>');
    assert.deepEqual(await page.$$eval('a', links => links.map(a => a.getAttribute('href'))), slugs.map(s => s + '.html'));
    assert.deepEqual(await page.$$eval('img', images => images.map(i => i.naturalWidth)), [1280, 1280, 1280]);
    for (const width of [1280, 390]) {
      await page.setViewport({ width, height: 720 });
      const rows = await page.$$eval('img', images => new Set(images.map(i => i.offsetTop)).size);
      assert.equal(rows, width === 1280 ? 1 : 3);
    }
    assert.equal(await page.evaluate(() => document.querySelectorAll('a[target="_blank"]').length), 3);
  } finally { await browser.close(); }
  writeFileSync(index, 'existing deck');
  assert.throws(() => run(...slugs), /Refusing to overwrite/);
  assert.equal(readFileSync(index, 'utf8'), 'existing deck');
} finally { rmSync(dir, { recursive: true, force: true }); }
