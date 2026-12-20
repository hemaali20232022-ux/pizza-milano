import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  SlidersHorizontal,
} from 'lucide-react';
import { PIZZAS } from '../data/pizzas';
import { TRANSLATIONS } from '../data/translations';
import { Language, PizzaItem } from '../types/pizza';

interface SignatureCarouselProps {
  lang: Language;
  onQuickAddToCart: (pizza: PizzaItem) => void;
  onCustomizePizza: (pizza: PizzaItem) => void;
}

const CAROUSEL_IDS = [
  'milano',
  'shrimp',
  'calamari',
  'chicken-ranch',
  'chicken-bbq',
  'pazza',
] as const;

export const SignatureCarousel: React.FC<SignatureCarouselProps> = ({
  lang,
  onQuickAddToCart,
  onCustomizePizza,
}) => {
  const t = TRANSLATIONS[lang];
  const [headlineIdx, setHeadlineIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const items = useMemo(
    () =>
      CAROUSEL_IDS.map((id) => PIZZAS.find((p) => p.id === id)).filter(
        (p): p is PizzaItem => Boolean(p && p.imagePath)
      ),
    []
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeadlineIdx((prev) => (prev + 1) % t.carouselHeadlines.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [t.carouselHeadlines.length]);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const isRtl = lang === 'ar';
    const step = 300;
    const signed =
      direction === 'next' ? (isRtl ? -step : step) : isRtl ? step : -step;
    el.scrollBy({ left: signed, behavior: 'smooth' });
  };

  return (
    <section id="chef-carousel" className="signature-carousel-section">
      <div className="sig-carousel-inner">
        <div className="sig-carousel-head">
          <div>
            <span className="sig-carousel-eyebrow">{t.carouselEyebrow}</span>
            <h2
              key={headlineIdx}
              className={`sig-carousel-headline ${lang === 'en' ? 'is-condensed' : ''}`}
            >
              {t.carouselHeadlines[headlineIdx]}
            </h2>
            <p className="sig-carousel-sub">{t.carouselSubtitle}</p>
          </div>

          <div className="sig-carousel-arrows">
            <button
              type="button"
              className="hero-arrow-btn"
              onClick={() => scrollTrack('prev')}
              aria-label={t.prevDish}
            >
              {lang === 'ar' ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            </button>
            <button
              type="button"
              className="hero-arrow-btn"
              onClick={() => scrollTrack('next')}
              aria-label={t.nextDish}
            >
              {lang === 'ar' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
            </button>
          </div>
        </div>

        <div className="sig-carousel-track" ref={trackRef}>
          {items.map((pizza, idx) => (
            <article key={pizza.id} className="numbered-sig-card">
              <span className="numbered-sig-index" aria-hidden="true">
                {String(idx + 1).padStart(2, '0')}
              </span>

              <div className="numbered-sig-media">
                <div className="numbered-sig-glow" aria-hidden="true" />
                <img
                  src={pizza.imagePath!}
                  alt={lang === 'ar' ? pizza.nameAr : pizza.nameEn}
                  loading="lazy"
                />
              </div>

              <div className="numbered-sig-body">
                <div className="numbered-sig-meta">
                  <span className="numbered-sig-price">
                    {pizza.priceEgp} {t.currency}
                  </span>
                  <h3 className={lang === 'en' ? 'is-condensed' : ''}>
                    {lang === 'ar' ? pizza.nameAr : pizza.nameEn}
                  </h3>
                  <p>{lang === 'ar' ? pizza.ingredientsAr : pizza.ingredientsEn}</p>
                </div>

                <div className="numbered-sig-actions">
                  <button
                    type="button"
                    className="btn-editorial-gold sig-card-cta"
                    onClick={() => onQuickAddToCart(pizza)}
                  >
                    <ShoppingBag size={14} />
                    <span>{t.quickAddCartBtn}</span>
                  </button>
                  <button
                    type="button"
                    className="btn-editorial-outline sig-card-cta"
                    onClick={() => onCustomizePizza(pizza)}
                  >
                    <SlidersHorizontal size={14} />
                    <span>{t.customizeBtn}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
