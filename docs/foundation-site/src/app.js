{
const D = window.NexaDS, h = React.createElement, DATA = window.DOCS_DATA;
const FIGMA = 'https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3';
const DS = 'https://claude.ai/artifact/5gWoDoytvRYGWFhz2zeREb';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const toastEl = document.getElementById('toast');
let toastT;
function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 1600); }
function copy(text, label) {
  try { navigator.clipboard.writeText(text).then(() => toast((label || 'Copied') + ' ✓'), () => toast('Copy is blocked here — select the text instead')); }
  catch (e) { toast('Copy is blocked here — select the text instead'); }
}

/* ---- tiny JSX / CSS highlighter ---- */
function hl(code) {
  let out = '', i = 0;
  const s = code;
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(<\/?[A-Za-z][\w.]*)|(\b[a-zA-Z-]+(?==))|([{}()=\/>;:])/g;
  let m;
  while ((m = re.exec(s))) {
    out += esc(s.slice(i, m.index));
    const cls = m[1] ? 't-com' : m[2] ? 't-str' : m[3] ? 't-tag' : m[4] ? 't-attr' : 't-pun';
    out += '<span class="' + cls + '">' + esc(m[0]) + '</span>';
    i = re.lastIndex;
  }
  return out + esc(s.slice(i));
}
const CODES = [];
function codeHTML(code) { const k = CODES.push(code) - 1; return `<div class="code"><button class="copy" data-copy="${k}">Copy</button><pre><code>${hl(code)}</code></pre></div>`; }
const codeBlock = code => `<div class="codeblock">${codeHTML(code)}</div>`;

/* ---- mounts ---- */
const MOUNTS = {}; let mountN = 0; const roots = [];
function mount(fn) { const id = 'm' + (mountN++); MOUNTS[id] = fn; return `<div data-mount="${id}" style="display:contents"></div>`; }
function demo(fn, code, opts = {}) {
  return `<div class="demo"><div class="stage${opts.left ? ' left' : ''}">${mount(fn)}</div><div class="bar"><span>${esc(opts.caption || 'Preview')}</span><button class="lbtn" data-toggle-code aria-expanded="false">View code</button></div><div hidden>${codeHTML(code)}</div></div>`;
}
let PAGE = '';
const H = (lvl, id, text) => `<h${lvl} id="${PAGE}-${id}">${esc(text)}<button class="anchor" data-anchor="${PAGE}-${id}" aria-label="Copy link to ${esc(text)}">#</button></h${lvl}>`;
const table = (head, rows, cls = '') => `<div class="scroll"><table class="${cls}"><thead><tr>${head.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td${typeof c === 'object' && c && c.num ? ' class="num"' : ''}>${typeof c === 'object' && c ? c.html : c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const c = s => `<code>${esc(s)}</code>`;

/* ---- navigation ---- */
const COMPONENTS = ['Button', 'Tag', 'TextField', 'Select', 'Checkbox', 'SearchBar', 'Tabs', 'SegmentedControl', 'Pagination', 'NavItem', 'Sidebar', 'Tooltip', 'CountBadge', 'DatePicker', 'DateField', 'DateTimePicker', 'StatCard', 'GoalCard', 'DealCard', 'ContactCard', 'ContactDrawer', 'LeadStageTracker', 'ActivityShield', 'EmptyIllustration'];
const NAV = [
  ['Getting started', [['introduction', 'Introduction']]],
  ['Foundations', [['colors', 'Colors'], ['typography', 'Typography'], ['spacing', 'Spacing'], ['radius', 'Radius']]],
  ['Components', COMPONENTS.map(n => [n === 'Button' ? 'button' : null, n])]
];
const ORDER = ['introduction', 'colors', 'typography', 'spacing', 'radius', 'button'];
const TITLES = { introduction: 'Introduction', colors: 'Colors', typography: 'Typography', spacing: 'Spacing', radius: 'Radius', button: 'Button' };
const side = document.getElementById('side');
function drawSide(filter = '') {
  const f = filter.trim().toLowerCase();
  side.innerHTML = NAV.map(([g, items]) => {
    const list = items.filter(([, t]) => !f || t.toLowerCase().includes(f));
    if (!list.length) return '';
    return `<h4>${esc(g)}</h4>` + list.map(([id, t]) => id ? `<a href="#${id}" data-page="${id}"${id === PAGE ? ' aria-current="page"' : ''}>${esc(t)}</a>` : `<a class="soon" aria-disabled="true">${esc(t)}<span>Next</span></a>`).join('');
  }).join('') || '<p style="padding:0 12px;font-size:14px;color:var(--Text-secondary)">No pages match.</p>';
}

/* ---- pages ---- */
const P = {};

P.introduction = () => `
<p class="crumb">Getting started</p>
<h1>Nexa Foundation</h1>
<p class="lede">The design system behind the Nexa CRM dashboard: calm neutral surfaces, one deep sky-blue brand colour, and components for focused sales work. Every value on these pages is read from the Figma file <strong>Foundation / Nexa-CRM</strong>.</p>
<div class="chips">${mount(() => h('div', { className: 'nx-row', style: { gap: 8 } }, h(D.Tag, { color: 'info', variant: 'dot' }, '566 variables'), h(D.Tag, { color: 'neutral', variant: 'dot' }, '30 components'), h(D.Tag, { color: 'success', variant: 'dot' }, 'Light theme passes 4.5:1'), h(D.Tag, { color: 'warning', variant: 'dot' }, 'Dark theme incomplete')))}</div>
${H(2, 'start', 'Start here')}
<div class="cards">
  <a href="#colors"><b>Colors</b><span>Semantic colours in Light and Dark, brand and neutral scales, primitives.</span></a>
  <a href="#typography"><b>Typography</b><span>Inter, semantic text styles and the type scale.</span></a>
  <a href="#spacing"><b>Spacing</b><span>The 4px grid with semantic gaps and paddings.</span></a>
  <a href="#button"><b>Button</b><span>Live playground, examples, styling reference and API.</span></a>
</div>
${H(2, 'install', 'Use it in a page')}
<p>Load the tokens, the component styles, React 18 and the bundle. The components are then on <code>window.NexaDS</code>.</p>
${codeBlock(`<link rel="stylesheet" href="tokens.css" />
<link rel="stylesheet" href="components/bundle.css" />
<script src="react.production.min.js"><\/script>
<script src="react-dom.production.min.js"><\/script>
<script src="components/bundle.js"><\/script>

<script>
  const { Button } = window.NexaDS;
  ReactDOM.createRoot(root).render(<Button icon="add">Add contact</Button>);
<\/script>`)}
${H(2, 'layers', 'How tokens are layered')}
<p>Tokens resolve through five layers, exactly as in Figma. Build with <strong>semantic</strong> tokens; components use their own <strong>component</strong> tokens; primitives are the raw scale.</p>
${table(['Layer', 'Figma collection', 'Example'], [
  ['Primitives', 'Global Tokens', c('--Colors-sky-700')], ['Brand and neutral', 'Brand Tokens · Neutral Tokens', c('--Brand-500')],
  ['Semantic colours', '⭐ Semantic Colors (Light / Dark)', c('--Text-brand')], ['Semantic space, radius, type', '⭐ Semantic Spacing · Redius · Typography', c('--Padding-XL')],
  ['Component tokens', '💎 Component Tokens', c('--button-Filled-primary-background-default')]])}
<p>Names keep the file's spelling (<code>Redius</code>, <code>teritiary</code>, <code>blackT</code>) so code and Figma match.</p>`;

function swatch(t) {
  return `<button class="sw" data-copy-text="var(--${esc(t.n)})" title="${esc(t.u)}"><span class="chip"><i style="background:${esc(t.l)}"></i><i style="background:${esc(t.d)}"></i></span><span class="meta"><b>${esc(t.n)}</b><small>${esc(t.l)} · ${esc(t.d)}</small><small>${esc(t.la)}${t.da !== t.la ? ' · ' + esc(t.da) : ''}</small></span></button>`;
}
function ramp(name, hexes, note) {
  return `<div class="ramp-row"><div class="nm">${esc(name)}<span>${esc(note || '')}</span></div><div class="ramp">${hexes.map((x, i) => { const step = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'][i]; return `<button style="background:${esc(x)};color:${i < 5 ? '#111827' : '#fff'}" data-copy-text="var(--${esc(name.replace(/\//g, '-'))}-${step})" title="${esc(name)}/${step} ${esc(x)}">${step}</button>`; }).join('')}</div></div>`;
}
P.colors = () => {
  const groups = ['Background', 'Surface', 'Text', 'Border', 'Icon'];
  return `
<p class="crumb">Foundations</p>
<h1>Colors</h1>
<p class="lede">Neutral-first surfaces with a single brand blue. Each swatch shows its Light value on the left and its Dark value on the right. Click a swatch to copy its CSS variable.</p>
${H(2, 'semantic', 'Semantic colors')}
<p>Use these in product UI. They switch between Light and Dark automatically. The second line under each name shows the token it points to.</p>
${groups.map(g => H(3, 'sem-' + g.toLowerCase(), g) + `<div class="swgrid">${DATA.semantic.filter(t => t.n.startsWith(g + '-')).map(swatch).join('')}</div>`).join('')}
${H(2, 'scales', 'Brand and neutral scales')}
<p>The default modes are shown: Brand uses <code>Colors/Bluedark</code> and Neutral uses <code>Colors/gray</code>. The file also has Brand modes indigo, Lemon, Orange and bluedark, and a Neutral mode zinc.</p>
${ramp('Brand', DATA.brand, 'Brand Tokens · default')}${ramp('Neutral', DATA.neutral, 'Neutral Tokens · gray')}
${H(2, 'primitives', 'Primitive palettes')}
<p>The raw scale from Global Tokens. Reach for these only through a semantic or component token.</p>
${Object.entries(DATA.palettes).map(([k, v]) => ramp('Colors/' + k, v)).join('')}
<p>Plus <code>Colors-black</code> #000000, <code>Colors-white</code> #ffffff and <code>Colors-blackT</code> #1f2937.</p>
${H(2, 'component', 'Component tokens')}
<p>Each component maps its parts to semantic tokens. ${Object.values(DATA.comp).reduce((a, b) => a + b.length, 0)} tokens in ${Object.keys(DATA.comp).length} groups.</p>
${Object.entries(DATA.comp).map(([g, list]) => `<details class="note" style="padding:10px 14px"><summary style="cursor:pointer;font-weight:600">${esc(g)} <span style="color:var(--Text-secondary);font-weight:400">· ${list.length}</span></summary>${table(['Token', 'Points to', 'Light'], list.map(t => [c('--' + t.n), c(t.a), { html: `<span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${esc(t.v)};vertical-align:-1px;margin-right:6px;border:1px solid var(--Border-secondary)"></span>${esc(t.v)}`, num: true }]))}</details>`).join('')}
${H(2, 'usage', 'Usage')}
${codeBlock(`.card {
  background: var(--Surface-primary-default);
  border: 1px solid var(--Border-secondary);
  color: var(--Text-primary);
}
.card a { color: var(--Text-brand); }`)}
${H(2, 'a11y', 'Accessibility')}
${table(['Pair (Light)', 'Ratio', ''], DATA.contrast.map(r => [esc(r[0]), { html: r[1].toFixed(2) + ':1', num: true }, `<span class="${r[1] >= r[2] ? 'pass' : 'fail'}">${r[1] >= r[2] ? 'Pass' : 'Below ' + r[2] + ':1'}</span>`]))}
<div class="note warn"><strong>Dark theme is incomplete in the Figma source.</strong> Many component tokens point straight at primitives (for example <code>button/Ghost/text-icon</code> → <code>Brand/700</code>), so they stay dark on dark. Values are shown as they are in the file.</div>`;
};

