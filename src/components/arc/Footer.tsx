import Link from 'next/link';
import { ARC_ISSUES_URL, ARC_RELEASES_URL, ARC_REPO_URL } from '@/lib/arc-content';

export function Footer({ theme }: { theme: 'light' | 'dark' }) {
  return (
    <footer className="site-footer" data-theme={theme}>
      <div className="footer-links">
        <Link href="/faqs">FAQs</Link>
        <Link href="/changelog">Changelog</Link>
        <Link href="/download">Download</Link>
        <Link href="/privacy">Privacy</Link>
        <a href={ARC_RELEASES_URL} target="_blank" rel="noopener noreferrer">Releases</a>
        <a href={ARC_ISSUES_URL} target="_blank" rel="noopener noreferrer">Report an issue</a>
        <a href={ARC_REPO_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
      <div className="footer-giant" aria-hidden="true">ARC</div>
      <p className="footer-note">The notch, extended.</p>
    </footer>
  );
}
