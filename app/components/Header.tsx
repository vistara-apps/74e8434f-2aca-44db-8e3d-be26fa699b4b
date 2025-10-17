'use client';

import { Coins, Trophy } from 'lucide-react';
import { ConnectWallet } from './ConnectWallet';

interface HeaderProps {
  coins: number;
  highScore: number;
}

export function Header({ coins, highScore }: HeaderProps) {
  return (
    <header className="border-b border-white/10 bg-surface/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-primary">🐸 Froggy Runner</h1>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 bg-bg/50 px-4 py-2 rounded-lg">
              <Coins className="w-5 h-5 text-gold" />
              <span className="font-semibold text-gold">{coins.toLocaleString()}</span>
            </div>
            
            <div className="flex items-center gap-2 bg-bg/50 px-4 py-2 rounded-lg">
              <Trophy className="w-5 h-5 text-orange" />
              <span className="font-semibold">{highScore.toLocaleString()}</span>
            </div>
            
            <ConnectWallet />
          </div>
        </div>
      </div>
    </header>
  );
}
