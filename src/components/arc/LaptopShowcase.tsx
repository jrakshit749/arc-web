'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { ModelViewerElement } from '@google/model-viewer';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ProductScreen } from './ProductScreen';

const MODEL_PATH = '/models/macbook-pro-m3-16-inch-2024.glb';

const START_THETA = 90;
const START_PHI = 72;
const START_RADIUS = 44;
const END_THETA = 2;
const END_PHI = 78;
const END_RADIUS = 25;

const SCREEN_ACTIVITIES = [
  { name: 'Music', icon: '♫', label: 'Now playing · Sample track', sub: 'Tap to expand activity', accent: '#f3cf54', accentText: '#24211b' },
  { name: 'Timer', icon: '⏱', label: 'Focus timer · 25:00', sub: 'Pomodoro session active', accent: '#7ac7f5', accentText: '#0e2a3d' },
  { name: 'Bluetooth', icon: '✦', label: 'AirPods Pro · Connected', sub: 'Battery 82%', accent: '#6eb4ff', accentText: '#0d2240' },
  { name: 'Downloads', icon: '↓', label: 'Downloading · archive.zip', sub: '64% complete · 12 MB/s', accent: '#a0a0a0', accentText: '#1a1a1a' },
] as const;
const CYCLE_INTERVAL = 3000;

function subscribeToWideScreen(onChange: () => void) {
  const query = window.matchMedia('(min-width: 761px)');
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}
function isWideScreen() {
  return window.matchMedia('(min-width: 761px)').matches;
}
function isWideScreenServer() {
  return false;
}

