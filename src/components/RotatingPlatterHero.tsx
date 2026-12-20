import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Plus,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { PIZZAS } from '../data/pizzas';
import { RESTAURANT_INFO } from '../data/restaurant';
import { TRANSLATIONS } from '../data/translations';
import { Language, PizzaItem } from '../types/pizza';

interface RotatingPlatterHeroProps {
  lang: Language;
  onCustomizePizza: (pizza: PizzaItem) => void;
  onAddToTable: (pizza: PizzaItem) => void;
  onScrollToTable: () => void;
}

const HERO_IDS = [
  'milano',
  'shrimp',
  'chicken-ranch',
  'margherita',
  'mix-cheese',
  'pazza',
] as const;

export const RotatingPlatterHero: React.FC<RotatingPlatterHeroProps> = ({
  lang,
  onCustomizePizza,
  onAddToTable,
  onScrollToTable,
}) => {
  const t = TRANSLATIONS[lang];
  const featured = useMemo(
    () =>
      HERO_IDS.map((id) => PIZZAS.find((p) => p.id === id)).filter(
        (p): p is PizzaItem => Boolean(p && p.imagePath)
      ),
    []
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [rotationDeg, setRotationDeg] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const stepDeg = featured.length > 0 ? 360 / featured.length : 60;

  const goToIndex = (nextIdx: number) => {
    const len = featured.length;
    if (len === 0) return;
    const normalized = ((nextIdx % len) + len) % len;
    const delta = normalized - activeIndex;
    const shortestDelta =
      delta > len / 2 ? delta - len : delta < -len / 2 ? delta + len : delta;
    setActiveIndex(normalized);
    setRotationDeg((prev) => prev - shortestDelta * stepDeg);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % featured.length);
    setRotationDeg((prev) => prev - stepDeg);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + featured.length) % featured.length);
    setRotationDeg((prev) => prev + stepDeg);
  };

  useEffect(() => {
    if (isPaused || featured.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featured.length);
      setRotationDeg((prev) => prev - stepDeg);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, featured.length, stepDeg]);

  const activePizza = featured[activeIndex] ?? PIZZAS[0];
  const pizzaName = lang === 'ar' ? activePizza.nameAr : activePizza.nameEn;
  const pizzaIngredients =
    lang === 'ar' ? activePizza.ingredientsAr : activePizza.ingredientsEn;

  return (
    <section
      id="hero"
      className="editorial-hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="hero-inner">
        {/* Dark Maroon Editorial Info Panel */}
        <div className="hero-copy-panel">
          <div className="hero-badges">
            <span className="hero-meta-badge">
              <MapPin size={13} />
              <span>{lang === 'ar' ? RESTAURANT_INFO.cityAr : RESTAURANT_INFO.cityEn}</span>
            </span>
            <span className="hero-meta-badge">
              <Clock size={13} />
              <span>{lang === 'ar' ? RESTAURANT_INFO.hoursAr : RESTAURANT_INFO.hoursEn}</span>
            </span>
          </div>

          <p className="hero-eyebrow">
            <Sparkles size={14} />
            <span>
              {t.heroFeaturedLabel} • #{String(activePizza.number).padStart(2, '0')}
            </span>
          </p>

          <h1 className={`hero-dish-title ${lang === 'en' ? 'is-condensed' : ''}`} key={activePizza.id}>
            {pizzaName}
          </h1>

          <p className="hero-dish-ingredients">{pizzaIngredients}</p>

          <div className="hero-price-row">
            <div className="hero-price-tag">
              <strong>{activePizza.priceEgp}</strong>
              <span>{t.currency}</span>
            </div>
            <span className="hero-size-pill">{t.standardSizeOnly}</span>
          </div>

          <div className="hero-cta-row">
            <button
              type="button"
              className="btn-editorial-gold"
              onClick={onScrollToTable}
            >
              <span>{t.heroCtaTable}</span>
            </button>
            <button
              type="button"
              className="btn-editorial-outline"
              onClick={() => onCustomizePizza(activePizza)}
            >
              <SlidersHorizontal size={16} />
              <span>{t.heroCtaCustomize}</span>
            </button>
          </div>

          <div className="hero-switcher">
            <div className="hero-arrows">
              <button
                type="button"
                className="hero-arrow-btn"
                onClick={handlePrev}
                aria-label={t.prevDish}
              >
                {lang === 'ar' ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
              </button>
              <button
                type="button"
                className="hero-arrow-btn"
                onClick={handleNext}
                aria-label={t.nextDish}
              >
                {lang === 'ar' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
              </button>
            </div>

            <div className="hero-dots" role="tablist" aria-label={t.heroFeaturedLabel}>
              {featured.map((pizza, idx) => (
                <button
                  key={pizza.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  className={`hero-dot ${idx === activeIndex ? 'active' : ''}`}
                  onClick={() => goToIndex(idx)}
                  aria-label={lang === 'ar' ? pizza.nameAr : pizza.nameEn}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Rotating Circular Cream Platter Stage */}
        <div className="hero-platter-stage">
          <div className="hero-platter-glow" aria-hidden="true" />
          <div className="hero-platter-disc">
            <div
              className="hero-platter-ring-rotator"
              style={{ transform: `rotate(${rotationDeg}deg)` }}
              aria-hidden="true"
            >
              <span className="ring-notch-arm arm-1"><span className="ring-notch-dot" /></span>
              <span className="ring-notch-arm arm-2"><span className="ring-notch-dot" /></span>
              <span className="ring-notch-arm arm-3"><span className="ring-notch-dot" /></span>
              <span className="ring-notch-arm arm-4"><span className="ring-notch-dot" /></span>
              <span className="ring-notch-arm arm-5"><span className="ring-notch-dot" /></span>
              <span className="ring-notch-arm arm-6"><span className="ring-notch-dot" /></span>
              <div className="hero-ring-inner" />
              <div className="hero-ring-mid" />
            </div>

            <div className="hero-active-dish-wrap">
              {featured.map((pizza, idx) => (
                <img
                  key={pizza.id}
                  src={pizza.imagePath!}
                  alt={lang === 'ar' ? pizza.nameAr : pizza.nameEn}
                  className={`hero-dish-img ${idx === activeIndex ? 'is-active' : ''}`}
                />
              ))}
            </div>

            {/* Floating verified price & quick-add badge */}
            <button
              type="button"
              className="hero-floating-badge"
              onClick={() => onAddToTable(activePizza)}
              title={t.addToTableBtn}
            >
              <span className="floating-badge-price">
                {activePizza.priceEgp} {t.currency}
              </span>
              <span className="floating-badge-cta">
                <Plus size={14} />
                <span>{t.addToTableBtn.replace(/^\+\s*/, '')}</span>
              </span>
            </button>

            <span className="hero-platter-num" aria-hidden="true">
              {String(activePizza.number).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
