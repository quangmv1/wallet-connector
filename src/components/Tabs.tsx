interface TabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Tabs({ activeTab, onTabChange }: TabsProps) {
  const tabs = ['EVM', 'Solana Protocol', 'Cosmos Protocol'];

  return (
    <div className="flex justify-center border-b border-white/5 mb-8">
      <div className="flex space-x-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`pb-4 px-2 text-sm font-medium transition-all relative ${
              activeTab === tab
                ? 'text-gold'
                : 'text-gray-500 hover:text-white'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold shadow-[0_0_10px_rgba(245,197,66,0.5)] rounded-full" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
