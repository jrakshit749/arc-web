'use client';

import { useState, useEffect, useRef, type RefObject } from 'react';

const SCREEN_APPEAR = 0.65;
const TRANSITION_MS = 300;

const FEATURES = [
  { name: 'Music & YouTube', accent: '#ffd60a', sub: 'Now playing · Shut Up My Moms Calling' },
  { name: 'Timers & Pomodoro', accent: '#ff9f0a', sub: 'Focus session · 18:42 remaining' },
  { name: 'Bluetooth Audio', accent: '#0a84ff', sub: 'AirPods Pro · Connected · 72%' },
  { name: 'Calendar', accent: '#ff453a', sub: 'Design review · in 25 min · Zoom' },
  { name: 'Downloads', accent: '#a8b1bd', sub: 'archive.zip · 64% · 12 MB/s' },
  { name: 'File Shelf & AirDrop', accent: '#30d158', sub: 'Drag to notch · Convert · Send' },
  { name: 'System Status', accent: '#bf5af2', sub: 'Battery · Focus · Privacy · Caps Lock' },
  { name: 'Launcher', accent: '#5ab9fc', sub: 'Quick actions · ⌘I to open island' },
];

function MusicVisual() {
  return (
    <g className="fs-music-vis">
      {/* Album art */}
      <rect x="30" y="20" width="52" height="52" rx="10" fill="url(#albumGrad)" className="fs-album" />
      <text x="56" y="50" textAnchor="middle" fill="#1a1500" fontSize="22" fontWeight="700">♫</text>

      {/* Waveform bars */}
      <g transform="translate(100, 24)">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => (
          <rect
            key={i}
            x={i * 8}
            width="4"
            rx="2"
            fill="#ffd60a"
            className={`fs-bar fs-bar-${i % 4}`}
            y="24"
            height="0"
          />
        ))}
      </g>

      {/* Progress bar */}
      <rect x="30" y="82" width="180" height="3" rx="1.5" fill="rgba(255,255,255,0.1)" />
      <rect x="30" y="82" width="0" height="3" rx="1.5" fill="#ffd60a" className="fs-progress" />

      {/* Track info */}
      <text x="100" y="102" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="8" fontFamily="-apple-system, sans-serif">
        Hotel Ugly · Apple Music
      </text>
    </g>
  );
}

function TimerVisual() {
  return (
    <g className="fs-timer-vis">
      {/* Timer ring */}
      <circle cx="100" cy="48" r="34" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
      <circle
        cx="100" cy="48" r="34"
        fill="none" stroke="#ff9f0a" strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="213.6"
        strokeDashoffset="213.6"
        transform="rotate(-90 100 48)"
        className="fs-ring"
      />

      {/* Timer text */}
      <text x="100" y="46" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="600" fontFamily="'DM Mono', monospace" className="fs-timer-text">
        18:42
      </text>
      <text x="100" y="60" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="7" fontFamily="-apple-system, sans-serif">
        FOCUS
      </text>

      {/* Pomodoro dots */}
      <g transform="translate(76, 90)">
        {[0, 1, 2, 3].map(i => (
          <circle key={i} cx={i * 16} cy="0" r="3.5" fill={i < 2 ? '#ff9f0a' : 'rgba(255,255,255,0.1)'} className={i === 1 ? 'fs-dot-pulse' : ''} />
        ))}
      </g>
    </g>
  );
}

function BluetoothVisual() {
  return (
    <g className="fs-bt-vis">
      {/* Device card */}
      <rect x="30" y="18" width="140" height="68" rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

      {/* AirPods icon placeholder */}
      <circle cx="62" cy="44" r="16" fill="rgba(10,132,255,0.15)" />
      <text x="62" y="48" textAnchor="middle" fill="#0a84ff" fontSize="14" fontWeight="600">✦</text>

      {/* Device info */}
      <text x="86" y="40" fill="#fff" fontSize="10" fontWeight="600" fontFamily="-apple-system, sans-serif">AirPods Pro</text>
      <text x="86" y="52" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="-apple-system, sans-serif">Connected</text>

      {/* Battery bar */}
      <rect x="86" y="60" width="60" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
      <rect x="86" y="60" width="0" height="6" rx="3" fill="#0a84ff" className="fs-battery" />
      <text x="152" y="66" fill="rgba(255,255,255,0.35)" fontSize="7" className="fs-bt-pct">0%</text>

      {/* Signal rings */}
      <circle cx="62" cy="44" r="22" fill="none" stroke="#0a84ff" strokeWidth="1" opacity="0" className="fs-pulse-1" />
      <circle cx="62" cy="44" r="30" fill="none" stroke="#0a84ff" strokeWidth="0.5" opacity="0" className="fs-pulse-2" />
    </g>
  );
}

