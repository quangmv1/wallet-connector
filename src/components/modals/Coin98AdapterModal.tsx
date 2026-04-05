// modal.js
import { WalletModalC98 } from "@coin98-com/wallet-adapter-react-ui";
import { arbitrum, bsc, ether, matic, solana, viction } from "@coin98-com/wallet-adapter-base"
import { useEffect, useState } from "react";


const Coin98AdapterModal = () => {

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  if (!mounted) return null

  const defaultChains = [viction, ether, bsc, matic, solana, arbitrum]; // multi-chain
  // const defaultChains = [tomo,ether]; // single-chain
  return <WalletModalC98
    features={{
      socialWallet: {
        isEnable: false
      },
      hardwareWallet: {
        isEnable: false
      }
    }}
    isC98Theme
    enableChains={defaultChains} />;
};

export default Coin98AdapterModal;