P.typography = () => `
<p class="crumb">Foundations</p>
<h1>Typography</h1>
<p class="lede">Inter throughout. Controls use 14 Medium; the semantic styles cover button labels and badges; headings use the scale in Semi Bold.</p>
${H(2, 'families', 'Font families')}
${table(['Token', 'Stack', 'Sample'], Object.entries(DATA.type.families).map(([k, v]) => [c('--font-' + k), esc(v), `<span style="font-family:${esc(v)};font-size:18px">Lena Fischer · €18,500</span>`]))}
${DATA.type.groups.map(g => H(2, 'g-' + g.name.split(' ')[0].toLowerCase(), g.name) + g.styles.map(s => `<div class="spec"><div class="k"><b style="color:var(--Text-primary)">${esc(s.name)}</b><code>${esc(s.fontSize)}${s.lineHeight ? ' / ' + esc(s.lineHeight) : ''} · ${esc(s.fontWeight)}</code></div><div style="font-size:${esc(s.fontSize)};${s.lineHeight ? 'line-height:' + esc(s.lineHeight) + ';' : 'line-height:1.15;'}font-weight:${esc(s.fontWeight)};overflow-wrap:anywhere">${parseInt(s.fontSize) > 40 ? 'Pipeline' : 'Follow up with Lena on pricing'}</div><div></div><p style="margin:2px 0 0;font-size:13px">${esc(s.usage || '')}</p></div>`).join('')).join('')}
${H(2, 'weights', 'Weights, leading and tracking')}
${table(['Token', 'Value'], DATA.weight.map(t => [c('--' + t.name), { html: esc(t.value), num: true }]).concat(DATA.leading.map(t => [c('--' + t.name), { html: esc(t.value), num: true }])).concat(DATA.tracking.map(t => [c('--' + t.name), { html: esc(t.value), num: true }])))}
${H(2, 'usage', 'Usage')}
${codeBlock(`.page-title { font: 600 var(--size-2xl, 24px)/32px var(--font-sans); }
/* Semantic styles compile to classes too */
<span class="Label-MD">Save changes</span>`)}`;

P.spacing = () => `
<p class="crumb">Foundations</p>
<h1>Spacing</h1>
<p class="lede">A 4px grid. Semantic gaps and paddings name the common choices; the primitive steps cover everything else.</p>
${H(2, 'semantic', 'Semantic spacing')}
${DATA.spacing.filter(t => !t.name.startsWith('Spacing-')).map(t => `<div class="sp-row"><code>--${esc(t.name)}</code><span style="text-align:right;font-variant-numeric:tabular-nums">${esc(t.value)}</span><span><i style="width:${parseInt(t.value) * 4}px;max-width:100%"></i><small style="color:var(--Text-secondary)">${esc(t.usage.split(' Figma')[0])}</small></span></div>`).join('')}
${H(2, 'primitive', 'Primitive steps')}
${DATA.spacing.filter(t => t.name.startsWith('Spacing-')).map(t => `<div class="sp-row"><code>--${esc(t.name)}</code><span style="text-align:right;font-variant-numeric:tabular-nums">${esc(t.value)}</span><span><i style="width:${Math.min(parseInt(t.value), 384)}px;max-width:100%"></i></span></div>`).join('')}
${H(2, 'usage', 'Usage')}
${codeBlock(`.card { padding: var(--Padding-XL); display: grid; gap: var(--Gap-LG); }
.page { display: grid; gap: var(--Layout-Section-gap); }`)}`;

P.radius = () => `
<p class="crumb">Foundations</p>
<h1>Radius</h1>
<p class="lede">Rounded but not soft: controls use 12px, cards 20px, and pills are fully round.</p>
${H(2, 'semantic', 'Semantic radius')}
<div class="rad">${DATA.radius.filter(t => /^Redius-[a-z]/.test(t.name) || t.name === 'button-Radius').map(t => `<div><i style="border-radius:${esc(t.value)}"></i><code>--${esc(t.name)}</code><br><span style="color:var(--Text-secondary)">${esc(t.value)} · ${esc(t.usage.split(' Figma')[0])}</span></div>`).join('')}</div>
${H(2, 'primitive', 'Primitive radius')}
<div class="rad">${DATA.radius.filter(t => /^Redius-[0-9f]/.test(t.name)).map(t => `<div><i style="border-radius:${esc(t.value)}"></i><code>--${esc(t.name)}</code><br><span style="color:var(--Text-secondary)">${esc(t.value)}</span></div>`).join('')}</div>`;

/* ---- Button page ---- */
const VAR = ['primary', 'secondary', 'ghost', 'destructive'], SIZES = ['md', 'sm', 'tiny'], POS = ['none', 'left', 'right', 'only'], ICONS = ['add', 'sms', 'user', 'calendar', 'more', 'search'], STATES = ['default', 'hover', 'pressed', 'focus'];
function btnCode(p) {
  const a = [];
  if (p.variant !== 'primary') a.push(`variant="${p.variant}"`);
  if (p.size !== 'md') a.push(`size="${p.size}"`);
  if (p.pos !== 'none') a.push(`icon="${p.icon}"`);
  if (p.pos === 'right' || p.pos === 'only') a.push(`iconPosition="${p.pos}"`);
  if (p.pos === 'only') a.push(`label="${p.label}"`);
  if (p.disabled) a.push('disabled');
  if (p.state !== 'default') a.push(`state="${p.state}" // docs only`);
  const open = '<Button' + (a.length ? ' ' + a.join(' ') : '');
  return `import { Button } from "nexa-foundation";\n\n` + (p.pos === 'only' ? open + ' />' : `${open}>\n  ${p.label}\n</Button>`);
}
function Playground() {
  const init = { variant: 'primary', size: 'md', pos: 'left', icon: 'add', label: 'Add contact', disabled: false, state: 'default' };
  const [p, setP] = React.useState(init);
  const [k, setK] = React.useState(0);
  const set = (key, v) => setP(Object.assign({}, p, { [key]: v }));
  const code = btnCode(p);
  const cap = s => s[0].toUpperCase() + s.slice(1);
  return h(React.Fragment, null,
    h('div', { className: 'play' },
      h('div', { className: 'stage' }, h(D.Button, { variant: p.variant, size: p.size, icon: p.pos === 'none' ? undefined : p.icon, iconPosition: p.pos === 'none' ? 'left' : p.pos, label: p.label, disabled: p.disabled, state: p.state }, p.label)),
      h('div', { className: 'ctrl', key: k },
        h('div', { className: 'head' }, 'Controls', h('button', { className: 'lbtn', onClick: () => { setP(init); setK(k + 1); } }, 'Reset')),
        h(D.Select, { label: 'variant', size: 'medium', options: VAR.map(cap), defaultValue: VAR.indexOf(p.variant), onChange: i => set('variant', VAR[i]) }),
        h('div', null, h('div', { className: 'lbl' }, 'size'), h(D.SegmentedControl, { size: 'sm', 'aria-label': 'size', options: ['MD', 'SM', 'Tiny'], defaultValue: SIZES.indexOf(p.size), onChange: i => set('size', SIZES[i]) })),
        h(D.Select, { label: 'iconPosition', size: 'medium', options: POS.map(cap), defaultValue: POS.indexOf(p.pos), onChange: i => set('pos', POS[i]) }),
        p.pos !== 'none' ? h(D.Select, { label: 'icon', size: 'medium', options: ICONS, defaultValue: ICONS.indexOf(p.icon), onChange: i => set('icon', ICONS[i]) }) : null,
        h(D.TextField, { label: 'children', size: 'medium', defaultValue: p.label, onChange: e => set('label', e.target.value || 'Button') }),
        h(D.Select, { label: 'state (docs only)', size: 'medium', options: STATES.map(cap), defaultValue: STATES.indexOf(p.state), onChange: i => set('state', STATES[i]) }),
        h(D.Checkbox, { label: 'disabled', size: 'sm', checked: p.disabled, onChange: v => set('disabled', v) }))),
    h('div', { className: 'codeblock' }, h('div', { className: 'code' },
      h('button', { className: 'copy', onClick: () => copy(code, 'Code copied') }, 'Copy'),
      h('pre', null, h('code', { dangerouslySetInnerHTML: { __html: hl(code) } })))));
}
const row = (...kids) => h('div', { className: 'nx-row', style: { justifyContent: 'center' } }, ...kids);
P.button = () => `
<p class="crumb">Components · Actions</p>
<h1>Button</h1>
<p class="lede">Buttons start an action: saving, adding, sending or deleting. Four styles carry the hierarchy and three sizes follow the density of the UI around them.</p>
<div class="chips">${mount(() => h('div', { className: 'nx-row', style: { gap: 8 } },
  h('a', { href: FIGMA, className: 'lbtn out', target: '_blank', rel: 'noopener' }, 'Figma · 378:1775'),
  h('a', { href: DS, className: 'lbtn out', target: '_blank', rel: 'noopener' }, 'Design system'),
  h('button', { className: 'lbtn', onClick: () => copy('import { Button } from "nexa-foundation";', 'Import copied') }, 'Copy import')))}</div>
<div class="note warn dark-note">You are viewing the Dark theme. Its component tokens are incomplete in Figma, so some buttons below (secondary, ghost) read dark on dark. They are shown exactly as the file defines them.</div>
${mount(() => h(Playground))}
${H(2, 'usage', 'Usage')}
${codeBlock(`import { Button } from "nexa-foundation";

