'use client';

import { Suspense, useRef, useEffect, useState, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import FeatureScreenAnimation from '@/components/FeatureScreenAnimation';

const MODEL_PATH = '/models/macbook-pro-m3-16-inch-2024.glb';

const P1 = { theta: Math.PI / 2, phi: 1.257, radius: 3.6 };
const P2 = { theta: 0, phi: 1.30, radius: 2.6 };

const LOOK_TARGET_P1 = new THREE.Vector3(0, -0.2, 0);
const LOOK_TARGET_P2 = new THREE.Vector3(0, -0.25, 0.1);

const SCREEN_APPEAR = 0.65;
const SCREEN_FULL = 0.88;
const LOGO_APPEAR = 0.12;
const LOGO_FULL = 0.28;
const LOGO_FADE_START = 0.52;
const LOGO_GONE = 0.65;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function sphericalToCartesian(theta: number, phi: number, r: number): [number, number, number] {
  return [
    r * Math.sin(phi) * Math.sin(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.cos(theta),
  ];
}

function findScreenMesh(root: THREE.Object3D): THREE.Mesh | null {
  let found: THREE.Mesh | null = null;
  let emissiveFallback: THREE.Mesh | null = null;
  const keywords = ['screen', 'display', 'wallpaper', 'emissive', 'monitor', 'lcd', 'panel'];

  root.traverse((child) => {
    if (found) return;
    if (!(child instanceof THREE.Mesh)) return;
    const meshName = child.name.toLowerCase();
    const mats = Array.isArray(child.material) ? child.material : [child.material];
    for (const mat of mats) {
      const matName = (mat?.name || '').toLowerCase();
      if (keywords.some((k) => matName.includes(k) || meshName.includes(k))) {
        found = child;
        return;
      }
      if (!emissiveFallback && mat instanceof THREE.MeshStandardMaterial && mat.emissiveMap) {
        emissiveFallback = child;
      }
    }
  });

  return found || emissiveFallback;
}

interface SceneProps {
  progressRef: React.RefObject<number>;
  overlayRef: React.RefObject<HTMLDivElement | null>;
  logoRef: React.RefObject<HTMLDivElement | null>;
  glowRef: React.RefObject<HTMLDivElement | null>;
}

function MacBookScene({ progressRef, overlayRef, logoRef, glowRef }: SceneProps) {
  const { scene } = useGLTF(MODEL_PATH);
  const { camera, size } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const screenMeshRef = useRef<THREE.Mesh | null>(null);
  const screenVertsRef = useRef<THREE.Vector3[]>([]);
  const screenLightRef = useRef<THREE.PointLight>(null);
  const tempVec = useMemo(() => new THREE.Vector3(), []);
  const lookTarget = useMemo(() => new THREE.Vector3(), []);

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    return clone;
  }, [scene]);

  useEffect(() => {
    const mesh = findScreenMesh(clonedScene);
    if (!mesh) return;
    screenMeshRef.current = mesh;

    const posAttr = mesh.geometry.getAttribute('position');
    const verts: THREE.Vector3[] = [];
    for (let i = 0; i < posAttr.count; i++) {
      verts.push(new THREE.Vector3(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i)));
    }
    screenVertsRef.current = verts;
  }, [clonedScene]);

  useFrame(() => {
    const t = progressRef.current ?? 0;
    const eased = easeInOutCubic(t);

    const theta = lerp(P1.theta, P2.theta, eased);
    const phi = lerp(P1.phi, P2.phi, eased);
    const radius = lerp(P1.radius, P2.radius, eased);

    const [cx, cy, cz] = sphericalToCartesian(theta, phi, radius);
    camera.position.set(cx, cy, cz);
    lookTarget.lerpVectors(LOOK_TARGET_P1, LOOK_TARGET_P2, eased);
    camera.lookAt(lookTarget);
    camera.updateMatrixWorld();

    // Screen light: bright at P1, dims toward P2
    if (screenLightRef.current) {
      screenLightRef.current.intensity = Math.max(0, 1 - t * 1.8) * 3;
    }

    // Project screen mesh to viewport
    let sLeft = 0, sTop = 0, sW = 0, sH = 0, sCX = 0, sCY = 0;
    const mesh = screenMeshRef.current;

    if (mesh && screenVertsRef.current.length > 0) {
      mesh.updateWorldMatrix(true, false);
      const wm = mesh.matrixWorld;
      let lx = Infinity, ly = Infinity, hx = -Infinity, hy = -Infinity;
      for (const v of screenVertsRef.current) {
        tempVec.copy(v).applyMatrix4(wm).project(camera);
        const sx = (tempVec.x + 1) * 0.5 * size.width;
        const sy = (-tempVec.y + 1) * 0.5 * size.height;
        if (sx < lx) lx = sx;
        if (sy < ly) ly = sy;
        if (sx > hx) hx = sx;
        if (sy > hy) hy = sy;
      }
      sW = hx - lx;
      sH = hy - ly;
      sLeft = lx;
      sTop = ly;
    } else {
      sW = size.width * 0.82;
      sH = size.height * 0.64;
      sLeft = (size.width - sW) / 2;
      sTop = size.height * 0.03;
    }

    sCX = sLeft + sW / 2;
    sCY = sTop + sH / 2;

    // --- Divine glow ---
    const glow = glowRef.current;
    if (glow) {
      const glowStrength = Math.max(0, 1 - t * 1.6);
      const glowR = Math.max(sW, sH) * (1.5 + t * 0.5);
      if (glowStrength > 0.001) {
        glow.style.opacity = '1';
        glow.style.background = [
          `radial-gradient(${glowR}px ${glowR * 0.7}px at ${sCX}px ${sCY}px,`,
          `rgba(90,185,252,${0.25 * glowStrength}),`,
          `rgba(90,185,252,${0.08 * glowStrength}) 40%,`,
          `transparent 70%)`,
        ].join(' ');
      } else {
        glow.style.opacity = '0';
      }
    }

    // --- ARC logo flash ---
    const logo = logoRef.current;
    if (logo) {
      let logoOpacity = 0;
      if (t >= LOGO_APPEAR && t < LOGO_FULL) {
        logoOpacity = (t - LOGO_APPEAR) / (LOGO_FULL - LOGO_APPEAR);
      } else if (t >= LOGO_FULL && t < LOGO_FADE_START) {
        logoOpacity = 1;
      } else if (t >= LOGO_FADE_START && t < LOGO_GONE) {
        logoOpacity = 1 - (t - LOGO_FADE_START) / (LOGO_GONE - LOGO_FADE_START);
      }

      if (logoOpacity <= 0.001) {
        logo.style.opacity = '0';
      } else {
        logo.style.left = `${sLeft}px`;
        logo.style.top = `${sTop}px`;
        logo.style.width = `${sW}px`;
        logo.style.height = `${sH}px`;
        logo.style.opacity = `${logoOpacity}`;
      }
    }

    // --- Feature overlay ---
    const overlay = overlayRef.current;
    if (overlay) {
      const featureOpacity = t < SCREEN_APPEAR ? 0 : t > SCREEN_FULL ? 1 : (t - SCREEN_APPEAR) / (SCREEN_FULL - SCREEN_APPEAR);
      if (featureOpacity <= 0.001) {
        overlay.style.opacity = '0';
      } else {
        overlay.style.left = `${sLeft}px`;
        overlay.style.top = `${sTop}px`;
        overlay.style.width = `${sW}px`;
        overlay.style.height = `${sH}px`;
        overlay.style.opacity = `${featureOpacity}`;
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={0.7}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <spotLight position={[-3, 6, -3]} intensity={0.4} angle={0.5} penumbra={1} />

      {/* Screen divine glow light */}
      <pointLight
        ref={screenLightRef}
        position={[0, 0.1, 0.4]}
        color="#5ab9fc"
        intensity={3}
        distance={5}
        decay={2}
      />

      <group ref={groupRef} scale={0.032} position={[0, -0.6, 0]}>
        <primitive object={clonedScene} />
      </group>

      <ContactShadows
        position={[0, -0.62, 0]}
        opacity={0.35}
        scale={8}
        blur={2.5}
        far={3}
        color="#0a0d14"
      />
      <Environment preset="studio" />
    </>
  );
}


function FallbackView() {
  return (
    <section
      className="section"
      id="macbook-showcase"
      style={{ '--h': 1 } as React.CSSProperties}
    >
      <div className="wrap">
        <h2>See ARC on your MacBook</h2>
        <p className="t-lead" style={{ color: 'var(--p-muted)', marginTop: 'var(--s-3)', maxWidth: 480 }}>
          ARC lives in the notch of every MacBook Pro and MacBook Air with Apple silicon.
        </p>
        <div
          style={{
            marginTop: 'var(--head-gap)',
            borderRadius: 'var(--r-lg)',
            background: 'var(--p-surface)',
            border: '1px solid rgba(233,237,243,0.08)',
            padding: '48px 32px',
            textAlign: 'center',
            color: 'var(--p-muted)',
            fontSize: 14,
          }}
        >
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ opacity: 0.5, margin: '0 auto 12px', display: 'block' }}>
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <path d="M8 21h8M12 17v4" />
          </svg>
          <p>3D showcase available on wider screens with motion enabled.</p>
          <p style={{ fontSize: 12, marginTop: 8, opacity: 0.6 }}>
            MacBook Pro model by jackbaeten · CC BY 4.0
          </p>
        </div>
      </div>
    </section>
  );
}

