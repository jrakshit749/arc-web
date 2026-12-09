'use client';

import { motion } from 'motion/react';
import {
  Music,
  Timer,
  Bluetooth,
  BatteryCharging,
  Calendar,
} from 'lucide-react';
import { type ActivityType, ACTIVITY_META } from '@/lib/constants';

const ACTIVITY_ICONS: Record<ActivityType, React.ComponentType<{ className?: string }>> = {
  music: Music,
  youtube: YouTubeIcon,
  timer: Timer,
  bluetooth: Bluetooth,
  charging: BatteryCharging,
  calendar: Calendar,
};

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

interface ActivitySelectorProps {
  active: ActivityType;
  onSelect: (activity: ActivityType) => void;
}

export function ActivitySelector({ active, onSelect }: ActivitySelectorProps) {
  return (
    <div className="flex items-center justify-center gap-2 flex-wrap">
      {(Object.keys(ACTIVITY_META) as ActivityType[]).map((key) => {
        const meta = ACTIVITY_META[key];
        const Icon = ACTIVITY_ICONS[key];
        const isActive = active === key;

        return (
          <button
            key={key}
            onClick={() => onSelect(key)}
            className="relative flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-colors duration-200 cursor-pointer"
            style={{
              color: isActive ? meta.accent : 'var(--text-tertiary)',
            }}
          >
            {isActive && (
              <motion.div
                layoutId="activity-bg"
                className="absolute inset-0 rounded-full border"
                style={{
                  background: `${meta.accent}08`,
                  borderColor: `${meta.accent}20`,
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <Icon className="w-4 h-4 relative z-10" />
            <span className="relative z-10 font-medium">{meta.label}</span>
          </button>
        );
      })}
    </div>
  );
}
