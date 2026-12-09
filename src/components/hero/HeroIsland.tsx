'use client';

import { useEffect, useCallback, useRef, useState } from 'react';
import { type ActivityType, ACTIVITIES, ACTIVITY_META } from '@/lib/constants';
import { IslandShell } from '@/components/island-demo/IslandShell';
import { MusicActivity } from '@/components/island-demo/activities/MusicActivity';
import { TimerActivity } from '@/components/island-demo/activities/TimerActivity';
import { BluetoothActivity } from '@/components/island-demo/activities/BluetoothActivity';
import { CalendarActivity } from '@/components/island-demo/activities/CalendarActivity';

const HERO_ACTIVITIES: ActivityType[] = ['music', 'timer', 'bluetooth', 'calendar'];
const COMPONENTS: Partial<Record<ActivityType, React.ComponentType<{ expanded: boolean }>>> = {
  music: MusicActivity,
  timer: TimerActivity,
  bluetooth: BluetoothActivity,
  calendar: CalendarActivity,
};

export function HeroIsland() {
  const [activity, setActivity] = useState<ActivityType>('music');
  const [expanded, setExpanded] = useState(false);
  const indexRef = useRef(0);
  const mountedRef = useRef(true);

  const cycle = useCallback(() => {
    if (!mountedRef.current) return;

    setExpanded(true);

    setTimeout(() => {
      if (!mountedRef.current) return;
      setExpanded(false);

      setTimeout(() => {
        if (!mountedRef.current) return;
        indexRef.current = (indexRef.current + 1) % HERO_ACTIVITIES.length;
        setActivity(HERO_ACTIVITIES[indexRef.current]);
      }, 500);
    }, 2500);
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    const interval = setInterval(cycle, 4500);
    const initTimeout = setTimeout(cycle, 1000);

    return () => {
      mountedRef.current = false;
      clearInterval(interval);
      clearTimeout(initTimeout);
    };
  }, [cycle]);

  const ActivityComponent = COMPONENTS[activity] || MusicActivity;

  return (
    <IslandShell activity={activity} expanded={expanded}>
      <ActivityComponent expanded={expanded} />
    </IslandShell>
  );
}
