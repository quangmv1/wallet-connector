import { createContext, useContext, useState, ReactNode } from 'react';

interface HomeContextType {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const HomeContext = createContext<HomeContextType | undefined>(undefined);

export function HomeProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState('EVM');

  return (
    <HomeContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </HomeContext.Provider>
  );
}

export function useHomeContext() {
  const context = useContext(HomeContext);
  if (context === undefined) {
    throw new Error('useHomeContext must be used within a HomeProvider');
  }
  return context;
}
