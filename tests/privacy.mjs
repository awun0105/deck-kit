import assert from 'node:assert/strict';
import {stripNotes} from '../scripts/lib/privacy.mjs';
import {mkdtempSync,writeFileSync,rmSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
const script = '<script>const demo = \x27<img src="before.jpg"><aside class="notes">demo</aside>\x27;</script>';
const input = '<!doctype html><html><head></head><body><section class=slide data-notes = "secret &gt; 1">Visible<aside class="test notes"><aside>secret</aside>secret</aside></section><script id = speaker-notes type="application/json">["secret"]</script>'+script+'</body></html>';
const clean = stripNotes(input);
assert.ok(clean.includes(script) && clean.includes('Visible') && !clean.includes('secret'));
assert.equal(stripNotes(clean),clean);
assert.throws(()=>stripNotes('<aside class=notes>secret'));
const dir = mkdtempSync(join(tmpdir(),'dk-private-'));
try {
  const file = join(dir,'index.html');
  writeFileSync(file,input.replace('</body>', '<script src="https://example.org/widget.js"></script></body>'));
  const log = execFileSync(process.execPath,['scripts/bundle.mjs',file],{encoding:'utf8'});
  assert.doesNotMatch(log,/before.jpg/);
  assert.ok(log.includes('https://example.org/widget.js'));
  assert.ok(readFileSync(join(dir,'index.bundle.html'),'utf8').includes(script));
} finally { rmSync(dir,{recursive:true,force:true}); }
console.log('Notes and script preservation checks passed.');
