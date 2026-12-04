import React from 'react';
import { mission } from './mission-data';
import './mission.css';

const figma = 'https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=';
const hexValues = /#[0-9a-f]{6}/gi;

function Star({ color, size }) {
  return <img className="star" src={`${import.meta.env.BASE_URL}assets/foundation/${color}.svg`} width={size} height={size} alt="" />;
}

function Grid({ columns, children }) {
  return <div className={`mission-grid grid-${columns}`}>{children}</div>;
}

function Chapter({ id, theme = '', children }) {
  const [title, description] = mission.sections[id];
  return <section id={id} className={`chapter ${theme}`}>
    <div className="content">
      <header className="section-header"><h2>{title}</h2><p>{description}</p></header>
      {children}
    </div>
  </section>;
}

function Notice({ title, children, className = '' }) {
  return <aside className={`notice ${className}`}><h3 className="eyebrow">{title}</h3>{children}</aside>;
}

function Hero() {
  const [eyebrow, title, tagline, summary, total, unit, wanted, bosses, radar] = mission.hero;
  return <header className="mission-hero">
    <div className="skyline" aria-hidden="true">
      <div className="sun" />
      {mission.buildings.map(({ x, width, height, color, windows }) => <div key={x} className="building" style={{ '--x': x, '--w': width, '--h': height, '--fill': color }}>
        {windows.map(([left, top]) => <i key={`${left}-${top}`} style={{ '--x': left, '--y': top }} />)}
      </div>)}
    </div>
    <div className="hero-body">
      <div className="hero-copy"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="tagline">{tagline}</p><p className="hero-note">{summary}</p></div>
      <div className="hud">
        <p className="money"><strong>{total}</strong> {unit}</p>
        <p className="wanted-label">{wanted}</p>
        <div className="stars" aria-hidden="true">{Array.from({ length: 6 }, (_, index) => <Star key={index} color="gold" size={40} />)}</div>
        <p className="bosses">{bosses}</p>
      </div>
      <a className="radar-link" href="#missions">
        <span className="radar" aria-hidden="true">{mission.radar.map(([x, y, color]) => <i key={`${x}-${y}`} style={{ '--x': x, '--y': y, '--fill': color }} />)}</span>
        <span>{radar}</span>
      </a>
    </div>
  </header>;
}

function MissionList() {
  return <Chapter id="missions"><Grid columns={4}>{mission.missions.map(([label, title, description, state, node]) =>
    <a key={node} className={`mission card ${state === 'PASSED' ? 'passed' : 'open-case'}`} href={figma + node}>
      <span className="eyebrow">{label}</span><h3>{title}</h3><span className="mission-info">{description}</span><strong className="stamp">{state}</strong>
    </a>)}</Grid></Chapter>;
}

function Economy() {
  const [title, ...steps] = mission.wire;
  return <Chapter id="economy" theme="dark">
    <div className="economy-bar" aria-label="372 primitive, 73 semantic and 121 component tokens">
      {mission.accounts.map(({ copy: [label, amount], accent }) => <div key={label} style={{ '--share': Number(amount.slice(1)), '--accent': accent }}>{amount}</div>)}
    </div>
    <Grid columns={3}>{mission.accounts.map(({ copy: [label, amount, description, ...items], accent }) =>
      <article key={label} className="card account" style={{ '--accent': accent }}>
        <h3 className="eyebrow">{label}</h3><strong className="account-value">{amount}</strong><p>{description}</p><ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
      </article>)}</Grid>
    <Notice title={title} className="wire">{steps.map((step, index) => index % 2 === 0 && index < 5
      ? <code key={index} className="wire-chip">{step}</code>
      : <span key={index}>{step}</span>)}</Notice>
    <p className="after-note">{mission.economyNote}</p>
  </Chapter>;
}

function Palette() {
  return <Chapter id="stash">{mission.palettes.map(({ name, swatches }) => <div key={name}>
    <h3 className="eyebrow group-heading">{name}</h3>
    <Grid columns={11}>{swatches.map(([step, hex, contrast, stars]) => <article key={step} className="card swatch-card">
      <span className="paint" style={{ '--paint': hex }} aria-hidden="true" /><strong>{step}</strong><code>{hex}</code>
      <span className="stars" aria-hidden="true">{stars.map((color, i) => <Star key={i} color={color} size={16} />)}</span><small>{contrast}</small>
    </article>)}</Grid>
  </div>)}</Chapter>;
}

function ColourRoles() {
  const [title, note] = mission.roleNote;
  return <Chapter id="roles" theme="dark">
    {mission.roles.map(({ name, roles }) => <div key={name}><h3 className="eyebrow group-heading">{name}</h3>
      <Grid columns={4}>{roles.map(([role, values]) => {
        const [light, dark] = values.match(hexValues) || [];
        return <article className="card role-card" key={role}>
          <span className="split-swatch" aria-hidden="true" style={{ '--light': light, '--dark': dark }} />
          <div><h4>{role}</h4><code>{values}</code></div>
        </article>;
      })}</Grid></div>)}
    <Notice title={title}><p>{note}</p></Notice>
  </Chapter>;
}

