/**
 * Gulir halus ke sebuah elemen tanpa "patah-patah".
 * Kalau tujuannya jauh (mis. Kontak di paling bawah beranda), halaman tidak menggulir melewati
 * semua animasi berat di tengah. Ia melompat diam-diam ke dekat tujuan, lalu meluncur halus
 * di jarak terakhir saja.
 */
const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function smoothScrollTo(target, { offset = -40 } = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return false;
  const lenis = window.__lenis;
  const y = el.getBoundingClientRect().top + window.scrollY + offset;
  const dist = y - window.scrollY;
  const glide = window.innerHeight * 0.9;
  if (lenis) {
    lenis.start();
    lenis.resize(); // ukur ulang tinggi halaman agar tujuan tidak terpotong batas lama
    if (Math.abs(dist) > glide * 1.5) lenis.scrollTo(y - Math.sign(dist) * glide, { immediate: true, force: true });
    lenis.scrollTo(y, { duration: 1.05, easing: easeOutExpo, force: true });
  } else {
    if (Math.abs(dist) > glide * 1.5) window.scrollTo(0, y - Math.sign(dist) * glide);
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
  return true;
}

/**
 * Tunggu sampai elemen ada dan tinggi halaman sudah stabil (halaman baru selesai dirender),
 * lalu gulir. Setelah meluncur, posisinya dicek sekali lagi dan dirapikan bila bergeser.
 */
export function scrollWhenReady(selector, opts) {
  let tries = 0;
  let lastH = -1;
  let stable = 0;
  const tick = () => {
    const el = document.querySelector(selector);
    const h = document.documentElement.scrollHeight;
    stable = h === lastH ? stable + 1 : 0;
    lastH = h;
    if (el && (stable >= 3 || tries > 90)) {
      smoothScrollTo(el, opts);
      setTimeout(() => {
        const top = el.getBoundingClientRect().top;
        if (Math.abs(top - 40) > 24) smoothScrollTo(el, opts);
      }, 1250);
      return;
    }
    if (++tries < 180) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
