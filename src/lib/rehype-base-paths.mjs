/** Rewrite root-relative src/href in Markdown so pages work under any base path. */
export function rehypeBasePaths({ base = '/' } = {}) {
  const prefix = base.replace(/\/$/, '');
  return (tree) => {
    const walk = (node) => {
      if (node.type === 'element' && node.properties) {
        for (const attr of ['src', 'href']) {
          const v = node.properties[attr];
          if (typeof v === 'string' && v.startsWith('/') && !v.startsWith('//') && prefix && !v.startsWith(prefix + '/')) {
            node.properties[attr] = prefix + v;
          }
        }
        if (node.tagName === 'img') {
          node.properties.loading = 'lazy';
          node.properties.decoding = 'async';
        }
        if (node.tagName === 'table') {
          // wrap wide tables so they scroll on phones
          return { wrap: true };
        }
      }
      if (node.children) {
        node.children = node.children.map((c) => {
          const r = walk(c);
          if (r && r.wrap) {
            return { type: 'element', tagName: 'div', properties: { className: ['table-wrap'] }, children: [c] };
          }
          return c;
        });
      }
      return null;
    };
    walk(tree);
  };
}
