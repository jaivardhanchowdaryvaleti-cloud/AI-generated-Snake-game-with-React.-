import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from 'lucide-react';

interface MusicPlayerProps {
  tracks: Track[];
  currentTrackIndex: number;
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  onTrackSelect: (index: number) => void;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({
  tracks,
  currentTrackIndex,
  isPlaying,
  onPlayPause,
  onNext,
  onPrev,
  onTrackSelect,
}) => {
  const currentTrack = tracks[currentTrackIndex];

  return (
    <div className="flex flex-col h-full bg-black/40 backdrop-blur-xl border-l border-white/5 p-8 text-white">
      {/* Current Track Info */}
      <div className="flex-1 flex flex-col items-center justify-center py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTrack.id}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1, y: -20 }}
            className="relative w-64 h-64 mb-10 group"
          >
            {/* Vinyl Record Visual */}
            <div 
              className={`absolute inset-0 rounded-full bg-[#111] border-4 border-neutral-800 flex items-center justify-center overflow-hidden transition-transform duration-[4000ms] ease-linear ${isPlaying ? 'rotate-infinite' : ''}`}
              style={{ 
                animationIterationCount: 'infinite',
                animationName: isPlaying ? 'spin' : 'none',
                animationDuration: '8s',
                boxShadow: `0 0 40px ${currentTrack.color}22`
              }}
            >
               {/* Aesthetic grooves */}
               {[...Array(12)].map((_, i) => (
                 <div 
                   key={i} 
                   className="absolute rounded-full border border-white/[0.03]" 
                   style={{ inset: `${(i + 1) * 8}%` }}
                 />
               ))}

               <div className="w-16 h-16 rounded-full border-2 border-white/5 flex items-center justify-center bg-neutral-900 shadow-inner">
                  <div className="w-2 h-2 rounded-full bg-white/20" />
               </div>
            </div>

            {/* Glowing Accent */}
            <div 
              className="absolute -inset-4 rounded-full opacity-20 blur-3xl"
              style={{ backgroundColor: currentTrack.color }}
            />
          </motion.div>
        </AnimatePresence>

        <div className="text-center">
          <motion.h2 
            key={`${currentTrack.id}-title`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-3xl font-black uppercase tracking-tighter italic mb-1"
            style={{ textShadow: `0 0 20px ${currentTrack.color}44` }}
          >
            {currentTrack.title}
          </motion.h2>
          <p className="text-white/40 font-mono text-sm uppercase tracking-[0.2em]">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Progress Bar (Mock) */}
      <div className="mb-8 group cursor-pointer">
        <div className="flex justify-between text-[10px] font-mono text-white/30 uppercase tracking-widest mb-2">
          <span>02:14</span>
          <span>03:45</span>
        </div>
        <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "65%" }}
            transition={{ duration: 1 }}
            style={{ backgroundColor: currentTrack.color, boxShadow: `0 0 10px ${currentTrack.color}` }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-8 mb-12">
        <button onClick={onPrev} className="p-2 text-white/40 hover:text-white transition-colors">
          <SkipBack size={32} fill="currentColor" />
        </button>
        <button 
          onClick={onPlayPause}
          className="w-20 h-20 rounded-full flex items-center justify-center bg-white text-black transition-transform hover:scale-110 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.6)]"
        >
          {isPlaying ? <Pause size={36} fill="currentColor" /> : <Play size={36} fill="currentColor" className="ml-1" />}
        </button>
        <button onClick={onNext} className="p-2 text-white/40 hover:text-white transition-colors">
          <SkipForward size={32} fill="currentColor" />
        </button>
      </div>

      {/* Track List */}
      <div className="space-y-3 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
        {tracks.map((track, idx) => (
          <button
            key={track.id}
            onClick={() => onTrackSelect(idx)}
            className={`w-full flex items-center gap-4 p-3 rounded-lg transition-all duration-300 ${
              idx === currentTrackIndex ? 'bg-white/[0.03] border border-white/5' : 'hover:bg-white/5 border border-transparent'
            }`}
          >
            <div 
              className="w-10 h-10 rounded flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${track.color}22`, border: `1px solid ${track.color}44` }}
            >
              <Music size={16} style={{ color: track.color }} />
            </div>
            <div className="flex-1 text-left min-w-0">
              <h4 className={`text-sm font-bold truncate ${idx === currentTrackIndex ? 'text-white' : 'text-white/60'}`}>
                {track.title}
              </h4>
              <p className="text-[10px] text-white/30 uppercase tracking-widest truncate">{track.artist}</p>
            </div>
            {idx === currentTrackIndex && isPlaying && (
              <div className="flex items-end gap-0.5 h-3">
                {[1, 2, 3].map(i => (
                  <motion.div
                    key={i}
                    animate={{ height: [4, 12, 6, 12, 4] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                    className="w-0.5 bg-white rounded-full"
                    style={{ backgroundColor: track.color }}
                  />
                ))}
              </div>
            )}
          </button>
        ))}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255,255,255,0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.2);
          border-radius: 99px;
        }
      `}} />
    </div>
  );
};

export default MusicPlayer;
