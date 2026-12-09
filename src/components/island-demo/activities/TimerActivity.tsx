'use client';

import { motion, AnimatePresence } from 'motion/react';
import { Timer, Play, Pause, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';

interface TimerActivityProps {
  expanded: boolean;
}

export function TimerActivity({ expanded }: TimerActivityProps) {
  const [seconds, setSeconds] = useState(847);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 847));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const display = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  const progress = ((25 * 60 - seconds) / (25 * 60)) * 100;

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
          <div className="w-6 h-6 rounded-md bg-accent-timer/20 flex items-center justify-center flex-shrink-0">
            <Timer className="w-3.5 h-3.5 text-accent-timer" />
          </div>
          <span className="text-xs font-mono font-medium text-white tabular-nums">
            {display}
          </span>
          <div className="flex-1" />
          <span className="text-[10px] text-accent-timer font-medium">
            Pomodoro
          </span>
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
          <div className="flex items-center gap-2 mb-4">
            <Timer className="w-4 h-4 text-accent-timer" />
            <span className="text-xs font-medium text-accent-timer uppercase tracking-wider">
              Pomodoro — Focus
            </span>
          </div>

          {/* Timer display */}
          <div className="text-center">
            <span className="text-5xl font-mono font-semibold text-white tabular-nums tracking-tight">
              {display}
            </span>
          </div>

          {/* Progress ring */}
          <div className="mt-4">
            <div className="h-[3px] rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-accent-timer"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <p className="text-[10px] text-text-tertiary text-center mt-2">
              Focus session · 25 minutes
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-5 mt-4">
            <button className="text-text-secondary hover:text-white transition-colors">
              <RotateCcw className="w-4 h-4" />
            </button>
            <button className="w-10 h-10 rounded-full bg-accent-timer flex items-center justify-center">
              <Pause className="w-4 h-4 text-black" fill="black" />
            </button>
            <button className="text-text-secondary hover:text-white transition-colors">
              <Play className="w-4 h-4 ml-0.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
