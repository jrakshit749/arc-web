'use client';

import { motion } from 'motion/react';
import { Download as DownloadIcon, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '@/components/ui/GithubIcon';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { GITHUB_RELEASES, GITHUB_REPO, LATEST_VERSION } from '@/lib/constants';
import { fadeInUp, staggerContainer } from '@/animations/variants';

export function DownloadSection() {
  return (
    <section id="download" className="relative py-32 lg:py-40">
      <div className="mx-auto max-w-[var(--max-width)] px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="relative rounded-3xl border border-border-default bg-elevated overflow-hidden"
        >
          {/* Background glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-radial from-accent-music/5 to-transparent blur-3xl" />
          </div>

          <div className="relative px-8 py-16 lg:px-16 lg:py-24 text-center">
            <motion.div variants={fadeInUp}>
              <Badge variant="accent">Free &amp; Open Source</Badge>
            </motion.div>

            <motion.h2
              variants={fadeInUp}
              className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight"
            >
              Ready to transform{' '}
              <br className="hidden sm:block" />
              your notch?
            </motion.h2>

            <motion.p
              variants={fadeInUp}
              className="mt-4 text-lg text-text-secondary max-w-md mx-auto"
            >
              Download ARC from GitHub Releases. macOS 14+, MacBook with notch required.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="mt-10 flex items-center justify-center gap-4 flex-wrap"
            >
              <Button variant="primary" size="lg" href={GITHUB_RELEASES}>
                <DownloadIcon className="w-4 h-4" />
                Download ARC v{LATEST_VERSION}
              </Button>
              <Button variant="secondary" size="lg" href={GITHUB_REPO}>
                <GithubIcon className="w-4 h-4" />
                View on GitHub
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Button>
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="mt-6 text-xs text-text-quaternary"
            >
              ~6.5 MB · DMG installer · No subscription · No account required
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
