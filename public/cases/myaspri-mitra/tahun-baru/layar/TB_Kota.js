daftar("TB_Kota","\nbody{margin:0}\n","<div ref=\"{{pasang}}\" aria-hidden=\"true\" style=\"position: relative; width: 360px; height: {{tinggi}}px; background: {{latar}}; pointer-events: none\"><span data-k=\"jauh\" style=\"position: absolute; left: 0; bottom: 6px; width: 360px; height: 0; opacity: .62\"><span data-k=\"lajur\" style=\"position: absolute; left: 0; bottom: 0; height: 100%; will-change: transform\"><img src=\"aset/f43b04ffc5.webp\" alt=\"\" style=\"position: absolute; left: 0; top: 0; height: 100%; max-width: none; display: block\"><\/span><\/span><span data-k=\"dekat\" style=\"position: absolute; left: 0; bottom: 5px; width: 360px; height: 0\"><span data-k=\"lajur\" style=\"position: absolute; left: 0; bottom: 0; height: 100%; will-change: transform\"><img src=\"aset/2999a1d8ba.webp\" alt=\"\" style=\"position: absolute; left: 0; top: 0; height: 100%; max-width: none; display: block\"><\/span><\/span><span style=\"position: absolute; left: 0; bottom: -26px; width: 360px; height: 32px; background: #1E1838; box-shadow: inset 0 1.2px 0 #F3D9B4; overflow: hidden\"><span data-k=\"marka\" style=\"position: absolute; left: -40px; top: 3.4px; width: 440px; height: 1.2px; background: repeating-linear-gradient(90deg, #F2B33D 0 9px, transparent 9px 20px)\"><\/span><\/span><\/div>",(DCLogic)=>{
class Component extends DCLogic {
renderVals() {
return { latar: this.props.latar ?? 'linear-gradient(172deg,#1A1238 0%,#4A1540 52%,#8E2B36 100%)', tinggi: Number(this.props.tinggi ?? 150), pasang: (el) => { if (el) this.akar = el; } };
}
componentDidMount() { this.mulai(); }
componentWillUnmount() { (this.lepas || []).forEach((f) => f()); }
mulai() {
const akar = this.akar, lepas = (this.lepas = []); if (!akar) return;
const cari = (n) => akar.querySelector('[data-k="' + n + '"]');
const diam = matchMedia('(prefers-reduced-motion: reduce)').matches, besar = this.props.gaya === 'splash';
const langit = akar.closest('.tb-langit'), hero = langit && langit.parentElement.matches('.hero') ? langit.parentElement : null, bingkai = akar.closest('.tb-kota');
let gerak = [], lalu = 0;
/* tinggi kota mengikuti ruang kosong di bawah teks header, supaya teks tetap terbaca */
const ruang = () => {
if (besar) return 104;
if (!hero) return langit ? 30 : 84;
if (!hero.offsetHeight) return 34;
let bawah = 0; [...hero.children].forEach((a) => { if (a !== langit && getComputedStyle(a).position !== 'absolute') bawah = Math.max(bawah, a.offsetTop + a.offsetHeight); });
const tanah = hero.offsetHeight - (parseFloat(bingkai && bingkai.style.bottom) || 0);
let sela = tanah - bawah;
/* header yang terlalu padat diberi ruang sedikit di bawah supaya kota tidak menumpuk teks */
if (sela < 30 && !hero.dataset.lega) { hero.dataset.lega = '1'; hero.style.paddingBottom = parseFloat(getComputedStyle(hero).paddingBottom) + Math.min(16, 30 - sela) + 'px'; sela = Math.min(30, sela + 16); }
return Math.max(26, Math.min(62, sela + 2));
};
const susun = () => {
const T = Math.round(ruang()); if (T === lalu) return; lalu = T;
gerak.forEach((g) => g.cancel()); gerak = [];
/* nama, rasio lebar gambar, jarak ulang, tinggi, piksel per detik, posisi awal */
[['jauh', 1500 / 232, 1498 / 1500, T * 1.08, 5, 0.42], ['dekat', 1533 / 303, 1497 / 1533, T * 0.86, 13, 0.1]].forEach(([n, rasio, ulang, t, laju, awal]) => {
const kotak = cari(n), lajur = kotak.querySelector('[data-k="lajur"]'), asli = lajur.querySelector('img'), lebar = t * rasio, p = lebar * ulang;
kotak.style.height = t + 'px'; asli.style.width = lebar + 'px';
while (lajur.children.length > 1) lajur.lastChild.remove();
for (let i = 1; i * p < 360 + p; i++) { const s = asli.cloneNode(false); s.style.left = i * p + 'px'; lajur.appendChild(s); }
const a = -p * awal; lajur.style.transform = 'translateX(' + a + 'px)';
if (!diam) gerak.push(lajur.animate([{ transform: 'translateX(0px)' }, { transform: 'translateX(' + -p + 'px)' }], { duration: (p / laju) * 1000, delay: -awal * (p / laju) * 1000, iterations: Infinity }));
});
if (!diam) gerak.push(cari('marka').animate([{ transform: 'translateX(20px)' }, { transform: 'translateX(0px)' }], { duration: 1350, iterations: Infinity }));
};
susun();
const lihat = new IntersectionObserver((d) => { const ya = d[d.length - 1].isIntersecting; gerak.forEach((g) => (ya ? g.play() : g.pause())); }); lihat.observe(akar);
const ukur = new ResizeObserver(susun); if (hero) ukur.observe(hero);
lepas.push(() => { lihat.disconnect(); ukur.disconnect(); gerak.forEach((g) => g.cancel()); });
}
}
return Component;});