export function SaveBar() {
  return <Button onClick={save}>Save changes</Button>;
}`)}
${H(2, 'examples', 'Examples')}
${H(3, 'variants', 'Variants')}
<p>Use one <strong>primary</strong> per section. <strong>secondary</strong> supports it, <strong>ghost</strong> is for rows and toolbars, <strong>destructive</strong> is for actions that delete.</p>
${demo(() => row(h(D.Button, null, 'Primary'), h(D.Button, { variant: 'secondary' }, 'Secondary'), h(D.Button, { variant: 'ghost' }, 'Ghost'), h(D.Button, { variant: 'destructive' }, 'Destructive')),
`<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>`)}
${H(3, 'sizes', 'Sizes')}
<p>Pick the size by the density of the surrounding UI. Only <code>md</code> reaches the 44px touch target.</p>
${demo(() => row(h(D.Button, { size: 'md' }, 'Medium · 44'), h(D.Button, { size: 'sm' }, 'Small · 36'), h(D.Button, { size: 'tiny' }, 'Tiny · 28')),
`<Button size="md">Medium · 44</Button>
<Button size="sm">Small · 36</Button>
<Button size="tiny">Tiny · 28</Button>`)}
${H(3, 'icons', 'With icons')}
<p>An icon on the left reinforces the action; on the right it says the action moves forward or opens something.</p>
${demo(() => row(h(D.Button, { icon: 'add' }, 'Add contact'), h(D.Button, { variant: 'secondary', icon: 'sms' }, 'Email'), h(D.Button, { variant: 'ghost', icon: 'calendar', iconPosition: 'right' }, 'Schedule')),
`<Button icon="add">Add contact</Button>
<Button variant="secondary" icon="sms">Email</Button>
<Button variant="ghost" icon="calendar" iconPosition="right">Schedule</Button>`)}
${H(3, 'icon-only', 'Icon only')}
<p>Only for familiar icons. Always give a <code>label</code>; add a Tooltip when the icon could be unclear.</p>
${demo(() => row(h(D.Tooltip, { label: 'More actions', open: true }, h(D.Button, { variant: 'ghost', size: 'sm', icon: 'more', iconPosition: 'only', label: 'More actions' })), h(D.Button, { size: 'sm', icon: 'add', iconPosition: 'only', label: 'Add contact' }), h(D.Button, { variant: 'secondary', size: 'sm', icon: 'search', iconPosition: 'only', label: 'Search' })),
`<Tooltip label="More actions">
  <Button variant="ghost" size="sm" icon="more" iconPosition="only" label="More actions" />
</Tooltip>
<Button size="sm" icon="add" iconPosition="only" label="Add contact" />`)}
${H(3, 'disabled', 'Disabled')}
<p>Disabled buttons are exempt from contrast rules. Prefer explaining what is missing near the button over disabling it silently.</p>
${demo(() => row(...VAR.map(v => h(D.Button, { key: v, variant: v, disabled: true }, v[0].toUpperCase() + v.slice(1)))),
`<Button disabled>Primary</Button>
<Button variant="secondary" disabled>Secondary</Button>`)}
${H(3, 'states', 'Interactive states')}
<p>Real states come from the pointer and keyboard. The <code>state</code> prop only freezes a look for documentation like this.</p>
${demo(() => h('div', { className: 'nx-col', style: { gap: 12 } }, ...VAR.map(v => h('div', { key: v, className: 'nx-row' }, ...STATES.map(s => h(D.Button, { key: s, variant: v, size: 'sm', state: s }, s[0].toUpperCase() + s.slice(1)))))),
`<Button state="hover">Hover</Button>
<Button state="pressed">Pressed</Button>
<Button state="focus">Focus</Button>`, { caption: 'Rows: primary, secondary, ghost, destructive' })}
${H(3, 'form', 'Form actions')}
<p>Secondary before primary, right-aligned, with the primary label naming the result.</p>
${demo(() => h('div', { style: { width: 'min(420px,100%)', display: 'flex', justifyContent: 'flex-end', gap: 8 } }, h(D.Button, { variant: 'secondary', size: 'sm' }, 'Cancel'), h(D.Button, { size: 'sm' }, 'Save contact')),
`<footer className="modal-actions">
  <Button variant="secondary" size="sm">Cancel</Button>
  <Button size="sm">Save contact</Button>
</footer>`)}
${H(3, 'confirm', 'Destructive confirmation')}
${demo(() => h('div', { style: { width: 'min(420px,100%)', display: 'flex', justifyContent: 'flex-end', gap: 8 } }, h(D.Button, { variant: 'ghost', size: 'sm' }, 'Keep contact'), h(D.Button, { variant: 'destructive', size: 'sm' }, 'Delete contact')),
`<Button variant="ghost" size="sm">Keep contact</Button>
<Button variant="destructive" size="sm">Delete contact</Button>`)}
${H(2, 'a11y', 'Accessibility')}
<ul><li>Renders a native <code>&lt;button type="button"&gt;</code>: Enter and Space activate it.</li><li>Icon-only buttons take their accessible name from <code>label</code>.</li><li>Focus shows a 2px ring outside the button, never removed.</li></ul>
${table(['Style', 'Default', 'Hover', 'Pressed', 'Focus'], DATA.btnContrast.map(r => [r[0], ...r.slice(1).map(x => `<span class="pass">${x.toFixed(2)}:1</span>`)]))}
<p>Measured on white in the Light theme; every style passes 4.5:1.</p>
${H(2, 'customization', 'Customization')}
<p>Components read their component tokens, so a surface can re-point them without touching the component. This example only shows the mechanism; it adds no new values.</p>
${codeBlock(`/* Re-point a button token to another existing semantic token */
.toolbar {
  --button-Ghost-text-icon: var(--Text-primary);
}`)}
${H(2, 'styling', 'Styling reference')}
${H(3, 'classes', 'CSS classes')}
${table(['Class', 'What it sets'], [[c('.nx-btn'), 'Base: inline-flex, gap, radius <code>--button-Radius</code>, 500 weight'], [c('.nx-btn--md / --sm / --tiny'), 'Height 44 / 36 / 28, padding, font 16 / 14 / 12'], [c('.nx-btn--primary / --secondary / --ghost / --destructive'), 'Colours for the style'], [c('.nx-btn--only'), 'Square, icon-only'], [c('.is-hover / .is-pressed / .is-focus / .is-disabled'), 'Frozen states for documentation']])}
${H(3, 'interactive', 'Interactive states')}
${table(['State', 'Selector', 'Primary tokens'], [['Hover', c(':hover, .is-hover'), c('--button-Filled-primary-background-hover')], ['Pressed', c(':active, .is-pressed'), c('--button-Filled-primary-background-pressed')], ['Focus', c(':focus-visible, .is-focus'), c('--button-Focus-ring') + ' 2px, offset 2px'], ['Disabled', c(':disabled, .is-disabled'), c('--button-Disabled-background') + ' · ' + c('--button-Disabled-text-icon')]])}
${H(3, 'tokens', 'Tokens by style')}
${table(['Style', 'Tokens'], [['Primary', c('--button-Filled-primary-background-default · -hover · -pressed') + '<br>' + c('--button-Filled-primary-text-icon')], ['Secondary', c('--button-Outline-secondary-brand-default · -hover · -pressed') + '<br>text and border share it'], ['Ghost', c('--button-Ghost-text-icon · -hover · -pressed') + '<br>' + c('--button-Ghost-background-hover · -pressed')], ['Destructive', c('--button-Outline-destructive-background-*') + '<br>' + c('--button-Outline-destructive-text-icon-*') + ' · ' + c('--button-Outline-destructive-border-default')], ['Shape', c('--button-Radius') + ' (12px)']])}
${H(2, 'api', 'API reference')}
${H(3, 'props', 'Button props')}
${table(['Prop', 'Type', 'Default', 'Description'], [
  [c('variant'), c("'primary' | 'secondary' | 'ghost' | 'destructive'"), c("'primary'"), 'Visual hierarchy. Figma: Style.'],
  [c('size'), c("'md' | 'sm' | 'tiny'"), c("'md'"), 'Height 44, 36 or 28px. Figma: Size.'],
  [c('icon'), c('IconName'), '—', 'Icon name from Icon.names.'],
  [c('iconPosition'), c("'left' | 'right' | 'only'"), c("'left'"), 'Where the icon sits. Figma: Icon.'],
  [c('label'), c('string'), '—', 'Accessible name for icon-only buttons.'],
  [c('disabled'), c('boolean'), c('false'), 'Disables the button. Figma: State=Disabled.'],
  [c('state'), c("'default' | 'hover' | 'pressed' | 'focus'"), c("'default'"), 'Freezes a look. Documentation only.'],
  [c('type'), c("'button' | 'submit' | 'reset'"), c("'button'"), 'Native button type.'],
  [c('onClick'), c('(e) => void'), '—', 'Click handler.'],
  [c('children'), c('ReactNode'), '—', 'The label: short, verb first.']])}
${H(2, 'gaps', 'Known gaps')}
<ul><li>No loading state yet (Figma has none either).</li><li>Sizes <code>sm</code> and <code>tiny</code> are below the 44px touch target.</li><li>In the Dark theme, secondary and ghost text measure 1.88:1 because their tokens point at <code>Brand/700</code>.</li></ul>
${H(2, 'related', 'Related')}
<div class="cards"><a href="#colors"><b>Colors</b><span>Where the button tokens resolve.</span></a><a href="${DS}" target="_blank" rel="noopener"><b>Tooltip</b><span>Pair it with icon-only buttons.</span></a></div>`;


