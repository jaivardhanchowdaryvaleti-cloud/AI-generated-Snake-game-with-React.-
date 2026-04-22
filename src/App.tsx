/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { TRACKS } from './constants';
import { Trophy, Gamepad2, Radio } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('neon-snake-highscore');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('neon-snake-highscore', score.toString());
    }
  }, [score, highScore]);

  const currentTrack = TRACKS[currentTrackIndex];

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col md:flex-row overflow-hidden font-sans">
      {/* Immersive Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div 
          className="absolute inset-0 opacity-20 transition-colors duration-1000"
          style={{ 
            background: `radial-gradient(circle at 50% 50%, ${currentTrack.color}33 0%, transparent 70%)` 
          }}
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        {/* Neon Grid */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{ 
            backgroundImage: `linear-gradient(${currentTrack.color} 1px, transparent 1px), linear-gradient(90deg, ${currentTrack.color} 1px, transparent 1px)`,
            backgroundSize: '100px 100px',
            maskImage: 'radial-gradient(ellipse at center, black, transparent 80%)'
          }}
        />
      </div>

      {/* Sidebar Navigation (Icon Rail) */}
      <div className="w-full md:w-20 md:h-screen border-b md:border-b-0 md:border-r border-white/5 flex md:flex-col items-center justify-center gap-8 py-4 md:py-8 z-10 bg-black/20 backdrop-blur-md">
        <button className="p-3 rounded-xl bg-white/5 text-white/40 hover:text-white transition-all ring-1 ring-white/10 shadow-lg">
          <Gamepad2 size={24} />
        </button>
        <button className="p-3 rounded-xl bg-white/5 text-white/40 hover:text-white transition-all">
          <Radio size={24} />
        </button>
        <button className="p-3 rounded-xl bg-white/5 text-white/40 hover:text-white transition-all">
          <Trophy size={24} />
        </button>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 relative z-10 flex flex-col items-center justify-center p-6 md:p-12 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-4xl flex flex-col items-center"
        >
          {/* Top Bar / Stats */}
          <div className="w-full max-w-[400px] flex justify-between items-end mb-8 px-2 font-black uppercase italic italic tracking-tighter">
            <div className="flex flex-col relative">
              <span className="text-[10px] non-italic font-mono uppercase tracking-[0.4em] text-white/40 mb-1">Current Score</span>
              <div className="relative inline-block px-6 py-2 border-2 border-[#00a2ff] shadow-[0_0_20px_rgba(0,162,255,0.3)] bg-black/40">
                <span 
                  className="text-7xl transition-all duration-300 font-mono font-black italic animate-glitch" 
                  style={{ 
                    color: '#fff',
                    textShadow: `0 0 10px ${currentTrack.color}, 0 0 20px ${currentTrack.color}` 
                  }}
                >
                  {score}
                </span>
              </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
              @keyframes glitch {
                0% { text-shadow: 2px 0 0 #ff00ff, -2px 0 0 #00ffff; transform: translate(0); }
                2% { text-shadow: -2px 0 0 #ff00ff, 2px 0 0 #00ffff; transform: translate(1px); }
                4% { text-shadow: 2px 0 0 #ff00ff, -2px 0 0 #00ffff; transform: translate(-1px); }
                6% { text-shadow: none; transform: translate(0); }
                100% { text-shadow: none; transform: translate(0); }
              }
              .animate-glitch {
                animation: glitch 5s infinite;
              }
            `}} />
            <div className="flex flex-col items-end">
              <span className="text-[10px] non-italic font-mono uppercase tracking-[0.4em] text-white/40 mb-1">High Score</span>
              <span className="text-3xl text-white/60">{highScore}</span>
            </div>
          </div>

          {/* Snake Game Wrapper */}
          <div className="relative group">
            {/* Animated Glow behind the game */}
            <div 
              className="absolute -inset-10 rounded-full opacity-30 blur-[100px] transition-colors duration-1000"
              style={{ backgroundColor: currentTrack.color }}
            />
            <SnakeGame onScoreChange={setScore} accentColor={currentTrack.color} />
          </div>

          <div className="mt-12 text-center">
            <h1 
              className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter transition-all duration-1000"
              style={{ 
                color: 'transparent',
                WebkitTextStroke: `1px ${currentTrack.color}44`,
                textShadow: `0 0 30px ${currentTrack.color}22`
              }}
            >
              Neon Viper
            </h1>
            <p className="mt-4 text-white/20 font-mono text-xs uppercase tracking-[0.5em]">System.v4 - Rhythmic Grid Protocol</p>
          </div>
        </motion.div>
      </main>

      {/* Music Player Sidebar */}
      <aside className="w-full md:w-96 md:h-screen z-20">
        <MusicPlayer 
          tracks={TRACKS}
          currentTrackIndex={currentTrackIndex}
          isPlaying={isPlaying}
          onPlayPause={() => setIsPlaying(!isPlaying)}
          onNext={handleNext}
          onPrev={handlePrev}
          onTrackSelect={(idx) => {
            setCurrentTrackIndex(idx);
            setIsPlaying(true);
          }}
        />
      </aside>
    </div>
  );
}
