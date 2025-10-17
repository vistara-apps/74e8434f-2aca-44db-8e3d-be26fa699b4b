'use client';

import { Trophy, Share2, RotateCcw, Home } from 'lucide-react';

interface GameOverProps {
  score: number;
  highScore: number;
  onPlayAgain: () => void;
  onBackToLobby: () => void;
}

export function GameOver({ score, highScore, onPlayAgain, onBackToLobby }: GameOverProps) {
  const isNewHighScore = score === highScore && score > 0;

  const handleShare = () => {
    // In production, this would use Farcaster Frame SDK
    const text = `I just scored ${score.toLocaleString()} points in Froggy Runner! 🐸 Can you beat my score?`;
    if (navigator.share) {
      navigator.share({
        title: 'Froggy Runner',
        text,
        url: window.location.href,
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-surface rounded-lg p-12 text-center platform-shadow">
        {isNewHighScore && (
          <div className="mb-6 animate-bounce">
            <div className="inline-block bg-gold/20 px-6 py-3 rounded-lg">
              <p className="text-gold font-bold text-xl">🎉 NEW HIGH SCORE! 🎉</p>
            </div>
          </div>
        )}

        <h2 className="text-4xl font-bold mb-4">Game Over!</h2>
        
        <div className="mb-8">
          <div className="inline-block bg-primary/10 px-8 py-4 rounded-lg mb-4">
            <p className="text-fg/70 text-sm mb-1">Your Score</p>
            <p className="text-5xl font-bold text-primary">{score.toLocaleString()}</p>
          </div>
          
          {!isNewHighScore && highScore > 0 && (
            <div className="flex items-center justify-center gap-2 text-fg/70">
              <Trophy className="w-4 h-4" />
              <span>High Score: {highScore.toLocaleString()}</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-bg/50 p-4 rounded-lg">
            <p className="text-fg/70 text-sm mb-1">Platforms Cleared</p>
            <p className="text-2xl font-bold">{Math.floor(score / 10)}</p>
          </div>
          <div className="bg-bg/50 p-4 rounded-lg">
            <p className="text-fg/70 text-sm mb-1">Max Multiplier</p>
            <p className="text-2xl font-bold text-gold">x{Math.floor(score / 500) + 1}</p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={onPlayAgain}
            className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg text-lg font-bold transition-all duration-200 hover:scale-105"
          >
            <RotateCcw className="w-5 h-5" />
            Play Again
          </button>
          
          <button
            onClick={handleShare}
            className="flex items-center justify-center gap-2 bg-surface hover:bg-surface/80 border border-white/10 text-fg px-8 py-4 rounded-lg text-lg font-medium transition-all duration-200"
          >
            <Share2 className="w-5 h-5" />
            Share to Farcaster
          </button>
          
          <button
            onClick={onBackToLobby}
            className="flex items-center justify-center gap-2 text-fg/70 hover:text-fg px-8 py-3 rounded-lg transition-colors duration-200"
          >
            <Home className="w-4 h-4" />
            Back to Lobby
          </button>
        </div>
      </div>

      <div className="mt-8 bg-surface/50 rounded-lg p-6 border border-white/5">
        <h3 className="text-lg font-semibold mb-4 text-center">Want to improve your score?</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-3xl mb-2">🎯</div>
            <p className="text-sm text-fg/70">Practice timing your jumps</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">⚡</div>
            <p className="text-sm text-fg/70">Use boosts for higher multipliers</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🏆</div>
            <p className="text-sm text-fg/70">Try the daily challenge</p>
          </div>
        </div>
      </div>
    </div>
  );
}
