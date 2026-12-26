/* memuat layar hidup saat hampir terlihat, dan menyambungkan tombol di halaman dengan layarnya */
document.querySelectorAll('.lv').forEach((lv) => {
  const sc = lv.querySelector('.lv-sc'), tabs = [...lv.querySelectorAll('.lv-tabs button')], cap = lv.querySelector('.lv-cap'), pakai = [...lv.querySelectorAll('[data-tema]')];
  const src = lv.dataset.src; let f = null, tema = lv.dataset.awalTema || '', kini = lv.dataset.awal;
  const kunci = (k) => (tema ? tema + '-' : '') + k;
  const tandai = (k) => { tabs.forEach((b) => { const on = b.dataset.k === k; b.setAttribute('aria-pressed', on); if (on) { cap.textContent = b.dataset.c; const w = b.parentElement; if (w.scrollWidth > w.clientWidth) w.scrollTo({ left: b.offsetLeft - w.offsetLeft - 20, behavior: 'smooth' }); } }); };
  const pasang = () => { if (f) return; f = document.createElement('iframe'); f.title = lv.dataset.judul; f.src = src + 'index.html#' + kunci(kini); f.onload = () => f.classList.add('siap'); sc.append(f); };
  const buka = (k) => { kini = k; tandai(k); f ? f.contentWindow.postMessage({ buka: kunci(k), ulang: 1 }, location.origin) : pasang(); };
  tabs.forEach((b) => b.addEventListener('click', () => buka(b.dataset.k)));
  pakai.forEach((b) => b.addEventListener('click', () => { tema = b.dataset.tema; pakai.forEach((x) => x.setAttribute('aria-pressed', x === b)); buka(kini); }));
  const u = lv.querySelector('[data-ulang]'); if (u) u.addEventListener('click', () => buka(kini));
  addEventListener('message', (e) => { if (!f || e.origin !== location.origin || e.source !== f.contentWindow || !e.data || !e.data.layar) return; const k = tema ? e.data.layar.replace(/^[^-]+-/, '') : e.data.layar; kini = k; if (tabs.some((b) => b.dataset.k === k)) tandai(k); });
  tandai(kini);
  new IntersectionObserver((es, o) => { if (es.some((x) => x.isIntersecting)) { o.disconnect(); pasang(); } }, { rootMargin: '300px' }).observe(lv);
});
