/* Mesin kecil untuk menjalankan layar desain di web: templat + logika per layar, dirender dengan Preact. */
(() => {
  const { h, Component, render, Fragment } = preact, L = {}, kosong = {};
  class DCLogic extends Component {
    renderVals() { return kosong; }
    render() { return this.constructor.T({ ...this.props, ...this.renderVals() }); }
  }
  const ambil = (s, p) => {
    if (p === 'true') return true; if (p === 'false') return false; if (p === 'null') return null;
    if (/^-?[\d.]+$/.test(p)) return +p;
    return p.split('.').reduce((o, k) => (o == null ? undefined : o[k]), s);
  };
  const lubang = (t) => {
    const m = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/.exec(t); if (m) return (s) => ambil(s, m[1]);
    if (!t.includes('{{')) return null;
    const b = t.split(/\{\{\s*([^}]+?)\s*\}\}/);
    return (s) => b.map((x, i) => { if (!(i % 2)) return x; const v = ambil(s, x); return v == null || v === false ? '' : v; }).join('');
  };
  const unta = (k) => k.replace(/-(\w)/g, (_, c) => c.toUpperCase());
  const susun = (n) => {
    if (n.nodeType === 3) {
      const t = n.data; if (!t.includes('{{')) return () => t;
      const b = t.split(/\{\{\s*([^}]+?)\s*\}\}/);
      return (s) => b.map((x, i) => { if (!(i % 2)) return x; const v = ambil(s, x); return v === true || v === false ? null : v; });
    }
    if (n.nodeType !== 1) return () => null;
    const tag = n.localName, anak = [...n.childNodes].map(susun), isi = (s) => anak.map((f) => f(s));
    if (tag === 'helmet') return () => null;
    if (tag === 'sc-if') { const v = lubang(n.getAttribute('value')) || (() => true); return (s) => (v(s) ? h(Fragment, null, ...isi(s)) : null); }
    if (tag === 'sc-for') {
      const l = lubang(n.getAttribute('list')), as = n.getAttribute('as');
      return (s) => h(Fragment, null, ...(l(s) || []).map((x, i) => h(Fragment, null, ...isi({ ...s, [as]: x, $index: i }))));
    }
    const P = [];
    for (const a of n.attributes) {
      if (/^hint-/.test(a.name)) continue;
      const f = lubang(a.value); let k = a.name;
      if (k === 'onchange' && /^(input|textarea)$/.test(tag) && !/^(checkbox|radio|file)$/.test(n.type)) k = 'oninput';
      P.push([k, f || (() => a.value)]);
    }
    const props = (s) => { const o = {}; for (const [k, f] of P) { const v = f(s); if (v !== undefined) o[k] = v; } return o; };
    if (tag === 'dc-import') {
      const nm = n.getAttribute('name');
      return (s) => { const o = {}; for (const [k, v] of Object.entries(props(s))) if (k !== 'name') o[unta(k)] = v; return L[nm] ? h(L[nm], o) : null; };
    }
    return (s) => h(tag, props(s), ...isi(s));
  };
  window.LAYAR = L;
  window.daftar = (nama, css, html, buat) => {
    const t = document.createElement('template'); t.innerHTML = html;
    const f = [...t.content.childNodes].map(susun), K = buat ? buat(DCLogic) : class extends DCLogic {};
    K.T = (s) => h(Fragment, null, ...f.map((g) => g(s))); K.css = css; L[nama] = K;
  };
  window.tampil = (nama, props, wadah) => render(h(L[nama], { ...props, key: nama + JSON.stringify(props) }), wadah);
  window.kosongkan = (wadah) => render(null, wadah);
})();
