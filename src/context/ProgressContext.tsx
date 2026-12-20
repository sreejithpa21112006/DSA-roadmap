import { createContext, useContext, type ReactNode } from 'react';
import type { Store } from '../types';
import { useLocalStore } from './stores';

const ProgressContext = createContext<Store | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const store = useLocalStore();
  return <ProgressContext.Provider value={store}>{children}</ProgressContext.Provider>;
}

export function useProgress(): Store {
  const v = useContext(ProgressContext);
  if (!v) throw new Error('useProgress must be used inside <ProgressProvider>');
  return v;
}
