import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { SiteShell } from '@/components/arc/SiteShell';
import { ARC_REPO_URL } from '@/lib/arc-content';

export const metadata: Metadata = { title: 'License information' };

export default function RecoverPage() {
  return (
    <SiteShell theme="dark">
      <main id="main" className="page-main recovery-page">
        <h1>License information</h1>
        <section className="recovery-card">
          <h2>Check the official project terms</h2>
          <p>The ARC repository says license information will be added as the project approaches public release. This website does not offer a license-recovery service.</p>
          <a className="button button-primary" href={ARC_REPO_URL} target="_blank" rel="noopener noreferrer">View ARC on GitHub <ArrowUpRight aria-hidden="true" /></a>
        </section>
      </main>
    </SiteShell>
  );
}
