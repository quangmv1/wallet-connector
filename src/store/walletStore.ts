import { create } from 'zustand';

interface WalletState {
  activeWallet: string | null;
  setActiveWallet: (wallet: string | null) => void;
}

export const useWalletStore = create<WalletState>((set) => ({
  activeWallet: null,
  setActiveWallet: (wallet) => set({ activeWallet: wallet }),
}));