/* ---- component page specs ---- */
const TODAY = new Date(2026, 11, 6);
const ex = (id, title, text, render, code, opts) => ({ id, title, text, render, code, opts });
const C5 = ['neutral', 'success', 'warning', 'error', 'info'];
const cap = s => s[0].toUpperCase() + s.slice(1);
const SPECS = [
{ id: 'tag', name: 'Tag', group: 'Display', figma: '408:1156', lede: 'A short status or category label: lead status, deal stage or a filter chip. Five colours, three styles and two sizes.',
  play: { controls: [{ k: 'color', type: 'select', options: C5, def: 'neutral' }, { k: 'variant', type: 'seg', options: ['filled', 'outlined', 'dot'], def: 'filled' }, { k: 'size', type: 'seg', options: ['md', 'sm'], def: 'md' }, { k: 'children', type: 'text', def: 'Qualified' }, { k: 'removable', type: 'bool', def: false, code: false }],
    render: p => h(D.Tag, { color: p.color, variant: p.variant, size: p.size, onRemove: p.removable ? () => toast('Removed') : undefined }, p.children),
    extra: p => p.removable ? { onRemove: '{handleRemove}' } : {} },
  examples: [
    ex('colors', 'Colors', 'Each colour maps to its own tag tokens. The word names the status, so colour is never the only signal.', () => row(...C5.map(c => h(D.Tag, { key: c, color: c }, cap(c)))), C5.map(c => `<Tag color="${c}">${cap(c)}</Tag>`).join('\n')),
    ex('styles', 'Styles', 'Filled for status, outlined for quieter metadata, dot for dense tables.', () => row(h(D.Tag, { color: 'info' }, 'Filled'), h(D.Tag, { color: 'info', variant: 'outlined' }, 'Outlined'), h(D.Tag, { color: 'info', variant: 'dot' }, 'Dot')), `<Tag color="info">Filled</Tag>\n<Tag color="info" variant="outlined">Outlined</Tag>\n<Tag color="info" variant="dot">Dot</Tag>`),
    ex('sizes', 'Sizes', null, () => row(h(D.Tag, { color: 'success' }, 'MD · 28'), h(D.Tag, { color: 'success', size: 'sm' }, 'SM · 24')), `<Tag color="success">MD · 28</Tag>\n<Tag color="success" size="sm">SM · 24</Tag>`),
    ex('removable', 'Removable filter', 'onRemove adds a remove button with an accessible name.', () => row(h(D.Tag, { onRemove: () => toast('Removed Vienna') }, 'Vienna'), h(D.Tag, { onRemove: () => toast('Removed Owner') }, 'Owner: Kimiya')), `<Tag onRemove={() => removeFilter("city")}>Vienna</Tag>`)],
  a11y: ['Keep the text to one or two words.', 'The remove button is named "Remove <text>".', 'Do not use a Tag as a button; use Button for actions.'],
  tokens: [['Filled', '--tag-<color>-background · --tag-<color>-text'], ['Outlined', '--tag-<color>-border · --tag-<color>-text'], ['Dot', '--tag-<color>-dot · --Text-primary'], ['Shape', '--Redius-full']],
  specs: [['MD', '28px high · 0 10px · gap 6 · 14 Medium'], ['SM', '24px high · 0 8px · gap 4 · 12 Medium'], ['Dot', '8px circle, 4px padding']],
  props: [['color', "'neutral' | 'success' | 'warning' | 'error' | 'info'", "'neutral'", 'Figma: Color.'], ['variant', "'filled' | 'outlined' | 'dot'", "'filled'", 'Figma: Style.'], ['size', "'md' | 'sm'", "'md'", 'Figma: Size.'], ['icon', 'IconName', '—', 'Leading icon (Figma Type=Icon).'], ['onRemove', '() => void', '—', 'Adds a remove button (Figma Type=Action).'], ['children', 'ReactNode', '—', 'The label.']],
  gaps: ['Outlined borders (e.g. tag-neutral-border) are decorative and below 3:1; the text carries the meaning.'], related: ['button', 'countbadge'] },

{ id: 'textfield', name: 'TextField', group: 'Inputs', figma: '437:1080', lede: 'One line of input with a label, optional icon, and helper or error text.',
  play: { controls: [{ k: 'label', type: 'text', def: 'Email' }, { k: 'placeholder', type: 'text', def: 'lena@northwind.com' }, { k: 'size', type: 'seg', options: ['large', 'medium', 'small'], def: 'large' }, { k: 'icon', type: 'select', options: ['none', 'sms', 'user', 'search', 'calendar'], def: 'sms' }, { k: 'helper', type: 'text', def: 'We never share it.' }, { k: 'error', type: 'text', def: '' }, { k: 'optional', type: 'bool', def: false }, { k: 'disabled', type: 'bool', def: false }],
    render: p => h(D.TextField, Object.assign({}, p, { icon: p.icon === 'none' ? undefined : p.icon, error: p.error || undefined })) },
  examples: [
    ex('sizes', 'Sizes', 'Large 44px for forms, medium 36px for dialogs and filters, small 28px for dense rows.', () => h('div', { className: 'nx-col' }, h(D.TextField, { label: 'Large', placeholder: 'Large · 44' }), h(D.TextField, { label: 'Medium', size: 'medium', placeholder: 'Medium · 36' }), h(D.TextField, { label: 'Small', size: 'small', placeholder: 'Small · 28' })), `<TextField label="Large" />\n<TextField label="Medium" size="medium" />\n<TextField label="Small" size="small" />`),
    ex('error', 'Error', 'Say what is wrong and how to fix it.', () => h(D.TextField, { label: 'Phone', size: 'medium', defaultValue: '+43 660', error: 'Enter a full phone number.' }), `<TextField label="Phone" error="Enter a full phone number." />`),
    ex('optional', 'Optional and disabled', null, () => h('div', { className: 'nx-col' }, h(D.TextField, { label: 'Company', optional: true, size: 'medium', placeholder: 'Northwind' }), h(D.TextField, { label: 'Owner', size: 'medium', disabled: true, defaultValue: 'Kimiya' })), `<TextField label="Company" optional />\n<TextField label="Owner" disabled defaultValue="Kimiya" />`)],
  a11y: ['The label is linked to the input; always provide one.', 'Helper and error text are linked with aria-describedby; errors set aria-invalid.', 'Placeholder is an example, never the label.'],
  tokens: [['Box', '--field-background-default · --field-border-default'], ['Hover / focus', '--field-border-hover · --field-border-focused (2px)'], ['Error', '--field-border-error · --field-text-error'], ['Disabled', '--field-background-disabled · --field-text-disabled'], ['Text', '--field-text-label · --field-text-input · --field-text-placeholder · --field-text-helper']],
  specs: [['Large', '44px · 12px padding · gap 8 · icon 20'], ['Medium', '36px · 12px padding · gap 6 · icon 16'], ['Small', '28px · 8px padding · gap 4 · label 12'], ['Radius', '--Redius-md']],
  props: [['label', 'string', '—', 'Visible label.'], ['placeholder', 'string', '—', 'Example value.'], ['size', "'large' | 'medium' | 'small'", "'large'", 'Figma: Size.'], ['icon', 'IconName', '—', 'Leading icon.'], ['helper', 'string', '—', 'Helper text.'], ['error', 'string', '—', 'Error message; sets the Error state.'], ['optional', 'boolean', 'false', 'Shows "(optional)".'], ['disabled', 'boolean', 'false', ''], ['value / defaultValue', 'string', '—', ''], ['onChange', '(e) => void', '—', '']],
  gaps: ['field-border-default measures 1.47:1, below 3:1 for control borders.'], related: ['select', 'searchbar'] },

{ id: 'select', name: 'Select', group: 'Inputs', figma: '680:1274', lede: 'Pick one option from a short list. A combobox button with a listbox popup.',
  play: { controls: [{ k: 'label', type: 'text', def: 'Pipeline' }, { k: 'size', type: 'seg', options: ['large', 'medium', 'small'], def: 'large' }, { k: 'placeholder', type: 'text', def: 'Select an option' }, { k: 'error', type: 'text', def: '' }, { k: 'disabled', type: 'bool', def: false }],
    render: p => h('div', { style: { minHeight: 230 } }, h(D.Select, Object.assign({}, p, { error: p.error || undefined, options: ['Onboarding support', 'Annual renewal', 'CRM rollout', 'Consulting'] }))),
    extra: () => ({ options: ['Onboarding support', 'Annual renewal', 'CRM rollout', 'Consulting'] }) },
  examples: [
    ex('open', 'Open list', 'The selected option is Semi Bold in Text-brand with a check.', () => h('div', { style: { minHeight: 240 } }, h(D.Select, { label: 'Owner', icon: 'user', options: ['Kimiya', 'Reza', 'Lena'], defaultValue: 0, open: true })), `<Select label="Owner" icon="user" options={["Kimiya", "Reza", "Lena"]} defaultValue={0} />`),
    ex('states', 'Error and disabled', null, () => h('div', { className: 'nx-col' }, h(D.Select, { label: 'Source', size: 'medium', options: ['Website'], error: 'Choose a source.' }), h(D.Select, { label: 'Locked', size: 'medium', options: ['A'], disabled: true })), `<Select label="Source" error="Choose a source." options={sources} />\n<Select label="Locked" disabled options={[]} />`)],
  a11y: ['Down opens the list; Up and Down move; Enter picks; Escape closes.', 'role="combobox" with aria-expanded and aria-activedescendant.'],
  tokens: [['Field', 'same as TextField: --field-*'], ['List', '--field-background-default · --field-border-default · --shadow-tooltip'], ['Active option', '--nav-item-background-hover'], ['Selected option', '--Text-brand']],
  specs: [['Large', '44px · 14px padding · gap 10 · value 16'], ['Option', '35px rows · 9/10 padding · radius 12'], ['List', '4px padding · 2px gap']],
  props: [['label', 'string', '—', ''], ['options', '(string | {label})[]', '—', ''], ['value / defaultValue', 'number | null', 'null', 'Index.'], ['onChange', '(index) => void', '—', ''], ['placeholder', 'string', "'Select an option'", ''], ['size', "'large' | 'medium' | 'small'", "'large'", ''], ['icon', 'IconName', '—', ''], ['helper / error', 'string', '—', ''], ['disabled', 'boolean', 'false', ''], ['open', 'boolean', '—', 'Force open (docs).']],
  gaps: ['Medium and small sizes follow TextField; the list shadow reuses shadow-tooltip.'], related: ['textfield'] },

{ id: 'checkbox', name: 'Checkbox', group: 'Inputs', figma: '703:1203', lede: 'Turn one option on or off, or select several rows. Supports indeterminate for "some selected".',
  play: { controls: [{ k: 'label', type: 'text', def: 'Send welcome email' }, { k: 'size', type: 'seg', options: ['md', 'sm'], def: 'md' }, { k: 'labelPosition', type: 'seg', options: ['right', 'left'], def: 'right' }, { k: 'indeterminate', type: 'bool', def: false }, { k: 'disabled', type: 'bool', def: false }],
    render: p => h(D.Checkbox, p) },
  examples: [
    ex('states', 'States', null, () => row(h(D.Checkbox, { label: 'Unchecked' }), h(D.Checkbox, { label: 'Checked', defaultChecked: true }), h(D.Checkbox, { label: 'Indeterminate', indeterminate: true }), h(D.Checkbox, { label: 'Focus', state: 'focus' })), `<Checkbox label="Checked" defaultChecked />\n<Checkbox label="Indeterminate" indeterminate />`),
    ex('sizes', 'Sizes and disabled', null, () => row(h(D.Checkbox, { size: 'sm', label: 'Small' }), h(D.Checkbox, { label: 'Disabled', disabled: true }), h(D.Checkbox, { label: 'Disabled checked', disabled: true, checked: true })), `<Checkbox size="sm" label="Small" />\n<Checkbox label="Disabled" disabled />`)],
  a11y: ['Native input: Space toggles, the label is clickable.', 'Without a visible label pass aria-label.'],
  tokens: [['Box', '--checkbox-background-* · --checkbox-border-* (1.5px)'], ['Checked', '--checkbox-checked-* · --checkbox-icon'], ['Focus', '--checkbox-focus-ring (3px)'], ['Disabled', '--checkbox-disabled-*']],
  specs: [['MD', '24px box · radius 6 · gap 10 · 14 Medium'], ['SM', '16px box · radius 2 · gap 8 · 13 Medium']],
  props: [['checked / defaultChecked', 'boolean', 'false', ''], ['indeterminate', 'boolean', 'false', ''], ['label', 'string', '—', ''], ['labelPosition', "'right' | 'left'", "'right'", ''], ['size', "'md' | 'sm'", "'md'", ''], ['disabled', 'boolean', 'false', ''], ['onChange', '(checked, e) => void', '—', '']],
  gaps: ['The unchecked border measures 1.47:1, below 3:1.'], related: ['contactcard'] },

{ id: 'searchbar', name: 'SearchBar', group: 'Inputs', figma: '756:1387', lede: 'The global search field in the top bar, with a search icon and a shortcut hint.',
  play: { controls: [{ k: 'placeholder', type: 'text', def: 'Search customers' }, { k: 'shortcut', type: 'text', def: '⌘K' }, { k: 'disabled', type: 'bool', def: false }], render: p => h(D.SearchBar, p) },
  examples: [ex('default', 'Default and disabled', null, () => h('div', { className: 'nx-col' }, h(D.SearchBar, { placeholder: 'Search customers' }), h(D.SearchBar, { placeholder: 'Disabled', disabled: true, shortcut: false })), `<SearchBar placeholder="Search customers" />\n<SearchBar disabled shortcut={false} />`)],
  a11y: ['type="search" with an accessible name from placeholder or aria-label.', 'The shortcut chip is only a hint: bind the key in the app.'],
  tokens: [['Box', '--field-background-default · --field-border-default'], ['Icon / text', '--field-icon-default · --field-text-placeholder'], ['Shortcut chip', '--Surface-secondary-default · --Text-secondary']],
  specs: [['Size', '440 × 40 · padding 0 10 0 14 · gap 10 · radius 12'], ['Icon', '18px']],
  props: [['placeholder', 'string', "'Search'", ''], ['value / defaultValue', 'string', '—', ''], ['onChange', '(e) => void', '—', ''], ['shortcut', 'string | false', "'⌘K'", ''], ['disabled', 'boolean', 'false', '']], gaps: [], related: ['textfield'] },

{ id: 'tabs', name: 'Tabs', group: 'Navigation', figma: '1557:1189', lede: 'Switch between views of one record, such as Overview, Activities and Files.',
  play: { controls: [{ k: 'size', type: 'seg', options: ['md', 'sm'], def: 'md' }, { k: 'icons', type: 'bool', def: false }, { k: 'counts', type: 'bool', def: true, code: false }],
    render: p => h(D.Tabs, { size: p.size, 'aria-label': 'Contact sections', items: [{ label: 'Overview', icon: p.icons ? 'user' : undefined }, { label: 'Activities', icon: p.icons ? 'clock' : undefined, count: p.counts ? 3 : undefined }, { label: 'Files', icon: p.icons ? 'building' : undefined, count: p.counts ? 2 : undefined }], panels: ['Overview panel', 'Activities panel', 'Files panel'].map(t => h('p', { style: { margin: 0, fontSize: 14 } }, t)) }),
    extra: () => ({ items: '[{ label: "Overview" }, { label: "Activities", count: 3 }, { label: "Files", count: 2 }]' }) },
  examples: [
    ex('states', 'States', 'Hover and Pressed show a neutral indicator; Selected is brand, Semi Bold.', () => h('div', { className: 'nx-row', style: { gap: 0 } }, ...['default', 'hover', 'pressed', 'focus'].map(s => h(D.Tab, { key: s, label: cap(s), state: s })), h(D.Tab, { label: 'Selected', selected: true }), h(D.Tab, { label: 'Disabled', disabled: true })), `<Tab label="Selected" selected />\n<Tab label="Disabled" disabled />`, { left: true }),
    ex('icons', 'With icons, small', null, () => h(D.Tabs, { size: 'sm', items: [{ label: 'Overview', icon: 'user' }, { label: 'Email', icon: 'sms' }, { label: 'Calendar', icon: 'calendar' }] }), `<Tabs size="sm" items={[{ label: "Overview", icon: "user" }, …]} />`, { left: true })],
  a11y: ['role="tablist" / "tab" / "tabpanel" with aria-selected and aria-controls.', 'Left and Right arrows, Home and End move between tabs (roving tabindex).'],
  tokens: [['Default', '--Text-secondary'], ['Hover / pressed', '--Text-primary · indicator --Border-primary-hover · pressed fill --Background-secondary'], ['Selected', '--Text-brand · indicator --Background-brand'], ['Focus', '--button-Focus-ring'], ['Divider', '--Border-primary-default']],
  specs: [['MD', '41px · 12/16 padding · 14'], ['SM', '32px · 8/12 padding · 13'], ['Indicator', '2px']],
  props: [['items', '{label, icon?, count?, disabled?}[]', '—', ''], ['value / defaultValue', 'number', '0', ''], ['onChange', '(index) => void', '—', ''], ['size', "'md' | 'sm'", "'md'", ''], ['icons', 'boolean', 'true', 'Set false to hide icons.'], ['panels', 'ReactNode[]', '—', 'Renders the active panel.']],
  gaps: ['Hover / Pressed indicators measure 2.54:1 and 2.31:1.', 'Both sizes are under 44px.'], related: ['segmentedcontrol'] },

{ id: 'segmentedcontrol', name: 'SegmentedControl', group: 'Navigation', figma: '770:631', lede: 'Change how one view is shown or filtered. For moving between content, use Tabs.',
  play: { controls: [{ k: 'size', type: 'seg', options: ['md', 'sm'], def: 'md' }, { k: 'selection', type: 'seg', options: ['single', 'multiple'], def: 'single' }],
    render: p => h(D.SegmentedControl, { key: p.selection, size: p.size, selection: p.selection, 'aria-label': 'View', options: ['List', 'Board', 'Calendar'], defaultValue: p.selection === 'multiple' ? [0] : 0 }),
    extra: () => ({ options: ['List', 'Board', 'Calendar'] }) },
  examples: [ex('filters', 'Multiple selection', 'Selected items show a check.', () => h(D.SegmentedControl, { size: 'sm', selection: 'multiple', defaultValue: [0, 1], options: ['Calls', 'Emails', 'Notes', { label: 'Tasks', disabled: true }] }), `<SegmentedControl size="sm" selection="multiple" options={["Calls", "Emails", "Notes"]} />`)],
  a11y: ['Single: radiogroup with aria-checked. Multiple: toggle buttons with aria-pressed.'],
  tokens: [['Container', '--segmented-container-background · --segmented-container-border'], ['Item', '--segmented-item-hover · --segmented-text-default'], ['Selected', '--segmented-item-selected-background · --segmented-text-selected']],
  specs: [['MD', 'items 32px · 0 14px · radius 8 · 14'], ['SM', 'items 24px · 0 10px · radius 6 · 13'], ['Container', '4px padding · gap 4 · radius 12']],
  props: [['options', '(string | {label, disabled})[]', '—', ''], ['value / defaultValue', 'number | number[]', '0', ''], ['onChange', '(value) => void', '—', ''], ['size', "'md' | 'sm'", "'md'", ''], ['selection', "'single' | 'multiple'", "'single'", '']], gaps: [], related: ['tabs'] },

{ id: 'pagination', name: 'Pagination', group: 'Navigation', figma: '888:986', lede: 'Move through long tables one page at a time.',
  play: { controls: [{ k: 'total', type: 'select', options: ['5', '12', '40'], def: '12' }, { k: 'size', type: 'seg', options: ['md', 'sm'], def: 'md' }, { k: 'container', type: 'seg', options: ['filled', 'none'], def: 'filled' }],
    render: p => h(D.Pagination, { key: p.total, total: +p.total, defaultPage: 6 > +p.total ? 1 : 6, size: p.size, container: p.container }), num: ['total'] },
  examples: [ex('small', 'Small, no container', null, () => h(D.Pagination, { total: 5, size: 'sm', container: 'none' }), `<Pagination total={5} size="sm" container="none" />`)],
  a11y: ['nav landmark labelled "Pagination"; the current page has aria-current="page".', 'Previous and Next are named buttons.'],
  tokens: [['Item', '--pagination-item-text-default · --pagination-item-background-hover'], ['Selected', '--pagination-item-background-selected · --pagination-item-text-selected'], ['Container', '--pagination-container-background · --pagination-container-border']],
  specs: [['MD', '40px items · radius 8 · 15 Medium'], ['SM', '32px items · radius 6 · 13 Medium']],
  props: [['total', 'number', '10', 'Number of pages.'], ['page / defaultPage', 'number', '1', ''], ['onChange', '(page) => void', '—', ''], ['size', "'md' | 'sm'", "'md'", ''], ['container', "'filled' | 'none'", "'filled'", '']], gaps: ['Container padding (10px) is approximated.'], related: [] },

{ id: 'navitem', name: 'NavItem', group: 'Navigation', figma: '466:1401', lede: 'One sidebar entry: icon, label and an optional count or dot. Collapsed shows the icon only.',
  play: { controls: [{ k: 'label', type: 'text', def: 'Contacts' }, { k: 'icon', type: 'select', options: ['user', 'calendar', 'sms', 'building', 'clock'], def: 'user' }, { k: 'active', type: 'bool', def: true }, { k: 'collapsed', type: 'bool', def: false }, { k: 'dot', type: 'bool', def: false }, { k: 'disabled', type: 'bool', def: false }],
    render: p => h(D.NavItem, Object.assign({ badge: p.dot ? undefined : 6 }, p)), extra: p => p.dot ? {} : { badge: '{6}' } },
  examples: [ex('list', 'In a list', null, () => h('div', { className: 'nx-col', style: { gap: 4 } }, h(D.NavItem, { label: 'Dashboard', icon: 'calendar' }), h(D.NavItem, { label: 'Contacts', icon: 'user', active: true, badge: 6 }), h(D.NavItem, { label: 'Inbox', icon: 'sms', dot: true }), h(D.NavItem, { label: 'Reports', icon: 'more', disabled: true })), `<NavItem label="Contacts" icon="user" active badge={6} />`)],
  a11y: ['Active item sets aria-current="page".', 'Collapsed items use the label as accessible name.'],
  tokens: [['Default', '--nav-item-text-default'], ['Hover', '--nav-item-background-hover · --nav-item-text-hover'], ['Active', '--nav-item-background-active · --nav-item-text-active'], ['Focus', '--nav-item-focus-ring']],
  specs: [['Size', '208 × 40 · 12px padding · gap 12 · radius 12'], ['Collapsed', '40 × 40']],
  props: [['label', 'string', '—', ''], ['icon', 'IconName', "'user'", ''], ['active', 'boolean', 'false', ''], ['collapsed', 'boolean', 'false', ''], ['badge', 'number', '—', ''], ['dot', 'boolean', 'false', ''], ['disabled', 'boolean', 'false', ''], ['onClick', '() => void', '—', '']], gaps: [], related: ['sidebar', 'countbadge'] },

{ id: 'sidebar', name: 'Sidebar', group: 'Navigation', figma: '499:1916', lede: 'The main app navigation: brand, menu, bottom items and the signed-in user. Collapses to an 88px rail.',
  play: { controls: [{ k: 'collapsed', type: 'bool', def: false }, { k: 'userName', type: 'text', def: 'Kimiya Kazazi' }, { k: 'userRole', type: 'text', def: 'Sales lead' }],
    render: p => h(D.Sidebar, Object.assign({}, p, { items: [{ label: 'Dashboard', icon: 'calendar' }, { label: 'Customers', icon: 'user', badge: 6 }, { label: 'Pipeline', icon: 'trendUp' }, { label: 'Activities', icon: 'clock', dot: true }], bottomItems: [{ label: 'Settings', icon: 'more' }] })),
    extra: () => ({ items: '{menuItems}' }) },
  examples: [], a11y: ['Rendered as an aside with a nav; the active item has aria-current.', 'The toggle sets aria-expanded.'],
  tokens: [['Surface', '--Surface-primary-default · --Border-secondary'], ['Brand mark', '--Background-brand · --Text-inverse'], ['Avatar', '--Brand-100 · --Brand-900']],
  specs: [['Expanded', '240px · 17px side padding · gap 24 · header 72px'], ['Collapsed', '88px']],
  props: [['items / bottomItems', '{label, icon, badge?, dot?}[]', '—', ''], ['collapsed / defaultCollapsed', 'boolean', 'false', ''], ['onCollapsedChange', '(c) => void', '—', ''], ['brand', 'string', "'Nexa'", ''], ['initials / userName / userRole', 'string', '—', '']],
  gaps: ['The brand mark is a letter; the real logo is not synced.'], related: ['navitem', 'sidebartoggle'] },

{ id: 'sidebartoggle', name: 'SidebarToggle', group: 'Navigation', figma: '519:928', lede: 'The 32px button that collapses or expands the Sidebar.',
  play: { controls: [{ k: 'collapsed', type: 'bool', def: false }, { k: 'state', type: 'seg', options: ['default', 'hover', 'pressed', 'focus'], def: 'default' }], render: p => h(D.SidebarToggle, p) },
  examples: [], a11y: ['Accessible name switches between "Collapse sidebar" and "Expand sidebar"; sets aria-expanded.'],
  tokens: [['Box', '--Surface-primary-default · --Border-secondary · --Icon-secondary'], ['Hover / pressed', '--Surface-primary-hover · --Surface-secondary-default']],
  specs: [['Size', '32 × 32 · radius 12 · icon 16']], props: [['collapsed', 'boolean', 'false', ''], ['onClick', '() => void', '—', ''], ['state', "'default' | 'hover' | 'pressed' | 'focus'", "'default'", 'Docs only.']], gaps: ['32px is below the 44px touch target.'], related: ['sidebar'] },

{ id: 'tooltip', name: 'Tooltip', group: 'Display', figma: '1427:2670', lede: 'A short label on hover or focus that names an icon-only button.',
  play: { controls: [{ k: 'label', type: 'text', def: 'Add contact' }, { k: 'placement', type: 'seg', options: ['top', 'bottom', 'left', 'right'], def: 'top' }, { k: 'arrow', type: 'bool', def: true }, { k: 'open', type: 'bool', def: true }],
    render: p => h('div', { style: { padding: '50px 120px' } }, h(D.Tooltip, p, h(D.Button, { variant: 'secondary', size: 'sm', icon: 'add', iconPosition: 'only', label: p.label }))),
    children: '<Button variant="secondary" size="sm" icon="add" iconPosition="only" label="Add contact" />' },
  examples: [], a11y: ['Shows on hover and focus; linked with aria-describedby.', 'Never put essential information only in a tooltip.'],
  tokens: [['Bubble', '--Surface-primary-default · --Border-primary-default · --shadow-tooltip'], ['Label', '--Text-primary']],
  specs: [['Bubble', '8px padding · radius 12 · 12 Medium'], ['Arrow', '14 × 7']],
  props: [['label', 'string', '—', ''], ['placement', "'top' | 'bottom' | 'left' | 'right'", "'top'", ''], ['arrow', 'boolean', 'true', ''], ['open', 'boolean', '—', 'Force open.'], ['children', 'ReactElement', '—', 'One focusable trigger.']], gaps: [], related: ['button'] },

{ id: 'countbadge', name: 'CountBadge', group: 'Display', figma: '466:1204', lede: 'A small pill with the number of new or open items.',
  play: { controls: [{ k: 'count', type: 'select', options: ['3', '6', '24', '120'], def: '6' }], render: p => h(D.CountBadge, { count: +p.count }), num: ['count'] },
  examples: [], a11y: ['Give it an aria-label such as "6 new" when the number alone is unclear.'],
  tokens: [['Pill', '--count-badge-background · --count-badge-text']], specs: [['Size', '18px high · 0 6px · 11 Semi Bold · Redius-full'], ['Overflow', 'Above 99 shows 99+']],
  props: [['count', 'number | string', '—', ''], ['aria-label', 'string', '—', '']], gaps: [], related: ['navitem'] },

{ id: 'icon', name: 'Icon', group: 'Display', figma: '75:279', lede: 'The glyphs the components need, from the vuesax outline set, coloured with currentColor.',
  play: { controls: [{ k: 'name', type: 'select', options: D.Icon.names, def: 'add' }, { k: 'size', type: 'select', options: ['16', '20', '24', '32'], def: '24' }], render: p => h(D.Icon, { name: p.name, size: +p.size }), num: ['size'] },
  examples: [ex('all', 'All glyphs', null, () => h('div', { className: 'nx-row', style: { gap: 18, color: 'var(--Icon-secondary)' } }, ...D.Icon.names.map(n => h('div', { key: n, className: 'nx-col', style: { gap: 4, alignItems: 'center', width: 70 } }, h(D.Icon, { name: n, size: 24 }), h('span', { className: 'nx-cap' }, n)))), `<Icon name="calendar" size={20} />`)],
  a11y: ['Decorative (aria-hidden); the control that holds it provides the name.'], tokens: [['Colour', 'currentColor, usually --Icon-secondary or --Icon-primary']], specs: [['Grid', '24px viewBox; 20px in MD controls, 16px in SM']],
  props: [['name', 'IconName', "'add'", ''], ['size', 'number', '20', '']], gaps: ['Only a subset of the ~9,500 Figma icons; some glyphs are drawn to match.'], related: [] },

{ id: 'datepicker', name: 'DatePicker', group: 'Date and time', figma: '1016:434', lede: 'The calendar panel: month header, weekday row and a grid of days. Click the month to pick another month.',
  play: { controls: [{ k: 'range', type: 'bool', def: false, code: false }],
    render: p => p.range ? h(D.DatePicker, { month: new Date(2026, 11, 1), today: TODAY, range: [new Date(2026, 11, 9), new Date(2026, 11, 18)] }) : h(D.DatePicker, { defaultValue: new Date(2026, 11, 15), today: TODAY }),
    extra: p => p.range ? { range: '[start, end]' } : { defaultValue: '{new Date(2026, 11, 15)}' } },
  examples: [], a11y: ['Each day is a button named with the full date; today has aria-current="date".', 'Weeks start on Monday.'],
  tokens: [['Panel', '--Surface-primary-default · --Border-secondary · --shadow-tooltip'], ['Day', '--datepicker-day-*'], ['Today', '--datepicker-day-border-today (1.5px)']],
  specs: [['Panel', '338px · 16px padding · gap 16 · radius 16'], ['Day', '40px · radius 10 · gap 4']],
  props: [['value / defaultValue', 'Date', '—', ''], ['onChange', '(date) => void', '—', ''], ['month', 'Date', 'today', 'First month shown.'], ['today', 'Date', 'new Date()', ''], ['range', '[Date, Date]', '—', '']], gaps: [], related: ['datefield', 'day', 'monthpicker'] },

{ id: 'day', name: 'Day', group: 'Date and time', figma: '1016:433', lede: 'One date cell of the calendar.',
  play: { controls: [{ k: 'state', type: 'select', options: ['default', 'hover', 'selected', 'today', 'outside', 'inrange'], def: 'selected' }, { k: 'label', type: 'text', def: '15' }], render: p => h(D.Day, p) },
  examples: [ex('all', 'All states', null, () => row(...['default', 'hover', 'selected', 'today', 'outside', 'inrange'].map(s => h(D.Day, { key: s, label: '15', state: s }))), `<Day label="15" state="today" />`)],
  a11y: ['Selected sets aria-pressed; today sets aria-current="date".'], tokens: [['States', '--datepicker-day-background-hover · -selected · --datepicker-day-text-* · --datepicker-day-border-today']], specs: [['Size', '40 × 40 · radius 10 (InRange square)']],
  props: [['label', 'string', '—', ''], ['state', "'default' | 'hover' | 'selected' | 'today' | 'outside' | 'inrange'", "'default'", ''], ['onClick', '() => void', '—', '']], gaps: [], related: ['datepicker'] },

{ id: 'monthpicker', name: 'MonthPicker', group: 'Date and time', figma: '1046:601', lede: 'A year header over a 3 × 4 grid of months.',
  play: { controls: [{ k: 'year', type: 'select', options: ['2025', '2026', '2027'], def: '2026' }], render: p => h(D.MonthPicker, { key: p.year, year: +p.year, value: 2, today: TODAY }), num: ['year'] },
  examples: [], a11y: ['Months are buttons; the selected one sets aria-pressed.'], tokens: [['Month', 'same as Day']], specs: [['Month', '96 × 44 · radius 10 · gap 8']],
  props: [['year', 'number', 'this year', ''], ['value', 'number', '—', '0–11'], ['today', 'Date', '', ''], ['onChange', '(month, year) => void', '—', '']], gaps: [], related: ['datepicker'] },

{ id: 'datefield', name: 'DateField', group: 'Date and time', figma: '1046:1212', lede: 'A 36px field that opens a DatePicker. With time, it opens the DateTimePicker.',
  play: { controls: [{ k: 'label', type: 'text', def: 'Follow-up date' }, { k: 'time', type: 'bool', def: false }, { k: 'defaultOpen', type: 'bool', def: true }],
    render: p => h('div', { style: { minHeight: p.defaultOpen ? (p.time ? 760 : 420) : 80 } }, h(D.DateField, Object.assign({ key: String(p.time) + p.defaultOpen, defaultValue: new Date(2026, 11, 7) }, p))) },
  examples: [ex('range', 'Range', null, () => h(D.DateField, { label: 'Range', range: [new Date(2026, 11, 9), new Date(2026, 11, 18)] }), `<DateField label="Range" range={[start, end]} />`, { left: true })],
  a11y: ['aria-haspopup="dialog" with aria-expanded.', 'Dates are written long ("7 Dec 2026").'], tokens: [['Field', 'medium TextField: --field-*'], ['Open', '--field-border-focused (2px)']], specs: [['Field', '336 × 36 · radius 12 · icon 16'], ['Panel', '8px below the field']],
  props: [['label', 'string', '—', ''], ['value / defaultValue', 'Date', '—', ''], ['onChange', '(date) => void', '—', ''], ['range', '[Date, Date]', '—', ''], ['time', 'boolean', 'false', 'Figma: Date & Time.'], ['open / defaultOpen', 'boolean', 'false', ''], ['placeholder', 'string', "'Pick a date'", '']], gaps: [], related: ['datepicker', 'datetimepicker'] },

{ id: 'timeslot', name: 'TimeSlot', group: 'Date and time', figma: '1073:897', lede: 'One bookable time in the DateTimePicker grid.',
  play: { controls: [{ k: 'label', type: 'text', def: '10:00' }, { k: 'selected', type: 'bool', def: true }], render: p => h(D.TimeSlot, p) },
  examples: [], a11y: ['Toggle button with aria-pressed.'], tokens: [['Slot', '--field-border-default · --datepicker-day-*']], specs: [['Size', '70 × 36 · radius 10 · 13 Medium']],
  props: [['label', 'string', '—', ''], ['selected', 'boolean', 'false', ''], ['disabled', 'boolean', 'false', ''], ['onClick', '() => void', '—', '']], gaps: [], related: ['datetimepicker'] },

{ id: 'datetimepicker', name: 'DateTimePicker', group: 'Date and time', figma: '1074:1527', lede: 'Schedule a follow-up in one panel: quick picks, calendar, time slots, Cancel and Apply.',
  play: { controls: [{ k: 'timeZone', type: 'text', def: 'Europe/Vienna' }, { k: 'error', type: 'text', def: '' }], render: p => h(D.DateTimePicker, { today: TODAY, timeZone: p.timeZone, error: p.error || undefined }) },
  examples: [ex('invalid', 'Invalid time', 'An error shows a message and disables Apply.', () => h(D.DateTimePicker, { today: TODAY, time: '15:30', error: 'This time is in the past.' }), `<DateTimePicker error="This time is in the past." />`)],
  a11y: ['Dialog labelled "Choose date and time"; errors use role="alert".'], tokens: [['Quick picks', 'Button tiny: primary for the active pick, secondary otherwise'], ['Dividers', '--Border-secondary']], specs: [['Panel', '339px'], ['Slots', '4 columns · gap 8']],
  props: [['value', 'Date', 'today', ''], ['time', 'string', "'10:00'", ''], ['slots', 'string[]', '8 times', ''], ['timeZone', 'string', "'Europe/Vienna'", ''], ['error', 'string', '—', 'Invalid state.'], ['onApply', '(date, time) => void', '—', ''], ['onCancel', '() => void', '—', '']], gaps: [], related: ['datefield', 'timeslot'] },

{ id: 'statcard', name: 'StatCard', group: 'Cards', figma: '556:1178', lede: 'A dashboard metric: label, large value with sparkline, and a delta with context.',
  play: { controls: [{ k: 'label', type: 'text', def: 'New leads today' }, { k: 'value', type: 'text', def: '24' }, { k: 'delta', type: 'text', def: '+6' }, { k: 'deltaType', type: 'seg', options: ['positive', 'negative', 'neutral'], def: 'positive' }, { k: 'context', type: 'text', def: 'vs. yesterday' }, { k: 'trend', type: 'seg', options: ['up', 'down', 'flat', 'wave'], def: 'up' }], render: p => h(D.StatCard, Object.assign({ icon: 'user' }, p)) },
  examples: [], a11y: ['The delta carries a sign and context, so colour is never the only signal.', 'The sparkline is decorative.'],
  tokens: [['Card', '--Surface-primary-default · --Border-secondary'], ['Positive / negative', '--Surface-success · --Text-success / --Surface-error · --Text-error'], ['Sparkline', '--Icon-secondary']], specs: [['Card', '272px · 20/24 padding · gap 16 · radius 16'], ['Value', '36 Semi Bold']],
  props: [['label / value / delta / context', 'string', '—', ''], ['deltaType', "'positive' | 'negative' | 'neutral'", "'positive'", ''], ['trend', "'up' | 'down' | 'flat' | 'wave'", "'up'", ''], ['icon', 'IconName', "'user'", ''], ['sparkline', 'boolean', 'true', '']], gaps: [], related: ['goalcard'] },

{ id: 'goalcard', name: 'GoalCard', group: 'Cards', figma: '789:570', lede: 'Tracks the monthly goal: status, amount against target, progress with an expected marker, and key figures.',
  play: { controls: [{ k: 'status', type: 'seg', options: ['ahead', 'ontrack', 'behind', 'achieved'], def: 'ahead' }, { k: 'percent', type: 'select', options: ['42', '80', '100'], def: '80' }, { k: 'amount', type: 'text', def: '€72,400' }], render: p => h(D.GoalCard, { status: p.status, percent: +p.percent, amount: p.amount }), num: ['percent'] },
  examples: [], a11y: ['The bar is a progressbar with aria-valuenow.'], tokens: [['Card', '--Brand-950 · --Text-inverse · --Brand-200 (muted) · --Brand-400 (link, fill)'], ['Badge', '--tag-* colours']], specs: [['Card', '400px · 24/25 padding · radius 12'], ['Bar', '12px · radius 6']],
  props: [['title / subtitle', 'string', '—', ''], ['status', "'ahead' | 'ontrack' | 'behind' | 'achieved'", "'ahead'", ''], ['amount / target / remaining', 'string', '—', ''], ['percent / expectedPercent', 'number', '80 / 70', ''], ['stats', '[label, value][]', '—', ''], ['linkLabel / href', 'string', '—', '']], gaps: ['Text-inverse turns black in Dark while Brand-950 stays dark.'], related: ['statcard'] },

{ id: 'dealcard', name: 'DealCard', group: 'Cards', figma: '808:435', lede: 'One deal on the pipeline board.',
  play: { controls: [{ k: 'title', type: 'text', def: 'Onboarding support' }, { k: 'contact', type: 'text', def: 'Noah Wilson' }, { k: 'amount', type: 'text', def: '€12,000' }, { k: 'due', type: 'text', def: 'Today' }, { k: 'overdue', type: 'bool', def: false }], render: p => h(D.DealCard, p) },
  examples: [], a11y: ['With onClick it becomes focusable.'], tokens: [['Card', '--Surface-primary-default · --Border-secondary'], ['Overdue', '--Text-error']], specs: [['Card', '280px · 16px padding · gap 14 · radius 12']],
  props: [['initials / title / contact / amount / due', 'string', '—', ''], ['overdue', 'boolean', 'false', ''], ['showDue', 'boolean', 'true', ''], ['onClick', '() => void', '—', '']], gaps: ['Hover border is inferred.'], related: ['contactcard'] },

{ id: 'contactcard', name: 'ContactCard', group: 'Cards', figma: '899:574', lede: 'A contact preview for grid or board view.',
  play: { controls: [{ k: 'type', type: 'seg', options: ['grid', 'board'], def: 'grid' }, { k: 'name', type: 'text', def: 'Noah Wilson' }, { k: 'status', type: 'text', def: 'New' }, { k: 'overdue', type: 'bool', def: false }, { k: 'selected', type: 'bool', def: false }], render: p => h(D.ContactCard, p) },
  examples: [], a11y: ['The selection checkbox is named "Select <name>".'], tokens: [['Card', '--Surface-primary-default · --Border-secondary'], ['Contact box', '--Surface-secondary-default'], ['Selected', '--Border-brand · --Surface-brand-soft-default']], specs: [['Card', '356px · 18px padding · gap 14 · radius 12'], ['Avatar', '48px']],
  props: [['type', "'grid' | 'board'", "'grid'", ''], ['name / initials / status / dealValue / nextFollowUp / email / phone / company / owner / lastActivity', 'string', '—', ''], ['statusColor', 'Tag color', "'info'", ''], ['overdue / selected', 'boolean', 'false', ''], ['onSelect', '(checked) => void', '—', '']], gaps: ['Selected look is inferred.'], related: ['dealcard', 'contactdrawer'] },

{ id: 'contactdrawer', name: 'ContactDrawer', group: 'Cards', figma: '998:439', lede: 'A 480px side panel that shows a contact without leaving the list.',
  play: { controls: [{ k: 'name', type: 'text', def: 'Lena Fischer' }, { k: 'subtitle', type: 'text', def: 'Head of Operations · Northwind' }], render: p => h(D.ContactDrawer, p) },
  examples: [], a11y: ['A dialog: trap focus, close on Escape, return focus to the row.'], tokens: [['Panel', '--Surface-primary-default · --Border-secondary · --shadow-tooltip']], specs: [['Width', '480px · 24px padding · gap 24']],
  props: [['name / initials / subtitle', 'string', '—', ''], ['fields', '[label, value][]', '—', ''], ['onClose', '() => void', '—', '']], gaps: ['Simplified build of the Figma frame.'], related: ['contactcard'] },

{ id: 'leadstagetracker', name: 'LeadStageTracker', group: 'CRM', figma: '1537:12045', lede: 'Where a lead is in the funnel: New, Contacted, Qualified, Customer.',
  play: { controls: [{ k: 'current', type: 'seg', options: ['0', '1', '2', '3'], def: '1' }, { k: 'compact', type: 'bool', def: false }], render: p => h(D.LeadStageTracker, { current: +p.current, compact: p.compact }), num: ['current'] },
  examples: [], a11y: ['Ordered list; the current step has aria-current="step".'], tokens: [['Track', '--Border-primary-default · --Background-brand'], ['Stages', '--Colors-blue-600 · amber-600 · green-600 · violet-600'], ['Tags', 'Done success · Current info · Next outlined']], specs: [['Badge', '60 × 60'], ['Track', '6px']],
  props: [['current', 'number', '1', ''], ['stages', '[label, colour, icon][]', '4 stages', ''], ['compact', 'boolean', 'false', '']], gaps: [], related: ['stagebadge'] },

{ id: 'stagebadge', name: 'StageBadge', group: 'CRM', figma: '1537:11690', lede: 'The shield badge used in the stage tracker.',
  play: { controls: [{ k: 'state', type: 'seg', options: ['done', 'current', 'upcoming'], def: 'current' }, { k: 'color', type: 'select', options: ['brand', 'blue', 'amber', 'green', 'violet'], def: 'amber' }, { k: 'icon', type: 'select', options: ['user', 'sms', 'flash', 'building'], def: 'sms' }], render: p => h(D.StageBadge, Object.assign({ label: 'Contacted' }, p)) },
  examples: [], a11y: ['role="img" named "<label>, <state>".'], tokens: [['Fill', '--Background-brand or --Colors-<hue>-600'], ['Upcoming', '--Background-secondary · --Border-primary-default']], specs: [['Size', '60 × 60 · shield 38 × 41 · icon 18']],
  props: [['state', "'done' | 'current' | 'upcoming'", "'done'", ''], ['color', "'brand' | 'blue' | 'amber' | 'green' | 'violet'", "'brand'", ''], ['icon', 'IconName', "'user'", ''], ['label', 'string', '—', '']], gaps: [], related: ['leadstagetracker'] },

{ id: 'activityshield', name: 'ActivityShield', group: 'CRM', figma: '1547:11985', lede: 'The timeline marker on a contact activity feed.',
  play: { controls: [{ k: 'type', type: 'seg', options: ['created', 'follow-up', 'status'], def: 'created' }], render: p => h(D.ActivityShield, p) },
  examples: [], a11y: ['Always pair with the event title text.'], tokens: [['Fill', '--Colors-blue-600 · amber-600 · green-600'], ['Icon', '--Surface-primary-default']], specs: [['Size', '44 × 48 · icon 18']],
  props: [['type', "'created' | 'follow-up' | 'status'", "'created'", ''], ['aria-label', 'string', '—', '']], gaps: ['Flash glyph is drawn to match.'], related: [] },

{ id: 'emptyillustration', name: 'EmptyIllustration', group: 'CRM', figma: '1491:9685', lede: 'The contacts empty state: rows slide in, then a "+" badge pops and floats.',
  play: { controls: [{ k: 'title', type: 'text', def: 'No contacts yet' }, { k: 'description', type: 'text', def: 'Add your first contact or import a CSV.' }, { k: 'animated', type: 'bool', def: true }],
    render: p => h(D.EmptyIllustration, Object.assign({ key: String(p.animated) + p.title, action: h('div', { className: 'nx-row', style: { justifyContent: 'center' } }, h(D.Button, { size: 'sm', icon: 'add' }, 'Add contact'), h(D.Button, { size: 'sm', variant: 'secondary' }, 'Import CSV')) }, p)) },
  examples: [], a11y: ['Animation is off under reduced motion.'], tokens: [['Shapes', '--Surface-* · --Background-brand']], specs: [['Illustration', '220 × 150']],
  props: [['title / description', 'string', '—', ''], ['action', 'ReactNode', '—', ''], ['animated', 'boolean', 'true', '']], gaps: ['CSS redraw of the Figma variant chain.'], related: [] }
];
const GROUP_ORDER = ['Actions', 'Inputs', 'Navigation', 'Display', 'Date and time', 'Cards', 'CRM'];

