import { describe, expect, it } from 'vitest';
import { addRecent, removeRecent } from './recentSearches';

describe('addRecent', () => {
  it('puts the newest city first', () => {
    expect(addRecent(['Almaty'], 'Astana')).toEqual(['Astana', 'Almaty']);
  });

  it('does not keep duplicates, ignoring case', () => {
    expect(addRecent(['Astana', 'Almaty'], 'almaty')).toEqual(['almaty', 'Astana']);
  });

  it('keeps at most 5 cities', () => {
    const list = ['A', 'B', 'C', 'D', 'E'];
    expect(addRecent(list, 'F')).toEqual(['F', 'A', 'B', 'C', 'D']);
  });

  it('ignores an empty name', () => {
    expect(addRecent(['Almaty'], '   ')).toEqual(['Almaty']);
  });

  it('does not change the old list', () => {
    const list = ['Almaty'];
    addRecent(list, 'Astana');
    expect(list).toEqual(['Almaty']);
  });
});

describe('removeRecent', () => {
  it('removes the city', () => {
    expect(removeRecent(['Astana', 'Almaty'], 'Almaty')).toEqual(['Astana']);
  });

  it('removes it ignoring case', () => {
    expect(removeRecent(['Astana', 'Almaty'], 'ALMATY')).toEqual(['Astana']);
  });

  it('leaves the list as it is when the city is not there', () => {
    expect(removeRecent(['Astana'], 'Oslo')).toEqual(['Astana']);
  });
});
