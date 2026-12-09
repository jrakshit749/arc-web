export interface Feature {
  id: string;
  title: string;
  description: string;
  accent: string;
  glow: string;
  icon: string;
  size: 'large' | 'medium' | 'small';
}

export const features: Feature[] = [
  {
    id: 'music',
    title: 'Music',
    description:
      'Apple Music and Spotify now-playing with album art, playback controls, progress and volume. Album-colour accent glow.',
    accent: 'var(--accent-music)',
    glow: 'var(--glow-music)',
    icon: 'music',
    size: 'large',
  },
  {
    id: 'youtube',
    title: 'YouTube Controls',
    description:
      'Browser video thumbnail, title, progress, back 5s / play-pause / forward 5s. Supports Safari, Chrome, Edge, Brave, Arc, Vivaldi, Opera and Firefox.',
    accent: 'var(--accent-youtube)',
    glow: 'var(--glow-youtube)',
    icon: 'youtube',
    size: 'medium',
  },
  {
    id: 'timer',
    title: 'Timer & Pomodoro',
    description:
      'Timer, stopwatch and pomodoro that run side by side. Focus sounds including rain, ocean, wind and fireplace. Skip-break and water reminders.',
    accent: 'var(--accent-timer)',
    glow: 'var(--glow-timer)',
    icon: 'timer',
    size: 'small',
  },
  {
    id: 'bluetooth',
    title: 'Bluetooth',
    description:
      'Audio connect and disconnect events with battery level and a disconnect button. Sound output change pill for AirPods, AirPlay and display.',
    accent: 'var(--accent-bluetooth)',
    glow: 'var(--glow-bluetooth)',
    icon: 'bluetooth',
    size: 'small',
  },
  {
    id: 'calendar',
    title: 'Calendar',
    description:
      'Next-meeting countdown with a Join button for Zoom, Meet, Teams, Webex and FaceTime.',
    accent: 'var(--accent-calendar)',
    glow: 'var(--glow-calendar)',
    icon: 'calendar',
    size: 'medium',
  },
  {
    id: 'downloads',
    title: 'Downloads',
    description:
      'Download progress for Safari, Chrome-family and Firefox with "Go to download" and "Show in Finder."',
    accent: 'var(--accent-download)',
    glow: 'rgba(255,255,255,0.06)',
    icon: 'download',
    size: 'medium',
  },
  {
    id: 'privacy',
    title: 'Privacy Indicators',
    description:
      'Microphone, camera and screen recording pills. Focus and Caps Lock status. Know exactly when sensors are active.',
    accent: 'var(--accent-focus)',
    glow: 'var(--glow-focus)',
    icon: 'shield',
    size: 'small',
  },
  {
    id: 'shelf',
    title: 'File Shelf & AirDrop',
    description:
      'Drag a file onto the notch to park it or send it via AirDrop. Convert images, PDFs, documents, audio and video.',
    accent: 'var(--accent-download)',
    glow: 'rgba(255,255,255,0.06)',
    icon: 'folder',
    size: 'large',
  },
  {
    id: 'notes',
    title: 'Notes',
    description:
      'Quick notes with tabs, history, and the ability to pin a note directly to the notch.',
    accent: 'var(--accent-music)',
    glow: 'var(--glow-music)',
    icon: 'sticky-note',
    size: 'small',
  },
  {
    id: 'tools',
    title: 'Launcher Tools',
    description:
      'Camera mirror, Copy Text from screen, colour picker, screenshot, system activity, teleprompter, keyboard cleaning and Keep Awake.',
    accent: 'var(--accent-timer)',
    glow: 'var(--glow-timer)',
    icon: 'wrench',
    size: 'small',
  },
];
