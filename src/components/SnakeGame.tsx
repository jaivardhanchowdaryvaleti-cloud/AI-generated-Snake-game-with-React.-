import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Point, Direction } from '../types';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from '../constants';

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
  accentColor: string;
}

const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange, accentColor }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const scoreRef = useRef(0);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setIsPaused(false);
    scoreRef.current = 0;
    onScoreChange(0);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      if (direction === Direction.UP) newHead.y -= 1;
      if (direction === Direction.DOWN) newHead.y += 1;
      if (direction === Direction.LEFT) newHead.x -= 1;
      if (direction === Direction.RIGHT) newHead.x += 1;

      // Check collisions
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check if food eaten
      if (newHead.x === food.x && newHead.y === food.y) {
        scoreRef.current += 10;
        onScoreChange(scoreRef.current);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood, onScoreChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction !== Direction.DOWN) setDirection(Direction.UP);
          break;
        case 'ArrowDown':
          if (direction !== Direction.UP) setDirection(Direction.DOWN);
          break;
        case 'ArrowLeft':
          if (direction !== Direction.RIGHT) setDirection(Direction.LEFT);
          break;
        case 'ArrowRight':
          if (direction !== Direction.LEFT) setDirection(Direction.RIGHT);
          break;
        case ' ': // Space to play/pause
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const gameLoop = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(gameLoop);
  }, [moveSnake]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines (subtle)
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? accentColor : `${accentColor}88`;
      ctx.shadowBlur = isHead ? 15 : 5;
      ctx.shadowColor = accentColor;
      
      const padding = 2;
      ctx.fillRect(
        segment.x * cellSize + padding,
        segment.y * cellSize + padding,
        cellSize - padding * 2,
        cellSize - padding * 2
      );
    });

    // Draw food
    ctx.fillStyle = '#fff';
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#fff';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Reset shadow
    ctx.shadowBlur = 0;

  }, [snake, food, accentColor]);

  return (
    <div className="relative group overflow-hidden rounded-xl border border-white/10 bg-black/50 backdrop-blur-sm shadow-2xl">
      <canvas
        ref={canvasRef}
        width={400}
        height={400}
        className="w-full h-full max-w-[400px] aspect-square block cursor-crosshair"
      />
      
      {(isGameOver || isPaused) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md transition-all duration-300">
          {isGameOver ? (
            <>
              <h2 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter italic">Game Over</h2>
              <p className="text-white/60 mb-6 font-mono text-sm uppercase tracking-widest">Final Score: {scoreRef.current}</p>
              <button
                onClick={resetGame}
                style={{ backgroundColor: accentColor, boxShadow: `0 0 20px ${accentColor}` }}
                className="px-8 py-3 rounded-full text-black font-black uppercase text-sm tracking-widest transition-transform hover:scale-105 active:scale-95"
              >
                Restart
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsPaused(false)}
                style={{ backgroundColor: accentColor, boxShadow: `0 0 20px ${accentColor}` }}
                className="w-20 h-20 rounded-full flex items-center justify-center text-black transition-transform hover:scale-110 active:scale-90"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 ml-1 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
              <p className="mt-8 text-white/80 font-mono text-xs uppercase tracking-[0.5em] font-bold">Press Space to Start</p>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default SnakeGame;
