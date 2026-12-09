'use client';

import { useState } from 'react';
import {
  Bluetooth,
  CalendarDays,
  Download,
  Music2,
  Pause,
  Play,
  Timer,
} from 'lucide-react';

const activities = [
  { name: 'Music', icon: Music2, label: 'Now playing · Sample track' },
  { name: 'Timer', icon: Timer, label: 'Focus timer · Sample' },
  { name: 'Bluetooth', icon: Bluetooth, label: 'Audio device · Sample' },
  { name: 'Downloads', icon: Download, label: 'Download progress · Sample' },
] as const;

export function ProductScreen() {
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [playing, setPlaying] = useState(true);
  const item = activities[selected];
  const Icon = item.icon;

  return (
    <div className={`screen-demo${expanded ? ' is-expanded' : ''}`} role="group" aria-label="Interactive ARC demo">
      <div className="screen-topbar">
        <span className="screen-brand"><span className="screen-brand-icon">A</span> ARC</span>
        <span className="screen-window-controls" aria-hidden="true"><i /><i /><i /></span>
        <span className="screen-time">9:41</span>
      </div>
      <div className="screen-workspace">
        <aside className="screen-sidebar">
          <strong>Activities</strong>
          {activities.map((activity, index) => {
            const ActivityIcon = activity.icon;
            return (
              <button
                className={index === selected ? 'screen-activity active' : 'screen-activity'}
                key={activity.name}
                type="button"
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
              >
                <ActivityIcon aria-hidden="true" />
                <span>{activity.name}</span>
              </button>
            );
          })}
          <span className="screen-local-note">Local demo</span>
        </aside>
        <div className="screen-content">
          <div className="screen-heading">
            <div>
              <span className="screen-eyebrow">NOW ON YOUR MAC</span>
              <h2>{item.name}</h2>
            </div>
            <span className="screen-live"><i /> LIVE</span>
          </div>
          <button
            type="button"
            className="screen-island"
            aria-expanded={expanded}
            aria-controls="screen-expanded-controls"
            onClick={() => setExpanded((value) => !value)}
          >
            <span className="screen-island-icon"><Icon aria-hidden="true" /></span>
            <span className="screen-island-copy"><strong>{item.label}</strong><small>{expanded ? 'Tap to collapse activity' : 'Tap to expand activity'}</small></span>
            <span className="screen-chevron" aria-hidden="true">{expanded ? '−' : '+'}</span>
          </button>
          <div className="screen-expanded" id="screen-expanded-controls" hidden={!expanded}>
            <div className="screen-wave" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            <button
              type="button"
              className="screen-play"
              aria-label={playing ? 'Pause demo activity' : 'Play demo activity'}
              onClick={() => setPlaying((value) => !value)}
            >
              {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            </button>
          </div>
          <p className="screen-caption">Illustrative local demo, not the macOS app.</p>
        </div>
      </div>
    </div>
  );
}
