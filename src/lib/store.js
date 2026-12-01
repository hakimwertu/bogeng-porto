// ─────────────────────────────────────────────────────────────
//  Lapisan data (versi publik, tanpa halaman admin).
//
//  Proyek, album, dan foto diambil langsung dari src/data/seed.json yang ikut
//  ter-deploy. Tidak ada request ke database saat halaman dibuka, jadi web
//  langsung tampil, termasuk setelah di-publish ke Vercel.
//
//  Tidak ada database sama sekali: semua gambar ada di public/ dan ikut ter-deploy.
// ─────────────────────────────────────────────────────────────
import { useMemo } from 'react';
import seed from '../data/seed.json';

export const mode = 'static';
export const KINDS = ['projects', 'albums', 'photos'];

function sortItems(kind, arr) {
  return [...arr].sort((a, b) => {
    const sa = a.sort ?? 999;
    const sb = b.sort ?? 999;
    if (kind === 'photos') return sa - sb || String(a.date || '').localeCompare(String(b.date || ''));
    if (sa !== sb) return sa - sb;
    return String(b.date || '').localeCompare(String(a.date || ''));
  });
}

const cache = {};
export function getAll(kind) {
  if (!cache[kind]) cache[kind] = sortItems(kind, seed[kind] || []);
  return cache[kind];
}

export function useCollection(kind) {
  const items = useMemo(() => getAll(kind), [kind]);
  return { items, loading: false, reload: () => {} };
}

// ── URL gambar (semua aset sudah ada di public/) ────────────────
export async function resolveUrl(url) {
  return url || '';
}

export async function getBlob(url) {
  if (!url) return null;
  const r = await fetch(url);
  if (!r.ok) throw new Error(`Gagal mengambil ${url} (${r.status})`);
  return r.blob();
}

export function useUrl(url) {
  return url || '';
}
