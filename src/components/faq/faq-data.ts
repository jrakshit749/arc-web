export interface FAQItem {
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    question: 'What is ARC?',
    answer:
      'ARC is a native macOS application that transforms the MacBook notch into an interactive Live Activity surface. It brings ongoing activities like music, timers, Bluetooth, calendar events, downloads and more into the notch area.',
  },
  {
    question: 'Which MacBooks are supported?',
    answer:
      'ARC works on any MacBook with a notch (MacBook Pro 14" and 16" from 2021 onwards, MacBook Air from 2022 onwards). It supports both Apple Silicon and Intel processors. External displays can get a drawn notch if enabled in Settings.',
  },
  {
    question: 'What macOS version do I need?',
    answer:
      'ARC requires macOS 14 (Sonoma) or later. It is built entirely with Swift, SwiftUI and AppKit — no Electron, no WebView, no web technologies.',
  },
  {
    question: 'What permissions does ARC need and why?',
    answer:
      'ARC requests Bluetooth (for device connections and battery), Calendars (for meeting countdowns), Downloads folder (for download progress), Automation (for controlling Music, Spotify and browsers), and Focus status. Each permission is requested only when first needed.',
  },
  {
    question: 'Does ARC support Spotify?',
    answer:
      'Yes. ARC shows now-playing information for both Apple Music and Spotify, including album art, playback controls, progress and volume.',
  },
  {
    question: 'Which browsers support YouTube controls?',
    answer:
      'YouTube controls work with Safari, Chrome, Edge, Brave, Arc, Vivaldi, Opera and Firefox. The feature is optional and can be toggled in Settings → Media. It requires macOS Automation access for the browser.',
  },
  {
    question: 'Can I use keyboard shortcuts?',
    answer:
      'Yes. ⌃⌥Space opens the launcher, ⌃⌥T starts a timer, ⌃⌥S starts or stops the stopwatch, and ⌃⌥P starts a 25/5 pomodoro. ARC also supports Siri, Spotlight and Shortcuts actions.',
  },
  {
    question: 'How do I update ARC?',
    answer:
      'ARC includes a built-in updater. When an update is available, you can use "Update and Restart" in Settings → About. You can also download the latest version directly from the GitHub Releases page.',
  },
  {
    question: 'Is ARC free?',
    answer:
      'Yes. ARC is free to download and use. The source code is available on GitHub.',
  },
  {
    question: 'Where can I report issues?',
    answer:
      'You can report issues on the ARC GitHub repository. Open an issue describing the problem and your macOS version.',
  },
];