function LoadingFallback() {
  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#0a0d14',
    }}>
      <div style={{
        width: '50%',
        maxWidth: 480,
        aspectRatio: '16/10',
        borderRadius: 16,
        background: '#131824',
        border: '1px solid rgba(233,237,243,0.08)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
      }}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(233,237,243,0.3)" strokeWidth="1.5">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </svg>
        <span style={{ color: '#8891a1', fontSize: 14 }}>Loading 3D model…</span>
      </div>
    </div>
  );
}

export default function ScrollMacBook() {
  const pinRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [canRender, setCanRender] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 768px)');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const dataSaver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (mql.matches && !prefersReduced.matches && !dataSaver) {
      setCanRender(true);
    }
    const handler = () => setCanRender(mql.matches && !prefersReduced.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (!canRender) return;
    const pin = pinRef.current;
    if (!pin) return;
    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    (async () => {
      const gsapModule = await import('gsap');
      if (cancelled) return;
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (cancelled) return;
      gsapModule.gsap.registerPlugin(ScrollTrigger);

      ctx = gsapModule.gsap.context(() => {
        ScrollTrigger.create({
          trigger: pin,
          start: 'top top',
          end: '+=250%',
          pin: true,
          pinSpacing: true,
          scrub: 0.5,
          anticipatePin: 1,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            if (hintRef.current) {
              hintRef.current.style.opacity = `${Math.max(0, 1 - self.progress * 4)}`;
            }
          },
        });
      }, pin);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [canRender]);

  if (!canRender || reducedMotion) {
    return <FallbackView />;
  }

  return (
    <div ref={pinRef} id="macbook-showcase">
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100vh',
          overflow: 'hidden',
          background: '#0a0d14',
        }}
      >
      {/* Divine glow layer */}
      <div
        ref={glowRef}
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0,
          pointerEvents: 'none',
          zIndex: 1,
          mixBlendMode: 'screen',
        }}
        aria-hidden="true"
      />

      <Suspense fallback={<LoadingFallback />}>
        <Canvas
          shadows
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
          camera={{ fov: 35, near: 0.1, far: 100 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: '#0a0d14',
          }}
        >
          <MacBookScene
            progressRef={progressRef}
            overlayRef={overlayRef}
            logoRef={logoRef}
            glowRef={glowRef}
          />
        </Canvas>
      </Suspense>

      {/* ARC logo flash screen */}
      <div
        ref={logoRef}
        style={{
          position: 'absolute',
          opacity: 0,
          pointerEvents: 'none',
          willChange: 'left, top, width, height, opacity',
          overflow: 'hidden',
          borderRadius: '2px',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'radial-gradient(ellipse at center, #0e1118 0%, #080a0f 100%)',
        }}
        aria-hidden="true"
      >
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '5%',
        }}>
          <div className="arc-logo-glow" style={{
            width: '18%',
            aspectRatio: '1',
            minWidth: 44,
            borderRadius: '22%',
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 60px 20px rgba(90,185,252,0.4), 0 0 120px 60px rgba(90,185,252,0.15)',
          }}>
            <span style={{
              fontSize: 'min(5vw, 48px)',
              fontWeight: 800,
              color: '#0a0d14',
              fontFamily: '-apple-system, "SF Pro Display", system-ui, sans-serif',
              lineHeight: 1,
            }}>A</span>
          </div>
          <span style={{
            fontSize: 'min(2vw, 18px)',
            fontWeight: 600,
            color: 'rgba(255,255,255,0.7)',
            letterSpacing: '0.15em',
            fontFamily: '-apple-system, "SF Pro Display", system-ui, sans-serif',
          }}>ARC</span>
        </div>
      </div>

      {/* Feature animation overlay */}
      <div
        ref={overlayRef}
        style={{
          position: 'absolute',
          opacity: 0,
          pointerEvents: 'none',
          willChange: 'left, top, width, height, opacity',
          overflow: 'hidden',
          borderRadius: '2px',
          zIndex: 2,
        }}
        aria-hidden="true"
      >
        <FeatureScreenAnimation progressRef={progressRef} />
      </div>

      <div
        ref={hintRef}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pointerEvents: 'none',
          zIndex: 3,
          transition: 'opacity 0.4s ease',
        }}
      >
        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', margin: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ opacity: 0.6, animation: 'scrollHint 2s ease-in-out infinite' }}>
            <path d="M6 2v8M3 7l3 3 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Scroll to explore
        </p>
        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', margin: 0 }}>
          MacBook Pro model by jackbaeten · CC BY 4.0
        </p>
      </div>

      <style>{`
        @keyframes scrollHint {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(3px); }
        }
        .arc-logo-glow {
          animation: logoPulse 2.5s ease-in-out infinite;
        }
        @keyframes logoPulse {
          0%, 100% {
            box-shadow: 0 0 60px 20px rgba(90,185,252,0.4), 0 0 120px 60px rgba(90,185,252,0.15);
          }
          50% {
            box-shadow: 0 0 80px 30px rgba(90,185,252,0.55), 0 0 160px 80px rgba(90,185,252,0.2);
          }
        }
      `}</style>
      </div>
    </div>
  );
}

useGLTF.preload(MODEL_PATH);
