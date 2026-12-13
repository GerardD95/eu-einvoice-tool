// Minimal XML helpers: escaping and a small non-validating parser (no DTD/entities beyond the 5 standard ones).

export function esc(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function unesc(s) {
  return s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&amp;/g, '&');
}

const local = (n) => n.slice(n.indexOf(':') + 1);

/** Parses XML into {name, attrs, children, text}. Names are local names (prefix stripped). Throws on malformed input. */
export function parseXml(src) {
  if (/<!DOCTYPE|<!ENTITY/i.test(src)) throw new Error('DOCTYPE/ENTITY declarations are not allowed');
  const re = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!\[CDATA\[([\s\S]*?)\]\]>|<\/([^\s>]+)\s*>|<([^\s/>]+)((?:\s+[^\s=>/]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)/g;
  const root = { name: '#root', attrs: {}, children: [], text: '' };
  const stack = [root];
  let m;
  let pos = 0;
  while ((m = re.exec(src))) {
    if (m.index !== pos) throw new Error(`Malformed XML near position ${pos}`);
    pos = re.lastIndex;
    const top = stack[stack.length - 1];
    if (m[1] !== undefined) top.text += m[1];
    else if (m[2] !== undefined) {
      if (stack.length < 2 || top.raw !== m[2]) throw new Error(`Mismatched closing tag </${m[2]}>`);
      stack.pop();
    } else if (m[3] !== undefined) {
      const attrs = {};
      for (const a of m[4].matchAll(/([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) attrs[local(a[1])] = unesc(a[2] ?? a[3]);
      const el = { name: local(m[3]), raw: m[3], attrs, children: [], text: '' };
      top.children.push(el);
      if (!m[5]) stack.push(el);
    } else if (m[6] !== undefined) top.text += unesc(m[6]);
  }
  if (pos !== src.length) throw new Error('Malformed XML');
  if (stack.length !== 1) throw new Error(`Unclosed tag <${stack[stack.length - 1].raw}>`);
  if (root.children.length !== 1) throw new Error('XML must have exactly one root element');
  return root.children[0];
}

/** Find first descendant following a path of local names, e.g. get(el, 'AccountingSupplierParty', 'Party'). */
export function child(el, ...path) {
  let cur = el;
  for (const p of path) {
    cur = cur?.children.find((c) => c.name === p);
    if (!cur) return undefined;
  }
  return cur;
}
export const children = (el, name) => (el ? el.children.filter((c) => c.name === name) : []);
export const text = (el, ...path) => {
  const n = path.length ? child(el, ...path) : el;
  return n ? n.text.trim() : undefined;
};
