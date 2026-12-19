import React, { useState } from 'react';
import { Check, AlertTriangle, RotateCcw } from 'lucide-react';
import { INGREDIENTS } from '../data/ingredients';
import { IngredientCategory, Language } from '../types/pizza';
import { TRANSLATIONS } from '../data/translations';

interface IngredientTraysProps {
  lang: Language;
  selectedIngredientIds: string[];
  defaultIngredientIds: string[];
  hasTomatoSauce: boolean;
  onToggleIngredient: (id: string) => void;
  onToggleTomatoSauce: () => void;
  onReset: () => void;
  isMixPizza: boolean;
}

const CATEGORIES: Array<{ id: 'all' | IngredientCategory; key: keyof (typeof TRANSLATIONS)['en'] }> = [
  { id: 'all', key: 'allCategories' },
  { id: 'cheese', key: 'cheese' },
  { id: 'meat', key: 'meat' },
  { id: 'seafood', key: 'seafood' },
  { id: 'vegetable', key: 'veggie' },
  { id: 'sauce', key: 'sauce' },
  { id: 'herb', key: 'herb' },
];

export const IngredientTrays: React.FC<IngredientTraysProps> = ({
  lang,
  selectedIngredientIds,
  defaultIngredientIds,
  hasTomatoSauce,
  onToggleIngredient,
  onToggleTomatoSauce,
  onReset,
  isMixPizza,
}) => {
  const t = TRANSLATIONS[lang];
  const [activeCat, setActiveCat] = useState<'all' | IngredientCategory>('all');

  const filtered =
    activeCat === 'all'
      ? INGREDIENTS
      : INGREDIENTS.filter((item) => item.category === activeCat);

  return (
    <aside className="trays-panel" aria-label={t.makeItYours}>
      <div className="trays-header">
        <div>
          <h2 className="trays-title">{t.makeItYours}</h2>
          <p className="trays-subtitle">{t.standardSizeOnly}</p>
        </div>
        <button
          type="button"
          className="reset-btn"
          onClick={onReset}
          title={t.resetIngredients}
        >
          <RotateCcw size={14} />
          <span>{t.resetIngredients}</span>
        </button>
      </div>

      {/* Tomato Sauce / Bianca Base Switch */}
      <div className="sauce-base-toggle">
        <button
          type="button"
          className={`base-chip ${hasTomatoSauce ? 'active' : ''}`}
          onClick={() => !hasTomatoSauce && onToggleTomatoSauce()}
        >
          {t.tomatoSauceBase}
        </button>
        <button
          type="button"
          className={`base-chip ${!hasTomatoSauce ? 'active' : ''}`}
          onClick={() => hasTomatoSauce && onToggleTomatoSauce()}
        >
          {t.whiteBase}
        </button>
      </div>

      {isMixPizza && (
        <div className="mix-hint-banner">
          <AlertTriangle size={15} />
          <span>{t.mixOneMeatHint}</span>
        </div>
      )}

      {/* Category Pills */}
      <div className="tray-categories" role="tablist">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={activeCat === cat.id}
            className={`cat-pill ${activeCat === cat.id ? 'active' : ''}`}
            onClick={() => setActiveCat(cat.id)}
          >
            {String(t[cat.key])}
          </button>
        ))}
      </div>

      {/* Stainless Steel Ingredient Bins Grid */}
      <div className="trays-grid">
        {filtered.map((item) => {
          const isSelected = selectedIngredientIds.includes(item.id);
          const isDefault = defaultIngredientIds.includes(item.id);
          const label = lang === 'ar' ? item.nameAr : item.nameEn;

          return (
            <button
              key={item.id}
              type="button"
              disabled={item.isMissingAsset}
              onClick={() => onToggleIngredient(item.id)}
              className={`ingredient-tray ${isSelected ? 'selected' : ''} ${
                item.isMissingAsset ? 'missing-asset' : ''
              }`}
            >
              <div className="tray-well">
                {item.imagePath ? (
                  <img
                    src={item.imagePath}
                    alt={label}
                    loading="lazy"
                    className="tray-img"
                  />
                ) : (
                  <div className="tray-missing-placeholder">
                    <AlertTriangle size={18} />
                    <span>{t.missingAssetTag}</span>
                  </div>
                )}

                {isSelected && !item.isMissingAsset && (
                  <span className="tray-check" aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                )}
              </div>

              <span className="tray-name">{label}</span>

              {!item.isMissingAsset && !isDefault && isSelected && (
                <span className="tray-pending-tag">{t.pendingPrice}</span>
              )}
            </button>
          );
        })}
      </div>
    </aside>
  );
};
