'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { type ActivityType, ACTIVITIES } from '@/lib/constants';

interface UseIslandStateOptions {
  autoPlay?: boolean;
  interval?: number;
}

export function useIslandState(options: UseIslandStateOptions = {}) {
  const { autoPlay = false, interval = 4000 } = options;
  const [activity, setActivity] = useState<ActivityType>('music');
  const [expanded, setExpanded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pausedRef = useRef(false);

  const nextActivity = useCallback(() => {
    setActivity((prev) => {
      const idx = ACTIVITIES.indexOf(prev);
      return ACTIVITIES[(idx + 1) % ACTIVITIES.length];
    });
  }, []);

  const toggle = useCallback(() => {
    setExpanded((prev) => !prev);
  }, []);

  const selectActivity = useCallback((a: ActivityType) => {
    setActivity(a);
    setExpanded(true);
    pausedRef.current = true;
  }, []);

  useEffect(() => {
    if (!autoPlay || pausedRef.current) return;

    timerRef.current = setInterval(() => {
      setExpanded(true);
      setTimeout(() => {
        setExpanded(false);
        setTimeout(() => {
          nextActivity();
        }, 600);
      }, 2800);
    }, interval);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [autoPlay, interval, nextActivity]);

  return { activity, expanded, toggle, selectActivity, nextActivity, setExpanded };
}
