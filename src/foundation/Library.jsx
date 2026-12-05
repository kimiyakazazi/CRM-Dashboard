import React, { useMemo, useState } from 'react';
import { Guide, guides } from './Guide';
import TokenDocumentation, { TokenDocumentationHero, tokenDocumentationUrl } from './TokenDocumentation';
import { libraryTheme } from './library-theme';
import { collections, formatValue, resolveToken, tokenModeOverrides, tokens } from './token-catalog';
import './library.css';

const source = 'https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM';
const pageSize = 30;
const kinds = { COLOR: 'Color', FLOAT: 'Number', STRING: 'Text', BOOLEAN: 'Boolean' };
const collectionLabel = name => name.replace(/^[^\p{L}]+/u, '').trim();
const orderedTokens = [...tokens].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

function Choice({ label, value, options, onChange }) {
  return <div className="library-choice" role="group" aria-label={label}>{options.map(([id, name]) =>
    <button type="button" aria-pressed={value === id} onClick={() => onChange(id)} key={id}>{name}</button>
  )}</div>;
}

function TokenRow({ row, onCopy }) {
  const { token, value, aliases, collection } = row;
  return <tr>
    <th scope="row"><code>{token.name}</code><small>{collection}</small></th>
    <td><span className="value-cell">
      {token.type === 'COLOR' && value !== 'Unresolved' && <span className="library-swatch" style={{ backgroundColor: value }} aria-hidden="true" />}
      <code>{value}</code>
    </span></td>
    <td className="token-alias">{aliases.length ? aliases.join(' → ') : '—'}</td>
    <td><button type="button" className="library-action" disabled={value === 'Unresolved'}
      aria-label={`Copy value for ${token.name}`} onClick={() => onCopy(token.name, value)}>Copy</button></td>
  </tr>;
}

function Tokens({ theme, setTheme }) {
  const [collectionId, setCollectionId] = useState('all');
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState('all');
  const [page, setPage] = useState(1);
  const [modeChoices, setModeChoices] = useState({});
  const [notice, setNotice] = useState('');
  const currentCollection = collections.find(collection => collection.id === collectionId);
  const modes = useMemo(() => ({ ...modeChoices, ...tokenModeOverrides(theme) }), [modeChoices, theme]);
  const rows = useMemo(() => orderedTokens.map(token => {
    const result = resolveToken(token, modes);
    return { token, value: formatValue(result.value, token.type), aliases: result.aliases,
      collection: collectionLabel(collections.find(collection => collection.id === token.collectionId).name) };
  }), [modes]);
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = rows.filter(({ token, collection, value, aliases }) => (
    (collectionId === 'all' || token.collectionId === collectionId)
    && (kind === 'all' || token.type === kind)
    && words.every(word => [token.name, collection, value, ...aliases].join(' ').toLowerCase().includes(word))
  ));
  const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));
  const activePage = Math.min(page, pageCount);

  async function copy(name, value) {
    try {
      await navigator.clipboard.writeText(value);
      setNotice(`Copied ${name}: ${value}`);
    } catch {
      setNotice('Clipboard access is unavailable. You can select and copy the displayed value.');
    }
  }

  function setMode(collection, modeId) {
    const mode = collection.modes.find(item => item.modeId === modeId);
    if (mode.name === 'LightMode' || mode.name === 'DarkMode') setTheme(mode.name === 'DarkMode' ? 'dark' : 'light');
    else setModeChoices(current => ({ ...current, [collection.id]: modeId }));
    setPage(1);
  }

  return <section id="token-explorer" aria-labelledby="tokens-heading" className="library-section">
    <div className="library-section-heading">
      <h2 id="tokens-heading">Token explorer</h2>
      <p>Primitives store raw values. Semantic tokens describe a role and can change with the mode. Component tokens reference values for a specific part or state.</p>
    </div>
    <div className="library-filters">
      <label className="library-search">Search tokens<input type="search" value={query} placeholder="Name, alias or value"
        onChange={event => { setQuery(event.target.value); setPage(1); }} /></label>
      <label>Collection<select value={collectionId} onChange={event => { setCollectionId(event.target.value); setPage(1); }}>
        <option value="all">All collections</option>
        {collections.map(collection => <option value={collection.id} key={collection.id}>{collectionLabel(collection.name)} ({collection.count})</option>)}
      </select></label>
      <label>Type<select value={kind} onChange={event => { setKind(event.target.value); setPage(1); }}>
        <option value="all">All types</option>
        {Object.entries(kinds).map(([id, label]) => <option value={id} key={id}>{label}</option>)}
      </select></label>
      {currentCollection?.modes.length > 1 && <label>Collection mode<select value={modes[currentCollection.id] || currentCollection.defaultModeId}
        onChange={event => setMode(currentCollection, event.target.value)}>
        {currentCollection.modes.map(mode => <option key={mode.modeId} value={mode.modeId}>{mode.name}</option>)}
      </select></label>}
    </div>
    <p className="library-result" role="status">{matches.length
      ? `Showing ${(activePage - 1) * pageSize + 1}–${Math.min(activePage * pageSize, matches.length)} of ${matches.length} tokens`
      : 'No tokens match these filters.'}</p>
    {matches.length > 0 && <div className="library-table-scroll"><table className="library-table">
      <thead><tr><th scope="col">Token</th><th scope="col">Resolved value</th><th scope="col">Alias chain</th><th scope="col">Copy</th></tr></thead>
      <tbody>{matches.slice((activePage - 1) * pageSize, activePage * pageSize).map(row =>
        <TokenRow key={row.token.id} row={row} onCopy={copy} />
      )}</tbody>
    </table></div>}
    {pageCount > 1 && <nav aria-label="Token pages" className="library-pagination">
      <button className="library-action" type="button" disabled={activePage === 1} onClick={() => setPage(activePage - 1)}>Previous</button>
      <span>Page {activePage} of {pageCount}</span>
      <button className="library-action" type="button" disabled={activePage >= pageCount} onClick={() => setPage(activePage + 1)}>Next</button>
    </nav>}
    <p className="library-status" aria-live="polite">{notice}</p>
  </section>;
}

