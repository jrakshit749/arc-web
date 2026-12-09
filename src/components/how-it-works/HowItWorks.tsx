'use client';

import { motion } from 'motion/react';
import { Download, ShieldCheck, MousePointerClick } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { fadeInUp, staggerContainer } from '@/animations/variants';

const steps = [
  {
    icon: Download,
    title: 'Install',
    description: 'Download ARC and drop it in Applications. No complex setup required.',
    accent: 'var(--accent-music)',
  },
  {
    icon: ShieldCheck,
    title: 'Grant Permissions',
    description:
      'Allow Bluetooth, Calendar, Downloads folder and Automation access when prompted.',
    accent: 'var(--accent-bluetooth)',
  },
  {
    icon: MousePointerClick,
    title: 'Use Your Mac',
    description:
      'ARC appears when something is happening. Hover to expand, click to interact.',
    accent: 'var(--accent-call)',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-32 lg:py-40">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-elevated/30 to-transparent pointer-events-none" />

      <div className="relative mx-auto max-w-[var(--max-width)] px-6">
        <SectionHeader
          label="How it works"
          title="Up and running in seconds"
          description="ARC is a regular macOS app. No kernel extensions, no background daemons, no fuss."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              variants={fadeInUp}
              className="relative text-center"
            >
              {/* Step number */}
              <div className="text-[80px] font-bold text-white/[0.03] absolute -top-6 left-1/2 -translate-x-1/2 select-none pointer-events-none">
                {i + 1}
              </div>

              <div
                className="relative mx-auto w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: `${step.accent}10` }}
              >
                <step.icon
                  className="w-7 h-7"
                  style={{ color: step.accent } as React.CSSProperties}
                />
              </div>

              <h3 className="text-xl font-semibold text-white mb-3">
                {step.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>

              {/* Connector line (not on last item) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+48px)] w-[calc(100%-96px)] h-px bg-gradient-to-r from-border-strong to-transparent" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
