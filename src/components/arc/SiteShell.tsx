import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function SiteShell({
  theme,
  children,
}: {
  theme: 'light' | 'dark';
  children: ReactNode;
}) {
  return (
    <div className={`site-shell theme-${theme}`}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar theme={theme} />
      {children}
      <Footer theme={theme} />
    </div>
  );
}
