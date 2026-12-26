daftar("TB_Lampion","\nbody{margin:0}\n","<div ref=\"{{pasang}}\" aria-hidden=\"true\" style=\"position: relative; width: 360px; height: {{tinggi}}px; background: {{latar}}; overflow: hidden; pointer-events: none\"><svg width=\"0\" height=\"0\" style=\"position: absolute\"><defs><linearGradient id=\"tbLmB\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#F2B8A4\"/><stop offset=\".55\" stop-color=\"#F9D3B4\"/><stop offset=\"1\" stop-color=\"#FFEFC6\"/><\/linearGradient><\/defs><\/svg><span ref=\"{{pasangKota}}\" style=\"position: absolute; left: 0; bottom: 0; width: 100%; height: 130px\"><img src=\"aset/f43b04ffc5.webp\" alt=\"\" style=\"position: absolute; left: -330.0px; bottom: 26px; width: 620.7px; height: 96px; max-width: none; opacity: 0.09\"><img src=\"aset/f43b04ffc5.webp\" alt=\"\" style=\"position: absolute; left: 278.3px; bottom: 26px; width: 620.7px; height: 96px; max-width: none; opacity: 0.09\"><img src=\"aset/2999a1d8ba.webp\" alt=\"\" style=\"position: absolute; left: -40.0px; bottom: 0px; width: 465.5px; height: 92px; max-width: none; opacity: 0.15\"><\/span><span ref=\"{{pasangLampion}}\" style=\"position: absolute; left: 0; top: 0; width: 360px; height: 0\"><\/span><\/div>",(DCLogic)=>{
const LAMPION = "<svg viewBox=\"0 0 30 40\" width=\"100%\" height=\"100%\" style=\"display: block; overflow: visible\"><path d=\"M8 3.4Q15 -.6 22 3.4C28.6 11 28 23.4 22.6 32.4H7.4C2 23.4 1.4 11 8 3.4Z\" fill=\"url(#tbLmB)\"/><path d=\"M11.6 2.2C8.4 11 8.6 23 11.4 32.4M18.4 2.2C21.6 11 21.4 23 18.6 32.4\" fill=\"none\" stroke=\"#E9A48C\" stroke-width=\".7\"/><ellipse cx=\"15\" cy=\"32.4\" rx=\"7.6\" ry=\"1.7\" fill=\"#DFA184\"/><path class=\"api\" d=\"M15 27.4C17.3 30 17.4 32.8 15 34.4C12.6 32.8 12.7 30 15 27.4Z\" fill=\"#FFFFFF\"/></svg>";
class Component extends DCLogic {
renderVals() {
return { latar: this.props.latar ?? '#FFFFFF', tinggi: Number(this.props.tinggi ?? 300), pasang: (el) => { if (el) this.akar = el; }, pasangKota: (el) => { if (el) this.gedung = el; }, pasangLampion: (el) => { if (el) this.wadah = el; } };
}
componentDidMount() { this.mulai(); }
componentWillUnmount() { (this.lepas || []).forEach((f) => f()); }
mulai() {
const akar = this.akar, wadah = this.wadah, lepas = (this.lepas = []); if (!akar || !wadah) return;
const alas = akar.closest('.tb-alas'), layar = akar.closest('[data-tb]');
const diam = matchMedia('(prefers-reduced-motion: reduce)').matches, tenang = this.props.gaya === 'tenang';
let gerak = [], tampak = true;
const tinggi = () => akar.offsetHeight;
const buat = (x, l) => {
const el = document.createElement('span'), isi = document.createElement('span');
el.style.cssText = 'position:absolute;left:' + (x - l / 2) + 'px;top:0;width:' + l + 'px;height:' + (l * 4) / 3 + 'px;opacity:0;will-change:transform';
isi.style.cssText = 'display:block;width:100%;height:100%;transform-origin:50% 0'; isi.innerHTML = LAMPION; el.appendChild(isi); wadah.appendChild(el);
if (!diam) isi.animate([{ transform: 'rotate(-6deg)' }, { transform: 'rotate(6deg)' }], { duration: 2400 + l * 50, direction: 'alternate', easing: 'ease-in-out', iterations: Infinity });
return el;
};
const terbang = (el, dari, ke, geser, terang, opsi) => {
const y = (u) => dari + (ke - dari) * u;
return el.animate([
{ opacity: 0, transform: 'translate(0px,' + y(0) + 'px)' },
{ opacity: terang, transform: 'translate(' + geser * 0.5 + 'px,' + y(0.12) + 'px)', offset: 0.12 },
{ opacity: terang, transform: 'translate(' + geser + 'px,' + y(0.5) + 'px)', offset: 0.5 },
{ opacity: terang * 0.7, transform: 'translate(' + geser * 0.2 + 'px,' + y(0.82) + 'px)', offset: 0.82 },
{ opacity: 0, transform: 'translate(0px,' + y(1) + 'px)' }], opsi);
};
let lalu = 0;
/* x tengah, lebar, lama naik (detik), mulai (0-1), geser */
const LETAK = [[334, 24, 22, 0.18, -10], [28, 17, 26, 0.52, 9], [262, 13, 30, 0.8, 8], [96, 12, 29, 0.05, -7], [186, 15, 27, 0.36, 9]];
const susun = () => {
if (alas) akar.style.height = alas.clientHeight + 'px';
const h = tinggi(); if (!h || h === lalu) return; lalu = h;
gerak.forEach((g) => g.cancel()); gerak = []; wadah.textContent = '';
if (!diam) gerak.push(this.gedung.animate([{ transform: 'translateX(0px)' }, { transform: 'translateX(-24px)' }], { duration: 26000, direction: 'alternate', easing: 'ease-in-out', iterations: Infinity }));
if (tenang || diam) return;
LETAK.forEach(([x, l, lama, mulai, geser]) => gerak.push(terbang(buat(x, l), h - 46, -l * 2, geser, 0.85, { duration: lama * 1000, delay: -mulai * lama * 1000, iterations: Infinity })));
};
susun();
const ukur = new ResizeObserver(susun); if (alas) ukur.observe(alas);
const lihat = new IntersectionObserver((d) => { tampak = d[d.length - 1].isIntersecting; gerak.forEach((g) => (tampak ? g.play() : g.pause())); }); lihat.observe(akar);
/* ketuk bagian kosong: satu lampion terbang dari titik itu */
const ketuk = (e) => {
if (diam || tenang || wadah.childElementCount > 14) return;
const l = 22 + Math.random() * 10, el = buat(e.detail.x, l), y = e.detail.y - l * 0.7;
terbang(el, y, Math.min(-l * 2, y - 200), Math.random() * 28 - 14, 1, { duration: Math.max(4200, y * 13), easing: 'cubic-bezier(.3,.05,.7,1)' }).onfinish = () => el.remove();
};
if (layar) layar.addEventListener('lampion', ketuk);
lepas.push(() => { ukur.disconnect(); lihat.disconnect(); gerak.forEach((g) => g.cancel()); if (layar) layar.removeEventListener('lampion', ketuk); });
}
}
return Component;});
