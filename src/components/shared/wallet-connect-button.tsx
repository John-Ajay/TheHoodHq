"use client";
import { Wallet, ChevronDown, LogOut, Copy, Check } from "lucide-react";
import { useState } from "react";
import { useWalletStore } from "@/lib/store/wallet-store";
import { Button } from "@/components/ui/button";
import { formatAddress } from "@/lib/utils";
import * as Dialog from "@radix-ui/react-dialog";

export function WalletConnectButton() {
  const { connected, connecting, address, ensName, balanceEth, connect, disconnect } = useWalletStore();
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const copyAddress = () => {
    navigator.clipboard?.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  if (!connected) {
    return (
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <Button size="sm" className="gap-2">
            <Wallet className="size-3.5" />
            Connect Wallet
          </Button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 data-[state=open]:animate-fade-up" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-sm -translate-x-1/2 -translate-y-1/2 glass rounded-2xl p-6">
            <Dialog.Title className="font-display text-lg font-semibold">Connect a wallet</Dialog.Title>
            <Dialog.Description className="text-sm text-text-muted mt-1 mb-5">
              Connect to access your Monkeys, treasury votes, and saved creations on Robinhood Chain.
            </Dialog.Description>
            <div className="flex flex-col gap-2">
              {["MetaMask", "Coinbase Wallet", "WalletConnect", "Rabby"].map((name) => (
                <button
                  key={name}
                  onClick={() => connect()}
                  disabled={connecting}
                  className="flex items-center justify-between rounded-xl border border-border-glass bg-white/[0.02] px-4 py-3 text-sm font-medium hover:bg-white/[0.06] hover:border-white/20 transition-colors cursor-pointer disabled:opacity-50"
                >
                  <span>{name}</span>
                  <span className="size-7 rounded-lg bg-gradient-to-br from-violet to-banana opacity-80" />
                </button>
              ))}
            </div>
            {connecting && (
              <p className="mt-4 text-xs text-center text-banana font-mono animate-pulse">
                awaiting signature…
              </p>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setMenuOpen((v) => !v)}
        className="flex items-center gap-2 rounded-lg border border-border-glass-strong bg-white/[0.03] pl-1.5 pr-2.5 h-10 hover:bg-white/[0.06] transition-colors cursor-pointer"
      >
        <span className="size-7 rounded-md bg-gradient-to-br from-violet via-banana to-mint" />
        <span className="text-sm font-medium font-mono">{ensName ?? formatAddress(address)}</span>
        <ChevronDown className="size-3.5 text-text-muted" />
      </button>
      {menuOpen && (
        <div className="absolute right-0 mt-2 w-64 glass rounded-xl p-3 z-40 animate-fade-up">
          <div className="px-2 pb-2">
            <p className="text-xs text-text-faint">Balance</p>
            <p className="font-display text-lg font-semibold">{balanceEth.toFixed(3)} ETH</p>
          </div>
          <button
            onClick={copyAddress}
            className="w-full flex items-center justify-between rounded-lg px-2 py-2 text-xs font-mono text-text-muted hover:bg-white/[0.05] cursor-pointer"
          >
            {formatAddress(address, 6)}
            {copied ? <Check className="size-3.5 text-mint" /> : <Copy className="size-3.5" />}
          </button>
          <button
            onClick={() => {
              disconnect();
              setMenuOpen(false);
            }}
            className="w-full flex items-center gap-2 rounded-lg px-2 py-2 text-xs text-rose hover:bg-rose/10 cursor-pointer mt-1"
          >
            <LogOut className="size-3.5" />
            Disconnect
          </button>
        </div>
      )}
    </div>
  );
}
