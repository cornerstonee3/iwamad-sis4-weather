// Part C – recent searches, pure functions.
// No AsyncStorage and no React here, so Vitest can test them directly.

export const MAX_RECENT = 5;

function sameCity(a: string, b: string): boolean {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

// Puts the city first, removes the old copy (ignoring case), keeps at most 5.
export function addRecent(list: string[], city: string): string[] {
  const name = city.trim();
  if (name === '') return list;
  const others = list.filter((item) => !sameCity(item, name));
  return [name, ...others].slice(0, MAX_RECENT);
}

// Returns the list without that city (ignoring case).
export function removeRecent(list: string[], city: string): string[] {
  return list.filter((item) => !sameCity(item, city));
}
