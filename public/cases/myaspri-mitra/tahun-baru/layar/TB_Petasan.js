daftar("TB_Petasan","\nbody{margin:0}\n","<div aria-hidden=\"true\" style=\"position: relative; width: 360px; height: {{tinggi}}px; background: {{latar}}; pointer-events: none\"><svg width=\"0\" height=\"0\" style=\"position: absolute\"><defs><linearGradient id=\"tbLmA\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#C93A2C\"/><stop offset=\".55\" stop-color=\"#F0803A\"/><stop offset=\"1\" stop-color=\"#FFD873\"/><\/linearGradient><\/defs><\/svg><span ref=\"{{pasangLampion}}\" style=\"position: absolute; left: 0; top: 0; width: 360px; height: 0\"><\/span><canvas class=\"kp-kanvas\" ref=\"{{pasang}}\" style=\"position: absolute; left: 0; top: 0; width: 100%; height: 100%\"><\/canvas><\/div>",(DCLogic)=>{
const LAMPION = "<svg viewBox=\"0 0 30 40\" width=\"100%\" height=\"100%\" style=\"display: block; overflow: visible\"><path d=\"M8 3.4Q15 -.6 22 3.4C28.6 11 28 23.4 22.6 32.4H7.4C2 23.4 1.4 11 8 3.4Z\" fill=\"url(#tbLmA)\"/><path d=\"M11.6 2.2C8.4 11 8.6 23 11.4 32.4M18.4 2.2C21.6 11 21.4 23 18.6 32.4\" fill=\"none\" stroke=\"#8E1F1A\" stroke-width=\".7\"/><ellipse cx=\"15\" cy=\"32.4\" rx=\"7.6\" ry=\"1.7\" fill=\"#6A1210\"/><path class=\"api\" d=\"M15 27.4C17.3 30 17.4 32.8 15 34.4C12.6 32.8 12.7 30 15 27.4Z\" fill=\"#FFF6DC\"/></svg>";
class Component extends DCLogic {
renderVals() {
return { latar: this.props.latar ?? 'linear-gradient(168deg,#1F0712,#5A0D18)', tinggi: Number(this.props.tinggi ?? 170), pasang: (el) => { if (el) this.kanvas = el; }, pasangLampion: (el) => { if (el) this.wadah = el; } };
}
componentDidMount() { this.mulai(); this.kota(); }
componentWillUnmount() { (this.lepas || []).forEach((f) => f()); }
mulai() {
const kanvas = this.kanvas || document.querySelector('.kp-kanvas');
if (!kanvas) return;
/* satu kembang api berbentuk bunga: kelopak membuka, melengkung, lalu luruh */
const PALET = [['#FFE7A6', '#FFC94D', '#F08A4B'], ['#FFF6DF', '#FFDF9A', '#E9A23B'], ['#FFD9C7', '#FF9B7A', '#E2553F'], ['#C98A1B', '#DD9A2B', '#B3361F']];
const halus = (u) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
const lepasLandas = (u) => 1 - Math.pow(1 - Math.max(0, Math.min(1, u)), 2.7);
const mekar = (k, x, y, R, warna, umur, benih) => {
if (umur <= 0 || umur >= 1) return;
const P = PALET[warna % 4], pudar = 1 - halus((umur - 0.5) / 0.5);
/* cahaya lembut di tengah saat mulai membuka */
if (umur < 0.42) {
const c = 1 - halus(umur / 0.42), g = k.createRadialGradient(x, y, 0, x, y, R * (0.35 + 0.5 * lepasLandas(umur * 3)));
g.addColorStop(0, 'rgba(255,240,205,' + (0.62 * c).toFixed(3) + ')'); g.addColorStop(0.4, 'rgba(255,190,95,' + (0.2 * c).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,150,80,0)');
k.globalAlpha = 1; k.fillStyle = g; k.beginPath(); k.arc(x, y, R, 0, 6.3); k.fill();
}
k.lineJoin = 'round'; k.lineCap = 'butt';
/* tiga lapis kelopak; lapis dalam membuka belakangan */
[[8, 9, 1, 0, 0], [8, 7, 0.68, 0.05, 0.39], [6, 5, 0.38, 0.1, 0.2]].forEach(([kelopak, helai, skala, telat, putar], lapis) => {
const s = (umur - telat) / (1 - telat); if (s <= 0) return;
const ekor = Math.max(0, s - (0.2 + 0.46 * s)), langkah = 10, jalur = [[], [], [], [], []];
for (let a = 0; a < kelopak; a++) {
const sumbu = (a / kelopak) * Math.PI * 2 + putar + benih;
for (let b = 0; b < helai; b++) {
const d = helai === 1 ? 0 : (b / (helai - 1)) * 2 - 1, lebar = (Math.PI / kelopak) * 1.02 * d;
const ujung = R * skala * (1 - 0.2 * Math.abs(d) * Math.abs(d)) * (0.97 + 0.06 * Math.sin(a * 7.3 + b * 3.1 + benih * 9));
const titik = [];
for (let c = 0; c <= langkah; c++) {
const u = ekor + ((s - ekor) * c) / langkah, e = lepasLandas(u * 1.12);
const sudut = sumbu + lebar * (1.25 * Math.sin(Math.PI * Math.min(1, e * 0.92)) * 0.62 + 0.42 * e);
titik.push(x + Math.cos(sudut) * ujung * e, y + Math.sin(sudut) * ujung * e + R * 0.2 * u * u);
}
for (let q = 0; q < 5; q++) jalur[q].push(titik.slice(q * 4, q * 4 + 6));
}
}
const tulis = (daftar) => { k.beginPath(); daftar.forEach((t) => { k.moveTo(t[0], t[1]); k.quadraticCurveTo(2 * t[2] - (t[0] + t[4]) / 2, 2 * t[3] - (t[1] + t[5]) / 2, t[4], t[5]); }); k.stroke(); };
const terang = pudar * (lapis === 0 ? 1 : 0.8), kecil = R < 34 ? 0.82 : 1;
k.strokeStyle = P[1]; k.globalAlpha = 0.07 * terang; k.lineWidth = 3.4 * kecil; tulis(jalur[4]); tulis(jalur[3]);
[[P[2], 0.1, 0.5], [P[2], 0.24, 0.62], [P[1], 0.4, 0.76], [P[1], 0.6, 0.9], [P[lapis === 2 ? 1 : 0], 0.88, 1.02]].forEach(([w, a, l], q) => { k.strokeStyle = w; k.globalAlpha = a * terang; k.lineWidth = l * kecil; tulis(jalur[q]); });
});
/* serbuk berkelip yang turun pelan */
if (umur > 0.4) {
const v = (umur - 0.4) / 0.6; k.fillStyle = P[0];
for (let a = 0; a < 26; a++) {
const s = a * 2.399 + benih, r = R * (0.45 + 0.6 * ((a * 0.618) % 1)), kelip = 0.5 + 0.5 * Math.sin(umur * 38 + a * 2.1);
k.globalAlpha = Math.sin(Math.PI * v) * 0.75 * kelip; k.beginPath(); k.arc(x + Math.cos(s) * r, y + Math.sin(s) * r + R * (0.12 + 0.3 * v), 0.75, 0, 6.3); k.fill();
}
}
k.globalAlpha = 1;
};
/* roket naik dengan ekor lembut */
const naik = (k, x, y, tinggi, u) => {
if (u <= 0 || u >= 1) return;
const pos = (v) => { const e = 1 - Math.pow(1 - Math.max(0, v), 2); return [x + Math.sin(e * 3) * 3 * (1 - e), y + tinggi * (1 - e)]; };
k.lineCap = 'round'; k.strokeStyle = '#FFE9BD';
for (let a = 0; a < 6; a++) { const p = pos(u - 0.05 * (a + 1)), q = pos(u - 0.05 * a); k.globalAlpha = 0.8 * (1 - a / 6) * Math.min(1, (1 - u) * 5); k.lineWidth = 1.6 - a * 0.2; k.beginPath(); k.moveTo(p[0], p[1]); k.lineTo(q[0], q[1]); k.stroke(); }
k.globalAlpha = 1;
};
/* letak bunga: x, y, jari-jari, warna, detik mulai */
const besar = this.props.gaya === 'splash';
const letak = besar ? [[274, 160, 76, 0, 0], [86, 226, 56, 2, 1], [190, 104, 44, 1, 2]] : [[286, 54, 44, 0, 0], [196, 44, 29, 1, 0.95], [326, 112, 25, 2, 1.9]];
const NAIK = 750, HIDUP = 3100, PUTARAN = 8600, lepas = (this.lepas = []);
const diam = matchMedia('(prefers-reduced-motion: reduce)');
let w = 0, h = 0, k = null, bunga = [], jalan = 0, jam = 0, tampak = false;
const siap = () => {
if (k && w === kanvas.offsetWidth && h === kanvas.offsetHeight) return;
w = kanvas.offsetWidth; h = kanvas.offsetHeight;
const r = Math.min(2, window.devicePixelRatio || 1);
kanvas.width = w * r; kanvas.height = h * r; k = kanvas.getContext('2d'); k.setTransform(r, 0, 0, r, 0, 0);
};
const gambar = (t) => {
k.clearRect(0, 0, w, h);
bunga = bunga.filter((f) => t - f.awal < NAIK + HIDUP);
bunga.forEach((f) => { const u = t - f.awal; naik(k, f.x, f.y, f.jarak, u / NAIK); mekar(k, f.x, f.y, f.R, f.warna, (u - NAIK * 0.94) / HIDUP, f.benih); });
jalan = bunga.length && tampak ? requestAnimationFrame(gambar) : 0;
};
const nyala = (f) => { bunga.push(f); if (!jalan) jalan = requestAnimationFrame(gambar); };
const putar = () => {
jam = setTimeout(putar, PUTARAN);
if (document.hidden || diam.matches) return;
siap(); const t = performance.now();
letak.forEach(([x, y, R, warna, mulai]) => nyala({ x, y, R, warna, benih: Math.random() * 6, jarak: besar ? 170 : 84, awal: t + mulai * 1000 }));
};
const lihat = new IntersectionObserver((d) => {
tampak = d[d.length - 1].isIntersecting;
if (tampak && !jam) { jam = setTimeout(putar, 350); } else if (!tampak) { clearTimeout(jam); jam = 0; bunga = []; }
});
lihat.observe(kanvas);
const ketuk = (e) => { if (diam.matches) return; siap(); const { x, y, besar: b } = e.detail; nyala({ x, y, R: b ? 60 : 40, warna: Math.floor(Math.random() * 3), benih: Math.random() * 6, jarak: Math.max(40, Math.min(150, h - y)), awal: performance.now() }); };
const layar = kanvas.closest('[data-tb]') || document;
layar.addEventListener('petasan', ketuk);
lepas.push(() => { lihat.disconnect(); clearTimeout(jam); cancelAnimationFrame(jalan); layar.removeEventListener('petasan', ketuk); });
}
/* lampion naik dari atap kota */
kota() {
const wadah = this.wadah; if (!wadah) return;
const langit = wadah.closest('.tb-langit'), besar = this.props.gaya === 'splash';
const diam = matchMedia('(prefers-reduced-motion: reduce)'); if (diam.matches) return;
let gerak = [], tinggiLalu = 0;
/* x, lebar, lama naik (detik), mulai (0-1), geser kiri-kanan */
const LETAK = besar
? [[40, 26, 21, 0.1, 10], [300, 34, 24, 0.42, -12], [110, 16, 27, 0.7, 8], [232, 20, 25, 0.02, -9], [330, 15, 29, 0.78, -6], [70, 14, 30, 0.45, 7], [186, 13, 31, 0.6, 8], [16, 18, 26, 0.88, 6]]
: [[318, 17, 17, 0.12, -9], [252, 12, 21, 0.55, 8], [196, 10, 23, 0.86, -7], [340, 11, 20, 0.7, -6], [150, 9, 25, 0.3, 6]];
const pasang = () => {
const kota = langit && langit.querySelector('.tb-kota');
const tanah = langit ? langit.offsetHeight - (kota ? parseFloat(kota.style.bottom) || 0 : 0) : Number(this.props.tinggi ?? 170);
if (!tanah || tanah === tinggiLalu) return; tinggiLalu = tanah;
gerak.forEach((g) => g.cancel()); gerak = []; wadah.textContent = '';
LETAK.forEach(([x, l, lama, mulai, geser]) => {
const el = document.createElement('span'), isi = document.createElement('span');
el.style.cssText = 'position:absolute;left:' + x + 'px;top:0;width:' + l + 'px;height:' + (l * 4) / 3 + 'px;opacity:0;will-change:transform';
isi.style.cssText = 'display:block;width:100%;height:100%;transform-origin:50% 0'; isi.innerHTML = LAMPION; el.appendChild(isi); wadah.appendChild(el);
const dari = tanah - (besar ? 40 : 14), ke = -l * 2, y = (u) => dari + (ke - dari) * u;
const redup = l < 12 ? 0.62 : 0.9;
gerak.push(el.animate([
{ opacity: 0, transform: 'translate(0px,' + y(0) + 'px)' },
{ opacity: redup, transform: 'translate(' + geser * 0.5 + 'px,' + y(0.14) + 'px)', offset: 0.14 },
{ opacity: redup, transform: 'translate(' + geser + 'px,' + y(0.5) + 'px)', offset: 0.5 },
{ opacity: redup, transform: 'translate(' + geser * 0.3 + 'px,' + y(0.84) + 'px)', offset: 0.84 },
{ opacity: 0, transform: 'translate(0px,' + y(1) + 'px)' }], { duration: lama * 1000, delay: -mulai * lama * 1000, iterations: Infinity }));
gerak.push(isi.animate([{ transform: 'rotate(-5deg)' }, { transform: 'rotate(5deg)' }], { duration: 2600 + l * 60, direction: 'alternate', easing: 'ease-in-out', iterations: Infinity }));
const api = isi.querySelector('.api'); api.style.cssText = 'transform-box:fill-box;transform-origin:50% 100%';
gerak.push(api.animate([{ transform: 'scale(1)' }, { transform: 'scale(.78,1.25)' }, { transform: 'scale(1.1,.9)' }, { transform: 'scale(1)' }], { duration: 520 + l * 9, iterations: Infinity }));
});
};
pasang();
const ukur = new ResizeObserver(pasang); if (langit) ukur.observe(langit);
const tampak = new IntersectionObserver((d) => { const ya = d[d.length - 1].isIntersecting; gerak.forEach((g) => (ya ? g.play() : g.pause())); });
tampak.observe(this.kanvas);
this.lepas.push(() => { ukur.disconnect(); tampak.disconnect(); gerak.forEach((g) => g.cancel()); });
}
}
return Component;});
