import { useState } from 'react';
import Web3 from 'web3';
import { Globe } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useWallet } from '@coin98-com/wallet-adapter-react';
import ActionCard from '@/components/ActionCard';

export default function DashboardEvm() {
  const [network, setNetwork] = useState('Ethereum');
  const [revokeAddress, setRevokeAddress] = useState('');
  const [spenderAddress, setSpenderAddress] = useState('');

  const adapter = useWallet()

  const revoke = async () => {
    try {
      if (!adapter) return;
      const web3 = new Web3();
      const encodedData = web3.eth.abi.encodeFunctionCall({
        name: 'approve',
        type: 'function',
        inputs: [
          { type: 'address', name: 'spender' },
          { type: 'uint256', name: 'amount' }
        ]
      }, [spenderAddress, '0']);

      const _tx = await adapter.sendTransaction({
        to: revokeAddress,
        data: encodedData,
        gas: 80000
      });
      console.log('Revoke tx:', _tx);
    } catch (err) {
      console.error(err);
    }
  };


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
        <ActionCard title="BASIC ACTIONS" buttons={[
          { label: 'Connect', onClick: () => console.log('Connect') },
          { label: 'ETH_Accounts', onClick: () => console.log('ETH_Accounts'), variant: 'secondary' as const },
        ]} />
        <ActionCard title="SEND ETH" buttons={[
          { label: 'Send', onClick: () => console.log('Send') },
        ]} />
        <ActionCard title="REVOKE" buttons={[
          { label: 'Revoke', onClick: revoke },
        ]}>
          <div className="flex flex-col gap-3">
            <div className='text-muted-foreground text-sm'>Token Address</div>
            <Input
              type="text"
              placeholder="Token Address"
              value={revokeAddress}
              onChange={(e) => setRevokeAddress(e.target.value)}
              className="w-full bg-surface border-white/5 rounded-xl h-10 px-3 text-sm focus:ring-primary/30 hover:border-primary/30 transition-all text-white"
            />
            <div className='text-muted-foreground text-sm'>Spender Address</div>
            <Input
              type="text"
              placeholder="Spender Address"
              value={spenderAddress}
              onChange={(e) => setSpenderAddress(e.target.value)}
              className="w-full bg-surface border-white/5 rounded-xl h-10 px-3 text-sm focus:ring-primary/30 hover:border-primary/30 transition-all text-white"
            />
          </div>
        </ActionCard>
        <ActionCard title="SIGN TYPED DATA V4" buttons={[
          { label: 'Sign', onClick: () => console.log('Sign') },
          { label: 'Verify', onClick: () => console.log('Verify'), variant: 'secondary' as const },
        ]} />
        <ActionCard title="PERSONAL SIGN" buttons={[
          { label: 'Sign', onClick: () => console.log('Sign') },
        ]} />
        <ActionCard title="ETH SIGN" buttons={[
          { label: 'Sign', onClick: () => console.log('Sign') },
        ]} />
        <ActionCard title="SIGN TYPED DATA V3" buttons={[
          { label: 'Sign', onClick: () => console.log('Sign') },
        ]} />
        <ActionCard title="ENCRYPT / DECRYPT" buttons={[
          { label: 'Get Public Encryption Key', onClick: () => console.log('Get Public Encryption Key') },
        ]} />
      </div>
    </div>
  );
}

