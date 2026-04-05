import { CHAIN_DATA, CHAIN_IMAGE } from '@/lib/constants';
import { truncateAddress } from '@/lib/utils';
import { Button } from '@base-ui/react';
import { useWallet } from '@coin98-com/wallet-adapter-react';
import { useWalletModal } from '@coin98-com/wallet-adapter-react-ui';
import { LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Image } from './ui/image';

const NAV_LINKS = [
  { label: 'Seats', to: '/seats' },
  { label: 'Swap', to: '/swap' },
];

export default function Header() {
  const location = useLocation();

  const { openWalletModal } = useWalletModal()

  const { address, wallet, disconnect } = useWallet()


  const getChain = Object.values(CHAIN_DATA).find(
    // @ts-expect-error abc
    (chain) => chain?.chainId === wallet?.adapter?._chainId
  )


  console.log('wallet', wallet)

  const handleConnect = () => {

    if (address) {
      return disconnect()
    }
    try {
      openWalletModal()
    } catch (error) {
      console.log(error)
    }
  }



  return (
    <>
      {/* Sticky Nav */}
      <div className="header-nav-sticky">
        <nav className="header-nav">
          <div className='flex items-center gap-4'>
            <Link to="/" className="header-brand">
              <img src="/lantern.svg" alt="Lantern Corp" className="header-logo" />
              <span className="header-brand-name md:block hidden">LANTERN CORP</span>
            </Link>
            <ul className="header-links">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className={`header-link ${location.pathname === link.to ? 'header-link--active' : ''}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Button className="header-connect-btn" type="button" onClick={handleConnect}>
            {
              address ? (
                <div className='flex items-center gap-2'>
                  {getChain?.chain && (CHAIN_IMAGE as Record<string, string>)[getChain.chain] && (
                    <Image src={(CHAIN_IMAGE as Record<string, string>)[getChain.chain]} className='w-5 h-5 rounded-full' />
                  )}
                  <span className="opacity-90">{truncateAddress(address)}</span>
                  <div className="w-px h-3 bg-brand-dark/20 mx-1" />

                  <LogOut size={14} />
                </div>
              ) : (
                'Connect wallet'
              )
            }
          </Button>
        </nav>
      </div>

    </>
  );
}
