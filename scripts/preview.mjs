#!/usr/bin/env node
// Render three personalized <slug>.html covers and open only the comparison page.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { execFileSync } from 'node:child_process';
import { launch, fileUrl, sleep } from './lib/browser.mjs';

const { positionals: [dir, ...slugs], values: { title, lang, open } } = parseArgs({
  allowPositionals: true,
  options: { title: { type: 'string' }, lang: { type: 'string', default: 'vi' }, open: { type: 'boolean' } }
});
if (!dir || !title?.trim() || slugs.length !== 3 || new Set(slugs).size !== 3 || !['vi', 'en'].includes(lang)) {
  console.error('Usage: node scripts/preview.mjs <previews-dir> <slug1> <slug2> <slug3> --title="…" [--lang=vi|en] [--open]');
  process.exit(1);
}
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const { templates } = JSON.parse(read('../index.json'));
const covers = slugs.map(slug => {
  const item = templates.find(t => t.slug === slug);
  const file = resolve(dir, slug + '.html');
  if (!item || !existsSync(file)) throw new Error('Expected a known template and personalized cover: ' + file);
  return { slug, file, name: item.name };
});
const output = resolve(dir, 'index.html');
const marker = '<!-- deck-kit comparison -->';
if (existsSync(output) && !readFileSync(output, 'utf8').includes(marker)) {
  throw new Error('Refusing to overwrite an unrelated index.html. Use a dedicated previews folder.');
}
const browser = await launch();
try {
  for (const cover of covers) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 720 });
    await page.goto(fileUrl(cover.file), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await sleep(1600);
    cover.png = await page.screenshot();
    await page.close();
  }
} finally {
  await browser.close();
}
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const cards = covers.map(({ slug, name, file, png }, i) => {
  writeFileSync(file + '.png', png);
  return `<a href="${slug}.html" target="_blank" rel="noopener"><img alt="" src="${slug}.html.png"><h3>0${i+1} · ${escape(name)}</h3></a>`;
});
const hint = lang === 'vi' ? 'Chọn một bìa để xem ở kích thước đầy đủ.' : 'Select a cover to see it at full size.';
const fields = { icon: Buffer.from(read('../assets/icon.svg')).toString('base64'), title: escape(title), lang, hint, cards: cards.join('\n') };
const html = read('./lib/preview.html').replace(/{{(\w+)}}/g, (_, key) => fields[key]);
writeFileSync(output, html);
console.log(output);
if (open) {
  const cmd = process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'explorer.exe' : 'xdg-open';
  execFileSync(cmd, [output]);
}
