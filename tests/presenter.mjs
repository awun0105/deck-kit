// Exercise real browser clicks and disk writes only in an isolated deck.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtempSync, copyFileSync, readFileSync, writeFileSync, appendFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { launch } from '../scripts/lib/browser.mjs';

const dir = mkdtempSync(join(tmpdir(), 'presenter test '));
const file = join(dir, 'my slides.html');
const source = `<!doctype html><html lang="en"><head><title>Test</title></head>
<body><section class="slide" data-min="1"><h1>First</h1><aside class="notes">Old text</aside></section>
<section class="slide"><h1>Second</h1></section><script src="deck-kit.js"></script></body></html>`;
writeFileSync(file, source);
copyFileSync('runtime/deck-kit.js', join(dir, 'deck-kit.js'));
const server = spawn(process.execPath, ['scripts/serve.mjs', file, '--bundle'], { stdio: ['ignore', 'pipe', 'inherit'] });
let browser;
try {
  const [line] = await once(server.stdout, 'data');
  const url = String(line).trim();
  assert.equal((await fetch(url, { method: 'PUT', body: 'bad' })).status, 403);
  browser = await launch();
  const page = await browser.newPage();
  await page.goto(url);
  await page.waitForFunction(() => window.DeckKit?.length === 2);
  await page.keyboard.press('p');
  const pv = await (await browser.waitForTarget(t => t.url().includes('dk=presenter'))).page();
  const root = "document.querySelector('#deck-kit')?.shadowRoot";
  const wait = expr => pv.waitForFunction(`(() => { const k = ${root}; return k && (${expr}); })()`, {timeout: 7000});
  const button = async selector => (await pv.evaluateHandle(s =>
    document.querySelector('#deck-kit').shadowRoot.querySelector(s), selector)).asElement();
  const click = async name => (await button(name.startsWith('[') ? name : '[data-a="' + name + '"]')).click();
  await wait("k.querySelector('.dk-cur iframe')");
  await click('[data-n=edit]');
  await pv.evaluate(() => {
    const note = document.querySelector('#deck-kit').shadowRoot.querySelector('.dk-pnotes .dk-tx');
    note.textContent = 'New text';
    note.dispatchEvent(new Event('input', { bubbles:true }));
  });
  await pv.keyboard.down('Control'); await pv.keyboard.press('s'); await pv.keyboard.up('Control');
  await wait("k.querySelector('.dk-nstat').textContent.includes('Notes saved')");
  assert.equal(readFileSync(file, 'utf8'), source.replace('Old text', 'New text'));
  assert.match(readFileSync(join(dir, 'my slides.bundle.html'), 'utf8'), /New text/);
  await click('[data-n=edit]');
  await click('draw');
  await wait("!k.querySelector('.dk-pens').hidden");
  await click('[data-pen=tool][value=highlight]');
  await wait("k.querySelector('[value=highlight]').getAttribute('aria-pressed') === 'true'");
  const {x,y,width,height} = await (await button('.dk-cur iframe')).boundingBox();
  async function drag() {
    await pv.mouse.move(x + width * .2, y + height * .5);
    await pv.mouse.down();
    await pv.mouse.move(x + width * .6, y + height * .5, { steps: 12 });
    await pv.mouse.up();
  }
  const ink = visible => page.waitForFunction(v => {
    const c = document.querySelector('#deck-kit').shadowRoot.querySelector('.dk-ink');
    const alpha = c.getContext('2d').getImageData(c.width * .3, c.height * .5, 1, 1).data[3];
    return v ? alpha > 0 && alpha < 255 : !alpha;
  }, { timeout: 4000 }, visible);
  await drag(); await ink(true);
  await click('undo'); await ink(false);
  await click('redo'); await ink(true);
  await click('[value=eraser]');
  await wait("k.querySelector('[value=eraser]').getAttribute('aria-pressed') === 'true'");
  await drag(); await ink(false);
  await click('draw');
  await click('overview'); await click('[data-slide="1"]');
  await page.waitForFunction(() => DeckKit.index === 1);
  await wait("k.querySelector('.dk-title').textContent.includes('Second')");
  await click('[data-n=edit]');
  await pv.keyboard.type('Unsaved');
  await click('[data-n=edit]');
  await click('expand'); await click('larger');
  await pv.evaluate(() => {
    document.querySelector('#deck-kit').shadowRoot.querySelector('.dk-pnotes .dk-tx').textContent = 'Long text. '.repeat(500);
  });
  await click('scroll');
  await wait("k.querySelector('.dk-pnotes').scrollTop > 2");
  await click('scroll');
  appendFileSync(file, '<!-- external change -->');
  await click('[data-n=save]');
  await wait("k.querySelector('.dk-nstat').textContent.includes('changed on disk')");
  assert(!readFileSync(file, 'utf8').includes('Unsaved'));
  pv.once('dialog', dialog => dialog.accept());
  await click('settings'); await click('restore');
  await wait("!k.querySelector('.dk-nstat').textContent.includes('unsaved')");
  console.log('Presenter controls, notes, bundle generation, restore and conflict checks passed.');
} finally {
  await browser?.close();
  server.kill();
  rmSync(dir, { recursive:true, force:true });
}
