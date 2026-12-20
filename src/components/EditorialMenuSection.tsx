import React, { useMemo, useState } from 'react';
import {
  Clock,
  Flame,
  MapPin,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { PIZZAS } from '../data/pizzas';
import { RESTAURANT_INFO } from '../data/restaurant';
import { TRANSLATIONS } from '../data/translations';
import { Language, PizzaCategory, PizzaItem } from '../types/pizza';
import { PizzaCanvas } from './PizzaCanvas';

interface EditorialMenuSectionProps {
  lang: Language;
  tableQtyById: Record<string, number>;
  onAddToTable: (pizza: PizzaItem) => void;
  onQuickAddToCart: (pizza: PizzaItem) => void;
  onCustomizePizza: (pizza: PizzaItem) => void;
}

const MENU_CATS: Array<{
  id: 'all' | PizzaCategory;
  key: keyof (typeof TRANSLATIONS)['en'];
}> = [
  { id: 'all', key: 'allCategories' },
  { id: 'classic', key: 'classic' },
  { id: 'cheese', key: 'cheese' },
  { id: 'chicken', key: 'chicken' },
  { id: 'meat', key: 'meat' },
  { id: 'seafood', key: 'seafood' },
  { id: 'veggie', key: 'veggie' },
];

export const EditorialMenuSection: React.FC<EditorialMenuSectionProps> = ({
  lang,
  tableQtyById,
  onAddToTable,
  onQuickAddToCart,
  onCustomizePizza,
}) => {
  const t = TRANSLATIONS[lang];
  const [cat, setCat] = useState<'all' | PizzaCategory>('all');
  const [query, setQuery] = useState('');

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PIZZAS.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (!q) return true;
      return (
        p.nameAr.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.ingredientsAr.toLowerCase().includes(q) ||
        p.ingredientsEn.toLowerCase().includes(q)
      );
    });
  }, [cat, query]);

  return (
    <section id="signature-menu" className="editorial-menu-section">
      {/* Dark Atmospheric Fire/Oven Editorial Banner */}
      <div
        className="editorial-oven-banner"
        style={{
          backgroundImage: `linear-gradient(125deg, rgba(26, 17, 14, 0.9), rgba(110, 13, 24, 0.78)), url(${RESTAURANT_INFO.assets.background})`,
        }}
      >
        <div className="oven-banner-inner">
          <span className="oven-banner-eyebrow">
            <Flame size={15} />
            <span>{t.bannerEyebrow}</span>
          </span>
          <h2 className={`oven-banner-headline ${lang === 'en' ? 'is-condensed' : ''}`}>
            {t.bannerHeadline}
          </h2>
          <p className="oven-banner-sub">{t.bannerSub}</p>
          <div className="oven-banner-badges">
            <span>26 {lang === 'ar' ? 'صنف بيتزا' : 'Pizzas'}</span>
            <span>
              <Clock size={13} />
              {lang === 'ar' ? RESTAURANT_INFO.hoursAr : RESTAURANT_INFO.hoursEn}
            </span>
            <span>
              <MapPin size={13} />
              {lang === 'ar' ? RESTAURANT_INFO.cityAr : RESTAURANT_INFO.cityEn}
            </span>
            <span>{t.serviceNoticeShort}</span>
          </div>
        </div>
      </div>

      {/* Filter & 4-Col Desktop / 2-Col Mobile Menu Grid */}
      <div className="editorial-menu-wrap">
        <div className="editorial-menu-toolbar">
          <div>
            <h3 className={`editorial-menu-heading ${lang === 'en' ? 'is-condensed' : ''}`}>
              {t.menuSectionTitle}
            </h3>
            <p className="editorial-menu-meta">{t.standardSizeOnly}</p>
          </div>

          <div className="editorial-menu-search">
            <Search size={16} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchMenuPlaceholder}
            />
          </div>
        </div>

        <div className="editorial-menu-cats">
          {MENU_CATS.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`editorial-cat-pill ${cat === c.id ? 'active' : ''}`}
              onClick={() => setCat(c.id)}
            >
              {String(t[c.key])}
            </button>
          ))}
        </div>

        <div className="signature-menu-grid">
          {list.map((pizza) => {
            const onTable = tableQtyById[pizza.id] || 0;
            return (
              <article key={pizza.id} className="sig-dish-card">
                <div className="sig-dish-media">
                  <span className="sig-dish-num">
                    #{String(pizza.number).padStart(2, '0')}
                  </span>

                  {onTable > 0 && (
                    <span className="sig-dish-table-badge">×{onTable}</span>
                  )}

                  {pizza.imagePath ? (
                    <img
                      src={pizza.imagePath}
                      alt={lang === 'ar' ? pizza.nameAr : pizza.nameEn}
                      loading="lazy"
                    />
                  ) : (
                    <div className="sig-dish-canvas">
                      <PizzaCanvas
                        hasTomatoSauce={pizza.hasTomatoSauce}
                        selectedIngredientIds={pizza.defaultIngredientIds}
                        bakeProgress={0}
                        bakedPhotoPath={null}
                        disableAnimations={true}
                      />
                      <span className="sig-dynamic-tag">
                        <Sparkles size={10} />
                        {t.dynamicCanvasTag}
                      </span>
                    </div>
                  )}
                </div>

                <div className="sig-dish-body">
                  <div className="sig-dish-head">
                    <h4>{lang === 'ar' ? pizza.nameAr : pizza.nameEn}</h4>
                    <span className="sig-dish-price">
                      {pizza.priceEgp} {t.currency}
                    </span>
                  </div>

                  <p className="sig-dish-ing">
                    {lang === 'ar' ? pizza.ingredientsAr : pizza.ingredientsEn}
                  </p>

                  <div className="sig-dish-actions">
                    <button
                      type="button"
                      className="sig-btn-table"
                      onClick={() => onAddToTable(pizza)}
                    >
                      <Plus size={14} />
                      <span>{t.addToTableBtn.replace(/^\+\s*/, '')}</span>
                    </button>

                    <button
                      type="button"
                      className="sig-btn-customize"
                      onClick={() => onCustomizePizza(pizza)}
                    >
                      <SlidersHorizontal size={13} />
                      <span>{t.customizeBtn}</span>
                    </button>

                    <button
                      type="button"
                      className="sig-btn-cart"
                      onClick={() => onQuickAddToCart(pizza)}
                      aria-label={`${t.quickAddCartBtn} ${lang === 'ar' ? pizza.nameAr : pizza.nameEn}`}
                      title={t.quickAddCartBtn}
                    >
                      <ShoppingBag size={14} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