type SaveDataConnection = EventTarget & { saveData?: boolean };
function getSaveDataConnection() {
  return (navigator as Navigator & { connection?: SaveDataConnection }).connection;
}
function subscribeToSaveData(onChange: () => void) {
  const connection = getSaveDataConnection();
  connection?.addEventListener('change', onChange);
  return () => connection?.removeEventListener('change', onChange);
}
function isSaveDataEnabled() {
  return getSaveDataConnection()?.saveData === true;
}
function isSaveDataEnabledServer() {
  return false;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

const SNAP_THRESHOLD = 0.95;

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Build a splash/hero SVG shown while the model is in side-view orientation. */
function buildSplashSVG(): string {
  const W = 1920;
  const H = 1200;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="sbg" x1="0" y1="0" x2="${W}" y2="${H}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#0c0c10"/>
      <stop offset=".5" stop-color="#12121a"/>
      <stop offset="1" stop-color="#0a0a0e"/>
    </linearGradient>
    <radialGradient id="sg1" cx="50%" cy="45%" r="50%" gradientUnits="objectBoundingBox">
      <stop offset="0" stop-color="#6366f1" stop-opacity="0.18"/>
      <stop offset="1" stop-color="#6366f1" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="sg2" cx="30%" cy="60%" r="45%" gradientUnits="objectBoundingBox">
      <stop offset="0" stop-color="#8b5cf6" stop-opacity="0.1"/>
      <stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="sg3" cx="70%" cy="55%" r="40%" gradientUnits="objectBoundingBox">
      <stop offset="0" stop-color="#06b6d4" stop-opacity="0.08"/>
      <stop offset="1" stop-color="#06b6d4" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#sbg)"/>
  <rect width="${W}" height="${H}" fill="url(#sg1)"/>
  <rect width="${W}" height="${H}" fill="url(#sg2)"/>
  <rect width="${W}" height="${H}" fill="url(#sg3)"/>

  <!-- ARC logo -->
  <rect x="${W / 2 - 40}" y="${H / 2 - 100}" width="80" height="80" rx="18" fill="#fff"/>
  <text x="${W / 2}" y="${H / 2 - 52}" fill="#0c0c10" font-size="46" font-weight="800" font-family="-apple-system,system-ui,sans-serif" text-anchor="middle" dominant-baseline="middle">A</text>
  <text x="${W / 2}" y="${H / 2 + 20}" fill="#ffffff" font-size="64" font-weight="700" font-family="-apple-system,system-ui,sans-serif" text-anchor="middle" letter-spacing="8">ARC</text>
  <text x="${W / 2}" y="${H / 2 + 70}" fill="rgba(255,255,255,0.35)" font-size="22" font-weight="400" font-family="-apple-system,system-ui,sans-serif" text-anchor="middle">Live Activities for macOS</text>
</svg>`;
}

/** Build an SVG string for the ARC screen UI — renders sharp at any resolution. */
function buildScreenSVG(activeIndex = 0): string {
  const W = 1920;
  const H = 1200;
  const act = SCREEN_ACTIVITIES[activeIndex];
  const sideW = 480;
  const barH = 110;
  const mainX = sideW + 50;
  const islandY = barH + 165;
  const islandW = W - mainX - 50;

  const sidebarItems = SCREEN_ACTIVITIES.map((a, i) => {
    const y = barH + 90 + i * 80;
    const isActive = i === activeIndex;
    const bg = isActive ? `<rect x="20" y="${y}" width="${sideW - 40}" height="64" rx="10" fill="rgba(255,255,255,0.1)"/>` : '';
    const fill = isActive ? '#ffffff' : 'rgba(255,255,255,0.45)';
    const weight = isActive ? '700' : '400';
    return `${bg}<text x="44" y="${y + 42}" fill="${fill}" font-size="26" font-weight="${weight}" font-family="-apple-system,system-ui,sans-serif">${esc(a.icon)}  ${esc(a.name)}</text>`;
  }).join('\n    ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="${W}" y2="${H}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#0f0f14"/>
      <stop offset=".5" stop-color="#161620"/>
      <stop offset="1" stop-color="#0d0d12"/>
    </linearGradient>
    <radialGradient id="b1" cx="20%" cy="30%" r="35%" gradientUnits="objectBoundingBox">
      <stop offset="0" stop-color="${act.accent}" stop-opacity="0.14"/>
      <stop offset="1" stop-color="${act.accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="b2" cx="75%" cy="20%" r="30%" gradientUnits="objectBoundingBox">
      <stop offset="0" stop-color="#6366f1" stop-opacity="0.1"/>
      <stop offset="1" stop-color="#6366f1" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="b3" cx="50%" cy="70%" r="40%" gradientUnits="objectBoundingBox">
      <stop offset="0" stop-color="#8b5cf6" stop-opacity="0.08"/>
      <stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="b4" cx="85%" cy="65%" r="25%" gradientUnits="objectBoundingBox">
      <stop offset="0" stop-color="#06b6d4" stop-opacity="0.09"/>
      <stop offset="1" stop-color="#06b6d4" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
      <path d="M80 0V80H0" fill="none" stroke="rgba(255,255,255,0.025)" stroke-width="1"/>
    </pattern>
  </defs>

  <!-- Wallpaper -->
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#b1)"/>
  <rect width="${W}" height="${H}" fill="url(#b2)"/>
  <rect width="${W}" height="${H}" fill="url(#b3)"/>
  <rect width="${W}" height="${H}" fill="url(#b4)"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>

  <!-- Top bar -->
  <rect width="${W}" height="${barH}" fill="rgba(15,15,20,0.85)"/>
  <line x1="0" y1="${barH}" x2="${W}" y2="${barH}" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>

  <!-- ARC brand -->
  <rect x="40" y="30" width="46" height="46" rx="10" fill="#fff"/>
  <text x="52" y="58" fill="#0f0f14" font-size="26" font-weight="700" font-family="-apple-system,system-ui,sans-serif" dominant-baseline="middle">A</text>
  <text x="100" y="58" fill="#e8e8ec" font-size="28" font-weight="700" font-family="-apple-system,system-ui,sans-serif" dominant-baseline="middle">ARC</text>

  <!-- Window dots -->
  <circle cx="170" cy="54" r="6" fill="#ff5f57"/>
  <circle cx="190" cy="54" r="6" fill="#febc2e"/>
  <circle cx="210" cy="54" r="6" fill="#28c840"/>

  <!-- Time -->
  <text x="${W - 80}" y="58" fill="#c0c0c4" font-size="24" font-weight="500" font-family="-apple-system,system-ui,sans-serif" dominant-baseline="middle" text-anchor="end">9:41</text>

  <!-- Sidebar -->
  <rect x="0" y="${barH}" width="${sideW}" height="${H - barH}" fill="rgba(15,15,20,0.6)"/>
  <line x1="${sideW}" y1="${barH}" x2="${sideW}" y2="${H}" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
  <text x="40" y="${barH + 55}" fill="#fff" font-size="30" font-weight="700" font-family="-apple-system,system-ui,sans-serif">Activities</text>
  ${sidebarItems}
  <text x="40" y="${H - 40}" fill="rgba(255,255,255,0.25)" font-size="20" font-family="-apple-system,system-ui,sans-serif">Local demo</text>

  <!-- Main content -->
  <text x="${mainX}" y="${barH + 55}" fill="rgba(255,255,255,0.4)" font-size="16" font-weight="600" font-family="-apple-system,system-ui,sans-serif" letter-spacing="4">${esc('NOW ON YOUR MAC')}</text>
  <text x="${mainX}" y="${barH + 120}" fill="#fff" font-size="54" font-weight="700" font-family="-apple-system,system-ui,sans-serif" letter-spacing="-1">${esc(act.name)}</text>

  <!-- LIVE badge -->
  <circle cx="${W - 130}" cy="${barH + 50}" r="6" fill="#34d399"/>
  <text x="${W - 118}" y="${barH + 56}" fill="#34d399" font-size="16" font-weight="700" font-family="-apple-system,system-ui,sans-serif">LIVE</text>

  <!-- Island bar -->
  <rect x="${mainX}" y="${islandY}" width="${islandW}" height="90" rx="18" fill="rgba(0,0,0,0.75)" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
  <rect x="${mainX + 14}" y="${islandY + 13}" width="64" height="64" rx="14" fill="${act.accent}"/>
  <text x="${mainX + 32}" y="${islandY + 54}" fill="${act.accentText}" font-size="30" font-weight="700" font-family="-apple-system,system-ui,sans-serif">${esc(act.icon)}</text>
  <text x="${mainX + 94}" y="${islandY + 40}" fill="#fff" font-size="22" font-weight="700" font-family="-apple-system,system-ui,sans-serif">${esc(act.label)}</text>
  <text x="${mainX + 94}" y="${islandY + 66}" fill="rgba(255,255,255,0.5)" font-size="18" font-family="-apple-system,system-ui,sans-serif">${esc(act.sub)}</text>
  <text x="${mainX + islandW - 38}" y="${islandY + 52}" fill="rgba(255,255,255,0.6)" font-size="32" font-family="-apple-system,system-ui,sans-serif">+</text>

  <!-- Caption -->
  <text x="${mainX}" y="${islandY + 140}" fill="rgba(255,255,255,0.2)" font-size="20" font-family="-apple-system,system-ui,sans-serif">Illustrative local demo, not the macOS app.</text>
</svg>`;
}

/** Rasterize an SVG string to a 4096×4096 POT canvas (flipped for UV) and return a blob URL. */
function svgToBlobUrl(svgStr: string): Promise<string> {
  const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);
  const TEX = 2048;

  return new Promise<string>((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = TEX;
      canvas.height = TEX;
      const ctx = canvas.getContext('2d')!;
      // Flip vertically for UV mapping
      ctx.translate(0, TEX);
      ctx.scale(1, -1);
      // Fill entire POT texture — stretches the 1920×1200 SVG to cover full UV space
      ctx.drawImage(img, 0, 0, TEX, TEX);
      URL.revokeObjectURL(svgUrl);
      canvas.toBlob((blob) => {
        resolve(URL.createObjectURL(blob!));
      }, 'image/png');
    };
    img.src = svgUrl;
  });
}

