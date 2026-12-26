daftar("TB_Kurir","\nbody{margin:0}\n","<div ref=\"{{pasang}}\" aria-hidden=\"true\" style=\"position: relative; width: 360px; height: {{tinggi}}px; background: {{latar}}; pointer-events: none\"><span ref=\"{{pasangAsap}}\" style=\"position: absolute; left: 0; bottom: {{alas}}px; width: 0; height: 0\"><\/span><span ref=\"{{pasangKurir}}\" style=\"position: absolute; left: 0; bottom: {{alas}}px; width: 0; height: 0; opacity: 0; will-change: transform\"><span data-k=\"bayang\" style=\"position: absolute; left: -190px; top: -14px; width: 380px; height: 26px; border-radius: 50%; background: radial-gradient(closest-side, rgba(10,0,4,.55), rgba(10,0,4,0))\"><\/span><span data-k=\"putar\" style=\"position: absolute; left: 0; top: 0; width: 0; height: 0\"><span data-k=\"jalan\" style=\"position: absolute; left: 0; top: 0\"><svg width=\"420\" height=\"190\" viewBox=\"0 0 420 190\" style=\"position: absolute; left: 106px; top: -306px; display: block\"><defs><linearGradient id=\"tbLampuKurir\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#FFE9A8\" stop-opacity=\".6\"><\/stop><stop offset=\"1\" stop-color=\"#FFD66B\" stop-opacity=\"0\"><\/stop><\/linearGradient><\/defs><path d=\"M0 62L420 10V190L0 96Z\" fill=\"url(#tbLampuKurir)\"><\/path><\/svg><span data-k=\"roda\" style=\"position: absolute; left: -183px; top: -105px; width: 106px; height: 107px\"><img src=\"aset/5919bc1110.webp\" alt=\"\" style=\"position: absolute; left: 0px; top: 0px; width: 106px; height: 107px; max-width: none; display: block\"><\/span><span data-k=\"roda\" style=\"position: absolute; left: 77px; top: -104px; width: 106px; height: 107px\"><img src=\"aset/5919bc1110.webp\" alt=\"\" style=\"position: absolute; left: 0px; top: 0px; width: 106px; height: 107px; max-width: none; display: block\"><\/span><img src=\"aset/0602cf6163.webp\" alt=\"\" style=\"position: absolute; left: -201px; top: -442px; width: 390px; height: 448px; max-width: none; display: block\"><\/span><span data-k=\"lompat\" style=\"position: absolute; left: 0; top: 0; opacity: 0\"><img src=\"aset/266680a2cc.webp\" alt=\"\" style=\"position: absolute; left: -221px; top: -468px; width: 380px; height: 474px; max-width: none; display: block\"><\/span><span data-k=\"drift\" style=\"position: absolute; left: 0; top: 0; opacity: 0\"><img src=\"aset/07fe4d24fe.webp\" alt=\"\" style=\"position: absolute; left: -130px; top: -450px; width: 316px; height: 456px; max-width: none; display: block\"><\/span><span data-k=\"darat\" style=\"position: absolute; left: 0; top: 0; opacity: 0\"><img src=\"aset/aa001b5570.webp\" alt=\"\" style=\"position: absolute; left: -189px; top: -408px; width: 364px; height: 424px; max-width: none; display: block; transform: rotate(-5deg); transform-origin: 189px 408px\"><\/span><\/span><\/span><\/div>",(DCLogic)=>{
class Component extends DCLogic {
renderVals() {
return { latar: this.props.latar ?? 'linear-gradient(168deg,#1F0712,#8F2423)', tinggi: Number(this.props.tinggi ?? 150), alas: Number(this.props.alas ?? 12), pasang: (el) => { if (el) this.akar = el; }, pasangAsap: (el) => { if (el) this.asap = el; }, pasangKurir: (el) => { if (el) this.kurir = el; } };
}
componentDidMount() { this.mulai(); }
componentWillUnmount() { (this.lepas || []).forEach((f) => f()); }
mulai() {
const { akar, asap, kurir } = this, lepas = (this.lepas = []); if (!akar || !kurir) return;
const cari = (n) => kurir.querySelector('[data-k="' + n + '"]');
const putar = cari('putar'), bayang = cari('bayang'), pose = { jalan: cari('jalan'), lompat: cari('lompat'), drift: cari('drift'), darat: cari('darat') }, roda = [...kurir.querySelectorAll('[data-k="roda"]')];
let aksi = '';
const UK = Number(this.props.ukuran ?? 84), K = UK / 436, LEBAR = 360, LAJU = Math.min(104, 74 + UK * 0.62), TINGGI = UK * (UK > 60 ? 0.4 : UK < 40 ? 0.16 : 0.52), JEDA = 5200;
const halus = (u) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
const tampil = (n) => { for (const k in pose) pose[k].style.opacity = k === n ? 1 : 0; };
const taruh = (x, y, r, sx, sy) => { putar.style.transformOrigin = aksi === 'tegak' ? '-130px -52px' : '0 0'; kurir.style.transform = 'translate(' + x.toFixed(2) + 'px,0px) scale(' + K + ')'; putar.style.transform = 'translateY(' + (y / K).toFixed(1) + 'px) rotate(' + r.toFixed(2) + 'deg) scale(' + sx + ',' + sy + ')'; const j = Math.min(1, -y / TINGGI); bayang.style.opacity = 1 - j * 0.6; bayang.style.transform = 'scale(' + (1 - j * 0.35) + ')'; };
if (matchMedia('(prefers-reduced-motion: reduce)').matches) { kurir.style.opacity = 1; tampil('jalan'); taruh(LEBAR * 0.7, 0, 0, 1, 1); return; }
/* atraksi tiap lintasan: letak (bagian dari lebar) dan jenisnya */
const LINTASAN = [[[0.14, 'tegak']], [[0.1, 'drift'], [0.44, 'tegak']], [[0.22, 'lompat'], [0.64, 'drift']]];
let ke = 0, x = 0, t = 0, rodaPutar = 0, sisa = [], jalan = 0, lalu = 0, jam = 0, tampak = false, hembus = 0, naik = false;
const kepul = (px, kuat, py) => {
const s = UK * (0.14 + Math.random() * 0.12) * kuat, el = document.createElement('span');
el.style.cssText = 'position:absolute;left:' + (px - s) + 'px;top:' + (-s * 1.5 - (py || 0)) + 'px;width:' + s * 2 + 'px;height:' + s * 2 + 'px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,238,214,.75),rgba(255,226,190,.28) 60%,rgba(255,226,190,0))';
asap.appendChild(el);
el.animate([{ opacity: 0.85, transform: 'scale(.35)' }, { opacity: 0, transform: 'translate(' + (-UK * (0.2 + Math.random() * 0.3)) + 'px,' + -UK * (0.12 + Math.random() * 0.24) + 'px) scale(1.7)' }], { duration: 620 + Math.random() * 380, easing: 'ease-out' }).onfinish = () => el.remove();
};
const bara = (px) => {
const el = document.createElement('span'); el.style.cssText = 'position:absolute;left:' + px + 'px;top:-3px;width:' + Math.max(1.6, UK * 0.035) + 'px;height:' + Math.max(1.6, UK * 0.035) + 'px;border-radius:50%;background:#FFD66B'; asap.appendChild(el);
const a = UK * (0.4 + Math.random() * 0.6);
el.animate([{ opacity: 1, transform: 'none' }, { opacity: 1, transform: 'translate(' + -a * 0.6 + 'px,' + -a * 0.5 + 'px)', offset: 0.5, easing: 'ease-in' }, { opacity: 0, transform: 'translate(' + -a + 'px,1px)' }], { duration: 420 + Math.random() * 200, easing: 'ease-out' }).onfinish = () => el.remove();
};
const ganti = (a) => {
aksi = a; t = 0; hembus = 0;
if (a === 'lompat') naik = false;
if (a === 'tegak') { kepul(x - UK * 0.36, 1); kepul(x - UK * 0.44, 0.8); }
if (a === 'mendarat') { for (let i = 0; i < 5; i++) kepul(x + UK * (Math.random() * 0.8 - 0.45), 0.9); }
};
const langkah = (w) => {
if (!lalu) lalu = w; const d = Math.min(0.05, (w - lalu) / 1000); lalu = w; t += d;
let v = LAJU, y = 0, r = 0, sx = 1, sy = 1;
if (aksi === 'jalan') {
tampil('jalan'); y = -Math.abs(Math.sin(t * 13)) * UK * 0.012; r = Math.sin(t * 6.5) * 0.7 - 3 * (1 - halus(t / 0.5));
if (sisa.length && x > sisa[0][0] * LEBAR) ganti(sisa.shift()[1]);
} else if (aksi === 'lompat') {
const ancang = 0.16, udara = 0.95;
if (t < ancang) { tampil('darat'); const u = Math.sin((t / ancang) * Math.PI * 0.5); sy = 1 - 0.07 * u; sx = 1 + 0.04 * u; }
else {
if (!naik) { naik = true; kepul(x - UK * 0.4, 1); kepul(x - UK * 0.3, 0.8); }
const p = Math.min(1, (t - ancang) / udara); tampil('lompat'); y = -TINGGI * 4 * p * (1 - p); r = -4 + 25 * halus((p - 0.25) / 0.75); v = LAJU * 1.3;
const reg = Math.sin(p * Math.PI); sy = 1 + 0.03 * reg; if (p >= 1) ganti('mendarat');
}
} else if (aksi === 'tegak') {
/* ban depan diangkat, tetap melaju di atas ban belakang, lalu diturunkan pelan */
const lama = 2.35, angkat = 1 - Math.pow(1 - Math.min(1, t / 0.55), 3), turun = halus((t - lama + 0.5) / 0.5), tahan = angkat * (1 - turun);
tampil('jalan'); v = LAJU * (1 + 0.12 * tahan); r = -47 * tahan - 5 * Math.sin(Math.min(1, t / 0.75) * Math.PI) * (1 - turun) + Math.sin(t * 5.2) * 2.6 * tahan;
hembus += d; if (tahan > 0.85 && hembus > 0.11) { hembus = 0; bara(x - UK * 0.46); if (Math.random() < 0.45) kepul(x - UK * 0.4, 0.5); }
if (t >= lama) ganti('mendarat');
} else if (aksi === 'mendarat') {
tampil('darat'); const u = t / 0.34, m = Math.exp(-4 * u) * Math.cos(u * 9); sy = 1 - 0.13 * m; sx = 1 + 0.08 * m; if (u >= 1) ganti('jalan');
} else if (aksi === 'drift') {
const p = t / 1.55, g = Math.sin(Math.min(1, p) * Math.PI); tampil('drift'); v = LAJU * (1.15 - 0.62 * g);
r = -13 * Math.sin(Math.min(1, p * 1.15) * Math.PI) + 9 * halus((p - 0.72) / 0.28) + Math.sin(t * 34) * 0.9 * g; y = -UK * 0.1 * Math.max(0, Math.sin((p - 0.86) * 7 * Math.PI)) * (p > 0.86 ? 1 : 0); sx = 1 - 0.1 * (1 - halus(p / 0.09)) - 0.1 * halus((p - 0.93) / 0.07);
hembus += d; if (p < 0.88 && hembus > 0.045) { hembus = 0; kepul(x - UK * 0.24, 0.75 + g * 0.55); if (Math.random() < 0.7) bara(x - UK * 0.12); }
if (p >= 1) { kepul(x - UK * 0.3, 1.1); ganti('jalan'); }
}
x += v * d; rodaPutar += (v * d) / (53 * K); roda.forEach((o) => { o.style.transform = 'rotate(' + rodaPutar + 'rad)'; });
taruh(x, y, r, sx, sy);
if (x > LEBAR + UK * 0.6) { berhenti(); jam = setTimeout(berangkat, JEDA); return; }
jalan = tampak ? requestAnimationFrame(langkah) : 0;
};
const berhenti = () => { cancelAnimationFrame(jalan); jalan = 0; aksi = ''; kurir.style.opacity = 0; };
const berangkat = () => {
clearTimeout(jam); jam = 0; if (!tampak) return; if (document.hidden) { jam = setTimeout(berangkat, 1000); return; }
x = -UK * 0.75; lalu = 0; sisa = LINTASAN[ke++ % LINTASAN.length].slice(); ganti('jalan'); kurir.style.opacity = 1; jalan = requestAnimationFrame(langkah);
};
const lihat = new IntersectionObserver((d) => {
tampak = d[d.length - 1].isIntersecting;
if (!tampak) { clearTimeout(jam); jam = 0; cancelAnimationFrame(jalan); jalan = 0; }
else if (aksi && !jalan) { lalu = 0; jalan = requestAnimationFrame(langkah); }
else if (!aksi && !jam) jam = setTimeout(berangkat, Number(this.props.mulai ?? 1800));
});
lihat.observe(akar);
/* ketuk header: kurir mengangkat ban depan, atau berangkat kalau sedang tidak ada */
const layar = akar.closest('[data-tb]') || document;
const ketuk = () => { if (!aksi) berangkat(); else if (aksi === 'jalan') { ganti('tegak'); sisa = []; } };
layar.addEventListener('petasan', ketuk); layar.addEventListener('kurir', ketuk);
lepas.push(() => { lihat.disconnect(); clearTimeout(jam); cancelAnimationFrame(jalan); layar.removeEventListener('petasan', ketuk); layar.removeEventListener('kurir', ketuk); });
}
}
return Component;});
