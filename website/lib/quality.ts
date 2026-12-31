'use client';
import { useSyncExternalStore } from 'react';

// Dua tingkat efek. 'lite' (bawaan, dan selalu di HP/tablet) hanya memakai gerakan CSS yang ringan;
// 'full' menambah kanvas WebGL di komputer yang kuat, dan turun sendiri ke 'lite' kalau ternyata tersendat.
export type Level = 'lite' | 'full';
const KEY = 'kp-fx', listeners = new Set<() => void>();
let level: Level = 'lite', started = false;

const set = (next: Level) => {
  if (next === level) return;
  level = next;
  document.documentElement.dataset.fx = next;
  listeners.forEach((f) => f());
};
const forget = (fn: () => void) => { try { fn(); } catch { /* penyimpanan diblokir */ } };

export function drop() {   // dipanggil saat patah-patah atau saat kartu grafis menyerah
  forget(() => sessionStorage.setItem(KEY, 'lite'));
  set('lite');
}

function strong() {
  let saved: string | null = null;
  forget(() => { saved = sessionStorage.getItem(KEY); });
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (saved === 'lite' || nav.connection?.saveData) return false;
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if ((nav.hardwareConcurrency || 2) <= 4 || (nav.deviceMemory ?? 8) <= 4) return false;
  // Kartu grafis lemah atau tiruan perangkat lunak ditolak browser lewat pilihan ini.
  const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  return Boolean(gl);
}

// Rata-rata di bawah 40 gambar per detik selama dua jendela berturut-turut: turunkan.
function watch() {
  let last = 0, sum = 0, n = 0, slow = 0;
  const tick = (now: number) => {
    if (level !== 'full') return;
    const dt = now - last; last = now;
    if (dt > 0 && dt < 400) { sum += dt; n++; }   // jeda panjang berarti tab baru dibuka lagi, bukan lambat
    if (sum > 1500) { slow = sum / n > 25 ? slow + 1 : 0; sum = n = 0; if (slow >= 2) return drop(); }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function startEffects() {
  if (started) return;
  started = true;
  try { if (strong()) { set('full'); setTimeout(watch, 1200); } } catch { /* tetap ringan */ }
}

export const useFull = () => useSyncExternalStore((f) => { listeners.add(f); return () => { listeners.delete(f); }; }, () => level === 'full', () => false);
