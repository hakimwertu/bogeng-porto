import { useState } from 'react';
import { useUrl } from '../lib/store';

// Gambar statis dari public/, dengan fade-in.
export default function Img({ src, alt = '', className = '', ...rest }) {
  const url = useUrl(src);
  const [loaded, setLoaded] = useState(false);
  if (!url) return <div className={`img-ph ${className}`} aria-hidden="true" />;
  return (
    <img
      src={url}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      className={`img ${loaded ? 'is-loaded' : ''} ${className}`}
      {...rest}
    />
  );
}
