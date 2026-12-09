'use client';

import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '@/components/ui/GithubIcon';
import { GITHUB_REPO, GITHUB_RELEASES } from '@/lib/constants';

const footerLinks: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'How it works', href: '#how-it-works' },
      { label: 'Download', href: '#download' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'GitHub', href: GITHUB_REPO, external: true },
      { label: 'Releases', href: GITHUB_RELEASES, external: true },
      {
        label: 'Changelog',
        href: `${GITHUB_REPO}/blob/main/CHANGELOG.md`,
        external: true,
      },
    ],
  },
  {
    title: 'Community',
    links: [
      {
        label: 'Report an Issue',
        href: `${GITHUB_REPO}/issues`,
        external: true,
      },
      {
        label: 'Contribute',
        href: `${GITHUB_REPO}#readme`,
        external: true,
      },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border-subtle">
      <div className="mx-auto max-w-[var(--max-width)] px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <span className="text-sm font-bold text-white tracking-tight">
                  A
                </span>
              </div>
              <span className="text-lg font-semibold text-white tracking-tight">
                ARC
              </span>
            </div>
            <p className="text-sm text-text-tertiary leading-relaxed max-w-[200px]">
              Built with Swift.
              <br />
              Designed for macOS.
            </p>
            <a
              href={GITHUB_REPO}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-sm text-text-tertiary hover:text-white transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              GitHub
            </a>
          </div>

          {/* Link columns */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <p className="text-xs uppercase tracking-wider text-text-quaternary font-medium mb-4">
                {group.title}
              </p>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1 text-sm text-text-tertiary hover:text-white transition-colors"
                    >
                      {link.label}
                      {link.external && (
                        <ArrowUpRight className="w-3 h-3" />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-quaternary">
            ARC — A native Live Activity system for macOS.
          </p>
          <p className="text-xs text-text-quaternary">
            Not affiliated with Apple Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
