'use client';

import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Video, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

interface CalendarActivityProps {
  expanded: boolean;
}

export function CalendarActivity({ expanded }: CalendarActivityProps) {
  const [minutes, setMinutes] = useState(12);

  useEffect(() => {
    const interval = setInterval(() => {
      setMinutes((m) => (m <= 0 ? 12 : m - 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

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
          <div className="w-6 h-6 rounded-md bg-accent-calendar/20 flex items-center justify-center flex-shrink-0">
            <Calendar className="w-3.5 h-3.5 text-accent-calendar" />
          </div>
          <span className="text-[11px] font-medium text-white truncate">
            Standup
          </span>
          <div className="flex-1" />
          <span className="text-[10px] text-accent-calendar font-medium tabular-nums">
            in {minutes}m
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
            <Calendar className="w-4 h-4 text-accent-calendar" />
            <span className="text-xs font-medium text-accent-calendar uppercase tracking-wider">
              Next Meeting
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-sm font-semibold text-white">
                Daily Standup
              </p>
              <div className="flex items-center gap-2 mt-1">
                <Clock className="w-3 h-3 text-text-tertiary" />
                <span className="text-xs text-text-secondary">
                  10:00 AM — 10:15 AM
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-text-tertiary">
              <div className="flex -space-x-1.5">
                <div className="w-5 h-5 rounded-full bg-blue-500/30 border border-black" />
                <div className="w-5 h-5 rounded-full bg-purple-500/30 border border-black" />
                <div className="w-5 h-5 rounded-full bg-green-500/30 border border-black" />
              </div>
              <span>+4 attendees</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-border-default">
              <div className="flex items-center gap-2">
                <Video className="w-4 h-4 text-accent-bluetooth" />
                <span className="text-xs text-text-secondary">Zoom Meeting</span>
              </div>
              <span className="text-xs font-medium tabular-nums text-accent-calendar">
                in {minutes} min
              </span>
            </div>

            <button className="w-full h-9 rounded-xl bg-accent-calendar text-sm font-medium text-white hover:bg-accent-calendar/90 transition-all flex items-center justify-center gap-2">
              <Video className="w-3.5 h-3.5" />
              Join Meeting
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