function CalendarVisual() {
  return (
    <g className="fs-cal-vis">
      {/* Calendar icon */}
      <rect x="38" y="22" width="40" height="40" rx="10" fill="rgba(255,69,58,0.15)" />
      <rect x="38" y="22" width="40" height="12" rx="10" ry="4" fill="#ff453a" opacity="0.6" />
      <text x="58" y="54" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="700">14</text>

      {/* Meeting card */}
      <g className="fs-meeting-card">
        <rect x="88" y="22" width="110" height="52" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <circle cx="102" cy="38" r="6" fill="#ff453a" opacity="0.5" />
        <text x="114" y="39" fill="#fff" fontSize="9" fontWeight="600" fontFamily="-apple-system, sans-serif">Design review</text>
        <text x="114" y="50" fill="rgba(255,255,255,0.4)" fontSize="7" fontFamily="-apple-system, sans-serif">14:00 – 14:30</text>
        <rect x="114" y="58" width="48" height="12" rx="6" fill="#5ab9fc" className="fs-join-btn" />
        <text x="138" y="67" textAnchor="middle" fill="#0a0d14" fontSize="7" fontWeight="600">Join meeting</text>
      </g>

      {/* Countdown */}
      <text x="58" y="80" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="8" className="fs-countdown">in 25 min</text>
    </g>
  );
}

function DownloadVisual() {
  return (
    <g className="fs-dl-vis">
      {/* File icon */}
      <g className="fs-dl-arrow" transform="translate(56, 28)">
        <rect x="-14" y="-10" width="28" height="34" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <path d="M0 0 L0 14 M-5 10 L0 15 L5 10" stroke="#a8b1bd" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* Progress bar */}
      <rect x="30" y="68" width="140" height="6" rx="3" fill="rgba(255,255,255,0.06)" />
      <rect x="30" y="68" width="0" height="6" rx="3" fill="#a8b1bd" className="fs-dl-progress" />

      {/* File info */}
      <text x="100" y="88" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="-apple-system, sans-serif">archive.zip</text>
      <text x="100" y="100" textAnchor="middle" fill="rgba(255,255,255,0.25)" fontSize="7" className="fs-dl-speed">0% · 12 MB/s</text>
    </g>
  );
}

function FileShelfVisual() {
  return (
    <g className="fs-shelf-vis">
      {/* Notch target */}
      <rect x="70" y="12" width="60" height="10" rx="5" fill="rgba(48,209,88,0.1)" stroke="rgba(48,209,88,0.2)" strokeWidth="1" className="fs-notch-glow" />

      {/* Floating files */}
      <g className="fs-file-1">
        <rect x="40" y="50" width="30" height="38" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
        <rect x="40" y="50" width="30" height="10" rx="4" ry="2" fill="#30d158" opacity="0.3" />
        <text x="55" y="77" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="6">.pdf</text>
      </g>
      <g className="fs-file-2">
        <rect x="82" y="44" width="30" height="38" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
        <rect x="82" y="44" width="30" height="10" rx="4" ry="2" fill="#5ab9fc" opacity="0.3" />
        <text x="97" y="71" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="6">.png</text>
      </g>
      <g className="fs-file-3">
        <rect x="124" y="48" width="30" height="38" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
        <rect x="124" y="48" width="30" height="10" rx="4" ry="2" fill="#ff9f0a" opacity="0.3" />
        <text x="139" y="75" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="6">.mov</text>
      </g>

      {/* Conversion arrows */}
      <path d="M75 95 L90 95 M86 91 L90 95 L86 99" stroke="#30d158" strokeWidth="1" strokeLinecap="round" fill="none" className="fs-convert" opacity="0" />
      <text x="100" y="98" fill="rgba(255,255,255,0.25)" fontSize="7">Convert</text>
    </g>
  );
}

