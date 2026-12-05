import React from 'react';

const guidesByPath = import.meta.glob('../../docs/components/*.md', { eager: true, query: '?raw', import: 'default' });
export const guides = Object.entries(guidesByPath)
  .filter(([path]) => !path.endsWith('/README.md'))
  .map(([path, markdown]) => ({
    id: path.split('/').at(-1).replace('.md', ''),
    title: markdown.match(/^# (.+)$/m)?.[1] || path,
    markdown: markdown.replace(/\r\n/g, '\n'),
  }))
  .sort((a, b) => a.title.localeCompare(b.title));

function decode(text) {
  return text.replace(/\\([|*_])/g, '$1')
    .replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&amp;', '&');
}

function inline(text) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\(https:\/\/[^ )]+\)|<br>)/g);
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) return <code key={i}>{decode(part.slice(1, -1))}</code>;
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{decode(part.slice(2, -2))}</strong>;
    if (part === '<br>') return <br key={i} />;
    const link = part.match(/^\[([^\]]+)\]\((https:\/\/[^ )]+)\)$/);
    if (link) return <a key={i} href={link[2]}>{link[1]}</a>;
    return decode(part);
  });
}

const tableCells = row => row.trim().slice(1, -1).split(/(?<!\\)\|/).map(cell => cell.trim());

function GuideBlock({ block }) {
  const lines = block.split('\n');
  if (lines[0].startsWith('|') && /^\|\s*[-:]/.test(lines[1] || '')) {
    return <div className="guide-table-scroll"><table>
      <thead><tr>{tableCells(lines[0]).map((cell, index) => <th key={index} scope="col">{inline(cell)}</th>)}</tr></thead>
      <tbody>{lines.slice(2).map((line, i) => <tr key={i}>{tableCells(line).map((cell, index) => <td key={index}>{inline(cell)}</td>)}</tr>)}</tbody>
    </table></div>;
  }
  if (lines.every(line => /^- /.test(line))) return <ul>{lines.map((line, i) => <li key={i}>{inline(line.slice(2))}</li>)}</ul>;
  const heading = block.match(/^(#{2,4}) (.+)$/);
  if (heading) {
    const Heading = `h${Math.min(heading[1].length + 1, 5)}`;
    return <Heading>{inline(heading[2])}</Heading>;
  }
  return <p>{inline(lines.join(' '))}</p>;
}

export function Guide({ guide, tab }) {
  const heading = tab === 'usage' ? 'Usage guidance' : 'Visual verification';
  const body = guide.markdown.split(`## ${heading}\n`)[1]?.split(/^## /m)[0] || '';
  return <div className="guide-body">
    {body.trim().split(/\n\s*\n/).filter(Boolean).map((block, index) => <GuideBlock key={index} block={block} />)}
  </div>;
}
