import React, { useState } from 'react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types/pizza';

interface ExpandingGalleryStripsProps {
  lang: Language;
}

const GALLERY_MEDIA = [
  {
    src: RESTAURANT_INFO.assets.background,
    mode: 'cover' as const,
    bg: '#1a110e',
  },
  {
    src: RESTAURANT_INFO.assets.brandDesign,
    mode: 'cover' as const,
    bg: '#48060f',
  },
  {
    src: '/assets/pizzas/milano.png',
    mode: 'contain' as const,
    bg: 'radial-gradient(circle at 50% 45%, #8f1624 0%, #3a070d 72%, #1d090a 100%)',
  },
  {
    src: RESTAURANT_INFO.assets.boxClosed,
    mode: 'contain' as const,
    bg: 'radial-gradient(circle at 50% 42%, #3a271f 0%, #1a110e 78%)',
  },
  {
    src: '/assets/pizzas/shrimp.png',
    mode: 'contain' as const,
    bg: 'radial-gradient(circle at 50% 45%, #5b1812 0%, #24100c 75%)',
  },
];

export const ExpandingGalleryStrips: React.FC<ExpandingGalleryStripsProps> = ({
  lang,
}) => {
  const t = TRANSLATIONS[lang];
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="gallery-strips-section">
      <div className="editorial-section-head">
        <span className="editorial-eyebrow-dark">{t.galleryEyebrow}</span>
        <h2 className={`editorial-title-dark ${lang === 'en' ? 'is-condensed' : ''}`}>
          {t.galleryTitle}
        </h2>
      </div>

      <div className="gallery-strips-row" role="list">
        {GALLERY_MEDIA.map((media, idx) => {
          const copy = t.galleryItems[idx];
          const isActive = idx === activeIdx;
          return (
            <button
              key={media.src}
              type="button"
              role="listitem"
              className={`gallery-strip-panel ${isActive ? 'is-active' : ''}`}
              style={{ background: media.bg }}
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
            >
              <img
                src={media.src}
                alt={copy.title}
                className={media.mode === 'contain' ? 'strip-img-contain' : 'strip-img-cover'}
                loading="lazy"
              />
              <div className="strip-overlay" />
              <div className="strip-copy">
                <span className="strip-index">0{idx + 1}</span>
                <strong className={lang === 'en' ? 'is-condensed' : ''}>
                  {copy.title}
                </strong>
                <p>{copy.caption}</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
