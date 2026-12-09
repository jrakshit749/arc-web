'use client';

import { motion, AnimatePresence } from 'motion/react';
import { Play, Rewind, FastForward } from 'lucide-react';

interface YouTubeActivityProps {
  expanded: boolean;
}

export function YouTubeActivity({ expanded }: YouTubeActivityProps) {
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
          <div className="w-6 h-6 rounded-md bg-accent-youtube/20 flex items-center justify-center flex-shrink-0">
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-accent-youtube" fill="currentColor">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </div>
          <div className="flex flex-col min-w-0 flex-1">
            <span className="text-[11px] font-medium text-white truncate leading-tight">
              Design Engineering
            </span>
            <span className="text-[10px] text-text-tertiary truncate leading-tight">
              Juxtopposed
            </span>
          </div>
          <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
            <Play className="w-2.5 h-2.5 text-white ml-0.5" fill="white" />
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
          {/* Video thumbnail */}
          <div className="w-full h-24 rounded-lg bg-gradient-to-br from-accent-youtube/10 to-accent-youtube/5 flex items-center justify-center border border-white/5 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm z-10">
              <Play className="w-5 h-5 text-white ml-0.5" fill="white" />
            </div>
          </div>

          <div className="mt-3">
            <p className="text-sm font-semibold text-white truncate">
              Design Engineering — The Future
            </p>
            <p className="text-xs text-text-secondary truncate mt-0.5">
              Juxtopposed
            </p>
          </div>

          {/* Progress */}
          <div className="mt-3">
            <div className="h-[3px] rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-accent-youtube"
                initial={{ width: '25%' }}
                animate={{ width: '55%' }}
                transition={{ duration: 8, ease: 'linear' }}
              />
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-[10px] text-text-tertiary font-mono">3:42</span>
              <span className="text-[10px] text-text-tertiary font-mono">12:08</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-2">
            <button className="text-text-secondary hover:text-white transition-colors flex items-center gap-1">
              <Rewind className="w-4 h-4" />
              <span className="text-[10px]">5s</span>
            </button>
            <button className="w-9 h-9 rounded-full bg-white flex items-center justify-center">
              <Play className="w-4 h-4 text-black ml-0.5" fill="black" />
            </button>
            <button className="text-text-secondary hover:text-white transition-colors flex items-center gap-1">
              <span className="text-[10px]">5s</span>
              <FastForward className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
