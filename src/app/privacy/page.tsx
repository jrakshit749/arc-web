import type { Metadata } from 'next';
import { SiteShell } from '@/components/arc/SiteShell';
import { ARC_REPO_URL } from '@/lib/arc-content';

export const metadata: Metadata = { title: 'Privacy' };

export default function PrivacyPage() {
  return (
    <SiteShell theme="dark">
      <main id="main" className="page-main reading-main privacy-page">
        <h1>Privacy</h1>
        <p>ARC requests macOS permissions when a feature first needs them. Features that do not need a permission continue to work if it is not granted.</p>
        <h2>Permissions described in the project README</h2>
        <ul>
          <li>Bluetooth for audio device detection and battery status</li>
          <li>Calendars for meeting countdowns</li>
          <li>Downloads folder for browser download progress</li>
          <li>Automation for supported media and browser controls</li>
          <li>Focus status for the Focus indicator</li>
        </ul>
        <p>The official README does not publish a general data-collection policy. Review the project source or contact its maintainers for further details.</p>
        <section className="contact-block">
          <h2>Read the source</h2>
          <p><a href={ARC_REPO_URL} target="_blank" rel="noopener noreferrer">Visit the official ARC repository</a>.</p>
        </section>
      </main>
    </SiteShell>
  );
}
