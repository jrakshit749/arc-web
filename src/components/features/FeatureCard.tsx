'use client';

import { motion } from 'motion/react';
import {
  Music,
  Timer,
  Bluetooth,
  Calendar,
  Download,
  Shield,
  FolderOpen,
  StickyNote,
  Wrench,
} from 'lucide-react';
import { type Feature } from './feature-data';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  music: Music,
  timer: Timer,
  bluetooth: Bluetooth,
  calendar: Calendar,
  download: Download,
  shield: Shield,
  folder: FolderOpen,
  'sticky-note': StickyNote,
  wrench: Wrench,
};

function YouTubeIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon === 'youtube' ? YouTubeIcon : (ICON_MAP[feature.icon] || Music);
  const accentStyle: React.CSSProperties = { color: feature.accent };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative rounded-2xl border border-border-default bg-elevated p-6 overflow-hidden transition-colors duration-300 hover:border-border-strong"
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${feature.glow} 0%, transparent 60%)`,
        }}
      />

      <div className="relative z-10">
        {/* Icon */}
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
          style={{ background: `${feature.accent}15` }}
        >
          <Icon className="w-5 h-5" style={accentStyle} />
        </div>

        <h3 className="text-lg font-semibold text-white mb-2">
          {feature.title}
        </h3>
        <p className="text-sm text-text-secondary leading-relaxed">
          {feature.description}
        </p>

        {/* Mini pill preview */}
        <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 border border-border-subtle">
          <Icon className="w-3 h-3" style={accentStyle} />
          <span className="text-[10px] text-text-tertiary font-medium">
            Compact pill preview
          </span>
        </div>
      </div>
    </motion.div>
  );
}
