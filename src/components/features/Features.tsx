'use client';

import { SectionHeader } from '@/components/ui/SectionHeader';
import { FeatureCard } from './FeatureCard';
import { features } from './feature-data';

export function Features() {
  return (
    <section id="features" className="relative py-32 lg:py-40">
      <div className="mx-auto max-w-[var(--max-width)] px-6">
        <SectionHeader
          label="Features"
          title="Everything in one surface"
          description="ARC brings your ongoing activities into the notch. Music, calls, timers, downloads and more — without opening a single window."
        />

        {/* Bento grid */}
        <div className="mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Row 1: Music (large) + YouTube */}
          <div className="lg:col-span-2">
            <FeatureCard feature={features[0]} />
          </div>
          <div>
            <FeatureCard feature={features[1]} />
          </div>

          {/* Row 2: Timer + Bluetooth + Calendar */}
          <div>
            <FeatureCard feature={features[2]} />
          </div>
          <div>
            <FeatureCard feature={features[3]} />
          </div>
          <div>
            <FeatureCard feature={features[4]} />
          </div>

          {/* Row 3: Downloads + Privacy */}
          <div className="lg:col-span-2">
            <FeatureCard feature={features[7]} />
          </div>
          <div>
            <FeatureCard feature={features[5]} />
          </div>

          {/* Row 4: Notes + Tools + Privacy */}
          <div>
            <FeatureCard feature={features[6]} />
          </div>
          <div>
            <FeatureCard feature={features[8]} />
          </div>
          <div>
            <FeatureCard feature={features[9]} />
          </div>
        </div>
      </div>
    </section>
  );
}
