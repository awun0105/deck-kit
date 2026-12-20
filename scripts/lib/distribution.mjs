import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, lstatSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../../',import.meta.url));
export const pkg = JSON.parse(readFileSync(join(root,'package.json')));
export function files() {
  const manifest = join(root,'distribution.json');
  const list = existsSync(manifest) ? JSON.parse(readFileSync(manifest)) :
    execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean);
  return list.filter(name => {
    if (!/^(?:(?:templates|runtime|scripts|assets|screenshots|examples|\.claude-plugin)\/|[\w.-]+\.md$|LICENSE$|(?:package(?:-lock)?|index)\.json$)/.test(name)) return false;
    if (name.includes('\\') || name.split('/').includes('..') || !lstatSync(join(root,name)).isFile())
      throw Error('Invalid distribution path ' + name);
    return true;
  }).sort();
}
