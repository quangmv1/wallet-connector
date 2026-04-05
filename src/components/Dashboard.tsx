import { useState } from 'react';
import { Globe } from 'lucide-react';
import ActionCard from './ActionCard';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Dashboard() {
  const [network, setNetwork] = useState('Ethereum');

  // const { wallet } = useWallet()

  // const getAccountsButton = async () => {
  //     try {
  //       const _accounts = await wallet?.adapter.provider?.request({
  //         method: 'eth_accounts',
  //       });
  //       if (sdk) {
  //         // replace for onClickConnect
  //         const sdkAccounts = get(_accounts, 'result');
  //         setState({ accounts: sdkAccounts });
  //         console.log('accounts sdk', accounts);
  //       }
  //       return sdk ? get(_accounts, 'result') : _accounts;
  //     } catch (err) {
  //       console.error(err);
  //     }
  //   };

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
          <p className="text-muted-foreground text-sm">Select network and perform actions</p>
        </div>

        <div className="w-full md:w-64">
          <Select value={network} onValueChange={(val) => val && setNetwork(val)}>
            <SelectTrigger className="bg-surface border-white/5 rounded-xl h-12 focus:ring-primary/30 hover:border-primary/30 transition-all">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-primary" />
                <SelectValue placeholder="Select network" />
              </div>
            </SelectTrigger>
            <SelectContent className="bg-surface border-white/10 text-white">
              <SelectItem value="Ethereum">Ethereum</SelectItem>
              <SelectItem value="BNB Chain">BNB Chain</SelectItem>
              <SelectItem value="Polygon">Polygon</SelectItem>
              <SelectItem value="Avalanche">Avalanche</SelectItem>
            </SelectContent>
          </Select>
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

