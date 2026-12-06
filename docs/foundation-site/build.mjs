// Builds docs/foundation-site/index.html: one self-contained page from the
// Foundation tokens, the NexaDS component bundle and the docs app.
// Run with: npm run docs:foundation
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const read = (p) => readFileSync(join(here, p), 'utf8');
const T = JSON.parse(read('foundation/tokens.json'));
const C = Object.fromEntries(T.color.tokens.map((c) => [c.name, c]));

const raw = (name, theme) => {
  const v = C[name].value;
  return typeof v === 'object' ? v[theme] ?? v.light : v;
};
const res = (name, theme) => {
  let v = raw(name, theme);
  for (let n = 0; v.startsWith('{') && n < 20; n++) v = raw(v.slice(1, -1), theme);
  return v;
};
const cssVal = (v) => (v.startsWith('{') ? `var(--${v.slice(1, -1)})` : v);

// tokens.css (values unchanged from tokens.json)
const light = [];
const dark = [];
for (const c of T.color.tokens) {
  if (typeof c.value === 'object') {
    light.push(`--${c.name}:${cssVal(c.value.light)};`);
    dark.push(`--${c.name}:${cssVal(c.value.dark)};`);
  } else light.push(`--${c.name}:${cssVal(c.value)};`);
}
const other = [];
for (const fam of ['spacing', 'radius', 'weight', 'leading', 'tracking', 'shadow']) for (const t of T[fam].tokens) other.push(`--${t.name}:${t.value};`);
for (const [k, s] of Object.entries(T.type.families)) other.push(`--font-${k}:${s};`);
const classes = T.type.groups.flatMap((g) => g.styles.map((s) => `.${s.name}{font-family:var(--font-sans);font-size:${s.fontSize};${s.lineHeight ? `line-height:${s.lineHeight};` : ''}font-weight:${s.fontWeight}}`));
const D = dark.join('');
const tokensCss = `:root,[data-theme=light]{${light.join('')}}\n[data-theme=dark]{${D}}\n@media (prefers-color-scheme:dark){:root:not([data-theme=light]){${D}}}\n:root{${other.join('')}}\n${classes.join('')}`;

// contrast helpers
const lum = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const cr = (a, b) => {
  const [l1, l2] = [lum(a), lum(b)];
  return Math.round(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)) * 100) / 100;
};

const steps = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];
const semantic = T.color.tokens.filter((c) => typeof c.value === 'object').map((c) => ({
  n: c.name, l: res(c.name, 'light'), d: res(c.name, 'dark'), la: c.value.light.slice(1, -1), da: c.value.dark.slice(1, -1), u: c.usage.split(' Figma')[0],
}));
const palettes = {};
for (const c of T.color.tokens) {
  const m = /^Colors-([A-Za-z]+)-(\d+)$/.exec(c.name);
  if (m) (palettes[m[1]] ||= []).push(c.value);
}
const prefixes = ['nav-item', 'count-badge', 'button', 'tag', 'field', 'checkbox', 'segmented', 'pagination', 'datepicker'];
const comp = {};
for (const c of T.color.tokens) {
  if (!c.usage.startsWith('Component token')) continue;
  const g = prefixes.find((p) => c.name.startsWith(p + '-'));
  (comp[g] ||= []).push({ n: c.name, a: c.value.slice(1, -1), v: res(c.name, 'light') });
}
const W = '#ffffff';
const contrast = [
  ['Text-primary on Surface-primary-default', cr(res('Text-primary', 'light'), W), 4.5],
  ['Text-secondary on Surface-primary-default', cr(res('Text-secondary', 'light'), W), 4.5],
  ['Text-brand on Surface-primary-default', cr(res('Text-brand', 'light'), W), 4.5],
  ['Text-error on Surface-primary-default', cr(res('Text-error', 'light'), W), 4.5],
  ['Text-inverse on Background-brand', cr(res('Text-inverse', 'light'), res('Background-brand', 'light')), 4.5],
  ['field-text-placeholder on field-background-default', cr(res('field-text-placeholder', 'light'), W), 4.5],
  ['Border-primary-hover on white (non-text)', cr(res('Border-primary-hover', 'light'), W), 3],
  ['Border-primary-default on white (non-text)', cr(res('Border-primary-default', 'light'), W), 3],
  ['Text-tertiary on white (disabled only)', cr(res('Text-tertiary', 'light'), W), 4.5],
];
const data = {
  semantic,
  brand: steps.map((s) => res('Brand-' + s, 'light')),
  neutral: steps.map((s) => res('Neutral-' + s, 'light')),
  palettes, comp, type: T.type,
  spacing: T.spacing.tokens, radius: T.radius.tokens, weight: T.weight.tokens, leading: T.leading.tokens, tracking: T.tracking.tokens,
  contrast,
  // Button contrast measured in the Figma "2 · Button — Visual verification" frame
  btnContrast: [['Primary', 5.93, 7.56, 9.46, 5.93], ['Secondary', 9.46, 11.78, 13.88, 9.46], ['Ghost', 9.46, 11.78, 13.88, 9.46], ['Destructive', 4.83, 5.91, 5.3, 4.83]],
};

const bundleJs = read('foundation/bundle.js');
const bundleCss = read('foundation/bundle.css').replace(/@import url\([^)]*\);/, '');
const app = read('src/app.js');
for (const [name, s] of [['bundle.js', bundleJs], ['app.js', app]]) if (s.includes('</script')) throw new Error(`${name} contains </script`);
let out = read('src/template.html');
for (const [k, v] of [['/*TOKENS_CSS*/', tokensCss], ['/*BUNDLE_CSS*/', bundleCss], ['/*BUNDLE_JS*/', bundleJs], ['/*DATA*/', JSON.stringify(data).replace(/<\//g, '<\\/')], ['/*APP_JS*/', app]]) {
  out = out.replace(k, () => v);
}
writeFileSync(join(here, 'index.html'), out);
console.log(`docs/foundation-site/index.html written (${Math.round(out.length / 1024)} KB)`);
