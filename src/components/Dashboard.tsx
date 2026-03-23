import { useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import ActionCard from './ActionCard';

export default function Dashboard() {
  const [network, setNetwork] = useState('Ethereum');

  const actionGroups = [
    {
      title: 'BASIC ACTIONS',
      buttons: [
        { label: 'Connect', onClick: () => console.log('Connect') },
        { label: 'ETH_Accounts', onClick: () => console.log('ETH_Accounts'), variant: 'secondary' as const },
      ],
    },
    {
      title: 'SEND ETH',
      buttons: [
        { label: 'Send', onClick: () => console.log('Send') },
      ],
    },
    {
      title: 'SIGN TYPED DATA V4',
      buttons: [
        { label: 'Sign', onClick: () => console.log('Sign') },
        { label: 'Verify', onClick: () => console.log('Verify'), variant: 'secondary' as const },
      ],
    },
    {
      title: 'PERSONAL SIGN',
      buttons: [
        { label: 'Sign', onClick: () => console.log('Sign') },
      ],
    },
    {
      title: 'ETH SIGN',
      buttons: [
        { label: 'Sign', onClick: () => console.log('Sign') },
      ],
    },
    {
      title: 'SIGN TYPED DATA V3',
      buttons: [
        { label: 'Sign', onClick: () => console.log('Sign') },
      ],
    },
    {
      title: 'ENCRYPT / DECRYPT',
      buttons: [
        { label: 'Get Public Encryption Key', onClick: () => console.log('Get Public Encryption Key') },
      ],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">EVM</h2>
          <p className="text-gray-400 text-sm">Select network and perform actions</p>
        </div>
        
        <div className="relative inline-block w-full md:w-64">
          <div 
            onClick={() => setNetwork(network === 'Ethereum' ? 'BNB Chain' : 'Ethereum')}
            className="flex items-center gap-3 px-4 py-3 bg-surface border border-white/5 rounded-xl cursor-pointer hover:border-gold/30 transition-all group"
          >
            <Globe className="w-5 h-5 text-gold group-hover:scale-110 transition-transform" />
            <span className="flex-1 text-white font-medium">{network}</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {actionGroups.map((group, idx) => (
          <ActionCard key={idx} title={group.title} buttons={group.buttons} />
        ))}
      </div>
    </div>
  );
}
