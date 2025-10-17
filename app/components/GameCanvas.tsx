'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

interface GameCanvasProps {
  onGameOver: (score: number) => void;
  onCoinCollect: (amount: number) => void;
}

interface Platform {
  x: number;
  y: number;
  width: number;
  isTrap: boolean;
  hasCoins: boolean;
}

export function GameCanvas({ onGameOver, onCoinCollect }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [multiplier, setMultiplier] = useState(1);
  const gameStateRef = useRef({
    frogY: 300,
    frogVelocity: 0,
    isJumping: false,
    platforms: [] as Platform[],
    cameraX: 0,
    score: 0,
    multiplier: 1,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = 600;

    // Initialize platforms
    const platforms: Platform[] = [];
    for (let i = 0; i < 20; i++) {
      platforms.push({
        x: i * 200 + 100,
        y: 400 + Math.random() * 100 - 50,
        width: 120,
        isTrap: Math.random() < 0.7, // 70% trap rate
        hasCoins: Math.random() < 0.3,
      });
    }
    gameStateRef.current.platforms = platforms;

    let animationId: number;
    const gravity = 0.5;
    const jumpForce = -12;

    const drawFrog = (x: number, y: number) => {
      ctx.fillStyle = '#4CAF50';
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.fill();
      
      // Eyes
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(x - 8, y - 5, 5, 0, Math.PI * 2);
      ctx.arc(x + 8, y - 5, 5, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(x - 8, y - 5, 2, 0, Math.PI * 2);
      ctx.arc(x + 8, y - 5, 2, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawPlatform = (platform: Platform, cameraX: number) => {
      const screenX = platform.x - cameraX;
      
      // Platform base
      ctx.fillStyle = platform.isTrap ? '#ff6b6b' : '#4CAF50';
      ctx.fillRect(screenX, platform.y, platform.width, 20);
      
      // Grass effect
      ctx.fillStyle = platform.isTrap ? '#ff5252' : '#66BB6A';
      for (let i = 0; i < platform.width; i += 10) {
        ctx.fillRect(screenX + i, platform.y - 5, 8, 5);
      }
      
      // Coins
      if (platform.hasCoins) {
        ctx.fillStyle = '#ffc107';
        ctx.beginPath();
        ctx.arc(screenX + platform.width / 2, platform.y - 20, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ff9800';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    };

    const gameLoop = () => {
      if (isPaused) {
        animationId = requestAnimationFrame(gameLoop);
        return;
      }

      const state = gameStateRef.current;
      
      // Clear canvas
      ctx.fillStyle = '#0a1929';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Background gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#1a2332');
      gradient.addColorStop(1, '#0a1929');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update frog physics
      state.frogVelocity += gravity;
      state.frogY += state.frogVelocity;

      // Check platform collisions
      const frogX = 200;
      let onPlatform = false;
      
      for (const platform of state.platforms) {
        const screenX = platform.x - state.cameraX;
        
        if (
          frogX > screenX &&
          frogX < screenX + platform.width &&
          state.frogY + 20 > platform.y &&
          state.frogY + 20 < platform.y + 20 &&
          state.frogVelocity > 0
        ) {
          if (platform.isTrap) {
            onGameOver(state.score);
            return;
          }
          
          state.frogY = platform.y - 20;
          state.frogVelocity = 0;
          state.isJumping = false;
          onPlatform = true;
          
          if (platform.hasCoins) {
            platform.hasCoins = false;
            onCoinCollect(10);
            state.score += 100 * state.multiplier;
            setScore(state.score);
          }
          
          state.score += 10 * state.multiplier;
          setScore(state.score);
          
          if (state.score % 500 === 0 && state.score > 0) {
            state.multiplier += 1;
            setMultiplier(state.multiplier);
          }
        }
      }

      // Game over if fall off screen
      if (state.frogY > canvas.height) {
        onGameOver(state.score);
        return;
      }

      // Move camera
      state.cameraX += 2;

      // Draw platforms
      for (const platform of state.platforms) {
        drawPlatform(platform, state.cameraX);
      }

      // Draw frog
      drawFrog(frogX, state.frogY);

      // Draw UI
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText(`Score: ${state.score}`, 20, 40);
      ctx.fillText(`Multiplier: x${state.multiplier}`, 20, 70);

      animationId = requestAnimationFrame(gameLoop);
    };

    const handleJump = () => {
      if (!gameStateRef.current.isJumping && !isPaused) {
        gameStateRef.current.frogVelocity = jumpForce;
        gameStateRef.current.isJumping = true;
      }
    };

    canvas.addEventListener('click', handleJump);
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        handleJump();
      }
    });

    animationId = requestAnimationFrame(gameLoop);

    return () => {
      cancelAnimationFrame(animationId);
      canvas.removeEventListener('click', handleJump);
    };
  }, [isPaused, onGameOver, onCoinCollect]);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-surface rounded-lg p-4 mb-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div>
            <span className="text-fg/70 text-sm">Score</span>
            <p className="text-2xl font-bold text-primary">{score}</p>
          </div>
          <div>
            <span className="text-fg/70 text-sm">Multiplier</span>
            <p className="text-2xl font-bold text-gold">x{multiplier}</p>
          </div>
        </div>
        
        <button
          onClick={() => setIsPaused(!isPaused)}
          className="flex items-center gap-2 bg-primary/20 hover:bg-primary/30 text-primary px-4 py-2 rounded-lg transition-colors duration-200"
        >
          {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
          {isPaused ? 'Resume' : 'Pause'}
        </button>
      </div>

      <div className="relative rounded-lg overflow-hidden platform-shadow">
        <canvas
          ref={canvasRef}
          className="w-full cursor-pointer"
          style={{ maxHeight: '600px' }}
        />
        
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-bg/80 backdrop-blur-sm px-6 py-3 rounded-lg">
          <p className="text-center text-sm text-fg/90">
            Click or press <kbd className="bg-surface px-2 py-1 rounded text-xs">SPACE</kbd> to jump
          </p>
        </div>
      </div>

      <div className="mt-4 bg-orange/10 border border-orange/30 rounded-lg p-4">
        <p className="text-center text-orange">
          ⚠️ 70% of platforms are traps! Time your jumps carefully!
        </p>
      </div>
    </div>
  );
}
