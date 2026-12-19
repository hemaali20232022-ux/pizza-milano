import React from 'react';
import { Flame, ShoppingBag, UtensilsCrossed, Truck, Info, RotateCcw } from 'lucide-react';
import { ConfiguratorStage, Language, OrderType, PizzaItem } from '../types/pizza';
import { INGREDIENT_MAP } from '../data/ingredients';
import { RESTAURANT_INFO } from '../data/restaurant';
import { TRANSLATIONS } from '../data/translations';
import { calculateSinglePizzaTotals } from '../utils/pricing';

interface PaperReceiptProps {
  lang: Language;
  stage: ConfiguratorStage;
  basePizza: PizzaItem;
  selectedIngredientIds: string[];
  extraIngredientIds: string[];
  orderType: OrderType;
  onChangeOrderType: (type: OrderType) => void;
  onStartOrder: () => void;
  onStartBaking: () => void;
  onAddToCart: () => void;
  onMakeAnother: () => void;
  onOpenMenu: () => void;
  justAdded: boolean;
  hideActions?: boolean;
}

export const PaperReceipt: React.FC<PaperReceiptProps> = ({
  lang,
  stage,
  basePizza,
  selectedIngredientIds,
  extraIngredientIds,
  orderType,
  onChangeOrderType,
  onStartOrder,
  onStartBaking,
  onAddToCart,
  onMakeAnother,
  onOpenMenu,
  justAdded,
  hideActions = false,
}) => {
  const t = TRANSLATIONS[lang];
  const totals = calculateSinglePizzaTotals(
    basePizza.priceEgp,
    extraIngredientIds.length,
    orderType
  );

  const includedIds = selectedIngredientIds.filter(
    (id) => !extraIngredientIds.includes(id)
  );

  const pizzaName = lang === 'ar' ? basePizza.nameAr : basePizza.nameEn;

  return (
    <aside className="receipt-card" aria-label={t.receiptTitle}>
      <div className="receipt-serrated-top" />

      <div className="receipt-body">
        {/* Brand Header */}
        <div className="receipt-brand">
          <img
            src={RESTAURANT_INFO.assets.logo}
            alt={RESTAURANT_INFO.nameEn}
            className="receipt-logo"
          />
          <div className="receipt-meta">
            <span>{lang === 'ar' ? RESTAURANT_INFO.cityAr : RESTAURANT_INFO.cityEn}</span>
            <span>•</span>
            <span>{lang === 'ar' ? RESTAURANT_INFO.hoursAr : RESTAURANT_INFO.hoursEn}</span>
          </div>
        </div>

        <div className="receipt-divider" />

        {/* Order Type Toggle: Dine-in (12% service) vs Delivery (0% service) */}
        <div className="receipt-order-type">
          <span className="receipt-section-label">{t.orderType}</span>
          <div className="order-type-pills">
            <button
              type="button"
              className={`order-type-btn ${orderType === 'dine-in' ? 'active' : ''}`}
              onClick={() => onChangeOrderType('dine-in')}
            >
              <UtensilsCrossed size={14} />
              <span>{t.dineIn}</span>
            </button>
            <button
              type="button"
              className={`order-type-btn ${orderType === 'delivery' ? 'active' : ''}`}
              onClick={() => onChangeOrderType('delivery')}
            >
              <Truck size={14} />
              <span>{t.delivery}</span>
            </button>
          </div>
        </div>

        <div className="receipt-divider" />

        {/* Base Pizza Line */}
        <div className="receipt-line receipt-line-main">
          <div>
            <strong>{pizzaName}</strong>
            <span className="receipt-size-sub">{t.standardSizeOnly}</span>
          </div>
          <span className="receipt-price">
            {basePizza.priceEgp} {t.currency}
          </span>
        </div>

        <button type="button" className="receipt-switch-pizza" onClick={onOpenMenu}>
          {t.chooseBasePizza}
        </button>

        {/* Included Toppings */}
        {includedIds.length > 0 && (
          <div className="receipt-group">
            <div className="receipt-section-label">{t.includedIngredients}</div>
            <ul className="receipt-items-list">
              {includedIds.map((id) => {
                const ing = INGREDIENT_MAP[id];
                if (!ing) return null;
                return (
                  <li key={id} className="receipt-line receipt-line-sub">
                    <span>{lang === 'ar' ? ing.nameAr : ing.nameEn}</span>
                    <span className="receipt-included-tag">✓</span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Extra Add-ons (Pending Price Confirmation) */}
        {extraIngredientIds.length > 0 && (
          <div className="receipt-group">
            <div className="receipt-section-label">{t.extraToppings}</div>
            <ul className="receipt-items-list">
              {extraIngredientIds.map((id) => {
                const ing = INGREDIENT_MAP[id];
                if (!ing) return null;
                return (
                  <li key={id} className="receipt-line receipt-line-extra">
                    <span>+ {lang === 'ar' ? ing.nameAr : ing.nameEn}</span>
                    <span className="receipt-pending-badge">{t.pendingPrice}</span>
                  </li>
                );
              })}
            </ul>
            <p className="receipt-note-inline">
              <Info size={12} />
              <span>{t.pendingAddonNotice}</span>
            </p>
          </div>
        )}

        <div className="receipt-divider" />

        {/* Totals Breakdown */}
        <div className="receipt-totals">
          <div className="receipt-line">
            <span>{t.subtotal}</span>
            <span>
              {totals.subtotalEgp} {t.currency}
            </span>
          </div>

          {orderType === 'dine-in' ? (
            <div className="receipt-line">
              <span>{t.serviceCharge12}</span>
              <span>
                {totals.serviceChargeEgp} {t.currency}
              </span>
            </div>
          ) : (
            <>
              <div className="receipt-line receipt-line-muted">
                <span>{t.serviceChargeDeliveryZero}</span>
                <span>0 {t.currency}</span>
              </div>
              <div className="receipt-delivery-note">{t.deliveryFeePending}</div>
            </>
          )}

          <div className="receipt-line receipt-grand-total">
            <span>{t.total}</span>
            <span>
              {totals.grandTotalEgp} {t.currency}
            </span>
          </div>
        </div>

        {/* Stage-Dependent Primary CTA */}
        {!hideActions && (
          <div className="receipt-actions">
            {stage === 'closed-box' && (
              <button type="button" className="btn-primary-red" onClick={onStartOrder}>
                {t.startOrder}
              </button>
            )}

            {stage === 'customizing' && (
              <>
                <button type="button" className="btn-primary-red" onClick={onStartBaking}>
                  <Flame size={17} />
                  <span>{t.bakeMyPizza}</span>
                </button>
                <button type="button" className="btn-secondary-dark" onClick={onAddToCart}>
                  <ShoppingBag size={16} />
                  <span>{justAdded ? t.addedToCart : t.addToCart}</span>
                </button>
              </>
            )}

            {stage === 'baking' && (
              <button type="button" className="btn-primary-red" disabled>
                <Flame size={17} className="spin-subtle" />
                <span>{t.bakingInOven}</span>
              </button>
            )}

            {stage === 'packaged' && (
              <>
                <button type="button" className="btn-primary-red" onClick={onAddToCart}>
                  <ShoppingBag size={16} />
                  <span>{justAdded ? t.addedToCart : t.addToCart}</span>
                </button>
                <button type="button" className="btn-secondary-dark" onClick={onMakeAnother}>
                  <RotateCcw size={15} />
                  <span>{t.makeAnotherPizza}</span>
                </button>
              </>
            )}
          </div>
        )}
      </div>

      <div className="receipt-serrated-bottom" />
    </aside>
  );
};