function jsx(name, attrs, children) {
  const a = Object.entries(attrs).filter(([, v]) => v !== undefined && v !== false && v !== '').map(([k, v]) => {
    if (v === true) return k;
    if (typeof v === 'number') return `${k}={${v}}`;
    if (Array.isArray(v)) return `${k}={${JSON.stringify(v).replace(/,/g, ', ')}}`;
    if (typeof v === 'string' && (v.startsWith('{') || v.startsWith('['))) return `${k}=${v.startsWith('{') ? v : '{' + v + '}'}`;
    return `${k}="${v}"`;
  });
  const open = `<${name}${a.length ? ' ' + a.join(' ') : ''}`;
  if (children) return `${open}>\n  ${children}\n</${name}>`;
  return a.join(' ').length > 60 ? `<${name}\n  ${a.join('\n  ')}\n/>` : open + ' />';
}
function GenericPlay({ s }) {
  const init = {}; s.play.controls.forEach(c => init[c.k] = c.def);
  const [p, setP] = React.useState(init);
  const [k, setK] = React.useState(0);
  const set = (key, v) => setP(Object.assign({}, p, { [key]: v }));
  const attrs = {};
  s.play.controls.forEach(c => { if (c.code === false || c.k === 'children') return; let v = p[c.k]; if (v === c.def && c.type !== 'text') return; if (c.type === 'text' && v === '') return; if (s.play.num && s.play.num.includes(c.k)) v = +v; if (c.type === 'select' && v === 'none') return; attrs[c.k] = v; });
  Object.assign(attrs, s.play.extra ? s.play.extra(p) : {});
  const code = `import { ${s.name} } from "nexa-foundation";\n\n` + jsx(s.name, attrs, p.children || s.play.children);
  const ctl = c => {
    if (c.type === 'select') return h(D.Select, { key: c.k, label: c.k, size: 'medium', options: c.options, defaultValue: Math.max(0, c.options.indexOf(p[c.k])), onChange: i => set(c.k, c.options[i]) });
    if (c.type === 'seg') return h('div', { key: c.k }, h('div', { className: 'lbl' }, c.k), h(D.SegmentedControl, { size: 'sm', 'aria-label': c.k, options: c.options, defaultValue: c.options.indexOf(p[c.k]), onChange: i => set(c.k, c.options[i]) }));
    if (c.type === 'bool') return h(D.Checkbox, { key: c.k, label: c.k, size: 'sm', checked: !!p[c.k], onChange: v => set(c.k, v) });
    return h(D.TextField, { key: c.k, label: c.k, size: 'medium', defaultValue: p[c.k], onChange: e => set(c.k, e.target.value) });
  };
  return h(React.Fragment, null,
    h('div', { className: 'play' },
      h('div', { className: 'stage' }, s.play.render(p)),
      h('div', { className: 'ctrl', key: k }, h('div', { className: 'head' }, 'Controls', h('button', { className: 'lbtn', onClick: () => { setP(init); setK(k + 1); } }, 'Reset')), ...s.play.controls.map(ctl))),
    h('div', { className: 'codeblock' }, h('div', { className: 'code' }, h('button', { className: 'copy', onClick: () => copy(code, 'Code copied') }, 'Copy'), h('pre', null, h('code', { dangerouslySetInnerHTML: { __html: hl(code) } })))));
}
function compPage(s) {
  const link = id => { const t = SPECS.find(x => x.id === id); return t ? `<a href="#${id}"><b>${esc(t.name)}</b><span>${esc(t.lede.split('.')[0])}.</span></a>` : id === 'button' ? `<a href="#button"><b>Button</b><span>Actions with four styles and three sizes.</span></a>` : ''; };
  return `
<p class="crumb">Components · ${esc(s.group)}</p>
<h1>${esc(s.name)}</h1>
<p class="lede">${esc(s.lede)}</p>
<div class="chips"><a class="lbtn out" href="${FIGMA}?node-id=${s.figma.replace(':', '-')}" target="_blank" rel="noopener">Figma · ${esc(s.figma)}</a><a class="lbtn out" href="${DS}" target="_blank" rel="noopener">Design system</a><button class="lbtn" data-copy-text='import { ${s.name} } from "nexa-foundation";'>Copy import</button></div>
${s.play ? mount(() => h(GenericPlay, { s })) : ''}
${s.examples.length ? H(2, 'examples', 'Examples') + s.examples.map(e => H(3, e.id, e.title) + (e.text ? `<p>${esc(e.text)}</p>` : '') + demo(e.render, e.code, e.opts || {})).join('') : ''}
${H(2, 'a11y', 'Accessibility')}<ul>${s.a11y.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
${H(2, 'styling', 'Styling reference')}
${H(3, 'tokens', 'Tokens')}${table(['Part', 'Tokens'], s.tokens.map(r => [esc(r[0]), r[1].split(' · ').map(t => t.startsWith('--') ? c(t) : esc(t)).join(' · ')]))}
${H(3, 'specs', 'Specs')}${table(['Part', 'Measured from Figma'], s.specs.map(r => [esc(r[0]), esc(r[1])]))}
${H(2, 'api', 'API reference')}
${H(3, 'props', s.name + ' props')}${table(['Prop', 'Type', 'Default', 'Description'], s.props.map(r => [c(r[0]), c(r[1]), r[2] && r[2] !== '—' ? c(r[2]) : '—', esc(r[3])]))}
${s.gaps.length ? H(2, 'gaps', 'Known gaps') + `<ul>${s.gaps.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
${s.related.length ? H(2, 'related', 'Related') + `<div class="cards">${s.related.map(link).join('')}</div>` : ''}`;
}

SPECS.forEach(sp => { P[sp.id] = () => compPage(sp); TITLES[sp.id] = sp.name; });
const byGroup = g => SPECS.filter(sp => sp.group === g).map(sp => [sp.id, sp.name]);
NAV.length = 2;
GROUP_ORDER.forEach(g => NAV.push([g, g === 'Actions' ? [['button', 'Button']] : byGroup(g)]));
GROUP_ORDER.forEach(g => (g === 'Actions' ? [] : byGroup(g)).forEach(([id]) => ORDER.push(id)));

/* ---- render ---- */
const main = document.getElementById('main'), rail = document.getElementById('rail');
let spy;
function render(hash) {
  let page = ORDER.find(p => hash === p || hash.startsWith(p + '-')) || 'introduction';
  const changed = page !== PAGE;
  if (changed) {
    roots.forEach(r => r.unmount()); roots.length = 0; CODES.length = 0;
    for (const k in MOUNTS) delete MOUNTS[k];
    PAGE = page;
    const i = ORDER.indexOf(page);
    main.innerHTML = P[page]() + `<footer class="pager">${i > 0 ? `<a href="#${ORDER[i - 1]}"><span>Previous</span>${TITLES[ORDER[i - 1]]}</a>` : '<span></span>'}${i < ORDER.length - 1 ? `<a href="#${ORDER[i + 1]}" style="text-align:right"><span>Next</span>${TITLES[ORDER[i + 1]]}</a>` : ''}</footer>`;
    main.querySelectorAll('[data-mount]').forEach(el => { const fn = MOUNTS[el.dataset.mount]; if (!fn) return; const r = ReactDOM.createRoot(el); r.render(fn()); roots.push(r); });
    document.title = (TITLES[page] || 'Docs') + ' · Nexa Foundation';
    drawSide(searchVal);
    const hs = [...main.querySelectorAll('h2,h3')];
    rail.innerHTML = '<p>On this page</p>' + hs.map(x => `<a href="#${x.id}" class="${x.tagName === 'H3' ? 'sub' : ''}" data-for="${x.id}">${esc(x.firstChild.textContent)}</a>`).join('');
    if (spy) spy.disconnect();
    spy = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { rail.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.dataset.for === e.target.id)); } }); }, { rootMargin: '-80px 0px -70% 0px' });
    hs.forEach(x => spy.observe(x));
  }
  const target = hash && hash !== page ? document.getElementById(hash) : null;
  if (target) setTimeout(() => target.scrollIntoView({ block: 'start' }), changed ? 60 : 0);
  else if (changed) window.scrollTo(0, 0);
  side.classList.remove('open'); document.getElementById('menuBtn').setAttribute('aria-expanded', 'false');
}

/* ---- events ---- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-copy],[data-copy-text],[data-toggle-code],[data-anchor]');
  if (!t) return;
  if (t.dataset.copy !== undefined) copy(CODES[+t.dataset.copy], 'Code copied');
  else if (t.dataset.copyText) copy(t.dataset.copyText, t.dataset.copyText);
  else if (t.dataset.anchor) { history.replaceState(null, '', '#' + t.dataset.anchor); copy(location.href, 'Link copied'); }
  else if (t.hasAttribute('data-toggle-code')) { const box = t.closest('.demo').lastElementChild; box.hidden = !box.hidden; t.textContent = box.hidden ? 'View code' : 'Hide code'; t.setAttribute('aria-expanded', String(!box.hidden)); }
});
const menuBtn = document.getElementById('menuBtn');
menuBtn.addEventListener('click', () => { const o = side.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', String(o)); });
let searchVal = '';
ReactDOM.createRoot(document.getElementById('searchMount')).render(h(D.SearchBar, { placeholder: 'Search docs', 'aria-label': 'Filter pages', onChange: e => { searchVal = e.target.value; drawSide(searchVal); } }));
document.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { const i = document.querySelector('.top .nx-search__input'); if (i) { e.preventDefault(); i.focus(); } } });
const themeBtns = document.querySelectorAll('.themes button');
function setTheme(t) {
  if (t) document.documentElement.dataset.theme = t; else document.documentElement.removeAttribute('data-theme');
  themeBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === t)));
  try { localStorage.setItem('nexa-docs-theme', t); } catch (e) {}
}
themeBtns.forEach(b => b.addEventListener('click', () => setTheme(b.dataset.t)));
let saved = null; try { saved = localStorage.getItem('nexa-docs-theme'); } catch (e) {}
setTheme(saved !== null ? saved : (document.documentElement.dataset.theme || ''));
window.addEventListener('hashchange', () => render(location.hash.slice(1)));
render(location.hash.slice(1));
}
