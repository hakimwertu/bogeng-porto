import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageWrap from '../components/PageWrap';
import SplitReveal from '../components/SplitReveal';
import Typewriter from '../components/Typewriter';
import Img from '../components/Img';
import BounceText from '../components/BounceText';
import ScatterField from '../components/ScatterField';
import AlbumFolder from '../components/AlbumFolder';
import { useCollection } from '../lib/store';
import { useEffect, useState } from 'react';
import { fmtDate } from '../lib/hooks';
import { sfx } from '../lib/sound';

// foto yang melayang: momen saja. Dari desain grafis cukup mockup paper bag.
const BAG = '/cases/desain-grafis/img/bag-paper-bag-mockup-myaspri-x-aspripay.webp';
const floats = (u) => u && (!u.startsWith('/cases/desain-grafis/') || u === BAG);

export default function Albums() {
  const { items: albums, loading } = useCollection('albums');
  const { items: photos } = useCollection('photos');
  return (
    <PageWrap className="albums-page">
      <ScatterField images={[...new Set([...albums.map((a) => a.cover_url), ...photos.map((p) => p.url)].filter(floats))]}>
        <p className="eyebrow mono"><span>{String(albums.length).padStart(2, '0')}</span> Album</p>
        <h1 className="h1">
          <BounceText text="Album" className="display" /> <SplitReveal text="& momen" className="serif it" delay={0.25} />
        </h1>
        <p className="lead mono">
          <Typewriter lines="> foto, momen, dan catatan kecil di baliknya." speed={40} />
        </p>
        <p className="mono muted scroll-hint">scroll ↓</p>
      </ScatterField>
      <section className="afolders shelf-row section">
        {loading && <p className="muted mono">memuat…</p>}
        {albums.map((a, i) => (
          <AlbumFolder key={a.id} album={a} photos={photos.filter((p) => p.album_id === a.id)} i={i} />
        ))}
        {!loading && albums.length === 0 && <p className="muted">Belum ada album.</p>}
      </section>
      <p className="mono muted shelf-hint afolders-hint">Arahkan untuk mengintip · klik untuk membuka · klik foto untuk melihat</p>
    </PageWrap>
  );
}
