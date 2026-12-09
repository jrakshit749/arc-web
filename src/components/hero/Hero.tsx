'use client';

import { motion } from 'motion/react';
import { Download, ArrowDown } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MacBookFrame } from './MacBookFrame';
import { HeroIsland } from './HeroIsland';
import { GITHUB_RELEASES, LATEST_VERSION } from '@/lib/constants';
import { fadeInUp, staggerContainer } from '@/animations/variants';

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-radial from-white/[0.02] to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[var(--max-width)] px-6 w-full">
        {/* Text content */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center max-w-3xl mx-auto"
        >
          <motion.div variants={fadeInUp}>
            <Badge variant="accent">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-music inline-block" />
              Version {LATEST_VERSION} — Latest Release
            </Badge>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="mt-8 text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05]"
          >
            Your notch.{' '}
            <span className="bg-gradient-to-r from-white via-white/80 to-white/50 bg-clip-text text-transparent">
              More than a notch.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mt-6 text-lg sm:text-xl text-text-secondary leading-relaxed max-w-xl mx-auto"
          >
            A smarter, more interactive home for everything happening on your Mac.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="mt-10 flex items-center justify-center gap-4 flex-wrap"
          >
            <Button variant="primary" size="lg" href={GITHUB_RELEASES}>
              <Download className="w-4 h-4" />
              Download ARC
            </Button>
            <Button variant="secondary" size="lg" href="#demo">
              See how it works
              <ArrowDown className="w-4 h-4" />
            </Button>
          </motion.div>
        </motion.div>

        {/* MacBook with island */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 lg:mt-20"
        >
          <MacBookFrame>
            <HeroIsland />
          </MacBookFrame>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border border-border-strong flex items-start justify-center p-1.5"
        >
          <motion.div className="w-1 h-2 rounded-full bg-text-tertiary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