function Playground() {
  const [variant, setVariant] = useState('primary');
  const [disabled, setDisabled] = useState(false);
  const [count, setCount] = useState(0);
  return <section aria-label="Button playground" className="library-playground">
    <div><h3>Button playground</h3><p>Change the variant, toggle Disabled, or test keyboard focus. This example uses the library’s saved token values.</p></div>
    <Choice label="Button variant" value={variant} options={ [['primary', 'Primary'], ['secondary', 'Secondary']] } onChange={setVariant} />
    <label className="library-checkbox"><input type="checkbox" checked={disabled} onChange={event => setDisabled(event.target.checked)} /> Disabled</label>
    <div className="playground-stage">
      <button type="button" className={`playground-button ${variant}`} disabled={disabled} onClick={() => setCount(value => value + 1)}>Save changes</button>
      <span role="status">{count ? `Activated ${count} ${count === 1 ? 'time' : 'times'}` : 'Ready to try'}</span>
    </div>
  </section>;
}

function ComponentLibrary({ initialComponent }) {
  const [selected, setSelected] = useState(initialComponent);
  const [tab, setTab] = useState('usage');
  const guide = guides.find(item => item.id === selected);
  return <section aria-labelledby="guides-heading" className="library-section">
    <div className="library-section-heading"><h2 id="guides-heading">Components</h2>
      <p>Open one of the {guides.length} guides for when to use a component, its states, developer handoff and known gaps. Verification figures describe the Figma reference.</p></div>
    <div className="guide-layout">
      <nav className="guide-nav" aria-label="Component guides">
        {guides.map(item => <button key={item.id} type="button" aria-current={item.id === selected ? 'true' : undefined}
          onClick={() => { setSelected(item.id); setTab('usage'); }}>{item.title}</button>)}
      </nav>
      <article className="guide-panel">
        <h3>{guide.title}</h3>
        <div className="guide-source">{[...guide.markdown.matchAll(/\[([^\]]+)\]\((https:\/\/www\.figma\.com\/[^ )]+)\)/g)]
          .slice(0, 3).map(([, title, href]) => <a href={href} key={href}>{title} ↗</a>)}</div>
        {selected === 'button' && <Playground />}
        <Choice label="Documentation view" value={tab} onChange={setTab}
          options={ [['usage', 'Usage guidance'], ['verification', 'Visual verification']] } />
        <Guide guide={guide} tab={tab} />
      </article>
    </div>
  </section>;
}

export default function Library({ initialComponent }) {
  const component = guides.some(guide => guide.id === initialComponent) ? initialComponent : 'button';
  const [section, setSection] = useState(initialComponent ? 'components' : 'tokens');
  const [theme, setTheme] = useState('light');
  const themeStyle = useMemo(() => libraryTheme(theme), [theme]);
  return <div className="foundation-library" data-mode={theme} style={themeStyle}>
    <a className="skip-link" href="#library-main">Skip to documentation</a>
    <header className="library-header">
      <a href="/design-system" className="library-brand"><img src="/assets/nexa-favicon.png" width="32" height="32" alt="" /> Foundation</a>
      <div className="library-links"><a href="?view=mission">Mission Edition</a><a href={tokenDocumentationUrl}>Figma ↗</a>
        <Choice label="Color mode" value={theme} onChange={setTheme} options={ [['light', 'Light'], ['dark', 'Dark']] } /></div>
    </header>
    <main id="library-main" className="library-main">
      <div className="token-doc-switcher"><Choice label="Design system sections" value={section} onChange={setSection}
        options={ [['tokens', 'Tokens'], ['components', 'Components']] } />
        {section === 'tokens' && <a href="#token-explorer">Jump to token explorer</a>}
      </div>
      <TokenDocumentationHero />
      {section === 'tokens'
        ? <><TokenDocumentation mode={theme} /><Tokens theme={theme} setTheme={setTheme} /></>
        : <ComponentLibrary initialComponent={component} />}
    </main>
    <footer className="library-footer"><a href="/">Nexa CRM Dashboard</a><a href={source}>Foundation source in Figma ↗</a></footer>
  </div>;
}
