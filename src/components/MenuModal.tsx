import React, { useState } from 'react';
import { X, Sparkles, SlidersHorizontal } from 'lucide-react';
import { PIZZAS } from '../data/pizzas';
import { Language, PizzaCategory, PizzaItem } from '../types/pizza';
import { TRANSLATIONS } from '../data/translations';
import { PizzaCanvas } from './PizzaCanvas';

interface MenuModalProps {
  lang: Language;
  isOpen: boolean;
  selectedPizzaId: string;
  onClose: () => void;
  onSelectPizza: (pizza: PizzaItem) => void;
}

const PIZZA_CATS: Array<{ id: 'all' | PizzaCategory; key: keyof (typeof TRANSLATIONS)['en'] }> = [
  { id: 'all', key: 'allCategories' },
  { id: 'classic', key: 'classic' },
  { id: 'cheese', key: 'cheese' },
  { id: 'chicken', key: 'chicken' },
  { id: 'meat', key: 'meat' },
  { id: 'seafood', key: 'seafood' },
  { id: 'veggie', key: 'veggie' },
];

export const MenuModal: React.FC<MenuModalProps> = ({
  lang,
  isOpen,
  selectedPizzaId,
  onClose,
  onSelectPizza,
}) => {
  const t = TRANSLATIONS[lang];
  const [cat, setCat] = useState<'all' | PizzaCategory>('all');

  if (!isOpen) return null;

  const list = cat === 'all' ? PIZZAS : PIZZAS.filter((p) => p.category === cat);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t.menuDrawerTitle}>
      <div className="menu-modal">
        <div className="modal-header">
          <div>
            <h2>{t.menuDrawerTitle}</h2>
            <p className="modal-subtitle">{t.standardSizeOnly}</p>
          </div>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label={t.close}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-categories">
          {PIZZA_CATS.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`cat-pill ${cat === c.id ? 'active' : ''}`}
              onClick={() => setCat(c.id)}
            >
              {String(t[c.key])}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {list.map((pizza) => {
            const isActive = pizza.id === selectedPizzaId;
            return (
              <div
                key={pizza.id}
                className={`menu-card ${isActive ? 'is-selected' : ''}`}
              >
                <div className="menu-card-thumb">
                  {pizza.imagePath ? (
                    <img
                      src={pizza.imagePath}
                      alt={lang === 'ar' ? pizza.nameAr : pizza.nameEn}
                      loading="lazy"
                    />
                  ) : (
                    <div className="menu-card-dynamic">
                      <PizzaCanvas
                        hasTomatoSauce={pizza.hasTomatoSauce}
                        selectedIngredientIds={pizza.defaultIngredientIds}
                        bakeProgress={0}
                        bakedPhotoPath={null}
                        className="menu-thumb-canvas"
                        disableAnimations={true}
                      />
                      <span className="dynamic-badge">
                        <Sparkles size={11} />
                        {t.dynamicCanvasTag}
                      </span>
                    </div>
                  )}
                  <span className="menu-card-num">#{pizza.number}</span>
                </div>

                <div className="menu-card-body">
                  <div className="menu-card-top">
                    <h3>{lang === 'ar' ? pizza.nameAr : pizza.nameEn}</h3>
                    <span className="menu-card-price">
                      {pizza.priceEgp} {t.currency}
                    </span>
                  </div>
                  <p className="menu-card-ing">
                    {lang === 'ar' ? pizza.ingredientsAr : pizza.ingredientsEn}
                  </p>
                  {(pizza.notesAr || pizza.notesEn) && (
                    <p className="menu-card-note">
                      {lang === 'ar' ? pizza.notesAr : pizza.notesEn}
                    </p>
                  )}
                  <button
                    type="button"
                    className="menu-select-btn"
                    onClick={() => {
                      onSelectPizza(pizza);
                      onClose();
                    }}
                  >
                    <SlidersHorizontal size={14} />
                    <span>{t.makeItYours}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
