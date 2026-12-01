import { useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';
import { useApp, useReducedMotion } from '../lib/hooks';
import { sfx } from '../lib/sound';

/**
 * Animasi huruf memantul, diterjemahkan langsung dari expression After Effects di video referensi:
 *
 *   amp = 70; freq = 2.5; decay = 6; delay = 0.06;
 *   charDelay = textIndex * delay;
 *   t = Math.max(0, time - inPoint - charDelay);
 *   bounce = Math.exp(-decay * t) * Math.cos(freq * 2 * Math.PI * t);
 *   100 * bounce            ← pengaruh animator per huruf (100 = penuh, 0 = diam)
 *
 * Animator-nya menggeser posisi + blur + transparansi, jadi huruf "jatuh" lalu memantul-mantul ke tempatnya.
 * variant "scale" memakai expression kedua (skala melenting): s = amplitude * cos(freq·t·2π) / e^(decay·t)
 */
export default function BounceText({
  text,
  className = '',
  amp = 70,
  freq = 2.5,
  decay = 6,
  delay = 0.06,
  variant = 'drop', // 'drop' | 'slide' | 'scale'
  start: startProp = true,
  once = true,
  sound = true,
  as: Tag = 'span',
}) {
  const { started } = useApp();
  const ref = useRef(null);
  const inView = useInView(ref, { once, amount: 0.4 });
  const reduced = useReducedMotion();
  const go = startProp && started && inView;

  useEffect(() => {
    const chars = [...ref.current.querySelectorAll('.bt-c')];
    const set = (el, k, pending = false) => {
      // k: pengaruh animator (-1..1), 1 = penuh
      const blur = Math.min(10, Math.abs(k) * 10);
      const op = Math.max(0, 1 - Math.max(0, k));
      if (variant === 'scale') {
        const sc = pending ? 0 : 1 - k * (amp / 100);
        el.style.transform = `scale(${Math.max(0, sc).toFixed(3)})`;
        el.style.opacity = pending ? 0 : 1;
      } else if (variant === 'slide') {
        el.style.transform = `translate3d(${(k * amp * 0.012).toFixed(3)}em,0,0)`;
        el.style.opacity = op.toFixed(3);
      } else {
        el.style.transform = `translate3d(0,${(k * amp * 0.012).toFixed(3)}em,0)`;
        el.style.opacity = op.toFixed(3);
      }
      el.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : 'none';
    };
    let t0 = null;
    if (reduced) {
      chars.forEach((c) => set(c, 0));
      return;
    }
    if (!go) {
      chars.forEach((c) => set(c, 1, true));
      return;
    }
    let raf;
    const played = new Set();
    const loop = (now) => {
      if (t0 === null) t0 = now;
      const time = (now - t0) / 1000;
      let alive = false;
      chars.forEach((c, i) => {
        const charDelay = i * delay;
        const raw = time - charDelay;
        const t = Math.max(0, raw);
        // sama persis dengan expression: e^(-decay·t) · cos(freq·2π·t)
        const b = raw < 0 ? 1 : Math.exp(-decay * t) * Math.cos(freq * 2 * Math.PI * t);
        if (raw >= 0 && !played.has(i) && c.textContent.trim()) {
          played.add(i);
          if (sound && i % 2 === 0) sfx.pop(i);
        }
        if (raw < 0 || Math.abs(b) > 0.002) alive = true;
        set(c, b, raw < 0);
      });
      if (alive) raf = requestAnimationFrame(loop);
      else chars.forEach((c) => set(c, 0));
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [go, reduced, amp, freq, decay, delay, variant, sound]);

  const words = text.split(' ');
  return (
    <Tag ref={ref} className={`bt ${className}`} aria-label={text}>
      {words.map((w, wi) => (
        <span className="bt-w" key={wi} aria-hidden="true">
          {[...w].map((ch, ci) => (
            <span
              className="bt-c"
              key={ci}
              onPointerEnter={(e) => {
                const el = e.currentTarget.firstChild;
                if (!el || el.classList.contains('jump')) return;
                el.classList.add('jump');
                sfx.tick();
                setTimeout(() => el.classList.remove('jump'), 650);
              }}
            >
              <span className="bt-i">
              {ch}</span>
            </span>
          ))}
          {wi < words.length - 1 && <span className="bt-c bt-sp">{' '}</span>}
        </span>
      ))}
    </Tag>
  );
}
