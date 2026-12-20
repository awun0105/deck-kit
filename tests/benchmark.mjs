import { launch, openDeck, sleep } from '../scripts/lib/browser.mjs';
import { mkdtempSync, copyFileSync, writeFileSync, statSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
const dir = mkdtempSync(join(tmpdir(),'deck-metrics-'));
const file = join(dir,'index.html');
copyFileSync('runtime/deck-kit.js',join(dir,'deck-kit.js'));
const browser = await launch();
const time = async fn => {
  const start = performance.now();
  await fn();
  return Math.round(performance.now()-start);
};
try {
  for (const n of (process.env.DECK_SIZE ? [Number(process.env.DECK_SIZE)] : [50,100,200])) {
    writeFileSync(file,'<!doctype html><html lang="vi"><head><title>Test</title><style>body{margin:0}.slide{width:100vw;height:100vh;font:36px sans-serif}</style></head><body>'+
      Array.from({length:n},(_,i)=>'<section class="slide"><h1>Thuyết trình '+i+'</h1><p>Đường tới tương lai</p></section>').join('')+
      '<script src="deck-kit.js"></script></body></html>');
    const row = {n};
    let p,pv;
    const context=await browser.createBrowserContext();
    row.open = await time(async()=>{ p = await openDeck(context,file,{width:1280,height:720}); });
    row.presenter = await time(async()=>{
      const target = browser.waitForTarget(t=>t.url().includes('dk=presenter'));
      await p.keyboard.press('p');
      pv = await (await target).page();
      await pv.waitForFunction(()=>document.querySelector('#deck-kit')?.shadowRoot.querySelector('.dk-cur iframe'));
      await p.waitForFunction(()=>document.documentElement.classList.contains('dk-laser'));
    });
    await p.bringToFront();
    await sleep(400);
    row.next = await time(async()=>{
      await p.keyboard.press('ArrowRight');
      await p.waitForFunction(()=>DeckKit.index===1);
    });
    row.laser = await time(async()=>{
      await p.mouse.move(320,360);
      await pv.waitForFunction(()=>document.querySelector('#deck-kit').shadowRoot.querySelector('.dk-laser.dk-show'),{timeout:5000});
    });
    await p.keyboard.press('d');
    await sleep(300);
    row.ink = await time(async()=>{
      await p.mouse.down(); await p.mouse.move(640,360,{steps:4}); await p.mouse.up();
      await pv.waitForFunction(()=>{
        const c=document.querySelector('#deck-kit').shadowRoot.querySelector('.dk-ink');
        return c.getContext('2d').getImageData(c.width*.35,c.height*.5,1,1).data[3]>0;
      },{timeout:5000});
    });
    const metrics=()=>Promise.all([p.metrics(),pv.metrics()]);
    const a=await metrics(); await sleep(1500); const b=await metrics();
    row.idleTaskMs=Math.round(b.reduce((s,m,i)=>s+m.TaskDuration-a[i].TaskDuration,0)*1000);
    const heap=x=>Math.round(x.reduce((s,m)=>s+m.JSHeapUsedSize,0)/1048576);
    row.heapMiB=heap(b);
    await p.keyboard.press('d'); await pv.bringToFront(); await pv.keyboard.press('m'); await sleep(1500);
    row.overviewMiB=heap(await metrics());
    row.frames=pv.frames().length;
    if (row.frames <= 3 || row.frames >= n) throw Error('Unexpected overview frame count '+row.frames);
    await context.close();
    console.log(JSON.stringify(row));
    if (process.argv.includes('--interactive')) continue;
    for(const format of ['pdf','pptx']) {
      row[format]=await time(()=>execFileSync(process.execPath,['scripts/export.mjs',file,'--'+format,'--out='+dir,'--size=1280x720','--settle=40'],{timeout:480000}));
      row[format+'Bytes']=statSync(join(dir,'slides.'+format)).size;
    }
    console.log(JSON.stringify(row));
  }
} finally { await browser.close(); rmSync(dir,{recursive:true,force:true}); }
