import type { Metadata } from 'next';
import { ArrowDownToLine } from 'lucide-react';
import { SiteShell } from '@/components/arc/SiteShell';
import { ARC_ISSUES_URL, ARC_RELEASES_URL, ARC_VERSION } from '@/lib/arc-content';

export const metadata: Metadata = { title: 'Download ARC' };

export default function DownloadPage() {
  return (
    <SiteShell theme="dark">
      <main id="main" className="page-main download-page">
        <h1>Download ARC<br />for Mac</h1>
        <p className="page-intro">Get the latest ARC release from the official GitHub repository.</p>
        <section className="download-card" aria-label="ARC download details">
          <div className="app-icon" aria-hidden="true"><span>A</span></div>
          <h2>ARC</h2>
          <p className="download-subtitle">The notch, extended.</p>
          <dl className="download-details">
            <div><dt>Requires</dt><dd>macOS 14 or later</dd></div>
            <div><dt>Mac</dt><dd>MacBook with a notch</dd></div>
            <div><dt>Version</dt><dd>v{ARC_VERSION}</dd></div>
            <div><dt>Format</dt><dd>DMG installer</dd></div>
          </dl>
          <a className="button button-primary download-button" href={ARC_RELEASES_URL} target="_blank" rel="noopener noreferrer"><ArrowDownToLine aria-hidden="true" /> Download ARC v{ARC_VERSION}</a>
        </section>
        <p className="support-note">For installation help, <a href={ARC_ISSUES_URL} target="_blank" rel="noopener noreferrer">open an issue on GitHub</a>.</p>
      </main>
    </SiteShell>
  );
}
