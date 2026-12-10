// Part C – one recent list for every screen (Context pattern from Week 4).
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { addRecent, removeRecent } from '../lib/recentSearches';
import { loadRecent, saveRecent } from './recentStore';

type RecentSearches = {
  recent: string[];
  add: (city: string) => void;
  remove: (city: string) => void;
};

const RecentSearchesContext = createContext<RecentSearches | null>(null);

export function RecentSearchesProvider({ children }: { children: ReactNode }) {
  const [recent, setRecent] = useState<string[]>([]);

  // Load once, when the app starts.
  useEffect(() => {
    loadRecent().then(setRecent);
  }, []);

  // Write inside add and remove (Week 11).
  function add(city: string) {
    const next = addRecent(recent, city);
    setRecent(next);
    saveRecent(next);
  }

  function remove(city: string) {
    const next = removeRecent(recent, city);
    setRecent(next);
    saveRecent(next);
  }

  return (
    <RecentSearchesContext.Provider value={{ recent, add, remove }}>
      {children}
    </RecentSearchesContext.Provider>
  );
}

export function useRecentSearches(): RecentSearches {
  const value = useContext(RecentSearchesContext);
  if (!value) throw new Error('useRecentSearches must be used inside RecentSearchesProvider');
  return value;
}