function Typography() {
  return <Chapter id="typography">
    <Grid columns={4}>{mission.families.map(({ copy: [sample, name, token, use, note], accent }) =>
      <article key={name} className="card family-card" style={{ '--accent': accent }}>
        <span className="type-sample" style={{ '--sample-font': name === 'Georgia' ? 'Inter' : `"${name}"` }} aria-hidden="true">{sample}</span>
        <h3>{name}</h3><code>{token}</code><p>{use}</p>{note && <small className="caution">{note}</small>}
      </article>)}</Grid>
    <article className="card type-scale"><h3 className="eyebrow">{mission.sizeTitle}</h3>
      {mission.sizeRows.map(({ copy: [label, spec, sample], size }) => sample
        ? <div key={label} className="type-row"><div><strong>{label}</strong><small>{spec}</small></div><span style={{ '--sample-size': `${size}px` }}>{sample}</span></div>
        : <p key={label} className="after-note">{label}</p>)}
    </article>
    <Grid columns={2}>
      <article className="card type-options"><h3 className="eyebrow">{mission.weights}</h3><div className="chips">{mission.weightRows.map(([value, name]) =>
        <div key={value} className="chip"><strong>{value}</strong><small>{name}</small></div>)}</div></article>
      <article className="card type-options"><h3 className="eyebrow">{mission.tracking}</h3>{mission.trackingRows.map(([label, sample, spacing]) =>
        <div key={label} className="tracking-row"><code>{label}</code><strong style={{ '--tracking': `${spacing}px` }}>{sample}</strong></div>)}</article>
    </Grid>
    <Notice title={mission.semanticType.title}><dl>{mission.semanticType.rows.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl></Notice>
  </Chapter>;
}

function Spacing() {
  return <Chapter id="spacing" theme="dark"><Grid columns={2}>{mission.spacing.map(({ title, rows }, index) =>
    <article key={title} className={`spacing-card ${index ? 'notice' : 'card'}`}><h3 className="eyebrow">{title}</h3>
      {rows.map(({ copy: [label, value], bar }) => bar === null
        ? <p key={label} className="after-note">{label}</p>
        : <div key={label} className="spacing-row"><strong>{label}</strong>{index === 0 && <small>{value}</small>}
          <span className="measure" aria-hidden="true" style={{ '--bar': `${bar}px` }} />{index === 1 && <small>{value}</small>}</div>)}
    </article>)}</Grid></Chapter>;
}

function Radius() {
  return <Chapter id="radius">
    <Grid columns={6}>{mission.radii.map(([name, value, token, radius]) => <article key={name} className="card radius-card">
      <span className={`radius-shape ${name === 'full' ? 'pill-shape' : ''}`} aria-hidden="true" style={{ '--r': `${radius}px` }} />
      <h3>{name}</h3><small>{value}</small><code>{token}</code>
    </article>)}</Grid>
    <div className="chips radius-chips">{mission.radiusSteps.map((step, index) => <span className={index ? 'chip' : 'eyebrow'} key={step}>{step}</span>)}</div>
    <p className="after-note">{mission.radiusNote}</p>
  </Chapter>;
}

function TokenGroups() {
  return <Chapter id="tokens" theme="dark"><Grid columns={3}>{mission.tokens.map(({ head: [name, count], accent, items }) =>
    <article key={name} className="card token-card" style={{ '--accent': accent }}>
      <div className="token-head"><h3>{name}</h3><b>{count}</b></div><p className="eyebrow">Samples</p>
      <dl>{items.map(([token, value, color]) => <div key={token}><dt><i style={{ '--paint': color }} />{token}</dt><dd>{value}</dd></div>)}</dl>
    </article>)}</Grid></Chapter>;
}

function WantedBoard() {
  return <Chapter id="wanted" theme="wanted-section"><Grid columns={3}>{mission.cases.map(({ copy: [banner, code, title, description, result], meter }) =>
    <article key={code} className="card wanted-card">
      <p className="wanted-banner">{banner}</p><div className="wanted-body"><p className="eyebrow">{code}</p><h3>{title}</h3><p>{description}</p>
        <div className="segments" aria-hidden="true">{meter.map((color, index) => <i key={index} style={{ '--fill': color }} />)}</div>
        <strong className="result">{result}</strong>
      </div>
    </article>)}</Grid></Chapter>;
}

function MissionPassed() {
  const [title, description] = mission.closing;
  const [jobs, ...items] = mission.jobs;
  return <section className="chapter" id="mission-passed"><div className="content">
    <header><h2 className="display-title">{title}</h2><p className="respect-copy">{description}</p></header>
    <Grid columns={6}>{mission.rewards.map(({ copy: [name, detail], accent, star }) =>
      <article key={name} className="card respect-card" style={{ '--accent': accent }}><Star color={star} size={40} /><h3>{name}</h3><p>{detail}</p></article>)}</Grid>
    <Notice title={jobs} className="jobs"><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></Notice>
  </div></section>;
}

export default function DesignSystem() {
  const [footer, date] = mission.footer;
  return <>
    <a className="skip-link" href="#missions">Skip to missions</a>
    <main>
      <Hero /><MissionList /><Economy /><Palette /><ColourRoles /><Typography />
      <Spacing /><Radius /><TokenGroups /><WantedBoard /><MissionPassed />
    </main>
    <footer className="page-footer"><a href={figma + '1226-416'}>{footer}</a><span>{date}</span></footer>
  </>;
}

