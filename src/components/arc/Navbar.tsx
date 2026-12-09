'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ARC_VERSION } from '@/lib/arc-content';

const links = [
  { label: 'FAQs', href: '/faqs' },
  { label: 'Changelog', href: '/changelog' },
];

export function Navbar({ theme }: { theme: 'light' | 'dark' }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  return (
    <header className="site-header" data-theme={theme}>
      <nav className="nav-inner" aria-label="Primary">
        <div className="brand-group">
          <Link className="brand-link" href="/" aria-label="ARC home">
            <span className="brand-mark" aria-hidden="true"><span /></span>
            <span>ARC</span>
          </Link>
          <Link className="version-badge" href="/changelog" aria-label={`View changelog, version ${ARC_VERSION}`}>v{ARC_VERSION}</Link>
        </div>
        <div className="desktop-nav">
          {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          <Link className="button button-muted nav-download" href="/download">Download ARC</Link>
        </div>
        <div className="mobile-nav" ref={menuRef}>
          <button
            ref={triggerRef}
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-icon" aria-hidden="true">{open ? '×' : '☰'}</span>
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
          {open && (
            <div className="mobile-menu" id="mobile-menu">
              {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
              <Link className="button button-primary" href="/download" onClick={() => setOpen(false)}>Download ARC</Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
