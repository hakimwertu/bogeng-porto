import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useApp, useSfx, useFinePointer } from '../lib/hooks';

/** Info kecil: suara aktif, tekan M untuk mute (muncul sebentar, dan setiap status suara berubah). */
export default function SoundHint() {
  const { started } = useApp();
  const sfx = useSfx();
  const fine = useFinePointer();
  const [show, setShow] = useState(false);
  const [first, setFirst] = useState(true);

  useEffect(() => {
    if (!started) return;
    setShow(true);
    const t = setTimeout(() => {
      setShow(false);
      setFirst(false);
    }, first ? (fine ? 6000 : 3200) : 2000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, sfx.enabled]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="sound-hint mono"
          initial={{ y: 30, opacity: 0, filter: 'blur(8px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: 20, opacity: 0, filter: 'blur(8px)' }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          role="status"
        >
          <span className={`eq ${sfx.enabled ? 'is-on-eq' : ''}`} aria-hidden="true"><i /><i /><i /><i /></span>
          {fine ? (
            <>
              {sfx.enabled ? <span>Suara aktif · tekan <kbd>M</kbd> untuk mute · <kbd>L</kbd> lagu</span> : <span>Suara mati · tekan <kbd>M</kbd> untuk menyalakan</span>}
              {first && <span className="muted"> · <kbd>F</kbd> layar penuh</span>}
            </>
          ) : (
            <span>{sfx.enabled ? 'Suara aktif · ketuk ikon nada untuk lagu' : 'Suara mati'}</span>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
