'use client';

import { useEffect, useRef } from 'react';
import {
  ArrowRight,
  Bluetooth,
  CalendarDays,
  Download,
  Hand,
  LockKeyhole,
  Music2,
  Sparkles,
  Timer,
} from 'lucide-react';
import { ARC_RELEASES_URL, ARC_REPO_URL, ARC_VERSION, arcFeatures } from '@/lib/arc-content';
import { LaptopShowcase } from './LaptopShowcase';

const icons = [Music2, Timer, Bluetooth, CalendarDays, Download, Hand, LockKeyhole, Sparkles];

function RevealSection({
  children,
  className,
  id,
  ariaLabel,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  ariaLabel?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setTimeout(() => el.classList.add('is-visible'), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <section ref={ref} className={`reveal ${className ?? ''}`} id={id} aria-label={ariaLabel}>
      {children}
    </section>
  );
}

export function HomePage() {
  return (
    <main id="main" className="home-main">
      <div className="home-hero-bg" aria-hidden="true" />

      <RevealSection className="home-hero">
        <span className="hero-eyebrow">Introducing ARC for macOS</span>
        <h1>The notch,<br /><span className="mac-highlight">extended.</span></h1>
        <p>A native-feeling Live Activity system for macOS, with a home for what&apos;s happening right now.</p>
        <div className="hero-actions">
          <a className="button button-primary" href={ARC_RELEASES_URL} target="_blank" rel="noopener noreferrer">Download ARC v{ARC_VERSION} <ArrowRight aria-hidden="true" /></a>
          <a className="button button-ghost" href={ARC_REPO_URL} target="_blank" rel="noopener noreferrer">Explore the project</a>
        </div>
      </RevealSection>

      <LaptopShowcase />

      <RevealSection className="features-section" id="features" ariaLabel="ARC features">
        <h2 className="section-heading">Everything at a glance</h2>
        <p className="section-sub">Activities that live in the notch — always on, never in the way.</p>
        <div className="feature-grid">
          {arcFeatures.map((feature, index) => {
            const Icon = icons[index];
            return (
              <RevealSection className="feature-card" key={feature.title} delay={index * 80}>
                <div className="feature-icon-wrap">
                  <Icon aria-hidden="true" />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </RevealSection>
            );
          })}
        </div>
      </RevealSection>

      <RevealSection className="final-cta">
        <span className="cta-eyebrow">Ready to try?</span>
        <h2 className="cta-heading">Your Mac,<br />unlocked.</h2>
        <a className="button button-primary button-lg" href={ARC_RELEASES_URL} target="_blank" rel="noopener noreferrer">Get ARC v{ARC_VERSION} <ArrowRight aria-hidden="true" /></a>
        <p>macOS 14 or later · MacBook with a notch</p>
      </RevealSection>
    </main>
  );
}
