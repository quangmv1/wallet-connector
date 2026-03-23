import { Activity } from 'lucide-react';

interface HeaderProps {}

export default function Header(_props: HeaderProps) {
  return (
    <header className="py-8 px-6 max-w-7xl mx-auto w-full">
      <div className="flex flex-col items-center justify-center space-y-2">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white flex items-center gap-3">
          Cosmos Wallet Connect
        </h1>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400 mt-2">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse shadow-[0_0_8px_rgba(245,197,66,0.6)]"></span>
            <span>E2E Test Dapps: <span className="text-gold">Coin98</span></span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
            <Activity className="w-3.5 h-3.5 text-green-500" />
            <span>Is Active: <span className="text-green-500">true</span></span>
          </div>
        </div>
      </div>
    </header>
  );
}
