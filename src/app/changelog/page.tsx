import type { Metadata } from 'next';
import { SiteShell } from '@/components/arc/SiteShell';
import { ChangelogList } from '@/components/arc/ChangelogList';

export const metadata: Metadata = { title: 'Changelog' };

export default function ChangelogPage() {
  return (
    <SiteShell theme="dark">
      <main id="main" className="page-main reading-main changelog-page">
        <h1>Changelog</h1>
        <ChangelogList />
      </main>
    </SiteShell>
  );
}
