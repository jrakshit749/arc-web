'use client';

import { useCallback } from 'react';
import { motion } from 'motion/react';
import { useIslandState } from '@/hooks/useIslandState';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { IslandShell } from './IslandShell';
import { ActivitySelector } from './ActivitySelector';
import { MusicActivity } from './activities/MusicActivity';
import { YouTubeActivity } from './activities/YouTubeActivity';
import { TimerActivity } from './activities/TimerActivity';
import { BluetoothActivity } from './activities/BluetoothActivity';
import { ChargingActivity } from './activities/ChargingActivity';
import { CalendarActivity } from './activities/CalendarActivity';
import type { ActivityType } from '@/lib/constants';

const ACTIVITY_COMPONENTS: Record<ActivityType, React.ComponentType<{ expanded: boolean }>> = {
  music: MusicActivity,
  youtube: YouTubeActivity,
  timer: TimerActivity,
  bluetooth: BluetoothActivity,
  charging: ChargingActivity,
  calendar: CalendarActivity,
};

export function IslandDemo() {
  const { activity, expanded, toggle, selectActivity } = useIslandState();

  const ActivityComponent = ACTIVITY_COMPONENTS[activity];

  const handleSelect = useCallback(
    (a: ActivityType) => {
      selectActivity(a);
    },
    [selectActivity],
  );

  return (
    <section id="demo" className="relative py-32 lg:py-40">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-elevated/50 to-transparent pointer-events-none" />

      <div className="relative mx-auto max-w-[var(--max-width)] px-6">
        <SectionHeader
          label="Interactive Demo"
          title="Experience the island"
          description="Click the island to expand. Switch activities to explore what ARC can do."
        />

        <div className="mt-16 lg:mt-20">
          {/* Activity selector */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ActivitySelector active={activity} onSelect={handleSelect} />
          </motion.div>

          {/* Island */}
          <motion.div
            className="mt-12 flex justify-center min-h-[280px] items-start pt-8"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <IslandShell
              activity={activity}
              expanded={expanded}
              onClick={toggle}
            >
              <ActivityComponent expanded={expanded} />
            </IslandShell>
          </motion.div>

          {/* Hint */}
          <motion.p
            className="text-center text-xs text-text-quaternary mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            This is an interactive website demonstration, not a live connection to your Mac.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
