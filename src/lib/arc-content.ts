export const ARC_VERSION = '2.1.1';
export const ARC_REPO_URL = 'https://github.com/rishitrebant/arc';
export const ARC_RELEASES_URL = `${ARC_REPO_URL}/releases/latest`;
export const ARC_ISSUES_URL = `${ARC_REPO_URL}/issues`;

export const arcFeatures = [
  { title: 'Music & YouTube', description: 'Now-playing details and playback controls for music and supported browser video.' },
  { title: 'Timers & Pomodoro', description: 'Run timers, a stopwatch, and Pomodoro sessions from the island.' },
  { title: 'Bluetooth audio', description: 'See connected audio devices and battery levels when macOS reports them.' },
  { title: 'Calendar', description: 'Keep an eye on the next meeting, with supported meeting-app join actions.' },
  { title: 'Downloads', description: 'Track browser downloads and jump to a download or show it in Finder.' },
  { title: 'File shelf & AirDrop', description: 'Park a file at the notch or send it with AirDrop.' },
  { title: 'System status', description: 'Surface charging, battery, Focus, Caps Lock, and privacy indicators.' },
  { title: 'Launcher & shortcuts', description: 'Open the launcher and start common actions with keyboard shortcuts.' },
] as const;

export const faqEntries = [
  { question: 'What is ARC?', answer: 'ARC is a native-feeling Live Activity system for macOS that gives ongoing activities a home in the MacBook notch.' },
  { question: 'What Mac and macOS version do I need?', answer: 'ARC requires macOS 14 or later and a MacBook with a notch. The README also describes an optional drawn notch for external displays.' },
  { question: 'Which activities does ARC support?', answer: 'The current project README lists Music, YouTube, timers, Bluetooth audio, sound output, calendar, downloads, privacy indicators, Focus, Caps Lock, a file shelf, AirDrop, and a launcher.' },
  { question: 'What permissions does ARC need?', answer: 'macOS requests Bluetooth, Calendar, Downloads folder, Automation, and Focus permissions when the feature that needs them is first used.' },
  { question: 'Does ARC support YouTube controls?', answer: 'Yes. The optional feature supports video with a known length and works with the browsers listed in the project README.' },
  { question: 'How do I update ARC?', answer: 'Use Update and Restart in Settings → About when an update is available, or get the latest release from GitHub.' },
  { question: 'What license is ARC released under?', answer: 'The project README says license information will be added as the project approaches public release. Check the repository for the current terms.' },
  { question: 'Where can I report a bug?', answer: 'issues' },
] as const;

export const releaseGroups = [
  {
    version: '2.1.1',
    summary: 'The latest release focuses on update reliability, playback controls, device cards, and an optional screen saver.',
    releases: [
      { version: '2.1.1', date: 'Latest', summary: 'Adds shuffle and playlist controls, device-card refinements, and an optional ARC screen saver. Fixes permission persistence across updates, volume-key behavior, and Keyboard Cleaning feedback.', features: ['Shuffle and playlist controls', 'ARC screen saver (optional)', 'Device-card refinements'], fixes: ['Permissions persist across updates', 'Volume sliders follow keyboard volume keys', 'Keyboard Cleaning countdown and completion feedback'] },
    ],
  },
  { version: '2.0.1', summary: 'A major expansion with launcher tools, Notes, Up Next, volume controls, focus sounds, file conversion, and improved updating.', releases: [
    { version: '2.0.1', date: 'Release notes', summary: 'Adds launcher tools, Notes, Up Next, volume controls, Pomodoro focus sounds, file conversion, and an Update and Restart action. Includes fixes for display sizing, launcher behavior, media controls, and file conversion.', features: ['Launcher tools and Notes', 'Up Next and volume controls', 'Pomodoro focus sounds', 'File conversion'], fixes: ['Notch-aware layout sizing', 'Launcher and media-control reliability', 'File conversion fixes'] },
  ] },
  { version: '1.1', summary: 'YouTube controls, redesigned Settings, and expanded island display options.', releases: [
    { version: '1.1', date: 'Release notes', summary: 'Adds optional YouTube playback controls, expanded top-corner options, redesigned Settings, and Pomodoro controls.', features: ['YouTube playback controls', 'Expanded top-corner options', 'Redesigned Settings'], fixes: ['AirPlay/output list behavior', 'YouTube compact-pill sizing'] },
  ] },
  { version: '1.0', summary: 'The first release of ARC.', releases: [
    { version: '1.0', date: 'Release notes', summary: 'Introduces Music, timers, Bluetooth audio, sound output, charging and battery, calendar, downloads, privacy, Focus, Caps Lock, file shelf, AirDrop, and the launcher.', features: ['Music and timers', 'Bluetooth, calendar, and downloads', 'File shelf, AirDrop, and launcher'], fixes: [] },
  ] },
] as const;
