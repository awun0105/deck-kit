import JSZip from 'jszip';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { files, pkg, root } from './lib/distribution.mjs';
import assert from 'node:assert/strict';

const read = name => readFileSync(join(root,name));
for (const name of ['.claude-plugin/plugin.json','package-lock.json'])
  assert.equal(JSON.parse(read(name)).version,pkg.version,name);
assert.ok(read('runtime/deck-kit.js').includes("version: '"+pkg.version+"'"));
if (process.argv[2]) assert.equal(process.argv[2],'v'+pkg.version);
const list = files();
const sums = [];
mkdirSync(join(root,'dist'),{recursive:true});
for (const lite of [false,true]) {
  const zip = new JSZip();
  const folder = zip.folder('deck-kit');
  for (const name of list) {
    if (lite && !/^(templates\/|runtime\/|LICENSE$|THIRD_PARTY_NOTICES.md$|index.json$)/.test(name)) continue;
    folder.file(name,read(name),{unixPermissions: name==='scripts/cli.mjs'?0o100755:0o100644});
  }
  if (!lite) folder.file('distribution.json',JSON.stringify(list));
  else folder.file('START.txt','Open templates/<name>/template.html. Keep its JS files alongside it. External fonts and embeds may need internet.\n');
  zip.forEach((_,entry)=>{entry.date=new Date('2000-01-01T00:00:00Z');});
  const bytes = await zip.generateAsync({type:'nodebuffer',compression:'DEFLATE',platform:'UNIX'});
  const name = 'deck-kit'+(lite?'-templates':'')+'-v'+pkg.version+'.zip';
  writeFileSync(join(root,'dist',name),bytes);
  sums.push(createHash('sha256').update(bytes).digest('hex')+'  '+name);
}
writeFileSync(join(root,'dist/SHA256SUMS'),sums.join('\n')+'\n');
console.log(sums.join('\n'));
