'use client';

import { Suspense, useRef, useEffect, useState, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  useGLTF,
  Environment,
  ContactShadows,
  OrbitControls,
} from '@react-three/drei';
import * as THREE from 'three';

const MODEL_PATH = '/models/macbook-pro-m3-16-inch-2024.glb';

function MacBookModel() {
  const { scene } = useGLTF(MODEL_PATH);
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (!groupRef.current) return;

    groupRef.current.clear();
    const clone = scene.clone(true);

    clone.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    groupRef.current.add(clone);

    return () => {
      clone.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry?.dispose();
          const mats = Array.isArray(child.material) ? child.material : [child.material];
          mats.forEach((m) => m?.dispose());
        }
      });
    };
  }, [scene]);

  return <group ref={groupRef} scale={0.032} position={[0, -0.6, 0]} rotation={[0.1, -0.4, 0]} />;
}

function Scene() {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(2.5, 1.8, 3);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={0.8}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <spotLight position={[-3, 6, -3]} intensity={0.5} angle={0.5} penumbra={1} />
      <pointLight position={[0, 2, 0]} intensity={0.3} color="#5ab9fc" />

      <MacBookModel />

      <ContactShadows
        position={[0, -0.62, 0]}
        opacity={0.4}
        scale={8}
        blur={2.5}
        far={3}
        color="#0a0d14"
      />

      <Environment preset="studio" />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.2}
        minAzimuthAngle={-Math.PI / 3}
        maxAzimuthAngle={Math.PI / 3}
        dampingFactor={0.05}
        enableDamping
      />
    </>
  );
}

function FallbackImage() {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0a0d14',
      }}
    >
      <div
        style={{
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
        }}
      >
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(233,237,243,0.3)" strokeWidth="1.5">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </svg>
        <span style={{ color: '#8891a1', fontSize: 14 }}>Loading 3D model…</span>
      </div>
    </div>
  );
}

export default function MacBookShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 768px)');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const dataSaver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

    if (mql.matches && !prefersReducedMotion.matches && !dataSaver) {
      setShouldRender(true);
    }

    const handler = () => {
      setShouldRender(mql.matches && !prefersReducedMotion.matches);
    };
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  if (!shouldRender) {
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

  return (
    <section
      ref={containerRef}
      className="section"
      id="macbook-showcase"
      style={{ '--h': 2, position: 'relative' } as React.CSSProperties}
    >
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ marginBottom: 'var(--head-gap)' }}>
          <h2>See ARC on your MacBook</h2>
          <p className="t-lead" style={{ color: 'var(--p-muted)', marginTop: 'var(--s-3)', maxWidth: 480 }}>
            ARC lives in the notch of every MacBook Pro and MacBook Air with Apple silicon. Drag to rotate.
          </p>
        </div>
        <div
          style={{
            flex: 1,
            minHeight: 500,
            position: 'relative',
            borderRadius: 'var(--r-lg)',
            overflow: 'hidden',
            background: '#0a0d14',
          }}
        >
          <Suspense fallback={<FallbackImage />}>
            <Canvas
              shadows
              dpr={[1, 1.5]}
              gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
              camera={{ fov: 35, near: 0.1, far: 100 }}
              style={{ background: '#0a0d14' }}
            >
              <Scene />
            </Canvas>
          </Suspense>
        </div>
        <p style={{ fontSize: 12, marginTop: 12, color: 'var(--p-muted)', opacity: 0.6, textAlign: 'center' }}>
          MacBook Pro 16-inch model by jackbaeten · CC BY 4.0 · Drag to interact
        </p>
      </div>
    </section>
  );
}

useGLTF.preload(MODEL_PATH);