function SystemVisual() {
  return (
    <g className="fs-sys-vis">
      {/* Status pills row */}
      <g transform="translate(24, 24)">
        {/* Battery pill */}
        <rect x="0" y="0" width="58" height="28" rx="14" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" />
        <text x="16" y="18" fill="#30d158" fontSize="11">⚡</text>
        <text x="32" y="17" fill="rgba(255,255,255,0.6)" fontSize="8" fontWeight="500">84%</text>

        {/* Focus pill */}
        <rect x="66" y="0" width="52" height="28" rx="14" fill="rgba(191,90,242,0.08)" stroke="rgba(191,90,242,0.15)" strokeWidth="0.8" />
        <text x="80" y="18" fill="#bf5af2" fontSize="10">◆</text>
        <text x="94" y="17" fill="rgba(255,255,255,0.6)" fontSize="8" fontWeight="500">DND</text>

        {/* Privacy pill */}
        <rect x="126" y="0" width="40" height="28" rx="14" fill="rgba(255,69,58,0.08)" stroke="rgba(255,69,58,0.15)" strokeWidth="0.8" className="fs-privacy-pulse" />
        <circle cx="140" cy="14" r="4" fill="#ff453a" className="fs-rec-dot" />
        <text x="150" y="17" fill="rgba(255,255,255,0.5)" fontSize="7">MIC</text>
      </g>

      {/* Caps Lock indicator */}
      <g transform="translate(60, 64)">
        <rect x="0" y="0" width="80" height="24" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" />
        <text x="16" y="16" fill="rgba(255,255,255,0.4)" fontSize="8">⇪</text>
        <text x="30" y="16" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="-apple-system, sans-serif">Caps Lock</text>
        <circle cx="68" cy="12" r="3" fill="#ff9f0a" className="fs-caps-dot" />
      </g>
    </g>
  );
}

function LauncherVisual() {
  return (
    <g className="fs-launch-vis">
      {/* Grid of action tiles */}
      {[
        { x: 28, y: 20, icon: '📷', label: 'Mirror', delay: 0 },
        { x: 78, y: 20, icon: '🔤', label: 'OCR', delay: 1 },
        { x: 128, y: 20, icon: '🎨', label: 'Colour', delay: 2 },
        { x: 28, y: 62, icon: '📸', label: 'Capture', delay: 3 },
        { x: 78, y: 62, icon: '📊', label: 'Activity', delay: 4 },
        { x: 128, y: 62, icon: '☕', label: 'Awake', delay: 5 },
      ].map((tile, i) => (
        <g key={i} className={`fs-tile fs-tile-${tile.delay}`}>
          <rect x={tile.x} y={tile.y} width="40" height="34" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" />
          <text x={tile.x + 20} y={tile.y + 20} textAnchor="middle" fontSize="13">{tile.icon}</text>
          <text x={tile.x + 20} y={tile.y + 48} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="6">{tile.label}</text>
        </g>
      ))}
    </g>
  );
}

const VISUALS = [MusicVisual, TimerVisual, BluetoothVisual, CalendarVisual, DownloadVisual, FileShelfVisual, SystemVisual, LauncherVisual];

interface Props {
  progressRef: RefObject<number>;
}

