import { mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { launch, openDeck, sleep } from '../scripts/lib/browser.mjs';

const out = process.argv[2] || 'dist/screens';
const sizes = ['1280x720','1366x768','1920x1080','2560x1440','3840x2160','1024x768','1440x900'];
const queue = readdirSync('templates').filter(name => !name.startsWith('.'));
const browser = await launch();
try {
  async function worker() {
    while (queue.length) {
      const name = queue.shift();
      const page = await openDeck(browser, 'templates/' + name + '/template.html');
      try {
        await sleep(1200);
        for (const size of sizes) {
          const [width,height] = size.split('x').map(Number);
          await page.setViewport({width,height});
          await sleep(300);
          const visible = await page.evaluate(() => {
            const r = DeckKit.slides[0].getBoundingClientRect();
            return r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && r.left < innerWidth && r.top < innerHeight;
          });
          mkdirSync(join(out,size), {recursive:true});
          await page.screenshot({path:join(out,size,name+'.jpg'),quality:82});
          if (!visible || page._errors.length) {
            console.error(name,size,visible,page._errors);
            process.exitCode = 1;
          }
        }
        console.log(name);
      } finally { await page.close(); }
    }
  }
  await worker();
} finally { await browser.close(); }
