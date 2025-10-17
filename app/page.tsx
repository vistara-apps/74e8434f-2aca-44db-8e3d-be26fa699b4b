'use client';

import { useEffect, useState } from 'react';
import { GameLobby } from './components/GameLobby';
import { GameCanvas } from './components/GameCanvas';
import { GameOver } from './components/GameOver';
import { Header } from './components/Header';

type GameState = 'lobby' | 'playing' | 'gameover';

export default function Home() {
  const [gameState, setGameState] = useState<GameState>('lobby');
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(1000);
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    // Load high score from localStorage
    const savedHighScore = localStorage.getItem('froggy-highscore');
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore, 10));
    }
  }, []);

  const handleStartGame = () => {
    setScore(0);
    setGameState('playing');
  };

  const handleGameOver = (finalScore: number) => {
    setScore(finalScore);
    if (finalScore > highScore) {
      setHighScore(finalScore);
      localStorage.setItem('froggy-highscore', finalScore.toString());
    }
    setGameState('gameover');
  };

  const handleBackToLobby = () => {
    setGameState('lobby');
  };

  return (
    <div className="min-h-screen game-gradient">
      <Header coins={coins} highScore={highScore} />
      
      <main className="container mx-auto px-4 py-8">
        {gameState === 'lobby' && (
          <GameLobby onStartGame={handleStartGame} />
        )}
        
        {gameState === 'playing' && (
          <GameCanvas 
            onGameOver={handleGameOver}
            onCoinCollect={(amount) => setCoins(coins + amount)}
          />
        )}
        
        {gameState === 'gameover' && (
          <GameOver 
            score={score}
            highScore={highScore}
            onPlayAgain={handleStartGame}
            onBackToLobby={handleBackToLobby}
          />
        )}
      </main>
    </div>
  );
}
