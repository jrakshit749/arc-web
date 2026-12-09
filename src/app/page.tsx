import './globals.css';
import MacBookShowcaseLoader from '@/components/MacBookShowcaseLoader';
import { ARC_RELEASES_URL, ARC_REPO_URL, ARC_VERSION } from '@/lib/arc-content';

const faqItems = [
  {
    q: 'What Mac do I need?',
    a: 'macOS 14 or later and a MacBook with a notch. The README describes an optional drawn notch for external displays.',
  },
  {
    q: 'Which activities does ARC support?',
    a: 'Music, YouTube, timers, Pomodoro, Bluetooth audio, calendar, downloads, privacy indicators, Focus, Caps Lock, a file shelf, AirDrop and a launcher.',
  },
  {
    q: 'What permissions does ARC need?',
    a: 'macOS asks for Bluetooth, Calendar, Downloads folder, Automation and Focus permissions when the feature that needs them is first used.',
  },
  {
    q: 'How do I update ARC?',
    a: 'Use Update and Restart in Settings → About when an update is available, or download the latest release from GitHub.',
  },
  {
    q: 'What license is ARC released under?',
    a: 'The project README says license information will be added as the project approaches public release. Check the repository for current terms.',
  },
];

function FAQSection() {
  return (
    <section className="section g2" id="faq" style={{ '--h': 2 } as React.CSSProperties}>
      <div className="wrap">
        <h2>Questions</h2>
        <div className="faq" style={{ marginTop: 'var(--head-gap)', maxWidth: '720px' }}>
          {faqItems.map((item) => (
            <div key={item.q} className="faq-item">
              <h3 className="faq-q">{item.q}</h3>
              <div className="faq-a">{item.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      {/* NAV: nav-cards style, wordmark, pill buttons */}
      <header className="nav">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Skip to content</a>
          <a className="nav__logo" href="#top">ARC</a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item">
              <a className="nav__link" href="#features">Features</a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#compatibility">Compatibility</a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#faq">Questions</a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href={ARC_REPO_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href={ARC_RELEASES_URL} target="_blank" rel="noopener noreferrer">
              Download ARC
            </a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        {/* HERO: collage — text span-5, art span-6 start-7 with the ARC window mock */}
        <section className="hero hero--collage" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <h1 id="hero-h">Live Activity system for your MacBook notch</h1>
                <p className="hero__lead">
                  ARC gives ongoing activities a home in the MacBook notch. Music, timers, calendar, downloads and eight more, one keyboard shortcut away.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={ARC_RELEASES_URL} target="_blank" rel="noopener noreferrer">
                    Download ARC v{ARC_VERSION}
                  </a>
                  <a className="btn btn--secondary" href={ARC_REPO_URL} target="_blank" rel="noopener noreferrer">
                    Explore the project
                  </a>
                </div>
                <p className="hero__proof">macOS 14 or later · MacBook with a notch</p>
              </div>
              <div
                className="hero__art span-6 start-7"
                role="img"
                aria-label="ARC's activity list showing music playing, a Pomodoro timer and a calendar event"
              >
                <div className="ly-piece ly-piece--main" aria-hidden="true">
                  <div className="arc-win">
                    <div className="arc-win__bar">
                      <span className="arc-win__dots"><i /><i /><i /></span>
                      <span>ARC · Activities</span>
                    </div>
                    <div className="arc-win__body">
                      <div className="arc-side">
                        <span className="is-on"><i style={{ background: '#5ab9fc' }} />Activities</span>
                        <span><i style={{ background: 'rgba(233,237,243,.1)' }} />Launcher</span>
                        <span><i style={{ background: 'rgba(233,237,243,.1)' }} />Settings</span>
                        <span className="arc-side__label">Status</span>
                        <span><i style={{ background: '#30d158' }} />Battery 84%</span>
                        <span><i style={{ background: '#bf5af2' }} />Focus on</span>
                      </div>
                      <div className="arc-main">
                        <div className="arc-main__head">
                          <h3 style={{ fontFamily: 'var(--font-text)', fontWeight: 500, fontSize: '18px', color: 'var(--p-ink)', letterSpacing: '-0.01em', margin: 0 }}>Activities</h3>
                          <span className="arc-btn">Open island ⌘I</span>
                        </div>
                        <div className="arc-tabs">
                          <span className="is-on">Running 3</span>
                          <span>All 8</span>
                        </div>
                        <div className="arc-rows">
                          <div className="arc-row">
                            <span className="arc-thumb" style={{ background: '#ffd60a' }} />
                            <div className="arc-name">
                              <b>Shut Up My Moms Calling</b>
                              <small>Hotel Ugly · Apple Music</small>
                            </div>
                            <span className="arc-chip arc-chip--active">Playing</span>
                          </div>
                          <div className="arc-row">
                            <span className="arc-thumb" style={{ background: '#ff9f0a' }} />
                            <div className="arc-name">
                              <b>Pomodoro</b>
                              <small>Focus session · 18:42 left</small>
                            </div>
                            <span className="arc-chip arc-chip--timer">Running</span>
                          </div>
                          <div className="arc-row">
                            <span className="arc-thumb" style={{ background: '#ff453a' }} />
                            <div className="arc-name">
                              <b>Design review</b>
                              <small>Calendar · in 25 min</small>
                            </div>
                            <span className="arc-chip arc-chip--idle">Next</span>
                          </div>
                          <div className="arc-row">
                            <span className="arc-thumb" style={{ background: '#0a84ff' }} />
                            <div className="arc-name">
                              <b>AirPods Pro</b>
                              <small>Bluetooth · 72%</small>
                            </div>
                            <span className="arc-chip arc-chip--idle">Connected</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* small result card overlapping the lower-left of the frame */}
                <div className="arc-note">
                  <div className="arc-note__title">
                    <i style={{ background: '#ffd60a', color: '#1a1500' }}>♪</i>
                    Now playing
                  </div>
                  <div className="arc-note__line">
                    <b>Shut Up My Moms Calling</b>
                  </div>
                  <div className="arc-note__line">Hotel Ugly · 2:14 / 3:01</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* APP-FRAME: the product shown big — the full ARC island and its activities */}
        <section className="section" id="product" style={{ '--h': 1 } as React.CSSProperties}>
          <div className="wrap">
            <h2>ARC island controls</h2>
            <p className="t-lead muted" style={{ marginTop: 'var(--s-3)', maxWidth: '480px' }}>
              Hover the notch or press ⌘I. ARC opens a panel with every running activity and playback controls.
            </p>
            <div className="app-frame-wrap fill" style={{ marginTop: 'var(--head-gap)' }}>
              <div className="arc-win">
                <div className="arc-win__bar">
                  <span className="arc-win__dots"><i /><i /><i /></span>
                  <span>ARC · Now Playing</span>
                </div>
                <div className="arc-win__body">
                  <div className="arc-side">
                    <span><i style={{ background: '#5ab9fc' }} />Activities</span>
                    <span className="is-on"><i style={{ background: '#ffd60a' }} />Now Playing</span>
                    <span><i style={{ background: '#ff9f0a' }} />Timers</span>
                    <span><i style={{ background: '#ff453a' }} />Calendar</span>
                    <span><i style={{ background: '#0a84ff' }} />Bluetooth</span>
                    <span><i style={{ background: 'rgba(233,237,243,.1)' }} />Downloads</span>
                    <span><i style={{ background: 'rgba(233,237,243,.1)' }} />File Shelf</span>
                    <span className="arc-side__label">System</span>
                    <span><i style={{ background: '#30d158' }} />Battery 84%</span>
                    <span><i style={{ background: '#bf5af2' }} />Focus</span>
                    <span><i style={{ background: 'rgba(233,237,243,.1)' }} />Caps Lock</span>
                  </div>
                  <div className="arc-main">
                    <div className="arc-main__head">
                      <h3 style={{ fontFamily: 'var(--font-text)', fontWeight: 500, fontSize: '18px', color: 'var(--p-ink)', letterSpacing: '-0.01em', margin: 0 }}>Now Playing</h3>
                      <span className="arc-btn">⌘M</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', padding: '24px 0' }}>
                      <div style={{ width: '96px', height: '96px', borderRadius: '16px', background: 'linear-gradient(135deg, #ffd60a 0%, #ff9f0a 100%)' }} />
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontWeight: 500, fontSize: '18px', color: 'var(--p-ink)' }}>Shut Up My Moms Calling</div>
                        <div style={{ fontSize: '14px', color: 'var(--p-muted)', marginTop: '4px' }}>Hotel Ugly</div>
                      </div>
                      <div style={{ width: '100%', maxWidth: '320px', height: '4px', borderRadius: '2px', background: 'rgba(233,237,243,.1)', position: 'relative' }}>
                        <div style={{ width: '71%', height: '100%', borderRadius: '2px', background: '#ffd60a' }} />
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '24px', fontSize: '20px', color: 'var(--p-ink)' }}>
                        <span style={{ opacity: 0.7 }}>⏮</span>
                        <span style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#fff', color: '#0a0d14', display: 'grid', placeItems: 'center', fontSize: '18px' }}>⏸</span>
                        <span style={{ opacity: 0.7 }}>⏭</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3D MACBOOK SHOWCASE */}
        <MacBookShowcaseLoader />

        {/* FEATURES: 2x2 cards with island fragment panels on the sky lit ground */}
        <section className="section g2" id="features" style={{ '--h': 2 } as React.CSSProperties}>
          <div className="wrap">
            <div className="group">
              <h2>Activities that live in the notch</h2>
              <p className="t-lead muted" style={{ marginTop: 'var(--s-3)', maxWidth: '520px' }}>
                Each activity runs in the notch as a compact pill. Tap or hover to expand it with full controls.
              </p>
              <div className="grid feat-cards" style={{ marginTop: 'var(--head-gap)' }}>
                {/* Card 1: Music & YouTube */}
                <div className="card card--open span-6">
                  <h3 className="t-card">Music and video playback</h3>
                  <p className="t-body" style={{ color: 'var(--muted)', marginTop: '8px' }}>
                    Now-playing details, playback and volume for Apple Music and browser video.
                  </p>
                  <div className="panel" style={{ marginTop: '24px' }}>
                    <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div className="island-pill">
                        <span className="island-pill__icon" style={{ background: '#ffd60a', color: '#1a1500' }}>♪</span>
                        <span className="island-pill__text">
                          <strong>Shut Up My Moms Calling</strong>
                          <small>Hotel Ugly · 2:14</small>
                        </span>
                      </div>
                      <div className="island-expanded" style={{ marginTop: '8px' }}>
                        <div className="island-expanded__head">
                          <span className="island-expanded__icon" style={{ background: '#ffd60a', color: '#1a1500' }}>♪</span>
                          <span className="island-expanded__info">
                            <strong>Shut Up My Moms Calling</strong>
                            <small>Hotel Ugly</small>
                          </span>
                        </div>
                        <div style={{ width: '100%', height: '3px', borderRadius: '2px', background: 'rgba(255,255,255,.15)' }}>
                          <div style={{ width: '71%', height: '100%', borderRadius: '2px', background: '#ffd60a' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 2: Timers & Pomodoro */}
                <div className="card card--open span-6">
                  <h3 className="t-card">Timers and Pomodoro sessions</h3>
                  <p className="t-body" style={{ color: 'var(--muted)', marginTop: '8px' }}>
                    Run a timer, a stopwatch or a Pomodoro session from the island. Focus sounds included.
                  </p>
                  <div className="panel" style={{ marginTop: '24px' }}>
                    <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                      <div className="island-pill" style={{ width: '100%' }}>
                        <span className="island-pill__icon" style={{ background: '#ff9f0a', color: '#1a1500' }}>⏱</span>
                        <span className="island-pill__text">
                          <strong>Pomodoro</strong>
                          <small>18:42 remaining</small>
                        </span>
                      </div>
                      <div className="timer-ring">18:42</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="group">
              <div className="grid feat-cards">
                {/* Card 3: Calendar */}
                <div className="card card--open span-6">
                  <h3 className="t-card">Calendar and meeting actions</h3>
                  <p className="t-body" style={{ color: 'var(--muted)', marginTop: '8px' }}>
                    See the next meeting in the notch. Join a call in one tap when the app supports it.
                  </p>
                  <div className="panel" style={{ marginTop: '24px' }}>
                    <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div className="island-pill">
                        <span className="island-pill__icon" style={{ background: '#ff453a', color: '#0a0d14' }}>C</span>
                        <span className="island-pill__text">
                          <strong>Design review</strong>
                          <small>in 25 min · Zoom</small>
                        </span>
                      </div>
                      <div className="island-expanded">
                        <div className="island-expanded__head">
                          <span className="island-expanded__icon" style={{ background: '#ff453a', color: '#0a0d14' }}>C</span>
                          <span className="island-expanded__info">
                            <strong>Design review</strong>
                            <small>14:00 – 14:30 · Zoom</small>
                          </span>
                        </div>
                        <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                          <span style={{ padding: '6px 14px', borderRadius: '8px', background: '#5ab9fc', color: '#0a0d14', fontSize: '13px', fontWeight: 500 }}>Join meeting</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 4: System status */}
                <div className="card card--open span-6">
                  <h3 className="t-card">System status at a glance</h3>
                  <p className="t-body" style={{ color: 'var(--muted)', marginTop: '8px' }}>
                    Charging, battery, Focus, Caps Lock and privacy indicators, always visible.
                  </p>
                  <div className="panel" style={{ marginTop: '24px' }}>
                    <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <div className="island-pill">
                        <span className="island-pill__icon" style={{ background: '#30d158', color: '#0a2010' }}>⚡</span>
                        <span className="island-pill__text">
                          <strong>Charging · 84%</strong>
                          <small>Full in 42 min</small>
                        </span>
                      </div>
                      <div className="island-pill">
                        <span className="island-pill__icon" style={{ background: '#0a84ff', color: '#0a0d14' }}>B</span>
                        <span className="island-pill__text">
                          <strong>AirPods Pro</strong>
                          <small>Connected · 72%</small>
                        </span>
                      </div>
                      <div className="island-pill">
                        <span className="island-pill__icon" style={{ background: '#bf5af2', color: '#0a0d14' }}>F</span>
                        <span className="island-pill__text">
                          <strong>Focus</strong>
                          <small>Do Not Disturb</small>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COMPATIBILITY: dark-band section */}
        <section className="section ground-inverse compat-section" id="compatibility" style={{ '--h': 1 } as React.CSSProperties}>
          <div className="wrap">
            <h2>Works with your Mac</h2>
            <p className="t-lead" style={{ color: 'var(--p-inv-muted)', marginTop: 'var(--s-3)', maxWidth: '480px' }}>
              ARC reads what macOS already knows — running media, connected devices, your calendar — and puts it in the notch.
            </p>
            <div className="grid" style={{ marginTop: 'var(--head-gap)' }}>
              <div className="span-3 compat-stat">
                <span className="t-stat">8</span>
                <span className="t-body muted">activity types, from music to file conversion</span>
              </div>
              <div className="span-3 compat-stat">
                <span className="t-stat">macOS 14+</span>
                <span className="t-body muted">Sonoma or later, any MacBook with a notch</span>
              </div>
              <div className="span-3 compat-stat">
                <span className="t-stat">⌘I</span>
                <span className="t-body muted">one shortcut to open the island from anywhere</span>
              </div>
              <div className="span-3 compat-stat">
                <span className="t-stat">v{ARC_VERSION}</span>
                <span className="t-body muted">latest release, with shuffle controls and a screen saver</span>
              </div>
            </div>
            <div style={{ marginTop: 'var(--s-7)', display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', fontSize: 'var(--t-small)', color: 'var(--p-inv-muted)' }}>
              <span>Reads from:</span>
              <span style={{ padding: '5px 14px', borderRadius: '999px', border: '1px solid rgba(233,237,243,.12)', color: 'var(--p-inv-ink)' }}>Apple Music</span>
              <span style={{ padding: '5px 14px', borderRadius: '999px', border: '1px solid rgba(233,237,243,.12)', color: 'var(--p-inv-ink)' }}>Safari</span>
              <span style={{ padding: '5px 14px', borderRadius: '999px', border: '1px solid rgba(233,237,243,.12)', color: 'var(--p-inv-ink)' }}>Chrome</span>
              <span style={{ padding: '5px 14px', borderRadius: '999px', border: '1px solid rgba(233,237,243,.12)', color: 'var(--p-inv-ink)' }}>Calendar</span>
              <span style={{ padding: '5px 14px', borderRadius: '999px', border: '1px solid rgba(233,237,243,.12)', color: 'var(--p-inv-ink)' }}>Bluetooth</span>
              <span style={{ padding: '5px 14px', borderRadius: '999px', border: '1px solid rgba(233,237,243,.12)', color: 'var(--p-inv-ink)' }}>Finder</span>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <FAQSection />
      </main>

      {/* FOOTER: close-word + footer-dark */}
      <footer className="closing" id="contact">
        <div className="wrap">
          <div>
            <h2 style={{ maxWidth: '480px' }}>Your notch, working</h2>
            <p className="t-lead muted" style={{ marginTop: 'var(--s-3)', maxWidth: '400px' }}>
              macOS 14 or later. MacBook with a notch. Free to download.
            </p>
            <div className="btn-row" style={{ marginTop: 'var(--s-6)' }}>
              <a className="btn btn--primary btn--xl" href={ARC_RELEASES_URL} target="_blank" rel="noopener noreferrer">
                Download ARC v{ARC_VERSION}
              </a>
            </div>
          </div>
          <div style={{ marginTop: 'auto' }}>
            <div className="close-name" aria-hidden="true">ARC</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', marginTop: 'var(--s-6)', fontSize: 'var(--t-small)' }}>
              <a href="#top" className="link">Home</a>
              <a href="#features" className="link">Features</a>
              <a href="#compatibility" className="link">Compatibility</a>
              <a href="#faq" className="link">Questions</a>
              <a href={ARC_REPO_URL} target="_blank" rel="noopener noreferrer" className="link">GitHub</a>
              <a href="/privacy" className="link">Privacy</a>
              <a href="/changelog" className="link">Changelog</a>
            </div>
            <p className="t-label" style={{ marginTop: 'var(--s-6)', color: 'var(--muted)' }}>
              ARC 2024. MacBook model by jackbaeten, CC BY 4.0.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
