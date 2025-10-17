'use client';

import { Play, Info, TrendingUp, Users } from 'lucide-react';

interface GameLobbyProps {
  onStartGame: () => void;
}

export function GameLobby({ onStartGame }: GameLobbyProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Welcome to Froggy Runner
        </h2>
        <p className="text-xl text-fg/80">
          Jump between platforms, collect coins, and avoid traps!
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="bg-surface p-6 rounded-lg platform-shadow">
          <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
            <Info className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-lg font-semibold mb-2">How to Play</h3>
          <p className="text-fg/70 text-sm">
            Tap to jump between platforms. 70% are traps! Time your jumps perfectly.
          </p>
        </div>

        <div className="bg-surface p-6 rounded-lg platform-shadow">
          <div className="w-12 h-12 bg-gold/20 rounded-lg flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6 text-gold" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Risk & Reward</h3>
          <p className="text-fg/70 text-sm">
            Cash out after first multiplier or risk it all for bigger rewards!
          </p>
        </div>

        <div className="bg-surface p-6 rounded-lg platform-shadow">
          <div className="w-12 h-12 bg-orange/20 rounded-lg flex items-center justify-center mb-4">
            <Users className="w-6 h-6 text-orange" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Compete</h3>
          <p className="text-fg/70 text-sm">
            Share scores on Farcaster and climb the global leaderboard!
          </p>
        </div>
      </div>

      <div className="bg-surface p-8 rounded-lg platform-shadow text-center">
        <div className="mb-6">
          <div className="inline-block bg-primary/10 px-6 py-3 rounded-lg mb-4">
            <span className="text-2xl font-bold text-primary">Entry Fee: 0.002 ETH</span>
          </div>
          <p className="text-fg/70">
            Win multipliers up to 10x your entry fee!
          </p>
        </div>

        <button
          onClick={onStartGame}
          className="inline-flex items-center gap-3 bg-primary hover:bg-primary/90 text-white px-12 py-4 rounded-lg text-xl font-bold transition-all duration-200 hover:scale-105 platform-shadow"
        >
          <Play className="w-6 h-6" />
          Start Game
        </button>

        <p className="text-sm text-fg/50 mt-4">
          Connect your wallet to play with real ETH
        </p>
      </div>

      <div className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="bg-surface/50 p-6 rounded-lg border border-white/5">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span className="text-2xl">🎯</span>
            Daily Challenge
          </h3>
          <p className="text-fg/70 mb-4">
            Today's challenge: 50-50 trap rate with triple prizes!
          </p>
          <button className="text-primary hover:text-primary/80 font-medium">
            View Challenge →
          </button>
        </div>

        <div className="bg-surface/50 p-6 rounded-lg border border-white/5">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span className="text-2xl">👑</span>
            Leaderboard
          </h3>
          <p className="text-fg/70 mb-4">
            Top players this week compete for exclusive rewards!
          </p>
          <button className="text-primary hover:text-primary/80 font-medium">
            View Leaderboard →
          </button>
        </div>
      </div>
    </div>
  );
}
