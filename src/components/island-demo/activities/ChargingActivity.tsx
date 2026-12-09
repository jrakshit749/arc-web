'use client';

import { motion, AnimatePresence } from 'motion/react';
import { BatteryCharging, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

interface ChargingActivityProps {
  expanded: boolean;
}

export function ChargingActivity({ expanded }: ChargingActivityProps) {
  const [percent, setPercent] = useState(67);

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((p) => (p >= 100 ? 67 : p + 1));
    }, 2000);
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
          <div className="w-6 h-6 rounded-md bg-accent-charging/20 flex items-center justify-center flex-shrink-0">
            <BatteryCharging className="w-3.5 h-3.5 text-accent-charging" />
          </div>
          <span className="text-[11px] font-medium text-white">
            {percent}%
          </span>
          <div className="flex-1" />
          <motion.div
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Zap className="w-3 h-3 text-accent-charging" fill="currentColor" />
          </motion.div>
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
            <Zap className="w-4 h-4 text-accent-charging" fill="currentColor" />
            <span className="text-xs font-medium text-accent-charging uppercase tracking-wider">
              Charging
            </span>
          </div>

          {/* Battery visualization */}
          <div className="flex items-center justify-center">
            <div className="relative w-32 h-16 rounded-2xl border-2 border-accent-charging/30 overflow-hidden">
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-accent-charging/40 to-accent-charging/20"
                animate={{ height: `${percent}%` }}
                transition={{ duration: 0.5 }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-mono font-semibold text-white tabular-nums">
                  {percent}%
                </span>
              </div>
              {/* Battery tip */}
              <div className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-1.5 h-5 rounded-r-sm bg-accent-charging/30" />
            </div>
          </div>

          <div className="text-center mt-4">
            <p className="text-xs text-text-secondary">
              About 45 min until full
            </p>
          </div>

          <button className="mt-3 w-full h-9 rounded-xl bg-white/5 border border-border-default text-sm text-text-secondary hover:text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2">
            Low Power Mode
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
