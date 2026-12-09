import type { Metadata } from 'next';
import { SiteShell } from '@/components/arc/SiteShell';
import { FAQList } from '@/components/arc/FAQList';
import { ARC_ISSUES_URL } from '@/lib/arc-content';

export const metadata: Metadata = { title: 'FAQs' };

export default function FAQsPage() {
  return (
    <SiteShell theme="dark">
      <main id="main" className="page-main reading-main">
        <h1>FAQs</h1>
        <FAQList />
        <section className="contact-block">
          <h2>Have more questions?</h2>
          <p><a href={ARC_ISSUES_URL} target="_blank" rel="noopener noreferrer">Open an issue on GitHub</a> for product questions or bug reports.</p>
        </section>
      </main>
    </SiteShell>
  );
}
