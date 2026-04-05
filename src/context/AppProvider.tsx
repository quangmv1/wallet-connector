import { createContext, useContext, useState, type ReactNode } from 'react';

interface AppContextValue {
  // Extensible app-level state
  isReady: boolean;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}

interface AppProviderProps {
  children: ReactNode;
}

export default function AppProvider({ children }: AppProviderProps) {
  const [isReady] = useState(true);

  return (
    <AppContext.Provider value={{ isReady }}>
      {children}
    </AppContext.Provider>
  );
}
