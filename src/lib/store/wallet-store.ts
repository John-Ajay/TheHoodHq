"use client";
import { create } from "zustand";

interface WalletState {
  connected: boolean;
  connecting: boolean;
  address: string;
  ensName: string | null;
  chain: string;
  balanceEth: number;
  connect: () => void;
  disconnect: () => void;
}

export const useWalletStore = create<WalletState>((set) => ({
  connected: false,
  connecting: false,
  address: "0x7bA1e39fC4a9C8a0e2C8B1F5d3E4a6b9F1C2D3E4",
  ensName: "ronnie.rhc",
  chain: "Robinhood Chain",
  balanceEth: 4.281,
  connect: () => {
    set({ connecting: true });
    setTimeout(() => set({ connected: true, connecting: false }), 900);
  },
  disconnect: () => set({ connected: false }),
}));