function createScreenTextureBlobUrl(activeIndex = 0): Promise<string> {
  return svgToBlobUrl(buildScreenSVG(activeIndex));
}

function createSplashTextureBlobUrl(): Promise<string> {
  return svgToBlobUrl(buildSplashSVG());
}

function findScreenMaterial(viewer: ModelViewerElement): any | null {
  const model = (viewer as any).model;
  if (!model) return null;
  const materials: any[] = model.materials;

  for (const mat of materials) {
    const name = (mat.name || '').toLowerCase();
    if (
      name.includes('screen') ||
      name.includes('display') ||
      name.includes('wallpaper') ||
      name.includes('emissive') ||
      name.includes('monitor')
    ) {
      return mat;
    }
  }
  for (const mat of materials) {
    try {
      if (mat.emissiveTexture?.texture) return mat;
    } catch { /* skip */ }
  }
  console.warn('Could not find screen material. Available:', materials.map((m: any) => m.name));
  return null;
}

async function replaceScreenTexture(viewer: ModelViewerElement, activeIndex = 0) {
  const blobUrl = await createScreenTextureBlobUrl(activeIndex);
  try {
    const texture = await (viewer as any).createTexture(blobUrl);
    const mat = findScreenMaterial(viewer);
    if (mat) applyTexture(mat, texture);
  } finally {
    URL.revokeObjectURL(blobUrl);
  }
}

