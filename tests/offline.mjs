import {launch,fileUrl,sleep} from '../scripts/lib/browser.mjs';
import assert from 'node:assert/strict';
import {readdirSync} from 'node:fs';

const b=await launch();
try {
  for (const name of readdirSync('templates').filter(n=>!n.startsWith('.'))) {
    const page=await b.newPage();
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    await page.setOfflineMode(true);
    await page.goto(fileUrl('templates/'+name+'/template.html'));
    await page.waitForFunction(()=>window.DeckKit?.length>1,{timeout:10000});
    if (['cartesian','coral','retro-windows'].includes(name)) {
      await sleep(1200);
      await page.evaluate(()=>DeckKit.goTo(3));
      await page.waitForFunction(()=>Object.keys(window.Chart?.instances||{}).length>0,{timeout:8000});
    }
    assert.deepEqual(errors,[],name);
    await page.close();
    console.log('offline',name);
  }
} finally { await b.close(); }
