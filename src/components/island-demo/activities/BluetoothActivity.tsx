'use client';

import { motion, AnimatePresence } from 'motion/react';
import { Bluetooth, BatteryMedium, X } from 'lucide-react';

interface BluetoothActivityProps {
  expanded: boolean;
}

export function BluetoothActivity({ expanded }: BluetoothActivityProps) {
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
          <div className="w-6 h-6 rounded-md bg-accent-bluetooth/20 flex items-center justify-center flex-shrink-0">
            <Bluetooth className="w-3.5 h-3.5 text-accent-bluetooth" />
          </div>
          <span className="text-[11px] font-medium text-white truncate">
            AirPods Pro
          </span>
          <div className="flex-1" />
          <span className="text-[10px] text-accent-bluetooth font-medium">
            82%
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
            <Bluetooth className="w-4 h-4 text-accent-bluetooth" />
            <span className="text-xs font-medium text-accent-bluetooth uppercase tracking-wider">
              Connected
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Device icon */}
            <div className="w-14 h-14 rounded-2xl bg-accent-bluetooth/10 flex items-center justify-center border border-accent-bluetooth/10 flex-shrink-0">
              <svg viewBox="0 0 24 24" className="w-7 h-7 text-accent-bluetooth" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 8c0-2.21 2.015-4 4.5-4S14 5.79 14 8c0 1.48-.876 2.772-2.165 3.408M5 16c0 2.21 2.015 4 4.5 4s4.5-1.79 4.5-4c0-1.48-.876-2.772-2.165-3.408" strokeLinecap="round" />
                <path d="M9.5 4v16M12 7l-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white">AirPods Pro</p>
              <div className="flex items-center gap-2 mt-1">
                <BatteryMedium className="w-4 h-4 text-accent-bluetooth" />
                <span className="text-xs text-text-secondary">82%</span>
              </div>
            </div>
          </div>

          <button className="mt-4 w-full h-9 rounded-xl bg-white/5 border border-border-default text-sm text-text-secondary hover:text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2">
            <X className="w-3.5 h-3.5" />
            Disconnect
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
