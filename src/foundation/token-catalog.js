import snapshot from './token-snapshot.json';

export const { collections } = snapshot;
export const snapshotDate = snapshot.snapshot;
export const tokens = snapshot.tokens.map(([id, collectionId, name, type, values]) => ({
  id, collectionId, name, type, values,
}));

const byId = new Map(tokens.map(token => [token.id, token]));
const byCollection = new Map(collections.map(collection => [collection.id, collection]));

export function resolveToken(token, modes, seen = new Set()) {
  if (!token || seen.has(token.id)) return { value: undefined, aliases: [] };
  const collection = byCollection.get(token.collectionId);
  const raw = token.values[modes[collection.id] || collection.defaultModeId];
  if (raw?.alias) {
    const target = byId.get(raw.alias);
    const next = resolveToken(target, modes, new Set([...seen, token.id]));
    return { value: next.value, aliases: [target?.name || raw.alias, ...next.aliases] };
  }
  return { value: raw, aliases: [] };
}

export function formatValue(value, type) {
  if (value === undefined) return 'Unresolved';
  if (type !== 'COLOR') return String(value);
  const rgb = [value.r, value.g, value.b].map(channel => Math.round(channel * 255));
  if (value.a < 1) return `rgba(${rgb.join(', ')}, ${Number(value.a.toFixed(3))})`;
  return '#' + rgb.map(channel => channel.toString(16).padStart(2, '0')).join('').toUpperCase();
}

export function tokenModeOverrides(theme) {
  const colourCollection = collections.find(collection => collection.modes.some(mode => mode.name === 'DarkMode'));
  const modeName = theme === 'dark' ? 'DarkMode' : 'LightMode';
  return { [colourCollection.id]: colourCollection.modes.find(mode => mode.name === modeName).modeId };
}
