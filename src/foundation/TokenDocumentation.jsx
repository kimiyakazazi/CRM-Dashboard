import React from 'react';
import { guides } from './Guide';
import { collections, formatValue, resolveToken, snapshotDate, tokenModeOverrides, tokens } from './token-catalog';
import { changes, componentSamples, coverage, findings, nextSteps, sectionCopy } from './token-documentation-data';
import './token-documentation.css';

export const tokenDocumentationUrl = 'https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1391-27514';

const byName = new Map(tokens.map(token => [token.name, token]));
const roles = ['Text', 'Icon', 'Background', 'Surface', 'Border'];
const light = tokenModeOverrides('light');
const dark = tokenModeOverrides('dark');
const typography = collections.find(collection => collection.modes.some(mode => mode.name === 'new font'));
const newFont = { [typography.id]: typography.modes.find(mode => mode.name === 'new font').modeId };
const primitiveCollections = ['1:49', '1:111', '1:237', '13:429'];
const semanticCollections = ['1:135', '9:427', '14:602', '9:420'];
const componentCollection = '16:625';
const tiers = [
  ['Primitives', 'Raw colour, size and type values. Use these to define semantic and component tokens.', primitiveCollections],
  ['Semantic', 'Named by role. Colour swaps between Light and Dark.', semanticCollections],
  ['Component', 'Aimed at one part of one component, such as a button background on hover.', [componentCollection]],
];
const count = ids => collections.filter(collection => ids.includes(collection.id)).reduce((total, item) => total + item.count, 0);
const spacing = tokens.filter(token => token.name.startsWith('Spacing/')).sort((a, b) => value(a.name) - value(b.name));
const radius = tokens.filter(token => token.collectionId === '9:420').sort((a, b) => value(a.name) - value(b.name));
const families = [
  ['family/glory', 'Headings and display numbers'],
  ['family/sans', 'Body, labels and UI text'],
  ['family/mono', 'Tabular numbers, IDs and code'],
  ['family/serif', 'Serif fallback'],
];
const sizeSteps = ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'];
const sizeLineHeights = [1, 2, 3, 4, 4, 5, 6, 7, 8];

function value(name, modes = light) {
  const token = byName.get(name);
  return formatValue(resolveToken(token, modes).value, token?.type);
}

function luminance(hex) {
  return [1, 3, 5].reduce((sum, i, channel) => {
    const component = parseInt(hex.slice(i, i + 2), 16) / 255;
    const linear = component <= 0.04045 ? component / 12.92 : ((component + 0.055) / 1.055) ** 2.4;
    return sum + linear * [0.2126, 0.7152, 0.0722][channel];
  }, 0);
}

function contrast(first, second) {
  const [low, high] = [luminance(first), luminance(second)].sort((a, b) => a - b);
  return (high + 0.05) / (low + 0.05);
}

function Ramp({ name, compact = false }) {
  const ramp = tokens.filter(token => token.name.startsWith(name + '/'))
    .sort((a, b) => Number(a.name.split('/')[1]) - Number(b.name.split('/')[1]));
  const white = value('Colors/white');
  return <ul className={`token-doc-ramp${compact ? ' compact' : ''}`} aria-label={`${name} scale`}>
    {ramp.map(token => {
      const step = token.name.split('/')[1];
      const hex = value(token.name);
      const ratio = contrast(hex, white);
      return <li key={token.id} style={{ '--swatch': hex, '--swatch-text': ratio >= 4.5 ? white : value('Colors/black') }}>
        {!compact && <span className="token-doc-ramp-swatch" aria-hidden="true" />}
        <strong>{step}</strong><code>{hex}</code>
        {!compact && <><span>{ratio.toFixed(2)}:1</span><small>{ratio >= 4.5 ? 'Text' : ratio >= 3 ? 'Non-text UI' : 'Decorative'}</small></>}
      </li>;
    })}
  </ul>;
}

