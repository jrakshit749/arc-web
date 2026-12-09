'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { ModelViewerElement } from '@google/model-viewer';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const modelPath = '/models/macbook-pro-m3-16-inch-2024.glb';
const modelUrl = 'https://sketchfab.com/3d-models/macbook-pro-m3-16-inch-2024-8e34fc2b303144f78490007d91ff57c4';

function subscribeToWideScreen(onChange: () => void) {
  const query = window.matchMedia('(min-width: 761px)');
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function isWideScreen() {
  return window.matchMedia('(min-width: 761px)').matches;
}

function isWideScreenOnServer() {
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

function isSaveDataEnabledOnServer() {
  return false;
}

export function MacBookModel() {
  const stageRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<ModelViewerElement | null>(null);
  const [viewerLoaded, setViewerLoaded] = useState(false);
  const [modelError, setModelError] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  const wideScreen = useSyncExternalStore(subscribeToWideScreen, isWideScreen, isWideScreenOnServer);
  const saveData = useSyncExternalStore(subscribeToSaveData, isSaveDataEnabled, isSaveDataEnabledOnServer);
  const canLoadModel = wideScreen && !reducedMotion && !saveData;

  useEffect(() => {
    if (!canLoadModel) return;
    const stage = stageRef.current;
    if (!stage) return;
    let active = true;

    const loadViewer = () => {
      import('@google/model-viewer').then(() => {
        if (!active || !stageRef.current) return;

        const viewer = document.createElement('model-viewer');
        viewer.className = 'model-viewer';
        viewer.setAttribute('src', modelPath);
        viewer.setAttribute('alt', 'Interactive 3D MacBook Pro M3 16-inch model');
        viewer.setAttribute('camera-controls', '');
        viewer.setAttribute('camera-orbit', '12deg 72deg 90m');
        viewer.setAttribute('loading', 'lazy');
        viewer.setAttribute('reveal', 'auto');
        viewer.setAttribute('interaction-prompt', 'none');
        viewer.setAttribute('shadow-intensity', '1');
        viewer.setAttribute('environment-image', 'neutral');
        viewer.setAttribute('exposure', '1');

        const handleLoad = () => {
          if (!active) return;
          viewer.classList.add('is-ready');
          setViewerLoaded(true);
          setModelError(null);
        };
        const handleError = (event: Event) => {
          if (!active) return;
          console.error('The local MacBook model failed to load.', event);
          viewer.hidden = true;
          setViewerLoaded(false);
          setModelError('The 3D model could not load. Showing a static preview instead.');
        };

        viewer.addEventListener('load', handleLoad);
        viewer.addEventListener('error', handleError);
        viewerRef.current = viewer;
        stage.append(viewer);
      }).catch((error: unknown) => {
        console.error('The 3D model viewer could not be initialized.', error);
        if (active) setModelError('The 3D viewer could not initialize. Showing a static preview instead.');
      });
    };

    let observer: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry?.isIntersecting) {
          observer?.disconnect();
          loadViewer();
        }
      }, { rootMargin: '320px' });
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

  return (
    <>
      <div className="device-stage" ref={stageRef} role="group" aria-label="Interactive MacBook model">
        {(!canLoadModel || !viewerLoaded || modelError) && (
          <div className="laptop-poster" aria-hidden="true">
            <div className="poster-screen"><span>ARC</span><i /><i /><i /></div>
            <div className="poster-base" />
          </div>
        )}
      </div>
      {modelError && <p className="model-fallback" role="status">{modelError}</p>}
      {reducedMotion && <p className="model-note">Static preview shown to respect reduced-motion settings.</p>}
      {saveData && <p className="model-note">Static preview shown to reduce data use.</p>}
      <p className="model-credit">
        “macbook pro M3 16 inch 2024” by <a href="https://sketchfab.com/jackbaeten" target="_blank" rel="noopener noreferrer">jackbaeten</a> on{' '}
        <a href={modelUrl} target="_blank" rel="noopener noreferrer">Sketchfab</a> ·{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>
      </p>
    </>
  );
}
