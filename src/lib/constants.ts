export const ACTIVITIES = [
  'music',
  'youtube',
  'timer',
  'bluetooth',
  'charging',
  'calendar',
] as const;

export type ActivityType = (typeof ACTIVITIES)[number];

export const ACTIVITY_META: Record<
  ActivityType,
  { label: string; accent: string; glow: string; icon: string }
> = {
  music: {
    label: 'Music',
    accent: 'var(--accent-music)',
    glow: 'var(--glow-music)',
    icon: 'music',
  },
  youtube: {
    label: 'YouTube',
    accent: 'var(--accent-youtube)',
    glow: 'var(--glow-youtube)',
    icon: 'youtube',
  },
  timer: {
    label: 'Timer',
    accent: 'var(--accent-timer)',
    glow: 'var(--glow-timer)',
    icon: 'timer',
  },
  bluetooth: {
    label: 'Bluetooth',
    accent: 'var(--accent-bluetooth)',
    glow: 'var(--glow-bluetooth)',
    icon: 'bluetooth',
  },
  charging: {
    label: 'Charging',
    accent: 'var(--accent-charging)',
    glow: 'var(--glow-charging)',
    icon: 'battery-charging',
  },
  calendar: {
    label: 'Calendar',
    accent: 'var(--accent-calendar)',
    glow: 'var(--glow-calendar)',
    icon: 'calendar',
  },
};

export const GITHUB_REPO = 'https://github.com/rishitrebant/arc';
export const GITHUB_RELEASES = 'https://github.com/rishitrebant/arc/releases';
export const LATEST_VERSION = '2.1';

export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
] as const;
