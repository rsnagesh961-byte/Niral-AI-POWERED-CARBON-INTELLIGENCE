import { useState, useEffect } from 'react';

import wbSoilPrepUrl from '../assets/images/wb_soil_prep_1790764202435.jpg';
import wbAcidDigestionUrl from '../assets/images/wb_acid_digestion_1790764172895.jpg';
import wbColorSequenceUrl from '../assets/images/wb_color_sequence_1790764187341.jpg';
import wbTitrationBuretteUrl from '../assets/images/wb_titration_burette_1790764153182.jpg';
import soilLabIsometricUrl from '../assets/images/soil_lab_isometric_1790763693954.jpg';
import soilLabPhotorealUrl from '../assets/images/soil_lab_photoreal_1790763715142.jpg';

export const CRITICAL_IMAGE_URLS = [
  wbTitrationBuretteUrl,
  wbSoilPrepUrl,
  wbAcidDigestionUrl,
  wbColorSequenceUrl,
  soilLabIsometricUrl,
  soilLabPhotorealUrl,
  '/images/subsoil_3d_render.jpg',
];

export const CRITICAL_VIDEO_URLS = [
  '/videos/subsoil_3d_tour.mp4',
];

// Permanent in-memory cache of Blob ObjectURLs and decoded Image elements
const blobUrlCache = new Map<string, string>();
const decodedImageHolders: HTMLImageElement[] = [];
const listeners = new Set<() => void>();
let preloadStarted = false;

function notifyListeners() {
  listeners.forEach((cb) => {
    try {
      cb();
    } catch {}
  });
}

async function preloadImage(url: string): Promise<void> {
  if (blobUrlCache.has(url)) return;

  try {
    const res = await fetch(url, { cache: 'force-cache' });
    if (res.ok) {
      const blob = await res.blob();
      const objUrl = URL.createObjectURL(blob);
      blobUrlCache.set(url, objUrl);

      // Force eager bitmap decode and retain reference in RAM
      const img = new Image();
      img.decoding = 'sync';
      img.src = objUrl;
      decodedImageHolders.push(img);
      if (typeof img.decode === 'function') {
        await img.decode().catch(() => {});
      }
      notifyListeners();
      return;
    }
  } catch {}

  // Fallback decode with original URL
  try {
    const img = new Image();
    img.decoding = 'sync';
    img.src = url;
    decodedImageHolders.push(img);
    if (typeof img.decode === 'function') {
      await img.decode().catch(() => {});
    }
  } catch {}
}

async function preloadVideo(url: string): Promise<void> {
  if (blobUrlCache.has(url)) return;

  try {
    const res = await fetch(url, { cache: 'force-cache' });
    if (res.ok) {
      const blob = await res.blob();
      const objUrl = URL.createObjectURL(blob);
      blobUrlCache.set(url, objUrl);
      notifyListeners();
    }
  } catch {}
}

export function startEagerMediaPreload(): void {
  if (preloadStarted || typeof window === 'undefined') return;
  preloadStarted = true;

  // Launch all image + video preloads immediately in parallel
  CRITICAL_IMAGE_URLS.forEach((url) => {
    void preloadImage(url);
  });
  CRITICAL_VIDEO_URLS.forEach((url) => {
    void preloadVideo(url);
  });
}

export function getInstantMediaUrl(originalUrl: string): string {
  return blobUrlCache.get(originalUrl) || originalUrl;
}

export function useInstantMediaUrl(originalUrl: string): string {
  const [resolvedUrl, setResolvedUrl] = useState<string>(() => getInstantMediaUrl(originalUrl));

  useEffect(() => {
    startEagerMediaPreload();
    const cached = blobUrlCache.get(originalUrl);
    if (cached && cached !== resolvedUrl) {
      setResolvedUrl(cached);
    }

    const onUpdate = () => {
      const updated = blobUrlCache.get(originalUrl);
      if (updated) {
        setResolvedUrl((prev) => (prev === updated ? prev : updated));
      }
    };

    listeners.add(onUpdate);
    return () => {
      listeners.delete(onUpdate);
    };
  }, [originalUrl]);

  return resolvedUrl;
}

// Start preloading immediately as soon as this module is imported
startEagerMediaPreload();
