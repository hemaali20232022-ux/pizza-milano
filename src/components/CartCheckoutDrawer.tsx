import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, UtensilsCrossed, Truck, Info, ArrowRight, ArrowLeft } from 'lucide-react';
import { CartItem, Language, OrderType } from '../types/pizza';
import { TRANSLATIONS } from '../data/translations';
import { INGREDIENT_MAP } from '../data/ingredients';
import { calculateOrderTotals } from '../utils/pricing';
import { RESTAURANT_INFO } from '../data/restaurant';

interface CartCheckoutDrawerProps {
  lang: Language;
  isOpen: boolean;
  items: CartItem[];
  orderType: OrderType;
  onChangeOrderType: (type: OrderType) => void;
  onClose: () => void;
  onUpdateQty: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
}

export const CartCheckoutDrawer: React.FC<CartCheckoutDrawerProps> = ({
  lang,
  isOpen,
  items,
  orderType,
  onChangeOrderType,
  onClose,
  onUpdateQty,
  onRemoveItem,
}) => {
  const t = TRANSLATIONS[lang];
  const [showCheckout, setShowCheckout] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [previewDone, setPreviewDone] = useState(false);

  if (!isOpen) return null;

  const totals = calculateOrderTotals(items, orderType);

  const handlePreviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPreviewDone(true);
  };

  return (
    <div className="drawer-backdrop" role="dialog" aria-modal="true" aria-label={t.cart}>
      <div className="cart-drawer">
        <div className="drawer-header">
          <h2>{showCheckout ? t.checkoutTitle : t.cart}</h2>
          <button
            type="button"
            className="icon-close-btn"
            onClick={() => {
              setShowCheckout(false);
              setPreviewDone(false);
              onClose();
            }}
            aria-label={t.close}
          >
            <X size={20} />
          </button>
        </div>

        <div className="drawer-content">
          {/* Order Type Toggle */}
          <div className="order-type-pills drawer-order-type">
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

          {items.length === 0 ? (
            <div className="empty-cart-box">
              <p>{t.emptyCart}</p>
            </div>
          ) : !showCheckout ? (
            <div className="cart-items-list">
              {items.map((item) => (
                <div key={item.cartId} className="cart-item-row">
                  <div className="cart-item-thumb">
                    {item.previewDataUrl ? (
                      <img src={item.previewDataUrl} alt={lang === 'ar' ? item.nameAr : item.nameEn} />
                    ) : (
                      <img src={RESTAURANT_INFO.assets.boxClosed} alt="Pizza Milano" />
                    )}
                  </div>
                  <div className="cart-item-info">
                    <div className="cart-item-head">
                      <strong>{lang === 'ar' ? item.nameAr : item.nameEn}</strong>
                      <span>
                        {item.basePriceEgp * item.quantity} {t.currency}
                      </span>
                    </div>
                    {item.extraIngredientIds.length > 0 && (
                      <div className="cart-item-extras">
                        {item.extraIngredientIds
                          .map((id) =>
                            INGREDIENT_MAP[id]
                              ? lang === 'ar'
                                ? INGREDIENT_MAP[id].nameAr
                                : INGREDIENT_MAP[id].nameEn
                              : id
                          )
                          .join('، ')}{' '}
                        <em>({t.pendingPrice})</em>
                      </div>
                    )}
                    <div className="cart-item-controls">
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => onUpdateQty(item.cartId, -1)}
                        aria-label="Decrease"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="qty-val">{item.quantity}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => onUpdateQty(item.cartId, 1)}
                        aria-label="Increase"
                      >
                        <Plus size={14} />
                      </button>
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => onRemoveItem(item.cartId)}
                        aria-label="Remove"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form className="checkout-form" onSubmit={handlePreviewSubmit}>
              <button
                type="button"
                className="back-to-cart-btn"
                onClick={() => {
                  setShowCheckout(false);
                  setPreviewDone(false);
                }}
              >
                {lang === 'ar' ? <ArrowRight size={15} /> : <ArrowLeft size={15} />}
                <span>{t.backToCart}</span>
              </button>

              <div className="backend-notice-box">
                <Info size={16} />
                <span>{t.backendPendingBanner}</span>
              </div>

              <label className="form-field">
                <span>{t.customerName}</span>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </label>

              <label className="form-field">
                <span>{t.phoneNumber}</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="010 / 012 / 046"
                />
              </label>

              {orderType === 'delivery' && (
                <label className="form-field">
                  <span>{t.deliveryAddress}</span>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </label>
              )}

              <label className="form-field">
                <span>{t.orderNotes}</span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </label>

              {previewDone && (
                <div className="preview-summary-confirm">
                  <strong>{t.previewReadyTitle}</strong>
                  <p>{t.visualPreviewNotice}</p>
                  <p className="direct-call-hint">
                    {t.phonesLabel}: {RESTAURANT_INFO.phones.join(' · ')}
                  </p>
                </div>
              )}

              <button type="submit" className="btn-primary-red">
                {t.previewCheckoutBtn}
              </button>
            </form>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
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
            {!showCheckout && (
              <button
                type="button"
                className="btn-primary-red"
                onClick={() => setShowCheckout(true)}
              >
                {t.checkout}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