export default function FeatureScreenAnimation({ progressRef }: Props) {
  const [active, setActive] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const lastIdxRef = useRef(0);

  useEffect(() => {
    let raf: number;
    const tick = () => {
      const t = progressRef.current ?? 0;
      const normalized = Math.max(0, (t - SCREEN_APPEAR) / (1 - SCREEN_APPEAR));
      const idx = Math.min(FEATURES.length - 1, Math.floor(normalized * FEATURES.length));
      if (idx !== lastIdxRef.current) {
        lastIdxRef.current = idx;
        setTransitioning(true);
        setTimeout(() => {
          setActive(idx);
          setTransitioning(false);
        }, TRANSITION_MS);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progressRef]);

  const feat = FEATURES[active];
  const Visual = VISUALS[active];

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', fontFamily: '-apple-system, "SF Pro Display", system-ui, sans-serif' }}>
      {/* Background */}
      <svg width="100%" height="100%" viewBox="0 0 200 130" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="deskBg" x1="0" y1="0" x2="200" y2="130" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#0c0c10" />
            <stop offset="0.5" stopColor="#12121a" />
            <stop offset="1" stopColor="#0a0a0e" />
          </linearGradient>
          <radialGradient id="accentGlow" cx="50%" cy="40%" r="50%">
            <stop offset="0" stopColor={feat.accent} stopOpacity="0.07">
              <animate attributeName="stop-opacity" values="0.04;0.09;0.04" dur="4s" repeatCount="indefinite" />
            </stop>
            <stop offset="1" stopColor={feat.accent} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="albumGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffd60a" />
            <stop offset="1" stopColor="#ff9f0a" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <rect width="200" height="130" fill="url(#deskBg)" />
        <rect width="200" height="130" fill="url(#accentGlow)" style={{ transition: 'fill 0.6s ease' }} />

        {/* Subtle grid */}
        <pattern id="gridP" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0V20H0" fill="none" stroke="rgba(255,255,255,0.015)" strokeWidth="0.3" />
        </pattern>
        <rect width="200" height="130" fill="url(#gridP)" />
      </svg>

      {/* Main content area */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 200 130"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: 'absolute', inset: 0 }}
      >
        {/* Menu bar */}
        <rect width="200" height="14" fill="rgba(15,15,20,0.9)" />
        <line x1="0" y1="14" x2="200" y2="14" stroke="rgba(255,255,255,0.03)" strokeWidth="0.3" />
        <rect x="6" y="3" width="8" height="8" rx="2" fill="#fff" />
        <text x="10" y="9.5" textAnchor="middle" fill="#0c0c10" fontSize="5" fontWeight="800" fontFamily="-apple-system, sans-serif">A</text>
        <text x="18" y="9" fill="rgba(255,255,255,0.6)" fontSize="4.5" fontWeight="600" fontFamily="-apple-system, sans-serif">ARC</text>
        <text x="195" y="9" textAnchor="end" fill="rgba(255,255,255,0.4)" fontSize="4" fontFamily="-apple-system, sans-serif">9:41</text>

        {/* Feature visual container */}
        <g
          style={{
            opacity: transitioning ? 0 : 1,
            transform: transitioning ? 'translateY(4px)' : 'translateY(0)',
            transition: `opacity ${TRANSITION_MS}ms cubic-bezier(0.16,1,0.3,1), transform ${TRANSITION_MS}ms cubic-bezier(0.16,1,0.3,1)`,
          }}
        >
          <Visual />
        </g>

        {/* Feature label */}
        <g
          style={{
            opacity: transitioning ? 0 : 1,
            transition: `opacity ${TRANSITION_MS * 0.8}ms ease`,
          }}
        >
          <text x="100" y="118" textAnchor="middle" fill={feat.accent} fontSize="4" fontWeight="600" letterSpacing="0.08em" fontFamily="-apple-system, sans-serif" style={{ transition: 'fill 0.3s ease' }}>
            {feat.name.toUpperCase()}
          </text>
          <text x="100" y="125" textAnchor="middle" fill="rgba(255,255,255,0.25)" fontSize="3.5" fontFamily="-apple-system, sans-serif">
            {feat.sub}
          </text>
        </g>

        {/* Dot indicators */}
        <g transform="translate(72, 112)">
          {FEATURES.map((_, i) => (
            <rect
              key={i}
              x={i * 7}
              y="0"
              width={i === active ? 10 : 3}
              height="3"
              rx="1.5"
              fill={i === active ? feat.accent : 'rgba(255,255,255,0.12)'}
              style={{ transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1), fill 0.3s ease' }}
            />
          ))}
        </g>
      </svg>

      {/* CSS Animations */}
      <style>{`
        /* ---- Music ---- */
        .fs-bar { animation: barBounce 1.2s ease-in-out infinite; }
        .fs-bar-0 { animation-delay: 0s; }
        .fs-bar-1 { animation-delay: 0.15s; }
        .fs-bar-2 { animation-delay: 0.3s; }
        .fs-bar-3 { animation-delay: 0.45s; }
        @keyframes barBounce {
          0%, 100% { y: 30; height: 12px; }
          25% { y: 10; height: 32px; }
          50% { y: 22; height: 20px; }
          75% { y: 16; height: 26px; }
        }
        .fs-album {
          filter: url(#glow);
          animation: albumPulse 3s ease-in-out infinite;
        }
        @keyframes albumPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.85; }
        }
        .fs-progress {
          animation: progressFill 3.2s ease-in-out infinite;
        }
        @keyframes progressFill {
          0% { width: 20px; }
          100% { width: 140px; }
        }

        /* ---- Timer ---- */
        .fs-ring {
          animation: ringFill 3.2s ease-out infinite;
        }
        @keyframes ringFill {
          0% { stroke-dashoffset: 213.6; }
          100% { stroke-dashoffset: 42; }
        }
        .fs-dot-pulse {
          animation: dotPulse 1.5s ease-in-out infinite;
        }
        @keyframes dotPulse {
          0%, 100% { opacity: 1; r: 3.5; }
          50% { opacity: 0.5; r: 2.5; }
        }

        /* ---- Bluetooth ---- */
        .fs-battery {
          animation: batteryFill 2.8s ease-out infinite;
        }
        @keyframes batteryFill {
          0% { width: 0; }
          70%, 100% { width: 43px; }
        }
        .fs-pulse-1 {
          animation: signalPulse 2s ease-out infinite;
        }
        .fs-pulse-2 {
          animation: signalPulse 2s ease-out infinite 0.4s;
        }
        @keyframes signalPulse {
          0% { r: 16; opacity: 0.4; }
          100% { r: 32; opacity: 0; }
        }

        /* ---- Calendar ---- */
        .fs-meeting-card {
          animation: cardSlide 3s ease-out infinite;
        }
        @keyframes cardSlide {
          0% { transform: translateX(12px); opacity: 0; }
          20%, 80% { transform: translateX(0); opacity: 1; }
          100% { transform: translateX(0); opacity: 1; }
        }
        .fs-join-btn {
          animation: btnGlow 2s ease-in-out infinite 0.8s;
        }
        @keyframes btnGlow {
          0%, 100% { opacity: 0.8; }
          50% { opacity: 1; filter: brightness(1.2); }
        }

        /* ---- Downloads ---- */
        .fs-dl-arrow {
          animation: arrowBounce 1.6s ease-in-out infinite;
        }
        @keyframes arrowBounce {
          0%, 100% { transform: translate(56px, 28px); }
          50% { transform: translate(56px, 34px); }
        }
        .fs-dl-progress {
          animation: dlFill 3s ease-out infinite;
        }
        @keyframes dlFill {
          0% { width: 10px; }
          80%, 100% { width: 110px; }
        }

        /* ---- File Shelf ---- */
        .fs-file-1 {
          animation: fileFloat 3s ease-in-out infinite;
        }
        .fs-file-2 {
          animation: fileFloat 3s ease-in-out infinite 0.3s;
        }
        .fs-file-3 {
          animation: fileFloat 3s ease-in-out infinite 0.6s;
        }
        @keyframes fileFloat {
          0% { transform: translateY(20px); opacity: 0; }
          30%, 60% { transform: translateY(0); opacity: 1; }
          90%, 100% { transform: translateY(-30px); opacity: 0; }
        }
        .fs-notch-glow {
          animation: notchPulse 2s ease-in-out infinite;
        }
        @keyframes notchPulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; filter: brightness(1.5); }
        }
        .fs-convert {
          animation: convertShow 3s ease-in-out infinite;
        }
        @keyframes convertShow {
          0%, 50% { opacity: 0; }
          65%, 85% { opacity: 0.6; }
          100% { opacity: 0; }
        }

        /* ---- System ---- */
        .fs-privacy-pulse {
          animation: privacyPulse 2s ease-in-out infinite;
        }
        @keyframes privacyPulse {
          0%, 100% { stroke: rgba(255,69,58,0.15); }
          50% { stroke: rgba(255,69,58,0.35); }
        }
        .fs-rec-dot {
          animation: recDot 1s ease-in-out infinite;
        }
        @keyframes recDot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        .fs-caps-dot {
          animation: capsBlink 2s step-end infinite;
        }
        @keyframes capsBlink {
          0%, 50% { fill: #ff9f0a; }
          50.1%, 100% { fill: rgba(255,255,255,0.15); }
        }

        /* ---- Launcher ---- */
        .fs-tile {
          animation: tileAppear 3s ease-out infinite;
        }
        .fs-tile-0 { animation-delay: 0s; }
        .fs-tile-1 { animation-delay: 0.08s; }
        .fs-tile-2 { animation-delay: 0.16s; }
        .fs-tile-3 { animation-delay: 0.24s; }
        .fs-tile-4 { animation-delay: 0.32s; }
        .fs-tile-5 { animation-delay: 0.4s; }
        @keyframes tileAppear {
          0% { transform: scale(0.7); opacity: 0; }
          20%, 80% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
