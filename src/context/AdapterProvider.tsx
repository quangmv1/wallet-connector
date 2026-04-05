'use client'
import { FC, PropsWithChildren, useEffect, useState } from 'react'
import {
  WalletProvider,
  SUPPORTED_BLOCKCHAINS
} from '@coin98-com/wallet-adapter-react'
import { Coin98WalletAdapter } from '@coin98-com/wallet-adapter-coin98'
import { WalletModalProvider } from '@coin98-com/wallet-adapter-react-ui'
// import { SolflareWalletAdapter } from '@coin98-com/wallet-adapter-solflare'
// import { BackpackWalletAdapter } from '@coin98-com/wallet-adapter-backpack'
// import { OKXWalletAdapter } from '@coin98-com/wallet-adapter-okx'
// import { BinanceWalletAdapter } from '@coin98-com/wallet-adapter-binance-wallet'
// import { TrustWalletAdapter } from '@coin98-com/wallet-adapter-trust-wallet';
// import { AdaptersConfig, WALLETS_NAME } from '@coin98-com/wallet-adapter-base'
// import { WalletConnectAdapter } from '@coin98-com/wallet-adapter-walletconnect'
// import { LedgerAdapter } from '@coin98-com/wallet-adapter-ledger'

const STORAGE_KEYS = {
  WALLET_ADAPTER: 'coin98.adapter',
  REFFERAL: "coin98.refferal",
  REFFERAL_AUTH: "coin98.refferal_auth",
  REFFERAL_CODE: "coin98.refferal_code",
  USER_ID: 'coin98.user_id',
}



const AdapterProvider: FC<PropsWithChildren> = ({ children }) => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const wallets = [
    Coin98WalletAdapter,
    // PhantomWalletAdapter,
    // SarosWalletAdapter,
  ] as any


  return (
    <WalletProvider
      enables={[SUPPORTED_BLOCKCHAINS.solana, SUPPORTED_BLOCKCHAINS.ethereum]}
      wallets={wallets}
      // walletsConfig={walletsConfig}
      localStorageKey={STORAGE_KEYS.WALLET_ADAPTER}
      autoConnect>
      {mounted ? (
        <WalletModalProvider>{children}</WalletModalProvider>
      ) : (
        children
      )}
    </WalletProvider>
  )
}

export default AdapterProvider
