'use client';

import { motion, AnimatePresence } from 'motion/react';
import { Music, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react';

interface MusicActivityProps {
  expanded: boolean;
}

export function MusicActivity({ expanded }: MusicActivityProps) {
  return (
    <AnimatePresence mode="wait">
      {!expanded ? (
        <motion.div
          key="compact"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="flex items-center gap-2.5 px-4 h-9"
        >
          <div className="w-6 h-6 rounded-md bg-accent-music/20 flex items-center justify-center flex-shrink-0">
            <Music className="w-3.5 h-3.5 text-accent-music" />
          </div>
          <div className="flex flex-col min-w-0 flex-1">
            <span className="text-[11px] font-medium text-white truncate leading-tight">
              Blinding Lights
            </span>
            <span className="text-[10px] text-text-tertiary truncate leading-tight">
              The Weeknd
            </span>
          </div>
          <div className="flex items-center gap-0.5">
            <motion.div
              className="w-[3px] h-3 rounded-full bg-accent-music"
              animate={{ scaleY: [0.3, 1, 0.5, 0.8, 0.3] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
            <motion.div
              className="w-[3px] h-3 rounded-full bg-accent-music"
              animate={{ scaleY: [0.8, 0.3, 1, 0.4, 0.8] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: 0.15 }}
            />
            <motion.div
              className="w-[3px] h-3 rounded-full bg-accent-music"
              animate={{ scaleY: [0.5, 0.8, 0.3, 1, 0.5] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: 0.3 }}
            />
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="expanded"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="p-5"
        >
          <div className="flex gap-4">
            {/* Album art */}
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-accent-music/30 to-accent-music/5 flex items-center justify-center flex-shrink-0 border border-accent-music/10">
              <Music className="w-7 h-7 text-accent-music" />
            </div>
            <div className="flex-1 min-w-0 pt-0.5">
              <p className="text-sm font-semibold text-white truncate">
                Blinding Lights
              </p>
              <p className="text-xs text-text-secondary truncate mt-0.5">
                The Weeknd
              </p>
              <p className="text-[10px] text-text-tertiary truncate mt-0.5">
                After Hours
              </p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-4">
            <div className="h-[3px] rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-accent-music"
                initial={{ width: '35%' }}
                animate={{ width: '65%' }}
                transition={{ duration: 8, ease: 'linear' }}
              />
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-[10px] text-text-tertiary font-mono">1:23</span>
              <span className="text-[10px] text-text-tertiary font-mono">3:20</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-3">
            <button className="text-text-secondary hover:text-white transition-colors">
              <SkipBack className="w-4 h-4" />
            </button>
            <button className="w-9 h-9 rounded-full bg-white flex items-center justify-center hover:bg-white/90 transition-colors">
              <Play className="w-4 h-4 text-black ml-0.5" fill="black" />
            </button>
            <button className="text-text-secondary hover:text-white transition-colors">
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          {/* Volume */}
          <div className="flex items-center gap-2 mt-3">
            <Volume2 className="w-3 h-3 text-text-tertiary flex-shrink-0" />
            <div className="flex-1 h-[2px] rounded-full bg-white/10">
              <div className="h-full w-3/5 rounded-full bg-white/30" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
