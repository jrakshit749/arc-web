'use client';

import { motion } from 'motion/react';
import { Monitor, Cpu, Globe, Laptop } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { fadeInUp, staggerContainer } from '@/animations/variants';

const requirements = [
  {
    icon: Laptop,
    label: 'Hardware',
    value: 'MacBook with a notch',
    note: 'External display: drawn notch if enabled in Settings',
  },
  {
    icon: Monitor,
    label: 'macOS',
    value: 'macOS 14 Sonoma or later',
    note: 'Native Swift and SwiftUI',
  },
  {
    icon: Cpu,
    label: 'Architecture',
    value: 'Apple Silicon and Intel',
    note: 'Universal binary',
  },
  {
    icon: Globe,
    label: 'Browser Support',
    value: 'YouTube & Downloads',
    note: 'Safari, Chrome, Edge, Brave, Arc, Vivaldi, Opera, Firefox',
  },
];

export function Compatibility() {
  return (
    <section className="relative py-32 lg:py-40">
      <div className="mx-auto max-w-[var(--max-width)] px-6">
        <SectionHeader
          label="Compatibility"
          title="Built for modern Macs"
          description="Pure native macOS application. No Electron, no WebView, no web technologies."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 lg:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {requirements.map((req) => (
            <motion.div
              key={req.label}
              variants={fadeInUp}
              className="rounded-2xl border border-border-default bg-elevated p-6 text-center"
            >
              <div className="mx-auto w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                <req.icon className="w-5 h-5 text-text-secondary" />
              </div>
              <p className="text-xs uppercase tracking-wider text-text-tertiary mb-2 font-medium">
                {req.label}
              </p>
              <p className="text-sm font-semibold text-white mb-1">
                {req.value}
              </p>
              <p className="text-xs text-text-tertiary leading-relaxed">
                {req.note}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
