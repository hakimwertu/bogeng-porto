/* AspriPay · Tema Tahun Baru 2027
   Pemakaian per layar:  var ny = initNewYear({ level: 'A' | 'B' | 'C' });
   Transaksi berhasil:   ny.success();
   Saat layar ditutup:   ny.destroy();                                        */
(function () {
  'use strict';

  /* ---------- SATU-SATUNYA TEMPAT PENGATURAN ---------- */
  var CONFIG = {
    THEME_NEW_YEAR: true,                     // false = app kembali persis seperti semula
    START: '2026-12-27T00:00:00+07:00',       // mulai 27 Des 2026, WIB
    END:   '2027-01-06T00:00:00+07:00',       // berakhir setelah 5 Jan 2027, WIB
    PREVIEW: true,                            // canvas desain: abaikan tanggal. Ubah ke false saat dipasang di app
    GREETING: 'Selamat Tahun Baru 2027',
    AMBIENT: true,                            // true = animasi berjalan terus, false = hiasan diam saja
    COLORS: { wine: '#93263A', tan: '#E3D2AE', gold: '#E8C36A', warm: '#FFF6E4' }
  };

  var EASE_IN = 'cubic-bezier(0.22, 1, 0.36, 1)';
  var EASE_OUT = 'cubic-bezier(0.4, 0, 1, 1)';
  var TAU = Math.PI * 2;
  var NOOP = { success: function () {}, destroy: function () {} };
  var played = {};

  function active() {
    if (!CONFIG.THEME_NEW_YEAR) return false;
    if (CONFIG.PREVIEW) return true;
    var now = Date.now();
    return now >= Date.parse(CONFIG.START) && now < Date.parse(CONFIG.END);
  }
  function reduced() {
    return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(list) { return list[(Math.random() * list.length) | 0]; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function rgb(hex) { var n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function shade(hex, k) {
    return 'rgb(' + rgb(hex).map(function (c) { return Math.round(c * k); }).join(',') + ')';
  }

  /* Sekali per sesi. Di pratinjau, sesi = selama canvas terbuka. */
  function oncePerSession(key) {
    if (played[key]) return false;
    played[key] = true;
    if (CONFIG.PREVIEW) return true;
    try {
      if (sessionStorage.getItem('ny27:' + key)) return false;
      sessionStorage.setItem('ny27:' + key, '1');
    } catch (e) { /* penyimpanan diblokir: cukup ingatan halaman */ }
    return true;
  }

  /* Cahaya lembut tiap warna digambar sekali, lalu dipakai ulang. */
  var glows = {};
  function glow(hex) {
    if (glows[hex]) return glows[hex];
    var c = document.createElement('canvas'), x = c.getContext('2d'), k = rgb(hex).join(',');
    c.width = c.height = 32;
    var g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, 'rgba(' + k + ',.9)');
    g.addColorStop(.35, 'rgba(' + k + ',.28)');
    g.addColorStop(1, 'rgba(' + k + ',0)');
    x.fillStyle = g; x.fillRect(0, 0, 32, 32);
    return (glows[hex] = c);
  }

  /* ---------- MESIN PARTIKEL ----------
     Tiap adegan punya satu permukaan canvas di belakang teks. Satu rAF untuk semuanya. */
  function Engine(root) {
    this.root = root; this.scenes = []; this.level = 0; this.slow = 0; this.good = 0;
    this.last = 0; this.raf = 0; this.age = 0; this.skip = 0; this.seen = true; this.onSeen = null;
    var self = this;
    this.tick = function (t) { self.frame(t); };
    this.onVis = function () { document.hidden ? self.pause() : self.resume(); };
    document.addEventListener('visibilitychange', this.onVis);
    if ('IntersectionObserver' in window) {
      this.seen = false;
      this.io = new IntersectionObserver(function (es) {
        self.seen = es[es.length - 1].isIntersecting;
        if (self.seen) { if (self.onSeen) { var f = self.onSeen; self.onSeen = null; f(); } self.resume(); }
        else self.pause();
      }, { threshold: 0.02 });
      this.io.observe(root);
    }
  }
  Engine.prototype.max = function () { return Math.max(30, 120 >> Math.min(this.level, 2)); };
  Engine.prototype.surface = function (host, height) {
    var w = host.clientWidth, h = height || host.clientHeight, d = Math.min(window.devicePixelRatio || 1, 2);
    var cv = document.createElement('canvas');
    cv.className = 'ny-layer'; cv.setAttribute('aria-hidden', 'true');
    cv.width = Math.round(w * d); cv.height = Math.round(h * d);
    cv.style.cssText = 'left:0;top:0;width:' + w + 'px;height:' + h + 'px';
    host.appendChild(cv);
    return { cv: cv, c: cv.getContext('2d'), host: host, w: w, h: h, d: d };
  };
  Engine.prototype.whenSeen = function (f) { if (this.seen && !document.hidden) f(); else this.onSeen = f; };
  Engine.prototype.play = function (scene, surface) { scene.s = surface; this.scenes.push(scene); this.resume(); };
  Engine.prototype.count = function () { return this.scenes.reduce(function (n, s) { return n + s.parts.length; }, 0); };
  Engine.prototype.resume = function () {
    if (this.raf || !this.scenes.length || !this.seen || document.hidden) return;
    this.last = 0; this.raf = requestAnimationFrame(this.tick);
  };
  Engine.prototype.pause = function () { cancelAnimationFrame(this.raf); this.raf = 0; };
  Engine.prototype.frame = function (t) {
    var raw = this.last ? t - this.last : 16.7, self = this;
    /* Perangkat berat: partikel dibagi dua, lalu dibagi dua lagi, lalu 30 fps. Pulih sendiri kalau sudah lancar. */
    if (this.level >= 3 && (this.skip ^= 1) && this.last) { this.raf = requestAnimationFrame(this.tick); return; }
    this.last = t; this.age += raw;
    if (this.age > 1200) {
      if (raw > (this.level >= 3 ? 42 : 20)) { this.good = 0; if (++this.slow >= 10) { this.slow = 0; if (this.level < 3) { this.level++; this.scenes.forEach(function (s) { s.thin(); }); } } }
      else { this.slow = 0; if (++this.good > 600 && this.level) { this.good = 0; this.level--; } }
    }
    var dt = Math.min(raw, 50) / 1000;
    this.scenes = this.scenes.filter(function (sc) {
      var s = sc.s;
      if (!sc.done && s.host.isConnected && s.cv.isConnected) {
        sc.step(dt, self);
        s.c.setTransform(1, 0, 0, 1, 0, 0); s.c.globalAlpha = 1; s.c.globalCompositeOperation = 'source-over';
        s.c.clearRect(0, 0, s.cv.width, s.cv.height);
        sc.draw(s);
        if (!sc.done) return true;
      }
      if (s.cv.parentNode) s.cv.parentNode.removeChild(s.cv);
      return false;
    });
    this.raf = this.scenes.length ? requestAnimationFrame(this.tick) : 0;
  };
  Engine.prototype.destroy = function () {
    this.pause(); this.onSeen = null;
    this.scenes.forEach(function (x) { if (x.s.cv.parentNode) x.s.cv.parentNode.removeChild(x.s.cv); });
    this.scenes = [];
    if (this.io) this.io.disconnect();
    document.removeEventListener('visibilitychange', this.onVis);
  };

  /* ---------- DETIK PERGANTIAN ----------
     Jam dinding: jarum detik berputar halus satu putaran tiap 10 detik, jarum menit dan jam merapat ke 12.
     Begitu jarum detik menyentuh 12: 26 jadi 27 dan kembang api bunga emas mekar.
     o: { cx, cy, R: letak dan jari-jari jam (R 0 = tanpa jam), nums: angka jam yang ditulis,
          pop: {zones:[[x0,x1,y0,y1]], r:[min,maks], every:[min,maks], alpha},
          intro: true = jam digambar dulu sebelum berjalan (animasi pembuka),
          n: keping emas saat pukul 12, alpha, first: detik ke pukul 12 pertama, year } */
  var CYCLE = 10;
  function Midnight(w, h, o) {
    this.w = w; this.h = h; this.o = o; this.done = false; this.parts = []; this.rings = []; this.pops = [];
    this.t = CYCLE - (o.first || 2.4); this.face = null; this.age = 0; this.next = !o.pop ? 1e9 : o.intro ? 9 : rnd(.3, .9); this.zone = 0;
  }
  Midnight.prototype.dial = function (d) {
    var o = this.o, R = o.R, S = R * 2.3, cv = document.createElement('canvas'), c = cv.getContext('2d'), K = CONFIG.COLORS, i;
    cv.width = cv.height = Math.ceil(S * d); c.scale(d, d); c.translate(S / 2, S / 2); c.lineCap = 'round';
    var g = c.createRadialGradient(0, 0, R * .1, 0, 0, R); g.addColorStop(0, 'rgba(255,246,228,.10)'); g.addColorStop(1, 'rgba(255,246,228,.02)');
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, R * 1.05, 0, TAU); c.fill();
    c.strokeStyle = K.gold; c.globalAlpha = .8; c.lineWidth = Math.max(1, R * .014); c.beginPath(); c.arc(0, 0, R * 1.05, 0, TAU); c.stroke();
    for (i = 0; i < 60; i++) {
      var a = i / 60 * TAU, big = i % 5 === 0, x = Math.sin(a), y = -Math.cos(a), r0 = R * (big ? .87 : .94);
      if (!big && R < 50) continue;
      c.globalAlpha = big ? .95 : .42; c.lineWidth = big ? Math.max(1.3, R * .016) : .7;
      c.beginPath(); c.moveTo(x * r0, y * r0); c.lineTo(x * R * .98, y * R * .98); c.stroke();
    }
    if (o.nums) {
      c.fillStyle = K.tan; c.globalAlpha = .9; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '600 ' + Math.max(8, Math.round(R * .1)) + "px 'DM Sans',sans-serif";
      o.nums.forEach(function (n) { var b = n / 12 * TAU; c.fillText(String(n), Math.sin(b) * R * .75, -Math.cos(b) * R * .75); });
    }
    this.S = S; return (this.face = cv);
  };
  /* satu kembang api berbentuk bunga: naik pelan, tiga lapis kelopak mekar bergantian, lalu larut dari tengah */
  Midnight.prototype.pop = function (delay, scale) {
    var p = this.o.pop, z = p.zones[this.zone++ % p.zones.length], K = CONFIG.COLORS, R = rnd(p.r[0], p.r[1]) * (scale || 1), m = pick([12, 14, 16]);
    var hue = pick([[K.gold, K.warm], [K.gold, K.tan], [K.tan, K.warm]]);
    var layer = function (n, size, wait, wide) {
      var len = []; for (var i = 0; i < n; i++) len.push(rnd(.94, 1.06));
      return { n: n, size: size, wait: wait, wide: wide, len: len };
    };
    this.pops.push({ t: -(delay || 0), x: this.w * rnd(z[0], z[1]), y: this.h * rnd(z[2], z[3]), R: R, rot: rnd(0, TAU), spin: rnd(.16, .3) * pick([-1, 1]),
      up: rnd(.7, .85), rise: Math.min(R * 1.9, 78), bend: rnd(-6, 6), life: rnd(3, 3.6), base: hue[0], tip: hue[1], ph: rnd(0, TAU),
      layers: [layer(m, 1, 0, .115), layer(m - 4, .7, .05, .14), layer(6, .4, .1, .2)] });
  };
  Midnight.prototype.strike = function (eng) {
    var o = this.o, K = CONFIG.COLORS, n = Math.min(Math.round(o.n * (eng.level ? .6 : 1)), eng.max() - eng.count()), i;
    var first = o.intro && !this.opened; this.opened = true;
    this.rings.push({ t: 0 }); if (first) this.rings.push({ t: -.22 });
    if (o.pop) for (i = 0; i < (eng.level ? 2 : first ? 5 : o.pop.many || 3); i++) this.pop(i * (first ? .2 : .38), 1.12);
    this.next = rnd(3.4, 4.4);
    if (first) n = Math.min(n * 2, eng.max());
    for (i = 0; i < n; i++) {
      var a = rnd(0, TAU), v = o.R * rnd(.4, 1.1) + 22, col = pick([K.gold, K.gold, K.warm, K.tan]);
      this.parts.push({ x: o.cx + Math.cos(a) * o.R, y: o.cy + Math.sin(a) * o.R, vx: Math.cos(a) * v, vy: Math.sin(a) * v - o.R * .3, t: 0, life: rnd(1.5, 2.8),
        w: rnd(2, 3.4), h: rnd(3.6, 6), front: col, back: shade(col, .72), rx: rnd(0, TAU), ry: rnd(0, TAU), rz: rnd(0, TAU),
        wx: rnd(2.5, 6) * pick([-1, 1]), wy: rnd(2, 5) * pick([-1, 1]), wz: rnd(-1.2, 1.2), ph: rnd(0, TAU) });
    }
  };
  Midnight.prototype.step = function (dt, eng) {
    var drag = Math.pow(.98, dt * 60), o = this.o;               // 0,98 per frame 60 fps, sama di layar 120 Hz
    this.t += dt; this.age += dt;
    if (o.year && this.t > CYCLE - 2.6 && this.t - dt <= CYCLE - 2.6) o.year.before();
    if (this.t >= CYCLE) { this.t -= CYCLE; if (o.R) { this.strike(eng); if (o.year) o.year.strike(); } }
    if (o.pop && (this.next -= dt) <= 0) { this.pop(0, 1); this.next = rnd(o.pop.every[0], o.pop.every[1]) * (1 + eng.level * .6); }
    this.pops = this.pops.filter(function (p) { p.t += dt; return p.t < p.up + p.life; });
    this.parts = this.parts.filter(function (p) {
      p.t += dt; if (p.t >= p.life) return false;
      p.vx *= drag; p.vy = p.vy * drag + (58 - 26 * Math.abs(Math.cos(p.rx))) * dt;      // keping rebah menahan angin
      p.x += (p.vx + Math.sin(p.t * 3.1 + p.ph) * 9) * dt; p.y += p.vy * dt;
      p.rx += p.wx * dt; p.ry += p.wy * dt; p.rz += p.wz * dt; return true;
    });
    this.rings = this.rings.filter(function (r) { r.t += dt; return r.t < 1.6; });
  };
  Midnight.prototype.thin = function () { this.parts = this.parts.filter(function (_, i) { return i % 2; }); };
  function soft(x) { x = clamp(x, 0, 1); return x * x * x * (x * (6 * x - 15) + 10); }      // mulai dan berhenti tanpa hentakan
  Midnight.prototype.drawPops = function (c) {
    var A = this.o.pop.alpha, i, j, k;
    for (i = 0; i < this.pops.length; i++) {
      var p = this.pops[i]; if (p.t < 0) continue;
      if (p.t < p.up + .25) {                                    // cahaya kecil naik, melambat, lalu melebur ke bunga
        var out = 1 - soft((p.t - p.up * .8) / (p.up * .2 + .25));
        for (k = 0; k < 9; k++) {
          var u = clamp((p.t - k * .022) / p.up, 0, 1), f = Math.sin(u * Math.PI / 2), g = 2.6 * (1 - k / 11);
          c.globalAlpha = A * .5 * out * (1 - k / 9) * soft(p.t * 4);
          c.drawImage(glow(p.tip), p.x + p.bend * (1 - f) - g, p.y + p.rise * (1 - f) - g, g * 2, g * 2);
        }
      }
      var v = (p.t - p.up * .92) / p.life; if (v <= 0) continue;
      var fade = 1 - soft((v - .4) / .6), G = p.R * (.5 + .6 * soft(v * 3));
      c.globalAlpha = A * .26 * fade * soft(v * 8); c.drawImage(glow(p.base), p.x - G, p.y - G, G * 2, G * 2);
      for (j = 0; j < 3; j++) {
        var y = p.layers[j], w = v - y.wait; if (w <= 0) continue;
        var grow = 1 - Math.pow(1 - Math.min(1, w / .62), 4), L = p.R * y.size * (grow + w * .07); if (L < .6) continue;
        var open = (.4 + .6 * soft(w / .4)) * (1 - .35 * soft((w - .45) / .5)), W = L * y.wide * open, fall = p.R * .34 * w * w * y.size;
        /* kelopak padat di ujung dan bening di pangkal; bagian bening melebar saat bunga larut */
        var melt = clamp(.08 + .62 * soft((v - .3) / .7), 0, .74), q = c.createRadialGradient(p.x, p.y + fall * .4, 0, p.x, p.y + fall * .4, L * 1.12);
        var b = rgb(p.base).join(','), e = rgb(p.tip).join(',');
        q.addColorStop(0, 'rgba(' + b + ',0)'); q.addColorStop(melt, 'rgba(' + b + ',0)'); q.addColorStop(melt + (1 - melt) * .5, 'rgba(' + b + ',.55)'); q.addColorStop(.94, 'rgba(' + e + ',1)'); q.addColorStop(1, 'rgba(' + e + ',.85)');
        c.fillStyle = q; c.globalAlpha = A * fade * soft(w * 9) * (j === 0 ? .9 : .72);
        c.beginPath();
        for (k = 0; k < y.n; k++) {
          var a = p.rot + j * .26 + k / y.n * TAU + p.spin * grow, l = L * y.len[k], cs = Math.cos(a), sn = Math.sin(a);
          var X = function (t, s) { return p.x + cs * l * t - sn * W * s; }, Y = function (t, s) { return p.y + sn * l * t + cs * W * s + fall * t * t; };
          c.moveTo(X(.1, 0), Y(.1, 0));
          c.bezierCurveTo(X(.5, -.25), Y(.5, -.25), X(.84, -1.1), Y(.84, -1.1), X(1, -.34), Y(1, -.34));
          c.quadraticCurveTo(X(1.05, 0), Y(1.05, 0), X(1, .34), Y(1, .34));
          c.bezierCurveTo(X(.84, 1.1), Y(.84, 1.1), X(.5, .25), Y(.5, .25), X(.1, 0), Y(.1, 0));
        }
        c.fill();
        if (j === 0) for (k = 0; k < y.n; k++) {                 // kilau halus di ujung kelopak
          var a2 = p.rot + k / y.n * TAU + p.spin * grow, l2 = L * y.len[k], s = Math.max(1.6, p.R * .1);
          c.globalAlpha = A * fade * soft(w * 5) * (.34 + .26 * Math.sin(p.t * 3.2 + p.ph + k * 1.7));
          c.drawImage(glow(p.tip), p.x + Math.cos(a2) * l2 - s, p.y + Math.sin(a2) * l2 + fall - s, s * 2, s * 2);
        }
      }
    }
  };
  /* medali marun berbingkai emas di balik logo: logo menjadi pusat jam, jarum keluar dari baliknya */
  Midnight.prototype.hub = function (c) {
    var o = this.o; if (!o.hub) return;
    var a = o.intro ? soft((this.age - .4) / .9) : 1, r = o.hub * (.6 + .4 * a), g = c.createRadialGradient(o.cx, o.cy - r * .35, r * .1, o.cx, o.cy, r);
    if (a <= 0) return;
    g.addColorStop(0, '#A2354C'); g.addColorStop(1, '#6E1A2C');
    c.globalAlpha = a; c.fillStyle = g; c.beginPath(); c.arc(o.cx, o.cy, r, 0, TAU); c.fill();
    c.strokeStyle = CONFIG.COLORS.gold; c.globalAlpha = a * .8; c.lineWidth = 1.4; c.beginPath(); c.arc(o.cx, o.cy, r, 0, TAU); c.stroke();
    c.globalAlpha = a * .3; c.lineWidth = .8; c.beginPath(); c.arc(o.cx, o.cy, r - 4, 0, TAU); c.stroke();
  };
  Midnight.prototype.draw = function (f) {
    var c = f.c, o = this.o, d = f.d, K = CONFIG.COLORS, i, R = o.R, A = o.alpha;
    c.setTransform(d, 0, 0, d, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round';
    if (o.pop) this.drawPops(c);
    if (R) {
      var face = this.face || this.dial(d), t = this.t, beat = Math.max(0, 1 - t / 1.2);
      var part = o.intro ? soft((this.age - .15) / 1.35) : 1, body = o.intro ? soft((this.age - .95) / .8) : 1;
      if (part <= 0) return;
      if (part < 1) { c.save(); c.beginPath(); c.moveTo(o.cx, o.cy); c.arc(o.cx, o.cy, this.S, -Math.PI / 2, -Math.PI / 2 + TAU * part); c.closePath(); c.clip(); }
      c.globalAlpha = A * (.8 + .2 * beat); c.drawImage(face, o.cx - this.S / 2, o.cy - this.S / 2, this.S, this.S);
      if (part < 1) {                                            // ujung cahaya yang menggambar lingkaran
        c.restore(); var hx = TAU * part, hg = R * .13;
        for (i = 0; i < 16; i++) {
          var ha = hx - i * .035, hs = hg * (1 - i / 18); if (ha < 0) break;
          c.globalAlpha = (i ? .28 : 1) * (1 - i / 16) * Math.min(1, (1 - part) * 8);
          c.drawImage(glow(K.warm), o.cx + Math.sin(ha) * R * 1.05 - hs, o.cy - Math.cos(ha) * R * 1.05 - hs, hs * 2, hs * 2);
        }
      }
      if (o.intro && this.age < 3) {                             // cahaya saat logo mendarat
        var lit = soft((this.age - .55) / .6) * (1 - soft((this.age - 1.35) / 1.5)), lg = R * (.55 + .35 * lit);
        c.globalAlpha = .5 * lit; c.drawImage(glow(K.gold), o.cx - lg, o.cy - lg, lg * 2, lg * 2);
      }
      if (body <= 0) { this.hub(c); return; }
      /* jarum menit: di 12 saat pergantian, mundur pelan ke 11.58, lalu merapat lagi ke 12 */
      var sec = t / CYCLE * TAU, half = clamp((t - CYCLE * .3) / 2.2, 0, 1); half = half * half * (3 - 2 * half);
      var near = clamp((t - CYCLE * .54) / (CYCLE * .46), 0, 1), min = -TAU / 30 * half * (1 - near), hour = min * .42;
      /* cahaya lembut yang mengikuti jarum detik */
      for (i = 0; i < 18; i++) {
        c.globalAlpha = A * body * .13 * Math.pow(1 - i / 18, 1.6); c.fillStyle = K.gold; c.beginPath(); c.moveTo(o.cx, o.cy);
        c.arc(o.cx, o.cy, R * .97, sec - Math.PI / 2 - (i + 1) * .055, sec - Math.PI / 2 - i * .055 + .004); c.closePath(); c.fill();
      }
      /* jarum meruncing yang bertumpu di poros */
      var hand = function (a, len, wd, col) {
        c.save(); c.translate(o.cx, o.cy); c.rotate(a); c.scale(1, .35 + .65 * body); c.globalAlpha = A * body; c.fillStyle = col;
        c.beginPath(); c.moveTo(0, R * .13); c.lineTo(wd, 0); c.lineTo(wd * .28, -R * len); c.lineTo(-wd * .28, -R * len); c.lineTo(-wd, 0); c.closePath(); c.fill(); c.restore();
      };
      hand(hour, o.hub ? .64 : .5, Math.max(1.8, R * .034), K.gold);
      hand(min, .78, Math.max(1.3, R * .024), K.warm);
      var sx = Math.sin(sec), sy = -Math.cos(sec), G = Math.max(5, R * .075);
      c.strokeStyle = K.gold; c.lineWidth = Math.max(.9, R * .009); c.globalAlpha = A * body;
      c.beginPath(); c.moveTo(o.cx - sx * R * .2, o.cy - sy * R * .2); c.lineTo(o.cx + sx * R * .93, o.cy + sy * R * .93); c.stroke();
      c.globalAlpha = A * .9 * body; c.drawImage(glow(K.warm), o.cx + sx * R * .93 - G, o.cy + sy * R * .93 - G, G * 2, G * 2);
      if (!o.hub) {
        c.globalAlpha = body; c.fillStyle = K.gold; c.beginPath(); c.arc(o.cx, o.cy, Math.max(2.4, R * .042), 0, TAU); c.fill();
        c.fillStyle = '#5E1526'; c.beginPath(); c.arc(o.cx, o.cy, Math.max(1, R * .017), 0, TAU); c.fill();
      } else this.hub(c);
      for (i = 0; i < this.rings.length; i++) {
        if (this.rings[i].t < 0) continue;
        var u = this.rings[i].t / 1.6, e = 1 - Math.pow(1 - u, 3);
        c.globalAlpha = A * .5 * Math.pow(1 - u, 1.6); c.lineWidth = 1.4 * (1 - u) + .3; c.strokeStyle = K.gold;
        c.beginPath(); c.arc(o.cx, o.cy, R * (1.05 + e * .45), 0, TAU); c.stroke();
      }
    }
    for (i = 0; i < this.parts.length; i++) {
      var q = this.parts[i], v = q.t / q.life, al = A * Math.min(1, q.t / .08) * (v < .55 ? 1 : 1 - (v - .55) / .45);
      var cx = Math.cos(q.rx), cy = Math.cos(q.ry), co = Math.cos(q.rz), si = Math.sin(q.rz);
      c.setTransform(d * co * cy, d * si * cy, -d * si * cx, d * co * cx, q.x * d, q.y * d);
      c.globalAlpha = al * (.65 + .35 * Math.abs(cx * cy)); c.fillStyle = cx * cy >= 0 ? q.front : q.back; c.fillRect(-q.w / 2, -q.h / 2, q.w, q.h);
    }
  };

  /* Angka 26 ke 27: angka 2 tetap, angka 6 berputar jadi 7.
     Bentuk angka dari font Playfair Display (SIL Open Font License), ditanam sebagai garis vektor. */
  var DIGIT = {"2": [54.6, "M26.9 0Q34.1 0 39.8 2.5Q45.5 5 48.9 9.9Q52.3 14.7 52.3 21.9Q52.3 29.1 48.7 36.2Q45.1 43.3 39 51.1Q32.9 58.8 25.5 67.8Q18.1 76.8 10.5 87.6H40.9Q45.2 87.6 47.7 85Q50.1 82.3 51 75H54.1Q53.9 76.5 53.8 78.7Q53.7 80.8 53.7 82.7Q53.7 85.5 53.9 89.6Q54.1 93.8 54.6 98.1H25.4Q16.4 98.1 10.9 98Q5.3 97.8 0 98.1V95.4Q4.1 90.8 9.2 84.6Q14.4 78.5 19.6 71.3Q24.9 64.1 29.3 56.3Q33.7 48.5 36.4 40.3Q39.1 32.1 39.1 24Q39.1 17 37 12.3Q34.9 7.6 31.2 5.3Q27.4 3 22.7 3Q17.9 3 13.5 5.3Q9 7.6 7.2 12.2Q10.3 12.8 12.7 14.5Q15.1 16.2 15.1 19.4Q15.1 22.6 12.9 24.5Q10.7 26.5 7.6 26.5Q4.1 26.5 2.2 24.2Q0.4 21.9 0.4 19Q0.4 16.8 1.6 14.1Q2.7 11.4 5.2 8.7Q9.5 3.9 15.3 2Q21.1 0 26.9 0Z"], "6": [61.7, "M36.4 0Q38.9 0 41.2 0.3Q43.5 0.7 45.6 1.3Q47.7 1.9 49.3 2.9Q52 4.2 54.6 6.8Q57.1 9.4 57.1 12.9Q57.1 15.9 54.9 18.1Q52.7 20.2 49.6 20.2Q46.6 20.2 44.4 18.3Q42.3 16.3 42.3 13.3Q42.3 10.9 43.8 8.8Q45.2 6.8 47.8 5.7Q46.2 3.8 42.6 3.1Q39 2.3 36.3 2.3Q31.8 2.3 27.6 4.6Q23.5 6.8 20.2 12.4Q17 18.1 15.1 27.9Q13.2 37.6 13.2 52.7Q13.2 66.4 14.7 75.1Q16.3 83.8 19 88.7Q21.6 93.5 24.9 95.4Q28.3 97.3 31.7 97.3Q36.3 97.3 40.1 94.4Q43.9 91.6 46.2 85.1Q48.5 78.5 48.5 67.8Q48.5 53 44.2 46.5Q39.9 39.9 33.3 39.9Q30.8 39.9 27.9 41Q24.9 42.1 21.9 45Q19 47.8 16.6 53.1Q14.3 58.4 13.2 67L11.5 66.4Q12.5 55.6 16 49.2Q19.4 42.8 24.6 40Q29.8 37.2 35.6 37.2Q42.4 37.2 48.4 40.6Q54.3 43.9 58 50.6Q61.7 57.3 61.7 67.5Q61.7 78.3 57.5 85.5Q53.4 92.7 46.5 96.3Q39.5 100 31.1 100Q16.2 100 8.1 88.5Q0 76.9 0 54.9Q0 37.9 4.6 25.6Q9.2 13.3 17.5 6.7Q25.7 0 36.4 0Z"], "7": [59.9, "M59.9 1.9V4.8Q57.1 10.3 53.3 16.9Q49.5 23.5 45.4 31Q41.4 38.6 38 46.9Q34.5 55.2 32.4 64.1Q30.3 73 30.4 82.3Q30.4 85.6 30.7 88.2Q31 90.9 31 93.1Q31 96.1 29.2 98Q27.4 100 24.6 100Q21.5 100 20 97.7Q18.5 95.4 18.5 92.4Q18.5 83.2 21.2 73.8Q23.9 64.4 28.3 55.1Q32.7 45.8 38 36.9Q43.2 28 48.3 19.9Q53.4 11.8 57.5 4.8L53.7 12.4H17.5Q10.9 12.4 7.6 15.1Q4.3 17.8 3.7 24.6H0.5Q1 20.2 1 13.9Q1 12.1 0.7 8.8Q0.5 5.4 0 1.9Q4.6 2 10.3 2.2Q16 2.3 21.7 2.3Q27.3 2.3 31.5 2.3Q41.6 2.3 47.8 2.2Q54.1 2 59.9 1.9Z"]};
  function digit(n) {
    var g = DIGIT[n], W = n === 2 ? g[0] : 61.7;
    return '<svg viewBox="-2 -5 ' + (W + 4) + ' 110" style="width:' + ((W + 4) / 110).toFixed(3) + 'em"><path transform="translate(' + ((W - g[0]) / 2).toFixed(1) + ' 0)" fill="currentColor" d="' + g[1] + '"></path></svg>';
  }
  function year(host, calm) {
    var e = document.createElement('span'); e.className = 'ny-year';
    e.innerHTML = digit(2) + '<span class="ny-roll"><span>' + digit(6) + digit(7) + '</span></span>'; host.appendChild(e);
    var col = e.lastChild.firstChild, UP = 'translate3d(0,0,0)', DOWN = 'translate3d(0,-1em,0)';
    if (!calm) col.style.transform = UP;                       // mulai dari 26
    function roll(to, ms) {
      if (calm || col.style.transform === to) return;
      var from = col.style.transform; col.style.transform = to;
      if (col.animate) col.animate([{ transform: from }, { transform: to }], { duration: ms, easing: EASE_IN });
    }
    /* tepat pukul 12: 26 ke 27. Dua detik sebelum putaran berikutnya kembali ke 26. */
    return { strike: function () { roll(DOWN, 950); }, before: function () { roll(UP, 700); } };
  }

  /* ---------- KONFETI ---------- */
  /* o: area {x,y,w,h}, count, loop = jatuh terus; atau time + from {x,y} = semburan sekali */
  function Confetti(o) {
    var K = CONFIG.COLORS, palette = [K.gold, K.gold, K.wine, K.wine, K.tan];
    this.o = o; this.t = 0; this.done = false; this.parts = [];
    for (var i = 0; i < o.count; i++) {
      var col = pick(palette), p = {
        wait: 0,
        w: rnd(3.4, 5.2), h: rnd(5.4, 8.6), front: col, back: shade(col, .86),
        rx: Math.random() * TAU, ry: Math.random() * TAU, rz: rnd(-.6, .6),
        wx: rnd(2.2, 4.6) * pick([-1, 1]), wy: rnd(1.6, 3.8) * pick([-1, 1]), wz: rnd(-.5, .5),
        sway: rnd(7, 17), sf: rnd(.38, .72) * TAU, sp: Math.random() * TAU, t: 0, vx: 0
      };
      if (o.from) {
        var a = -Math.PI / 2 + rnd(-1.25, 1.25), v = rnd(280, 560);
        p.x = o.from.x; p.y = o.from.y; p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v; p.term = rnd(90, 150); p.sway *= .4;
      } else {
        /* sudah tersebar sejak awal, jadi tidak ada jeda kosong */
        p.x = o.area.x + (i + Math.random()) / o.count * o.area.w; p.y = o.area.y + rnd(-.05, 1) * o.area.h;
        p.term = rnd(24, 46); p.vy = p.term; p.t = rnd(0, 6); p.rx = Math.random() * TAU;
        p.wx *= .62; p.wy *= .62; p.sway *= 1.25; p.sf *= .62;
        p.curl = i % 4 === 0; p.soft = col === K.wine ? .5 : 1;
      }
      this.parts.push(p);
    }
  }
  Confetti.prototype.step = function (dt) {
    this.t += dt;
    var o = this.o, ease = 1 - Math.exp(-(o.from ? 4.6 : 2.4) * dt);
    this.parts.forEach(function (p) {
      if (p.wait > 0) { p.wait -= dt; return; }
      p.t += dt; p.rx += p.wx * dt; p.ry += p.wy * dt; p.rz += p.wz * dt;
      /* keping yang rebah menahan angin, jadi jatuhnya melambat lalu menukik lagi */
      var face = Math.abs(Math.cos(p.rx));
      p.vy += (p.term * (1.28 - .56 * face) - p.vy) * ease;
      p.vx += (0 - p.vx) * ease;
      p.x += p.vx * dt; p.y += p.vy * dt;
    });
    if (o.loop) this.parts.forEach(function (p) {
      if (p.y > o.area.y + o.area.h + 8) { p.y = o.area.y - 10; p.x = o.area.x + rnd(.02, .98) * o.area.w; p.t = 0; }
    });
    else this.done = this.t >= o.time;
  };
  Confetti.prototype.thin = function () { this.parts = this.parts.filter(function (_, i) { return i % 2; }); };
  Confetti.prototype.draw = function (f) {
    var c = f.c, o = this.o, d = f.d, bottom = o.area.y + o.area.h;
    var all = o.loop ? 1 : clamp((o.time - this.t) / .5, 0, 1);
    all = all * all * (3 - 2 * all);
    for (var i = 0; i < this.parts.length; i++) {
      var p = this.parts[i];
      if (p.wait > 0) continue;
      var a = all * (o.alpha || 1) * (p.soft || 1) * clamp(p.t / .18, 0, 1) * clamp((bottom - p.y) / 34, 0, 1);
      if (a <= .01) continue;
      var cx = Math.cos(p.rx), cy = Math.cos(p.ry), x = p.x + Math.sin(p.t * p.sf + p.sp) * p.sway * Math.min(1, p.t * 1.4);
      var rz = p.rz + Math.sin(p.t * p.sf + p.sp) * .35, co = Math.cos(rz), si = Math.sin(rz);
      /* putaran rotateX dan rotateY diproyeksikan ke bidang layar */
      c.setTransform(d * co * cy, d * si * cy, -d * si * cx, d * co * cx, x * d, p.y * d);
      c.globalAlpha = a * (.72 + .28 * Math.abs(cx * cy));
      if (p.curl) {                                  // pita keriting: spiral tipis yang ikut berputar
        c.setTransform(d * co, d * si, -d * si, d * co, x * d, p.y * d);
        c.globalAlpha = a * .8; c.lineWidth = 1.4; c.lineCap = 'round'; c.strokeStyle = CONFIG.COLORS.gold; c.beginPath();
        for (var k = 0; k <= 22; k++) { var kx = (k - 11) * .95, ky = Math.sin(k * .85 + p.rx * 1.6) * 3.2; k ? c.lineTo(kx, ky) : c.moveTo(kx, ky); }
        c.stroke(); continue;
      }
      c.fillStyle = cx * cy >= 0 ? p.front : p.back;
      c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    }
  };

  /* ---------- UCAPAN ---------- */
  function toast(root, calm) {
    var el = document.createElement('div'), timer, gone = false;
    el.className = 'ny-toast'; el.setAttribute('role', 'status');
    el.innerHTML = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3v5M12 16v5M3 12h5M16 12h5M5.8 5.8l3.2 3.2M15 15l3.2 3.2M5.8 18.2L9 15M15 9l3.2-3.2"></path></svg><span></span><button type="button" aria-label="Tutup ucapan"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg></button>';
    el.querySelector('span').textContent = CONFIG.GREETING;
    root.appendChild(el);
    var off = calm ? 'none' : 'translate3d(0,-64px,0)';
    el.animate([{ opacity: 0, transform: off }, { opacity: 1, transform: 'none' }], { duration: 380, easing: EASE_IN });
    function close() {
      if (gone) return; gone = true; clearTimeout(timer);
      var a = el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: off }], { duration: 240, easing: EASE_OUT, fill: 'forwards' });
      a.onfinish = function () { if (el.parentNode) el.parentNode.removeChild(el); };
    }
    el.querySelector('button').addEventListener('click', close);
    timer = setTimeout(close, 4000);
    return { remove: function () { gone = true; clearTimeout(timer); if (el.parentNode) el.parentNode.removeChild(el); } };
  }

  /* ---------- MASUK HALAMAN, STAGGER, KILAU ---------- */
  function isRow(el) { return el.nodeType === 1 && el.offsetHeight > 0 && getComputedStyle(el).position !== 'absolute'; }
  function listOf(box) {            // daftar = 3 saudara atau lebih dengan tag sama dan tinggi mirip
    var q = [box];
    while (q.length) {
      var n = q.shift(), kids = [].filter.call(n.children, isRow);
      if (kids.length >= 3) {
        var h = kids[0].offsetHeight, same = kids.every(function (k) { return k.tagName === kids[0].tagName && Math.abs(k.offsetHeight - h) <= 14; });
        if (same && h >= 28) return kids;
      }
      if (n.tagName !== 'SVG' && n.tagName !== 'BUTTON' && n.tagName !== 'A') q.push.apply(q, kids);
    }
    return null;
  }
  function enter(root, calm, withLists) {
    var box = root.querySelector('[data-vscroll]') || root, order = 0, anims = [];
    function show(el, i, y) {
      if (!el.animate) return;
      anims.push(el.animate(calm ? [{ opacity: 0 }, { opacity: 1 }]
        : [{ opacity: 0, transform: 'translate3d(0,' + y + 'px,0)' }, { opacity: 1, transform: 'none' }],
        { duration: calm ? 200 : 360, delay: calm ? 0 : Math.min(i, 7) * 35, easing: EASE_IN, fill: 'backwards' }));
    }
    [].filter.call(box.children, isRow).forEach(function (sec) {
      if (sec.classList.contains('ap-head') || sec.tagName === 'NAV' || sec.offsetTop > root.clientHeight) return;
      if (sec.querySelector('.ap-head') && box === root) return;
      var rows = withLists && listOf(sec);
      if (rows) rows.forEach(function (r) { show(r, order++, 10); });
      else show(sec, order++, 12);
    });
    return anims;
  }
  /* ---------- MENGHIAS LAYAR ---------- */
  function own(el) { return el.nodeType === 1 && /(^| )ny-/.test(el.className && el.className.baseVal === undefined ? el.className : ''); }
  function add(host, cls, html) {
    var e = document.createElement('span'); e.className = cls; e.setAttribute('aria-hidden', 'true');
    if (html) e.innerHTML = html; host.appendChild(e); return e;
  }
  function dress(root, eng, calm, o) {
    var live = CONFIG.AMBIENT && !calm, shows = 0;
    function put(scene, surface) { live ? eng.play(scene, surface) : scene.draw(surface); }
    /* kartu dan header marun */
    [].forEach.call(root.querySelectorAll('.ap-batik'), function (b) {
      var w = b.clientWidth, h = b.clientHeight, nx = b.nextElementSibling, over = 0;
      if (nx) over = Math.max(0, -parseFloat(getComputedStyle(nx).marginTop) || 0);
      if (w < 150 || h < 56) return;
      if (b.querySelector(':scope > .ny-layer')) { shows++; return; }
      if (shows >= 2) return;
      shows++;
      var H = h - over, round = w === h, home = o.scene === 'beranda' && shows === 1;
      var r = round ? w * .44 : home ? 60 : clamp(H * .42, 34, 54), x = round ? w / 2 : home ? w - 68 : w - r - 16, y = round ? h / 2 : home ? H * .52 : H * .5;
      b.style.setProperty('--ny-cx', x + 'px'); b.style.setProperty('--ny-cy', y + 'px');
      var roll = null;
      if (home) { var box = add(b, 'ny-card-year'); box.style.left = x + 'px'; box.style.top = y + 'px'; roll = year(box, !live); }
      put(new Midnight(w, H, { cx: x, cy: y, R: r, n: round ? 22 : 12, alpha: round || home ? .9 : .62, first: 2.6 + (shows - 1) * 2.2, year: roll,
        pop: { zones: round ? [[.2, .42, .16, .4], [.58, .8, .2, .44], [.3, .7, .62, .8]] : [[.6, .68, .2, .5], [.86, .95, .2, .45], [.5, .58, .16, .34], [.72, .8, .24, .5]],
          r: round ? [24, 36] : [clamp(H * .17, 16, 23), clamp(H * .25, 22, 32)], every: [2.8, 4.2], alpha: round ? .8 : .55, many: round ? 3 : 2 } }), eng.surface(b, H));
    });
    /* kartu putih: piringan jam di sudut */
    var i = 0;
    [].forEach.call(root.querySelectorAll('.ap-card,nav[aria-label="Aksi saldo"]'), function (k) {
      if (k.hasAttribute('data-ny-card') && k.querySelector(':scope > .ny-corner')) { i++; return; }
      if (k.offsetHeight < 60 || k.offsetWidth < 150 || getComputedStyle(k).position === 'static') return;
      k.setAttribute('data-ny-card', '');
      add(k, 'ny-corner').style.setProperty('--ny-d', (-(i++ % 5) * 7) + 's');
    });
  }

  /* ---------- PEMBUKA SEBELUM MASUK APP (Splash) ----------
     0,2 dtk lingkaran jam digambar cahaya emas, 0,5 dtk logo berputar masuk seperti koin,
     1,3 dtk nama app dan tagline naik, 3,1 dtk tepat pukul 12: 26 jadi 27 dan bunga api mekar.
     Layar tetap bisa ditekan sejak awal. */
  function opening(root, logo, wish, night) {
    var list = [];
    function go(el, frames, delay, ms, ease) {
      if (!el || !el.animate) return;
      var a = el.animate(frames, { duration: ms, delay: delay, easing: ease || EASE_IN, fill: 'backwards' }); a.pause(); list.push(a);
    }
    function rise(el, delay, y) {
      if (el) go(el, [{ opacity: 0, transform: 'translate3d(0,' + y + 'px,0)' }, { opacity: getComputedStyle(el).opacity, transform: 'none' }], delay, 950);
    }
    go(night, [{ opacity: 0 }, { opacity: 1 }], 0, 1500, 'ease-out');
    go(logo, [{ opacity: 0, transform: 'perspective(700px) rotateY(-540deg) scale(.35)' }, { opacity: 1, offset: .25 }, { opacity: 1, transform: 'perspective(700px) rotateY(0deg) scale(1)' }], 450, 1900, 'cubic-bezier(0.2, 0.8, 0.2, 1)');
    var kids = logo.parentElement ? logo.parentElement.children : [];
    rise(kids[1], 1350, 18); rise(kids[2], 1560, 14);
    rise(wish.querySelector('.ny-year'), 1150, 16);
    rise(wish.firstElementChild, 3150, 10);
    var link = root.querySelector('a'), foot = link && link.nextElementSibling;
    if (foot && !own(foot)) rise(foot, 1900, 10);
    return list;
  }

  /* ---------- PINTU MASUK ---------- */
  window.initNewYear = function (opt) {
    if (!active()) return NOOP;
    var level = opt.level, root = opt.root || document.querySelector('[data-ny-root]');
    if (!root) return NOOP;
    var calm = reduced(), scene = opt.scene || '', trash = [], dead = false, queued = 0;
    root.setAttribute('data-ny', level);
    if (scene === 'kamera') root.setAttribute('data-ny-cam', '');     // layar kamera tetap gelap seperti aslinya
    var eng = new Engine(root), live = CONFIG.AMBIENT && !calm;
    var w = root.clientWidth, h = root.clientHeight;

    dress(root, eng, calm, opt);
    /* langkah baru di layar yang sama (misalnya halaman sukses) ikut dihias */
    var mo = new MutationObserver(function (ms) {
      if (queued || !ms.some(function (m) { return [].some.call(m.addedNodes, function (n) { return n.nodeType === 1 && !own(n); }); })) return;
      queued = requestAnimationFrame(function () { queued = 0; if (!dead) dress(root, eng, calm, opt); });
    });
    mo.observe(root, { childList: true, subtree: true });

    if (scene === 'splash' || scene === 'malam') {
      var night = add(root, 'ny-satin'); trash.push(night);
      var opts, big = scene === 'splash';
      if (big) {
        var wish = add(root, 'ny-wish', '<span>Selamat Tahun Baru</span>'); trash.push(wish);
        var logo = root.querySelector('.ap-logo') || root, ly = 0, n = logo;
        while (n && n !== root) { ly += n.offsetTop; n = n.offsetParent; }
        opts = { cx: w / 2, cy: ly + logo.offsetHeight / 2, R: 142, nums: [12, 3, 9], n: 34, alpha: .85, first: 3.1, intro: live, hub: 62, pop: { zones: [[.08, .2, .1, .19], [.8, .92, .08, .18], [.16, .36, .7, .8], [.64, .86, .66, .76], [.42, .58, .72, .82]], r: [38, 60], every: [1.7, 2.8], alpha: .85 }, year: year(wish, !live) };
      } else opts = { cx: 0, cy: 0, R: 0, n: 0, alpha: .85, pop: { zones: [[.2, .4, .72, .8], [.62, .82, .7, .78]], r: [28, 42], every: [2.2, 3.4], alpha: .8 } };
      var sf = eng.surface(root), mid = new Midnight(w, h, opts);
      if (big && live) {
        var scenes = opening(root, logo, wish, night); trash.push({ remove: function () { scenes.forEach(function (a) { a.cancel(); }); } });
        eng.whenSeen(function () { if (dead) return; scenes.forEach(function (a) { a.play(); }); eng.play(mid, sf); });
      } else live ? eng.play(mid, sf) : mid.draw(sf);
    } else if (live && scene !== 'kamera') {
      eng.play(new Confetti({ area: { x: 0, y: 0, w: w, h: h }, count: level === 'A' ? 22 : level === 'B' ? 14 : 10, loop: true, alpha: level === 'C' ? .7 : .9 }), eng.surface(root));
    }
    if (scene === 'beranda') eng.whenSeen(function () { if (!dead && oncePerSession(opt.key || scene)) trash.push(toast(root, calm)); });
    if (level === 'B') enter(root, calm, true);

    return {
      success: function () {
        if (dead || calm) return;
        requestAnimationFrame(function () {
          if (dead) return;
          var base = root.getBoundingClientRect(), zoom = base.width / root.offsetWidth || 1, from = { x: w / 2, y: 84 };
          var mark = [].find.call(root.querySelectorAll('[data-vscroll] span'), function (e) { return e.offsetWidth >= 56 && e.offsetWidth <= 96 && e.offsetWidth === e.offsetHeight; });
          if (mark) { var r = mark.getBoundingClientRect(); from = { x: (r.left + r.width / 2 - base.left) / zoom, y: (r.top + r.height / 2 - base.top) / zoom }; }
          var H = Math.min(h, 360);
          eng.play(new Confetti({ area: { x: 0, y: 0, w: w, h: H }, time: 1.6, count: 34, from: from }), eng.surface(root, H));
        });
      },
      destroy: function () {
        dead = true; mo.disconnect(); eng.destroy();
        trash.forEach(function (x) { x.remove(); });
        [].forEach.call(root.querySelectorAll('.ny-corner,.ny-card-year,.ny-layer'), function (x) { x.remove(); });
        root.removeAttribute('data-ny');
      }
    };
  };
})();
