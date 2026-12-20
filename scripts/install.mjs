#!/usr/bin/env node
import { homedir } from 'node:os';
import { join, dirname } from 'node:path';
import { parseArgs } from 'node:util';
import { execFileSync } from 'node:child_process';
import { mkdirSync, existsSync, lstatSync, copyFileSync, writeFileSync, mkdtempSync, renameSync, rmSync, readFileSync } from 'node:fs';
import { root, files, pkg } from './lib/distribution.mjs';

const {values:{agent,action}} = parseArgs({options:{
  agent:{type:'string'}, action:{type:'string',default:'install'}
}});
const agents = ['codex','claude','gemini'];
if (!agents.includes(agent) || !['install','update','uninstall','rollback'].includes(action)) {
  console.log('node scripts/install.mjs --agent=codex|claude|gemini [--action=install|update|uninstall|rollback]');
  console.log('Detected directories:',agents.filter(a=>existsSync(join(homedir(),'.'+a))).join(', '));
  process.exit(agent ? 2 : 0);
}
const home = join(homedir(),'.'+agent);
const dest = join(home,'skills','deck-kit');
const backup = join(home,'deck-kit-backups');
const marker = '.deck-kit-managed';
function managed(dir) {
  const stat = lstatSync(dir,{throwIfNoEntry:false});
  if (!stat) return false;
  if (!stat.isDirectory() || !existsSync(join(dir,marker)) || readFileSync(join(dir,marker),'utf8') !== agent)
    throw Error('Preserving existing unmanaged install or symlink at '+dir);
  return true;
}
const current = managed(dest);
if (current && action==='install') throw Error('Already installed. Use --action=update.');
if (!current && ['update','uninstall'].includes(action)) throw Error('No managed install at '+dest);
mkdirSync(dirname(dest),{recursive:true});
mkdirSync(backup,{recursive:true});
const previous = join(backup,'previous');
const save = () => join(mkdtempSync(join(backup,'saved-')),'deck-kit');
if (action==='uninstall') {
  const path = save();
  renameSync(dest,path);
  console.log('Uninstalled. Preserved files at',path);
} else if (action==='rollback') {
  if (!managed(previous)) throw Error('No previous version available.');
  const path = save();
  if (current) renameSync(dest,path);
  try { renameSync(previous,dest); }
  catch (e) { if (current) renameSync(path,dest); throw e; }
  console.log('Restored',dest,current ? 'Previous files saved at '+path : '');
} else {
  const stage = mkdtempSync(join(backup,'install-'));
  try {
    const list = files();
    for (const name of list) {
      mkdirSync(dirname(join(stage,name)),{recursive:true});
      copyFileSync(join(root,name),join(stage,name));
    }
    writeFileSync(join(stage,'distribution.json'),JSON.stringify(list));
    writeFileSync(join(stage,marker),agent);
    execFileSync(process.platform==='win32'?'npm.cmd':'npm',['ci','--include=dev','--ignore-scripts','--no-audit','--no-fund'],
      {cwd:stage,stdio:'inherit',shell:process.platform==='win32'});
    execFileSync(process.execPath,['scripts/cli.mjs','version'],{cwd:stage,stdio:'inherit'});
    if (current) {
      if (managed(previous)) renameSync(previous,save());
      renameSync(dest,previous);
    }
    try { renameSync(stage,dest); }
    catch (e) { if (current) renameSync(previous,dest); throw e; }
    console.log('Installed',pkg.version,dest);
  } finally { rmSync(stage,{recursive:true,force:true}); }
}
