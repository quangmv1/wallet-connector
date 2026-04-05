import Header from '@/components/Header';
import Tabs from '@/components/Tabs';
import DashboardEvm from './components/DashboardEvm';
import { HomeProvider, useHomeContext } from './HomeContext';

function HomePageContent() {
  const { activeTab, setActiveTab } = useHomeContext();

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-background text-white">
      {/* Premium Background Effects */}
      <div className="bg-glow" />
      <div
        className="abstract-shape w-[500px] h-[500px] bg-gold rounded-full -top-20 -left-20 animate-pulse-slow"
        style={{ animationDelay: '0s' }}
      />
      <div
        className="abstract-shape w-[400px] h-[400px] bg-white rounded-full bottom-0 -right-20 opacity-[0.05]"
        style={{ animationDelay: '1s' }}
      />

      <div className="relative z-10">
        <Header />

        <header className="header-wrapper">
          <div className="header-dots" aria-hidden="true" />
          <div className="header-hero">
            <h1 className="header-hero-title">
              WHERE THERE'S A WILL. THERE'S A WAY
            </h1>
            <p className="header-hero-subtitle">
              In brightest day, in blackest night, no evil shall escape my sight
            </p>
          </div>
        </header>

        <main className="container mx-auto">
          <Tabs activeTab={activeTab} onTabChange={setActiveTab} />

          <div className="transition-all duration-500 ease-in-out">
            {activeTab === 'EVM' ? (
              <DashboardEvm />
            ) : (
              <div className="flex flex-col items-center justify-center py-40 text-gray-500 space-y-4">
                <div className="w-16 h-16 border-2 border-white/5 rounded-2xl flex items-center justify-center bg-white/5">
                  <span className="text-2xl">🔒</span>
                </div>
                <p className="text-lg font-medium">{activeTab} Section coming soon</p>
              </div>
            )}
          </div>
        </main>
      </div>

      <footer className="py-10 border-t border-white/5 text-center text-[10px] text-gray-600 uppercase tracking-[4px]">
        Web3 Interface • 2026 • Premium Experience
      </footer>
    </div>
  );
}

export default function HomePage() {
  return (
    <HomeProvider>
      <HomePageContent />
    </HomeProvider>
  );
}
