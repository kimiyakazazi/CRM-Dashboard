import { formatValue, resolveToken, tokenModeOverrides, tokens } from './token-catalog';

const bindings = {
  '--lib-bg': 'Background/secondary',
  '--lib-surface': 'Surface/primary/default',
  '--lib-raised': 'Surface/secondary/default',
  '--lib-hover': 'Surface/secondary/hover',
  '--lib-text': 'Text/primary',
  '--lib-soft': ['Text/secondary', 'Text/tertiary'],
  '--lib-border': 'Border/secondary',
  '--lib-control-border': 'Text/secondary',
  '--lib-link': 'Text/brand',
  '--lib-focus': ['button/Focus/ring', 'Border/brand'],
  '--lib-selected': 'Surface/brand/soft/hover',
  '--lib-hero': 'Surface/brand/soft/default',
  '--lib-brand': 'Background/brand',
  '--lib-font': 'Fontname',
  '--lib-label-size': 'Label/MD/fontsize',
  '--lib-label-height': 'Label/MD/lineheight',
  '--lib-label-weight': 'Label/MD/weight',
  '--lib-radius': 'button/Radius',
  '--lib-gap-xs': 'Gap/XS',
  '--lib-gap-sm': 'Gap/SM',
  '--lib-gap-md': 'Gap/MD',
  '--lib-gap-lg': 'Gap/LG',
  '--lib-gap-xl': 'Gap/XL',
  '--lib-pad-xs': 'Padding/XS',
  '--lib-pad-sm': 'Padding/SM',
  '--lib-pad-md': 'Padding/MD',
  '--lib-pad-lg': 'Padding/LG',
  '--lib-pad-xl': 'Padding/XL',
  '--lib-section-gap': 'Layout/Section-gap',
  '--lib-button-primary': 'button/Filled/primary/background/default',
  '--lib-button-primary-hover': 'button/Filled/primary/background/hover',
  '--lib-button-primary-pressed': 'button/Filled/primary/background/pressed',
  '--lib-button-primary-text': 'button/Filled/primary/text-icon',
  '--lib-button-primary-pressed-text': ['button/Filled/primary/text-icon', 'Text/primary'],
  '--lib-button-secondary': ['button/Outline/secondary/brand/default', 'Text/brand'],
  '--lib-button-secondary-hover': ['button/Outline/secondary/brand/hover', 'Text/brand'],
  '--lib-button-secondary-pressed': ['button/Outline/secondary/brand/pressed', 'Text/brand'],
  '--lib-button-disabled': 'button/Disabled/background',
  '--lib-button-disabled-text': 'button/Disabled/text-icon',
  '--lib-button-disabled-border': 'button/Disabled/border',
};

const tokensByName = new Map(tokens.map(token => [token.name, token]));

export function libraryTheme(theme) {
  const modes = tokenModeOverrides(theme);
  return Object.fromEntries(Object.entries(bindings).map(([property, names]) => {
    const name = Array.isArray(names) ? names[theme === 'dark' ? 1 : 0] : names;
    const token = tokensByName.get(name);
    const { value } = resolveToken(token, modes);
    const unit = token.type === 'FLOAT' && property !== '--lib-label-weight' ? 'px' : '';
    return [property, formatValue(value, token.type) + unit];
  }));
}
