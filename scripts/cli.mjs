#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch } from './lib/browser.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const pkg = JSON.parse(readFileSync(join(root,'package.json')));
const [cmd = 'help', ...args] = process.argv.slice(2);
const commands = new Map(Object.entries({
  new:'new-deck', preview:'preview', serve:'serve', check:'check-deck',
  export:'export', bundle:'bundle', import:'pptx-to-deck', md:'md-to-deck', deploy:'deploy'
}));
const templates = readdirSync(join(root,'templates')).filter(name =>
  existsSync(join(root,'templates',name,'template.html')));
if (['version','--version','-v'].includes(cmd)) console.log(pkg.version);
else if (cmd === 'templates') console.log(templates.sort().join('\n'));
else if (cmd === 'doctor') {
  const check = (label, ok, fix) => {
    console.log(ok ? 'OK' : 'FAIL', label, ok ? '' : fix);
    if (!ok) process.exitCode = 1;
  };
  const [major,minor] = process.versions.node.split('.').map(Number);
  check(process.version, major > 22 || major === 22 && minor >= 12, 'Install Node 22.12+');
  for (const dep of Object.keys(pkg.devDependencies)) {
    try { await import(dep); check(dep,true); }
    catch { check(dep,false,'Run npm ci --include=dev in ' + root); }
  }
  const runtime = readFileSync(join(root,'runtime/deck-kit.js'));
  check(templates.length + ' templates', templates.length === 34 && templates.every(name => {
    const f = join(root,'templates',name,'deck-kit.js');
    return existsSync(f) && runtime.equals(readFileSync(f));
  }), 'Restore the release archives or run npm run sync');
  try {
    const browser = await launch();
    try { check(await browser.version(),true); } finally { await browser.close(); }
  } catch (e) { check('Chrome',false,e.message + ' Set CHROME_PATH.'); }
  for (const name of ['claude','codex','gemini']) {
    const path = join(homedir(),'.'+name,'skills','deck-kit','SKILL.md');
    console.log(existsSync(path) ? 'Found' : 'Optional',path);
  }
} else if (commands.has(cmd)) {
  if (['serve','check','export','bundle','deploy'].includes(cmd) &&
      args[0] && statSync(args[0],{throwIfNoEntry:false})?.isDirectory())
    args[0] = join(args[0],'index.html');
  const child = spawnSync(process.execPath,[join(root,'scripts',commands.get(cmd)+'.mjs'),...args],{stdio:'inherit'});
  if (child.error) throw child.error;
  process.exitCode = child.status ?? 1;
} else {
  console.log('deck-kit ' + pkg.version + '  |  doctor, templates, version, ' + [...commands.keys()].join(', '));
  console.log('deck-kit new playful ./talk --lang=vi\ndeck-kit serve ./talk\ndeck-kit export ./talk --pdf --pptx');
  if (!['help','--help','-h'].includes(cmd)) process.exitCode = 2;
}
