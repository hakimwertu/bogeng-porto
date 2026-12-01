import { useRef } from 'react';
import { motion } from 'framer-motion';
import { sfx } from '../lib/sound';

/** Dari video referensi #4 (cakram yang bisa dilempar): stiker skill yang bisa di-drag & dilempar. */
const STICKERS = [
  { t: 'UI/UX', c: 'var(--accent)', shape: 'disc' },
  { t: 'React', c: '#58c4dc', shape: 'disc' },
  { t: 'Ikon 3D', c: '#d7ff3a', shape: 'disc' },
  { t: 'Figma', c: '#a259ff', shape: 'tag' },
  { t: 'Motion', c: '#f1ece4', shape: 'tag' },
  { t: 'HTML/CSS', c: '#ff8a00', shape: 'disc' },
  { t: 'Design System', c: '#2b4cff', shape: 'tag' },
];

export default function DragStickers() {
  const box = useRef(null);
  return (
    <div className="stickers" ref={box}>
      <p className="mono muted stickers-hint">← lempar stikernya →</p>
      {STICKERS.map((s, i) => (
        <motion.button
          type="button"
          key={s.t}
          className={`sticker is-${s.shape}`}
          style={{ '--c': s.c, left: `${8 + ((i * 13) % 76)}%`, top: `${12 + ((i * 29) % 58)}%`, rotate: ((i * 37) % 40) - 20 }}
          drag
          dragConstraints={box}
          dragElastic={0.25}
          dragTransition={{ power: 0.35, timeConstant: 260, bounceStiffness: 300, bounceDamping: 14 }}
          whileDrag={{ scale: 1.12, zIndex: 20, cursor: 'grabbing' }}
          whileHover={{ scale: 1.05, rotate: 0 }}
          onDragStart={() => sfx.key('a')}
          onDragEnd={() => sfx.pop(i)}
          data-cursor="Tarik"
          aria-label={s.t}
        >
          <span>{s.t}</span>
        </motion.button>
      ))}
    </div>
  );
}
