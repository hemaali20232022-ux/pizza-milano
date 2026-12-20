import React, { useMemo, useState } from 'react';
import {
  Check,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  UtensilsCrossed,
} from 'lucide-react';
import { PIZZAS } from '../data/pizzas';
import { TRANSLATIONS } from '../data/translations';
import {
  CartItem,
  Language,
  OrderType,
  PizzaCategory,
  PizzaItem,
} from '../types/pizza';
import { calculateOrderTotals } from '../utils/pricing';
import { PizzaCanvas } from './PizzaCanvas';

export interface TableEntry {
  pizza: PizzaItem;
  quantity: number;
}

interface SetYourTableBuilderProps {
  lang: Language;
  orderType: OrderType;
  onChangeOrderType: (type: OrderType) => void;
  tableItems: TableEntry[];
  onIncrementItem: (pizza: PizzaItem) => void;
  onDecrementItem: (pizzaId: string) => void;
  onClearTable: () => void;
  onAddTableToCart: () => void;
  onCustomizePizza: (pizza: PizzaItem) => void;
  justAddedTable: boolean;
}

const CATEGORIES: Array<{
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

interface DishSlotPosition {
  left: string;
  top: string;
  size: string;
  rotate: string;
}

function getPlatterPositions(count: number): DishSlotPosition[] {
  if (count === 1) {
    return [{ left: '50%', top: '50%', size: '50%', rotate: '0deg' }];
  }
  if (count === 2) {
    return [
      { left: '34%', top: '52%', size: '42%', rotate: '-6deg' },
      { left: '66%', top: '48%', size: '42%', rotate: '8deg' },
    ];
  }
  if (count === 3) {
    return [
      { left: '50%', top: '30%', size: '38%', rotate: '-4deg' },
      { left: '31%', top: '66%', size: '38%', rotate: '7deg' },
      { left: '69%', top: '66%', size: '38%', rotate: '-8deg' },
    ];
  }
  if (count === 4) {
    return [
      { left: '33%', top: '33%', size: '35%', rotate: '-5deg' },
      { left: '67%', top: '33%', size: '35%', rotate: '6deg' },
      { left: '33%', top: '67%', size: '35%', rotate: '7deg' },
      { left: '67%', top: '67%', size: '35%', rotate: '-6deg' },
    ];
  }
  if (count === 5) {
    return [0, 1, 2, 3, 4].map((i) => {
      const angle = ((i * 72 - 90) * Math.PI) / 180;
      const x = 50 + Math.cos(angle) * 24;
      const y = 50 + Math.sin(angle) * 24;
      return {
        left: `${x.toFixed(1)}%`,
        top: `${y.toFixed(1)}%`,
        size: '32%',
        rotate: `${(i % 2 === 0 ? -1 : 1) * 5}deg`,
      };
    });
  }
  // 6 dishes: 5 around outer ring + 1 center
  const ring = [0, 1, 2, 3, 4].map((i) => {
    const angle = ((i * 72 - 90) * Math.PI) / 180;
    const x = 50 + Math.cos(angle) * 27.5;
    const y = 50 + Math.sin(angle) * 27.5;
    return {
      left: `${x.toFixed(1)}%`,
      top: `${y.toFixed(1)}%`,
      size: '30%',
      rotate: `${(i % 2 === 0 ? -1 : 1) * 6}deg`,
    };
  });
  return [...ring, { left: '50%', top: '50%', size: '30%', rotate: '0deg' }];
}

export const SetYourTableBuilder: React.FC<SetYourTableBuilderProps> = ({
  lang,
  orderType,
  onChangeOrderType,
  tableItems,
  onIncrementItem,
  onDecrementItem,
  onClearTable,
  onAddTableToCart,
  onCustomizePizza,
  justAddedTable,
}) => {
  const t = TRANSLATIONS[lang];
  const [cat, setCat] = useState<'all' | PizzaCategory>('all');
  const [query, setQuery] = useState('');

  const qtyById = useMemo(() => {
    const map: Record<string, number> = {};
    for (const entry of tableItems) {
      map[entry.pizza.id] = entry.quantity;
    }
    return map;
  }, [tableItems]);

  const filteredPizzas = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PIZZAS.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (!q) return true;
      return (
        p.nameAr.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.ingredientsAr.toLowerCase().includes(q) ||
        p.ingredientsEn.toLowerCase().includes(q) ||
        String(p.number) === q
      );
    });
  }, [cat, query]);

  const quickStripPizzas = useMemo(
    () => PIZZAS.filter((p) => p.imagePath !== null).slice(0, 12),
    []
  );

  const visiblePlatterItems = tableItems.slice(0, 6);
  const overflowCount = Math.max(0, tableItems.length - 6);
  const positions = getPlatterPositions(visiblePlatterItems.length);
  const totalDishCount = tableItems.reduce((sum, entry) => sum + entry.quantity, 0);

  // Use shared pricing engine strictly from src/utils/pricing.ts
  const tempCartItems: CartItem[] = useMemo(
    () =>
      tableItems.map((entry) => ({
        cartId: entry.pizza.id,
        basePizzaId: entry.pizza.id,
        nameAr: entry.pizza.nameAr,
        nameEn: entry.pizza.nameEn,
        basePriceEgp: entry.pizza.priceEgp,
        selectedIngredientIds: entry.pizza.defaultIngredientIds,
        extraIngredientIds: [],
        hasTomatoSauce: entry.pizza.hasTomatoSauce,
        quantity: entry.quantity,
        previewDataUrl: entry.pizza.imagePath,
      })),
    [tableItems]
  );

  const totals = calculateOrderTotals(tempCartItems, orderType);

  return (
    <section id="table-builder" className="table-builder-section">
      <div className="editorial-section-head">
        <span className="editorial-eyebrow-dark">{t.tableSectionEyebrow}</span>
        <h2 className={`editorial-title-dark ${lang === 'en' ? 'is-condensed' : ''}`}>
          {t.tableSectionTitle}
        </h2>
        <p className="editorial-subtitle-dark">{t.tableSectionSubtitle}</p>
      </div>

      {/* 3-Column Interactive Tabletop Grid */}
      <div className="table-builder-grid">
        {/* Column 1: Searchable 26-Pizza Selector List */}
        <aside className="table-selector-panel" aria-label={t.menuSectionTitle}>
          <div className="table-search-wrap">
            <Search size={16} className="table-search-icon" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchMenuPlaceholder}
              className="table-search-input"
            />
          </div>

          <div className="table-cat-strip">
            {CATEGORIES.map((c) => (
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

          <div className="table-selector-list">
            {filteredPizzas.length === 0 ? (
              <div className="table-empty-search">{t.noSearchResults}</div>
            ) : (
              filteredPizzas.map((pizza) => {
                const qty = qtyById[pizza.id] || 0;
                return (
                  <div
                    key={pizza.id}
                    className={`table-selector-row ${qty > 0 ? 'is-on-table' : ''}`}
                  >
                    <button
                      type="button"
                      className="table-row-thumb"
                      onClick={() => onIncrementItem(pizza)}
                      aria-label={lang === 'ar' ? pizza.nameAr : pizza.nameEn}
                    >
                      {pizza.imagePath ? (
                        <img
                          src={pizza.imagePath}
                          alt={lang === 'ar' ? pizza.nameAr : pizza.nameEn}
                          loading="lazy"
                        />
                      ) : (
                        <div className="table-row-canvas">
                          <PizzaCanvas
                            hasTomatoSauce={pizza.hasTomatoSauce}
                            selectedIngredientIds={pizza.defaultIngredientIds}
                            bakeProgress={0}
                            bakedPhotoPath={null}
                            disableAnimations={true}
                          />
                        </div>
                      )}
                    </button>

                    <div className="table-row-meta">
                      <strong>{lang === 'ar' ? pizza.nameAr : pizza.nameEn}</strong>
                      <span className="table-row-price">
                        {pizza.priceEgp} {t.currency}
                      </span>
                    </div>

                    <div className="table-row-controls">
                      {qty > 0 && (
                        <>
                          <button
                            type="button"
                            className="table-step-btn"
                            onClick={() => onDecrementItem(pizza.id)}
                            aria-label="Remove one"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="table-step-qty">{qty}</span>
                        </>
                      )}
                      <button
                        type="button"
                        className="table-step-btn is-add"
                        onClick={() => onIncrementItem(pizza)}
                        aria-label={`Add ${lang === 'ar' ? pizza.nameAr : pizza.nameEn}`}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </aside>

        {/* Column 2: Interactive Circular Wooden/Ceramic Dining Table Platter */}
        <div className="table-platter-column">
          <div className="dining-table-platter" aria-live="polite">
            <div className="platter-rim-inner" aria-hidden="true" />
            <div className="platter-center-ring" aria-hidden="true" />

            {visiblePlatterItems.length === 0 ? (
              <div className="platter-empty-state">
                <Sparkles size={26} />
                <p>{t.tableEmptyHint}</p>
              </div>
            ) : (
              visiblePlatterItems.map((entry, idx) => {
                const pos = positions[idx];
                return (
                  <button
                    key={entry.pizza.id}
                    type="button"
                    className="platter-dish-node"
                    style={
                      {
                        left: pos.left,
                        top: pos.top,
                        width: pos.size,
                        height: pos.size,
                        '--dish-rot': pos.rotate,
                      } as React.CSSProperties
                    }
                    onClick={() => onCustomizePizza(entry.pizza)}
                    title={`${lang === 'ar' ? entry.pizza.nameAr : entry.pizza.nameEn} — ${entry.pizza.priceEgp} ${t.currency}`}
                  >
                    <div className="platter-dish-visual">
                      {entry.pizza.imagePath ? (
                        <img
                          src={entry.pizza.imagePath}
                          alt={lang === 'ar' ? entry.pizza.nameAr : entry.pizza.nameEn}
                        />
                      ) : (
                        <PizzaCanvas
                          hasTomatoSauce={entry.pizza.hasTomatoSauce}
                          selectedIngredientIds={entry.pizza.defaultIngredientIds}
                          bakeProgress={0}
                          bakedPhotoPath={null}
                          disableAnimations={true}
                        />
                      )}
                    </div>
                    {entry.quantity > 1 && (
                      <span className="platter-qty-badge">×{entry.quantity}</span>
                    )}
                    <span className="platter-dish-label">
                      <strong>{lang === 'ar' ? entry.pizza.nameAr : entry.pizza.nameEn}</strong>
                      <em>
                        {entry.pizza.priceEgp} {t.currency}
                      </em>
                    </span>
                  </button>
                );
              })
            )}

            {overflowCount > 0 && (
              <div className="platter-overflow-badge">
                +{overflowCount} {t.onTheTableCount}
              </div>
            )}
          </div>

          <div className="platter-status-pill">
            <strong>{totalDishCount}</strong>
            <span>{t.onTheTableCount}</span>
            <span>•</span>
            <span>{t.standardSizeOnly}</span>
          </div>
        </div>

        {/* Column 3: Maroon & Cream "YOUR TABLE" Live Summary Card */}
        <aside className="your-table-card" aria-label={t.yourTableTitle}>
          <div className="your-table-head">
            <div>
              <h3 className={lang === 'en' ? 'is-condensed' : ''}>
                {t.yourTableTitle}
              </h3>
              <span className="your-table-count">
                {totalDishCount} {t.onTheTableCount}
              </span>
            </div>
            {tableItems.length > 0 && (
              <button
                type="button"
                className="your-table-clear-btn"
                onClick={onClearTable}
              >
                <Trash2 size={14} />
                <span>{t.clearTable}</span>
              </button>
            )}
          </div>

          {/* Dine-in 12% vs Delivery 0% Toggle */}
          <div className="table-order-type">
            <button
              type="button"
              className={`table-type-btn ${orderType === 'dine-in' ? 'active' : ''}`}
              onClick={() => onChangeOrderType('dine-in')}
            >
              <UtensilsCrossed size={14} />
              <span>{t.dineIn}</span>
            </button>
            <button
              type="button"
              className={`table-type-btn ${orderType === 'delivery' ? 'active' : ''}`}
              onClick={() => onChangeOrderType('delivery')}
            >
              <Truck size={14} />
              <span>{t.delivery}</span>
            </button>
          </div>

          {/* Active Table Items List */}
          <div className="your-table-items">
            {tableItems.length === 0 ? (
              <p className="your-table-empty">{t.tableEmptyHint}</p>
            ) : (
              tableItems.map((entry) => (
                <div key={entry.pizza.id} className="your-table-line">
                  <div className="your-table-line-info">
                    <strong>
                      {lang === 'ar' ? entry.pizza.nameAr : entry.pizza.nameEn}
                    </strong>
                    <span>
                      {entry.pizza.priceEgp * entry.quantity} {t.currency}
                    </span>
                  </div>
                  <div className="your-table-line-qty">
                    <button
                      type="button"
                      onClick={() => onDecrementItem(entry.pizza.id)}
                      aria-label="Decrease"
                    >
                      <Minus size={12} />
                    </button>
                    <span>{entry.quantity}</span>
                    <button
                      type="button"
                      onClick={() => onIncrementItem(entry.pizza)}
                      aria-label="Increase"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Exact Live Totals */}
          <div className="your-table-totals">
            <div className="your-table-total-row">
              <span>{t.subtotal}</span>
              <strong>
                {totals.subtotalEgp} {t.currency}
              </strong>
            </div>

            {orderType === 'dine-in' ? (
              <div className="your-table-total-row">
                <span>{t.serviceCharge12}</span>
                <strong>
                  {totals.serviceChargeEgp} {t.currency}
                </strong>
              </div>
            ) : (
              <>
                <div className="your-table-total-row is-zero">
                  <span>{t.serviceChargeDeliveryZero}</span>
                  <strong>0 {t.currency}</strong>
                </div>
                <div className="your-table-delivery-pending">
                  {t.deliveryFeePending}
                </div>
              </>
            )}

            <div className="your-table-grand-row">
              <span>{t.total}</span>
              <strong>
                {totals.grandTotalEgp} {t.currency}
              </strong>
            </div>
          </div>

          <button
            type="button"
            className="btn-editorial-gold your-table-cta"
            disabled={tableItems.length === 0}
            onClick={onAddTableToCart}
          >
            {justAddedTable ? <Check size={17} /> : <ShoppingBag size={17} />}
            <span>{justAddedTable ? t.tableAddedToast : t.addTableToCart}</span>
          </button>
        </aside>
      </div>

      {/* Bottom Quick-Add Cutout Strip */}
      <div className="quick-strip-wrap">
        <div className="quick-strip-head">
          <span>{t.quickAddStripLabel}</span>
          <span className="quick-strip-line" aria-hidden="true" />
        </div>
        <div className="quick-strip-track">
          {quickStripPizzas.map((pizza) => {
            const qty = qtyById[pizza.id] || 0;
            return (
              <button
                key={pizza.id}
                type="button"
                className={`quick-strip-chip ${qty > 0 ? 'is-selected' : ''}`}
                onClick={() => onIncrementItem(pizza)}
              >
                <div className="quick-strip-img-wrap">
                  <img
                    src={pizza.imagePath!}
                    alt={lang === 'ar' ? pizza.nameAr : pizza.nameEn}
                    loading="lazy"
                  />
                  {qty > 0 && <span className="quick-strip-badge">{qty}</span>}
                </div>
                <span className="quick-strip-name">
                  {lang === 'ar' ? pizza.nameAr : pizza.nameEn}
                </span>
                <span className="quick-strip-price">
                  {pizza.priceEgp} {t.currency}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Scoped Sticky Gold Bar (stays strictly inside #table-builder) */}
      {tableItems.length > 0 && (
        <div className="table-mobile-sticky-gold mobile-only">
          <div className="table-mobile-gold-info">
            <span className="table-mobile-gold-count">
              {totalDishCount} {t.onTheTableCount}
            </span>
            <strong className="table-mobile-gold-total">
              {totals.grandTotalEgp} {t.currency}
            </strong>
          </div>
          <button
            type="button"
            className="table-mobile-gold-cta"
            onClick={onAddTableToCart}
          >
            {justAddedTable ? <Check size={16} /> : <ShoppingBag size={16} />}
            <span>{justAddedTable ? t.tableAddedToast : t.addTableToCart}</span>
          </button>
        </div>
      )}
    </section>
  );
};
