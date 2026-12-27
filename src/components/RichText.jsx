/** Renders the stored article blocks. The HTML comes only from this project's own data files. */
export function RichText({ body }) {
  const blocks = [];
  body.forEach(([tag, text, html], i) => {
    const props = html ? { dangerouslySetInnerHTML: { __html: text } } : { children: text };
    if (tag === 'li') {
      const last = blocks[blocks.length - 1];
      const li = <li key={i} {...props} />;
      if (last?.list) last.list.push(li);
      else blocks.push({ key: i, list: [li] });
    } else {
      const Tag = tag;
      blocks.push({ key: i, node: <Tag key={i} {...props} /> });
    }
  });
  return <div className="rich">{blocks.map((b) => (b.list ? <ul key={b.key}>{b.list}</ul> : b.node))}</div>;
}
