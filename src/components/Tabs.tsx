import { Tabs as ShadcnTabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface TabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Tabs({ activeTab, onTabChange }: TabsProps) {
  const tabs = ['EVM', 'Solana Protocol', 'Cosmos Protocol'];

  return (
    <div className="flex justify-center mb-8">
      <ShadcnTabs value={activeTab} onValueChange={onTabChange} className="w-auto">
        <TabsList className="bg-transparent border-b border-white/5 rounded-none h-auto p-0 gap-8">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab}
              value={tab}
              className="pb-4 px-2 text-sm font-medium transition-all relative rounded-none border-b-2 border-transparent data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-primary shadow-none"
            >
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>
      </ShadcnTabs>
    </div>
  );
}

