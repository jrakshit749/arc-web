'use client';

import { motion } from 'motion/react';
import { type ActivityType, ACTIVITY_META } from '@/lib/constants';

interface IslandShellProps {
  activity: ActivityType;
  expanded: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}

export function IslandShell({
  activity,
  expanded,
  onClick,
  children,
  className = '',
}: IslandShellProps) {
  const meta = ACTIVITY_META[activity];

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Ambient glow */}
      <motion.div
        className="absolute inset-0 rounded-[28px] blur-3xl opacity-40 pointer-events-none"
        animate={{
          background: `radial-gradient(ellipse at center, ${meta.glow} 0%, transparent 70%)`,
        }}
        transition={{ duration: 0.8 }}
      />

      {/* Island body */}
      <motion.div
        layout
        onClick={onClick}
        className="relative overflow-hidden cursor-pointer"
        style={{
          background: '#000',
          borderRadius: expanded ? 22 : 20,
        }}
        animate={{
          width: expanded ? 380 : 210,
          height: expanded ? 'auto' : 36,
          boxShadow: `0 0 40px 4px ${meta.glow}, inset 0 0 0 0.5px rgba(255,255,255,0.08)`,
        }}
        transition={{
          layout: { type: 'spring', stiffness: 400, damping: 30 },
          width: { type: 'spring', stiffness: 400, damping: 30 },
          height: { type: 'spring', stiffness: 400, damping: 30 },
          boxShadow: { duration: 0.6 },
        }}
        whileHover={{ scale: expanded ? 1 : 1.03 }}
      >
        <motion.div layout="position" className="relative">
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
