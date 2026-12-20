import { parse } from 'parse5';

// Delete source ranges so inline code, SVG, whitespace and entities survive verbatim.
export function stripNotes(html) {
  const ranges = [];
  function visit(node) {
    const loc = node.sourceCodeLocation;
    const attr = key => node.attrs?.find(a => a.name === key)?.value;
    if (attr('id') === 'speaker-notes' ||
        (node.tagName === 'aside' && attr('class')?.split(/\s+/).includes('notes'))) {
      if (!loc?.endTag) throw Error('Close the speaker notes element before deploying.');
      ranges.push(loc);
      return;
    }
    if (loc?.attrs?.['data-notes']) ranges.push(loc.attrs['data-notes']);
    node.childNodes?.forEach(visit);
    if (node.content) visit(node.content);
  }
  visit(parse(html, {sourceCodeLocationInfo:true}));
  for (const r of ranges.sort((a,b) => b.startOffset - a.startOffset))
    html = html.slice(0, r.startOffset) + html.slice(r.endOffset);
  return html;
}
