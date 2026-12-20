import assert from 'node:assert/strict';
import JSZip from 'jszip';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
import { launch, fileUrl } from '../scripts/lib/browser.mjs';
import { pkg } from '../scripts/lib/distribution.mjs';

const home = mkdtempSync(join(tmpdir(),'Deck Kit smoke '));
const sandbox = {...process.env,HOME:home,USERPROFILE:home};
const run = (cwd, ...args) => execFileSync(process.execPath,args,{cwd,env:args[0]==='scripts/install.mjs'?sandbox:process.env,encoding:'utf8',stdio:'pipe',timeout:120000});
try {
  for (const line of readFileSync('dist/SHA256SUMS','utf8').trim().split('\n')) {
    const [hash,name]=line.split('  ');
    const bytes=readFileSync(join('dist',name));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),hash);
    const zip=await JSZip.loadAsync(bytes,{checkCRC32:true});
    const entries=Object.values(zip.files).filter(f=>!f.dir);
    assert.equal(entries.filter(f=>f.name.endsWith('/template.html')).length,34);
    assert.ok(!entries.some(f=>/\/(node_modules|\.git|tests|graphify-out|dist)\//.test(f.name)));
    if (name.includes('-templates-')) continue;
    for(const f of entries) {
      const path=join(home,f.name);
      mkdirSync(dirname(path),{recursive:true});
      writeFileSync(path,await f.async('nodebuffer'));
    }
  }
  const source=join(home,'deck-kit');
  for(const agent of ['codex','claude','gemini']) {
    const install = action=>run(source,'scripts/install.mjs','--agent='+agent,'--action='+action);
    const folder = join(home,'.'+agent,'skills','deck-kit');
    install('install');
    assert.ok(existsSync(join(folder,'SKILL.md')));
    assert.throws(()=>install('install'));
    const cli=(...args)=>run(folder,'scripts/cli.mjs',...args);
    assert.equal(cli('version').trim(),pkg.version);
    if (agent==='codex') {
      cli('doctor');
      const talk = join(home,'My talk');
      cli('new','playful',talk,'--lang=vi');
      cli('bundle',talk);
      const b=await launch();
      try {
        const p=await b.newPage();
        await p.setOfflineMode(true);
        await p.goto(fileUrl(join(talk,'index.bundle.html')));
        await p.waitForFunction(()=>window.DeckKit?.length>1);
        await p.keyboard.press('ArrowRight');
        await p.waitForFunction(()=>DeckKit.index===1);
      } finally {await b.close();}
      writeFileSync(join(folder,'local.txt'),'preserved');
      install('update');
      assert.ok(!existsSync(join(folder,'local.txt')));
      install('rollback');
      assert.equal(readFileSync(join(folder,'local.txt'),'utf8'),'preserved');
    }
    install('uninstall');
    assert.ok(!existsSync(folder));
    mkdirSync(folder);
    assert.throws(()=>install('install'));
    console.log(agent,'archive lifecycle passed');
  }
} finally {rmSync(home,{recursive:true,force:true});}