export function TokenDocumentationHero() {
  const stats = [
    [tokens.length, 'Variables', `${collections.length} collections`],
    [count(primitiveCollections), 'Primitives', 'brand, neutral, global, type'],
    [count(semanticCollections), 'Semantic', 'colour, spacing, radius, type'],
    [count([componentCollection]), 'Component tokens', `${componentSamples.length} component families`],
    [guides.length, 'Components', 'documented in 3 frames each'],
  ];
  const snapshotLabel = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(snapshotDate));
  return <header className="token-doc-hero">
    <p className="token-doc-kicker">Nexa CRM · Design system</p>
    <h1>Foundation</h1>
    <p className="token-doc-lead">Colour, type, space and shape for the CRM Dashboard, plus the status of every documented component. Token values come from the Foundation Figma snapshot.</p>
    <dl className="token-doc-stats">{stats.map(([number, label, caption]) =>
      <div className="token-doc-card" key={label}><dt>{label}</dt><dd>{number}</dd><small>{caption}</small></div>
    )}</dl>
    <Ramp name="Brand" compact />
    <p className="token-doc-date">Last updated <time dateTime={snapshotDate}>{snapshotLabel}</time></p>
  </header>;
}

function Section({ index, children }) {
  const [title, description] = sectionCopy[index - 1];
  return <section className="token-doc-section" aria-labelledby={`token-doc-${index}`}>
    <h2 id={`token-doc-${index}`}><span aria-hidden="true">{index}</span>{title}</h2>
    <p className="token-doc-lead">{description}</p>
    {children}
  </section>;
}

function Architecture() {
  const example = 'button/Outline/destructive/text-icon/hover';
  const { aliases } = resolveToken(byName.get(example), light);
  return <>
    <div className="token-doc-grid three">{tiers.map(([name, description, ids], i) =>
      <article className="token-doc-card" key={name}>
        <small className="token-doc-kicker">Tier {i + 1}</small><h3>{name}</h3>
        <strong className="token-doc-count">{count(ids)}</strong><p>{description}</p>
        <ul className="token-doc-list">{ids.map(id => {
          const collection = collections.find(item => item.id === id);
          const label = collection.name.replace(/^[^\p{L}]+/u, '').trim().replace('Redius', 'Radius');
          return <li key={id}><code>{label} · {collection.count}</code></li>;
        })}</ul>
      </article>
    )}</div>
    <p className="token-doc-card token-doc-example">
      <strong>Example</strong><code>{example}</code><span aria-hidden="true">→</span>
      {aliases.map(alias => <React.Fragment key={alias}><code>{alias}</code><span aria-hidden="true">→</span></React.Fragment>)}
      <code>{value(example)}</code><span>{contrast(value(example), value('Colors/red/50')).toFixed(2)}:1 on <code>Colors/red/50</code></span>
    </p>
  </>;
}

function ColourRoles() {
  return <>
    {roles.map(role => {
      const group = tokens.filter(token => token.collectionId === '1:135' && token.name.startsWith(role + '/'));
      return <article className="token-doc-card" key={role}>
        <h3>{role} <small>{group.length} roles</small></h3>
        <ul className="token-doc-grid four token-doc-list">{group.map(token => {
          const left = value(token.name, light);
          const right = value(token.name, dark);
          return <li className="token-doc-role" key={token.id}>
            <span className="token-doc-split" aria-hidden="true" style={{ background: `linear-gradient(90deg, ${left} 50%, ${right} 50%)` }} />
            <div><code>{token.name}</code><small>Light {left} · Dark {right}</small></div>
          </li>;
        })}</ul>
      </article>;
    })}
    <aside className="token-doc-card token-doc-note"><strong>Worth reviewing</strong><p>
      <code>Text/tertiary</code> is {value('Text/tertiary')} in both modes and measures {contrast(value('Text/tertiary'), value('Colors/white')).toFixed(2)}:1 on white.
      Error, success, warning and info borders share their background tints.
    </p></aside>
  </>;
}

