'use client';

import { motion } from 'motion/react';
import { fadeInUp, staggerContainer } from '@/animations/variants';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  label,
  title,
  description,
  align = 'center',
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {label && (
        <motion.p
          variants={fadeInUp}
          className="text-xs font-medium uppercase tracking-[0.15em] text-text-tertiary mb-4"
        >
          {label}
        </motion.p>
      )}
      <motion.h2
        variants={fadeInUp}
        className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-text-primary"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeInUp}
          className="mt-5 text-lg text-text-secondary leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