function disableMipmaps(texture: any) {
  try {
    const sampler = texture.sampler;
    if (sampler) {
      sampler.setMinFilter(9729); // GL_LINEAR (no mipmap)
      sampler.setMagFilter(9729); // GL_LINEAR
    }
  } catch { /* ignore */ }
  try {
    const source = texture.source;
    if (source) {
      const threeTexture = (source as any).threeTexture || (source as any)._texture;
      if (threeTexture) {
        threeTexture.generateMipmaps = false;
        threeTexture.minFilter = 9729;
        threeTexture.magFilter = 9729;
        threeTexture.needsUpdate = true;
      }
    }
  } catch { /* ignore */ }
}

function applyTexture(material: any, texture: any) {
  disableMipmaps(texture);
  try {
    const pbr = material.pbrMetallicRoughness;
    if (pbr?.baseColorTexture) {
      pbr.baseColorTexture.setTexture(texture);
    }
  } catch { /* ignore */ }
  try {
    if (material.emissiveTexture) {
      material.emissiveTexture.setTexture(texture);
    }
  } catch { /* ignore */ }
}

export function LaptopShowcase() {
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<ModelViewerElement | null>(null);
  const scrollProgressRef = useRef(0);
  const [loaded, setLoaded] = useState(false);
  const [arrived, setArrived] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  const wideScreen = useSyncExternalStore(subscribeToWideScreen, isWideScreen, isWideScreenServer);
  const saveData = useSyncExternalStore(subscribeToSaveData, isSaveDataEnabled, isSaveDataEnabledServer);
  const canLoadModel = wideScreen && !reducedMotion && !saveData;

  useEffect(() => {
    if (!canLoadModel) return;
    const stage = stageRef.current;
    if (!stage) return;
    let active = true;

    const loadViewer = () => {
      import('@google/model-viewer').then(() => {
        if (!active || !stageRef.current) return;

        const viewer = document.createElement('model-viewer') as ModelViewerElement;
        viewer.className = 'showcase-model-viewer';
        viewer.setAttribute('src', MODEL_PATH);
        viewer.setAttribute('alt', 'MacBook Pro M3 16-inch 3D model showing ARC features');
        viewer.setAttribute('camera-orbit', `${START_THETA}deg ${START_PHI}deg ${START_RADIUS}m`);
        viewer.setAttribute('interaction-prompt', 'none');
        viewer.setAttribute('shadow-intensity', '0.8');
        viewer.setAttribute('environment-image', 'neutral');
        viewer.setAttribute('exposure', '1.1');
        viewer.setAttribute('loading', 'eager');
        viewer.setAttribute('reveal', 'auto');

        viewer.addEventListener('load', () => {
          if (!active) return;
          // Show splash screen initially (side-view orientation)
          createSplashTextureBlobUrl().then(async (blobUrl) => {
            if (!active) return;
            try {
              const texture = await (viewer as any).createTexture(blobUrl);
              const mat = findScreenMaterial(viewer);
              if (mat) applyTexture(mat, texture);
            } finally {
              URL.revokeObjectURL(blobUrl);
            }
            viewer.classList.add('is-ready');
            setLoaded(true);
            setError(null);
          });
        });
        viewer.addEventListener('error', (e) => {
          if (!active) return;
          console.error('Showcase model failed to load.', e);
          setError('The 3D model could not load.');
        });

        viewerRef.current = viewer;
        stage.append(viewer);
      }).catch((err: unknown) => {
        console.error('Model viewer could not initialize.', err);
        if (active) setError('The 3D viewer could not initialize.');
      });
    };

    let observer: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry?.isIntersecting) {
          observer?.disconnect();
          loadViewer();
        }
      }, { rootMargin: '400px' });
      observer.observe(stage);
    } else {
      loadViewer();
    }

    return () => {
      active = false;
      observer?.disconnect();
      viewerRef.current?.remove();
      viewerRef.current = null;
    };
  }, [canLoadModel]);

  // Scroll-pinned camera orbit
  useEffect(() => {
    if (!canLoadModel || !loaded) return;
    const pin = pinRef.current;
    const viewer = viewerRef.current;
    if (!pin || !viewer) return;

    let ctx: { revert: () => void } | null = null;

    import('gsap').then(async (gsapModule) => {
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsapModule.gsap.registerPlugin(ScrollTrigger);

      ctx = gsapModule.gsap.context(() => {
        ScrollTrigger.create({
          trigger: pin,
          start: 'top top',
          end: '+=200%',
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          onUpdate: (self) => {
            const t = self.progress;
            scrollProgressRef.current = t;
            const eased = t < 0.5
              ? 2 * t * t
              : 1 - Math.pow(-2 * t + 2, 2) / 2;

            const theta = lerp(START_THETA, END_THETA, eased);
            const phi = lerp(START_PHI, END_PHI, eased);
            const radius = lerp(START_RADIUS, END_RADIUS, eased);

            viewer.setAttribute(
              'camera-orbit',
              `${theta}deg ${phi}deg ${radius}m`
            );

            if (t >= SNAP_THRESHOLD) {
              setArrived(true);
            } else {
              setArrived(false);
            }
          },
        });
      }, pin);
    });

    return () => {
      ctx?.revert();
    };
  }, [canLoadModel, loaded]);

  // Show features when arrived at orientation 2, splash when scrolled back
  useEffect(() => {
    if (!canLoadModel || !loaded) return;
    const viewer = viewerRef.current;
    if (!viewer) return;

    if (!arrived) {
      createSplashTextureBlobUrl().then(async (blobUrl) => {
        try {
          const texture = await (viewer as any).createTexture(blobUrl);
          const mat = findScreenMaterial(viewer);
          if (mat) applyTexture(mat, texture);
        } finally {
          URL.revokeObjectURL(blobUrl);
        }
      });
      return;
    }

    // Arrived at front view — show first feature immediately, then cycle
    let idx = 0;
    replaceScreenTexture(viewer, idx);
    const interval = setInterval(() => {
      idx = (idx + 1) % SCREEN_ACTIVITIES.length;
      replaceScreenTexture(viewer, idx);
    }, CYCLE_INTERVAL);
    return () => clearInterval(interval);
  }, [canLoadModel, loaded, arrived]);

  // Cursor-following glow
  useEffect(() => {
    if (!canLoadModel || !loaded) return;
    const pin = pinRef.current;
    const glow = glowRef.current;
    if (!pin || !glow) return;
    let raf = 0;
    let targetX = 0.5;
    let targetY = 0.5;
    let currentX = 0.5;
    let currentY = 0.5;

    const onMove = (e: MouseEvent) => {
      const rect = pin.getBoundingClientRect();
      targetX = (e.clientX - rect.left) / rect.width;
      targetY = (e.clientY - rect.top) / rect.height;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      glow.style.setProperty('--glow-x', `${currentX * 100}%`);
      glow.style.setProperty('--glow-y', `${currentY * 100}%`);
      raf = requestAnimationFrame(animate);
    };

    pin.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(animate);
    return () => {
      pin.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [canLoadModel, loaded]);

  if (!canLoadModel) {
    return (
      <section className="laptop-showcase-reduced" aria-label="MacBook showcase">
        <div className="laptop-showcase-fallback">
          <div className="poster-screen"><span>ARC</span><i /><i /><i /></div>
          <div className="poster-base" />
        </div>
        <div className="showcase-demo-static">
          <ProductScreen />
        </div>
        {reducedMotion && <p className="model-note">Static preview shown to respect reduced-motion settings.</p>}
        {saveData && <p className="model-note">Static preview shown to reduce data use.</p>}
      </section>
    );
  }

  return (
    <div ref={pinRef} className="laptop-showcase-pin">
      <div className="showcase-model-backlight" aria-hidden="true" />
      <div ref={glowRef} className="showcase-cursor-glow" aria-hidden="true" />
      <div ref={stageRef} className="laptop-showcase-stage" />
      <div
        className="laptop-showcase-fallback"
        aria-hidden="true"
        style={{ display: loaded || error ? 'none' : undefined }}
      >
        <div className="poster-screen"><span>ARC</span><i /><i /><i /></div>
        <div className="poster-base" />
      </div>
      <p
        className="model-fallback"
        role="status"
        style={{ display: error ? undefined : 'none' }}
      >{error}</p>
    </div>
  );
}
