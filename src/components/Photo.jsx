import { useState } from 'react';
import Bouquet from './Bouquet.jsx';
import { palette } from '../data/arrangements.js';

const widths = [400, 700, 1000, 1400];

// A credited photo. ratio is [width, height]; it reserves the space before the
// image arrives, so the page does not jump while loading.
export default function Photo({ photo, ratio = [4, 5], sizes, className = '' }) {
  const [failed, setFailed] = useState(false);
  const url = (w) =>
    `https://images.unsplash.com/${photo.id}?auto=format&fit=crop&q=75&w=${w}&h=${Math.round((w * ratio[1]) / ratio[0])}`;

  return (
    <figure className={`photo ${className}`} style={{ aspectRatio: `${ratio[0]} / ${ratio[1]}` }}>
      {failed ? (
        // if the photo can't load, show the drawn flowers instead of a broken image
        <Bouquet seed={photo.alt.length} colors={Object.values(palette)} />
      ) : (
        <>
          <img
            src={url(700)}
            srcSet={widths.map((w) => `${url(w)} ${w}w`).join(', ')}
            sizes={sizes}
            width={ratio[0] * 100}
            height={ratio[1] * 100}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
          <figcaption>
            <a href={photo.page} target="_blank" rel="noreferrer">
              Photo: {photo.by} / Unsplash
            </a>
          </figcaption>
        </>
      )}
    </figure>
  );
}
