'use client';

import { Wallet } from 'lucide-react';

export function ConnectWallet() {
  return (
    <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105">
      <Wallet className="w-5 h-5" />
      <span>Connect</span>
    </button>
  );
}