function Typography() {
  const weights = tokens.filter(token => token.name.startsWith('weight/'));
  const tracking = tokens.filter(token => token.name.startsWith('tracking/'));
  const semantic = [
    ['Label/MD', `${value('Label/MD/fontsize')} px · line height ${value('Label/MD/lineheight')} · weight ${value('Label/MD/weight')}`],
    ...['SM', 'MD'].map(size => [`Badge/${size}`, `${value(`Badge/${size}/fontsize`)} px · line height ${value(`Badge/${size}/lineheight`)}`]),
    ['Badge/Count', `${value('Badge/Count/fontsize')} px`],
    ['Fontname', `Default: ${value('Fontname')} · New font: ${value('Fontname', newFont)}`],
    ['Published text style', 'Label/md, Inter 16'],
  ];
  return <>
    <div className="token-doc-grid four">{families.map(([token, usage]) => <article className="token-doc-card" key={token}>
      <span className="token-doc-count" style={{ fontFamily: value(token) }} aria-hidden="true">Aa</span>
      <h3>{value(token)}</h3><code>{token}</code><p>{usage}</p>
    </article>)}</div>
    <article className="token-doc-card">
      <h3>Size scale</h3>
      <dl className="token-doc-specs">{sizeSteps.map((step, index) => {
        const name = `size/${step}`;
        const size = value(name);
        const lineHeight = value(`leading/${sizeLineHeights[index]}`);
        return <div key={name}><dt><code>{name}</code><small>{size} px · line height {lineHeight}</small></dt>
          <dd style={{ fontSize: `${size}px`, lineHeight: lineHeight / size }}>Quarterly pipeline review</dd></div>;
      })}</dl>
      <p>Display sizes {['6xl', '7xl', '8xl', '9xl'].map(step => `${step} (${value('size/' + step)} px)`).join(', ')}</p>
    </article>
    <div className="token-doc-grid two">
      <article className="token-doc-card"><h3>Weights</h3>
        <ul className="token-doc-list token-doc-weights">{weights.map(token =>
          <li key={token.id}><strong style={{ fontWeight: value(token.name) }}>{value(token.name)}</strong><small>{token.name.split('/')[1]}</small></li>
        )}</ul>
      </article>
      <article className="token-doc-card"><h3>Tracking</h3>
        <dl className="token-doc-specs">{tracking.map(token => <div key={token.id}>
          <dt><code>{token.name.split('/')[1]} · {value(token.name)} px</code></dt>
          <dd style={{ letterSpacing: `${value(token.name)}px` }}>Design system</dd>
        </div>)}</dl>
      </article>
    </div>
    <article className="token-doc-card"><h3>Semantic typography · {typography.count} variables · {typography.modes.length} modes</h3>
      <dl className="token-doc-specs">{semantic.map(([name, spec]) => <div key={name}><dt><code>{name}</code></dt><dd>{spec}</dd></div>)}</dl>
    </article>
  </>;
}

function SpacingScale({ semantic = false }) {
  const scale = semantic ? tokens.filter(token => token.collectionId === '9:427') : spacing.filter(token => Number(value(token.name)) <= 128);
  const maximum = Math.max(...scale.map(token => Number(value(token.name))));
  return <article className="token-doc-card"><h3>{semantic ? `Semantic · ${scale.length} variables` : `Global steps · ${spacing.length} variables`}</h3>
    <dl className="token-doc-specs token-doc-bars">{scale.map(token => <div key={token.id}><dt><code>{token.name}</code></dt>
      <dd><small>{value(token.name)} px</small><span className="token-doc-bar-track" aria-hidden="true"><span style={{ width: `${Number(value(token.name)) / maximum * 100}%` }} /></span>
        {semantic && <code>{resolveToken(token, light).aliases[0]}</code>}
      </dd></div>)}</dl>
    {!semantic && <p>Steps above 128 px cover larger layout blocks.</p>}
  </article>;
}

