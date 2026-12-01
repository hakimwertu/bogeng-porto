import { useMemo } from 'react';

/**
 * Transisi halaman (referensi #3): tirai garis arsir vertikal yang menarik diri bergantian.
 * Dibuat 100% dengan CSS keyframes (tanpa animasi "exit"), jadi tirai PASTI hilang sendiri
 * walau tombol back ditekan cepat / tab sedang di belakang.
 */
const BARS = 26;
export default function PageWrap({ children, className = '' }) {
  const bars = useMemo(
    () => Array.from({ length: BARS }, (_, i) => ({ d: (Math.random() * 0.22).toFixed(3), red: i % 5 === 2 || Math.random() < 0.12 })),
    [],
  );
  return (
    <>
      <div className="hatch" aria-hidden="true">
        {bars.map((b, i) => (
          <i key={i} className={`${b.red ? 'is-red' : ''} ${i % 2 ? 'from-top' : 'from-bottom'}`} style={{ animationDelay: `${b.d}s` }} />
        ))}
      </div>
      <main className={`page page-in ${className}`}>{children}</main>
    </>
  );
}