function Radius() {
  const globals = tokens.filter(token => token.name.startsWith('Redius/'));
  return <>
    <ul className="token-doc-radius">{radius.map(token => <li className="token-doc-card" key={token.id}>
      <span aria-hidden="true" style={{ borderRadius: `${value(token.name)}px` }} />
      <strong>{token.name}</strong><small>{value(token.name)} px</small><code>{resolveToken(token, light).aliases[0]}</code>
    </li>)}</ul>
    <div className="token-doc-card"><h3>Global steps</h3>
      <ul className="token-doc-list token-doc-weights">{globals.map(token => <li key={token.id}><code>{token.name} = {value(token.name)}</code></li>)}</ul>
    </div>
  </>;
}

function ComponentTokens({ mode }) {
  const modes = tokenModeOverrides(mode);
  return <div className="token-doc-grid three">{componentSamples.map(([family, samples]) =>
    <article className="token-doc-card" key={family}>
      <h3 className="token-doc-family">{family}<span>{tokens.filter(token => token.collectionId === componentCollection && token.name.startsWith(family + '/')).length}</span></h3>
      <small className="token-doc-kicker">Samples</small>
      <dl className="token-doc-specs">{samples.map(sample => {
        const name = `${family}/${sample}`;
        const resolved = value(name, modes);
        return <div key={name}><dt><code>{sample}</code></dt><dd>
          {byName.get(name)?.type === 'COLOR' && <span className="library-swatch" aria-hidden="true" style={{ backgroundColor: resolved }} />}
          <code>{resolved}</code>
        </dd></div>;
      })}</dl>
    </article>
  )}</div>;
}

function ReportTable({ headers, children }) {
  return <div className="guide-table-scroll token-doc-table" tabIndex={0}><table>
    <thead><tr>{headers.map(heading => <th key={heading} scope="col">{heading}</th>)}</tr></thead>
    <tbody>{children}</tbody>
  </table></div>;
}

export default function TokenDocumentation({ mode }) {
  return <div className="token-documentation">
    <Section index={1}><Architecture /></Section>
    <Section index={2}>{['Brand', 'Neutral'].map(name =>
      <article className="token-doc-card" key={name}><h3>{name} scale</h3><Ramp name={name} /></article>
    )}</Section>
    <Section index={3}><ColourRoles /></Section>
    <Section index={4}><Typography /></Section>
    <Section index={5}><div className="token-doc-grid two"><SpacingScale /><SpacingScale semantic /></div></Section>
    <Section index={6}><Radius /></Section>
    <Section index={7}><ComponentTokens mode={mode} /></Section>
    <Section index={8}><ReportTable headers={['Component', 'Group', 'Docs', 'Status', 'Open finding']}>
      {coverage.map(([name, group, finding]) => {
        const guide = guides.find(item => item.title === name) || guides.find(item => item.id === name.toLowerCase().replaceAll(' ', '-'));
        return <tr key={name}><th scope="row">{guide ? <a href={`?component=${guide.id}`}>{name}</a> : name}</th>
          <td>{group}</td><td>3 frames</td><td><span className={`token-doc-status ${finding ? 'warning' : 'success'}`}>{finding ? 'Open finding' : 'Documented'}</span></td>
          <td>{finding || 'None recorded'}</td></tr>;
      })}
    </ReportTable></Section>
    <Section index={9}><ReportTable headers={['Finding', 'Where', 'Measured', 'Target', 'Progress']}>
      {findings.map(([name, location, measured, target, progress]) => <tr key={name}>
        <th scope="row">{name}</th><td>{location}</td><td>{measured}</td><td>{target}</td>
        <td>{progress === null ? 'Not measured per size' : <progress value={progress} max="100" aria-label={`Progress for ${name}`} />}</td>
      </tr>)}
    </ReportTable><p className="token-doc-date">Progress compares the measured value with its target.</p></Section>
    <Section index={10}><div className="token-doc-grid two">
      {[['What changed', changes], ['Waiting for a decision', nextSteps]].map(([heading, items]) =>
        <article className="token-doc-card" key={heading}><h3>{heading}</h3><ul className="token-doc-checklist">
          {items.map(item => <li key={item}>{item}</li>)}
        </ul></article>
      )}
    </div></Section>
  </div>;
}
