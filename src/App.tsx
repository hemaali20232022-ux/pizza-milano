import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ShoppingBag,
  BookOpen,
  Globe,
  Phone,
  MapPin,
  Clock,
  Flame,
  ReceiptText,
  SlidersHorizontal,
  Info,
} from 'lucide-react';
import {
  CartItem,
  ConfiguratorStage,
  Language,
  OrderType,
  PizzaItem,
} from './types/pizza';
import { PIZZAS } from './data/pizzas';
import { RESTAURANT_INFO } from './data/restaurant';
import { TRANSLATIONS } from './data/translations';
import { calculateSinglePizzaTotals } from './utils/pricing';
import { PizzaCanvas } from './components/PizzaCanvas';
import { IngredientTrays } from './components/IngredientTrays';
import { PaperReceipt } from './components/PaperReceipt';
import { OvenTimer } from './components/OvenTimer';
import { MenuModal } from './components/MenuModal';
import { CartCheckoutDrawer } from './components/CartCheckoutDrawer';

const CART_STORAGE_KEY = 'pizza_milano_cart_v1';

function loadSavedCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [stage, setStage] = useState<ConfiguratorStage>('closed-box');
  const [basePizza, setBasePizza] = useState<PizzaItem>(PIZZAS[0]); // Margherita default
  const [hasTomatoSauce, setHasTomatoSauce] = useState<boolean>(PIZZAS[0].hasTomatoSauce);
  const [selectedIngredientIds, setSelectedIngredientIds] = useState<string[]>(
    PIZZAS[0].defaultIngredientIds
  );
  const [orderType, setOrderType] = useState<OrderType>('dine-in');
  const [bakeProgress, setBakeProgress] = useState<number>(0);

  // Modals / Drawers / Mobile Tab
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<'trays' | 'receipt'>('trays');
  const [justAdded, setJustAdded] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(loadSavedCart);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const t = TRANSLATIONS[lang];

  // Sync HTML dir & lang attributes for proper RTL/LTR
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // Persist cart in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  // Compute extra add-ons beyond the base pizza's defaults
  const extraIngredientIds = useMemo(
    () =>
      selectedIngredientIds.filter(
        (id) => !basePizza.defaultIngredientIds.includes(id)
      ),
    [selectedIngredientIds, basePizza]
  );

  // Determine if baked photography matches the current base pizza cleanly
  const isUnmodifiedStandardPizza = useMemo(() => {
    if (!basePizza.imagePath) return false;
    if (hasTomatoSauce !== basePizza.hasTomatoSauce) return false;
    if (extraIngredientIds.length > 0) return false;
    return true;
  }, [basePizza, hasTomatoSauce, extraIngredientIds]);

  const handleSelectPizza = (pizza: PizzaItem) => {
    setBasePizza(pizza);
    setHasTomatoSauce(pizza.hasTomatoSauce);
    setSelectedIngredientIds([...pizza.defaultIngredientIds]);
    setBakeProgress(0);
    if (stage === 'closed-box' || stage === 'packaged') {
      handleOpenBox();
    } else {
      setStage('customizing');
    }
  };

  const handleOpenBox = () => {
    setBakeProgress(0);
    setStage('opening-box');
    window.setTimeout(() => {
      setStage('customizing');
    }, 680);
  };

  const handleToggleIngredient = (id: string) => {
    setSelectedIngredientIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetIngredients = () => {
    setHasTomatoSauce(basePizza.hasTomatoSauce);
    setSelectedIngredientIds([...basePizza.defaultIngredientIds]);
    setBakeProgress(0);
  };

  // Stage 4 -> Stage 5 baking animation with round kitchen timer
  const handleStartBaking = () => {
    setStage('baking');
    setBakeProgress(0);
    const durationMs = 2800;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(1, elapsed / durationMs);
      setBakeProgress(p);
      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setStage('packaged');
        }, 420);
      }
    };
    requestAnimationFrame(tick);
  };

  const handleAddToCart = () => {
    let previewDataUrl: string | null = basePizza.imagePath;
    if (canvasRef.current) {
      try {
        previewDataUrl = canvasRef.current.toDataURL('image/png');
      } catch {
        // Fallback to pizza photo if canvas cannot export
      }
    }

    const newItem: CartItem = {
      cartId: `${basePizza.id}-${Date.now()}`,
      basePizzaId: basePizza.id,
      nameAr: basePizza.nameAr,
      nameEn: basePizza.nameEn,
      basePriceEgp: basePizza.priceEgp,
      selectedIngredientIds: [...selectedIngredientIds],
      extraIngredientIds: [...extraIngredientIds],
      hasTomatoSauce,
      quantity: 1,
      previewDataUrl,
    };

    setCart((prev) => [...prev, newItem]);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  const handleMakeAnother = () => {
    setBakeProgress(0);
    setStage('customizing');
  };

  const handleUpdateQty = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const mobileTotals = calculateSinglePizzaTotals(
    basePizza.priceEgp,
    extraIngredientIds.length,
    orderType
  );

  const stageStepNumber =
    stage === 'closed-box'
      ? 1
      : stage === 'opening-box'
      ? 2
      : stage === 'customizing'
      ? 3
      : stage === 'baking'
      ? 4
      : 5;

  return (
    <div className="app-shell">
      {/* Top Navigation Bar */}
      <header className="top-nav">
        <div className="nav-brand" onClick={() => setStage('closed-box')}>
          <img
            src={RESTAURANT_INFO.assets.logo}
            alt={RESTAURANT_INFO.nameEn}
            className="nav-logo"
          />
          <div className="nav-brand-text">
            <strong>{lang === 'ar' ? RESTAURANT_INFO.nameAr : RESTAURANT_INFO.nameEn}</strong>
            <span>{t.brandTagline}</span>
          </div>
        </div>

        {/* 5-Stage Progress Indicator (Desktop) */}
        <nav className="stage-stepper" aria-label="Order Stages">
          {([1, 2, 3, 4, 5] as const).map((num) => (
            <div
              key={num}
              className={`stage-pill ${
                stageStepNumber === num
                  ? 'current'
                  : stageStepNumber > num
                  ? 'done'
                  : ''
              }`}
            >
              <span className="stage-num">{num}</span>
              <span className="stage-name">{t.stageLabels[num]}</span>
            </div>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-btn"
            onClick={() => setMenuOpen(true)}
          >
            <BookOpen size={16} />
            <span>{t.browseAll26}</span>
          </button>

          <button
            type="button"
            className="nav-btn nav-lang-btn"
            onClick={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
            aria-label="Switch Language"
          >
            <Globe size={16} />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          <button
            type="button"
            className="nav-btn nav-cart-btn"
            onClick={() => setCartOpen(true)}
            aria-label={t.cart}
          >
            <ShoppingBag size={17} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </header>

      {/* Main Countertop Workbench (Reference Video Background) */}
      <main
        className="countertop-stage"
        style={{
          backgroundImage: `linear-gradient(rgba(22, 18, 16, 0.34), rgba(22, 18, 16, 0.42)), url(${RESTAURANT_INFO.assets.background})`,
        }}
      >
        <div className={`workbench-grid stage-${stage}`}>
          {/* LEFT COLUMN (Desktop): Ingredient Trays (Stage 3) OR Oven Timer (Stage 4) */}
          <div className="workbench-left desktop-only">
            {stage === 'customizing' && (
              <IngredientTrays
                lang={lang}
                selectedIngredientIds={selectedIngredientIds}
                defaultIngredientIds={basePizza.defaultIngredientIds}
                hasTomatoSauce={hasTomatoSauce}
                onToggleIngredient={handleToggleIngredient}
                onToggleTomatoSauce={() => setHasTomatoSauce((v) => !v)}
                onReset={handleResetIngredients}
                isMixPizza={basePizza.id === 'mix'}
              />
            )}

            {stage === 'baking' && (
              <div className="baking-left-panel">
                <OvenTimer progress={bakeProgress} label={t.ovenTimerLabel} />
              </div>
            )}
          </div>

          {/* CENTER COLUMN: The Interactive Pizza Milano Box + Live Canvas */}
          <section className="workbench-center">
            {/* STAGE 1: Closed Branded Pizza Milano Box */}
            {stage === 'closed-box' && (
              <div className="box-stage closed-stage">
                <button
                  type="button"
                  className="closed-box-trigger"
                  onClick={handleOpenBox}
                >
                  <img
                    src={RESTAURANT_INFO.assets.boxClosed}
                    alt="Pizza Milano Closed Box"
                    className="box-photo closed-box-photo"
                  />
                  <span className="box-cta-floating">{t.startOrder}</span>
                </button>
                <p className="stage-caption">{t.clickBoxHint}</p>
              </div>
            )}

            {/* STAGE 2, 3, 4: Open Box + HTML5 Canvas Compositor */}
            {(stage === 'opening-box' ||
              stage === 'customizing' ||
              stage === 'baking') && (
              <div
                className={`box-stage open-stage ${
                  stage === 'opening-box' ? 'is-opening' : ''
                } ${stage === 'baking' ? 'is-baking' : ''}`}
              >
                <div className="open-box-container">
                  <img
                    src={RESTAURANT_INFO.assets.boxOpen}
                    alt="Pizza Milano Open Box"
                    className="box-photo open-box-photo"
                  />

                  {/* Live HTML5 Canvas Layered Inside the Open Box */}
                  <div className="box-pizza-slot">
                    <PizzaCanvas
                      canvasRef={canvasRef}
                      hasTomatoSauce={hasTomatoSauce}
                      selectedIngredientIds={selectedIngredientIds}
                      bakeProgress={bakeProgress}
                      bakedPhotoPath={
                        isUnmodifiedStandardPizza ? basePizza.imagePath : null
                      }
                    />
                  </div>

                  {/* Animated lid overlay during Stage 2 opening */}
                  {stage === 'opening-box' && (
                    <div className="box-lid-anim">
                      <img
                        src={RESTAURANT_INFO.assets.boxClosed}
                        alt=""
                        aria-hidden="true"
                      />
                    </div>
                  )}
                </div>

                {/* Mobile Oven Timer positioned cleanly BELOW the box so the pizza stays visible */}
                {stage === 'baking' && (
                  <div className="mobile-timer-below mobile-only">
                    <OvenTimer progress={bakeProgress} label={t.ovenTimerLabel} />
                  </div>
                )}

                <div className="active-pizza-pill">
                  <strong>{lang === 'ar' ? basePizza.nameAr : basePizza.nameEn}</strong>
                  <span>•</span>
                  <span>
                    {basePizza.priceEgp} {t.currency}
                  </span>
                  <span>•</span>
                  <span>{t.standardSizeOnly}</span>
                </div>
              </div>
            )}

            {/* STAGE 5: Box Closes + Visual Preview Confirmation */}
            {stage === 'packaged' && (
              <div className="box-stage packaged-stage">
                <div className="packaged-box-wrap">
                  <img
                    src={RESTAURANT_INFO.assets.boxClosed}
                    alt="Pizza Milano Packed Box"
                    className="box-photo packaged-box-photo"
                  />
                  <div className="packed-stamp">
                    {lang === 'ar' ? 'معاينة جاهزة' : 'VISUAL PREVIEW'}
                  </div>
                </div>

                <div className="packaged-message-card">
                  <h2>{t.previewReadyTitle}</h2>
                  <p className="packaged-sub">{t.previewReadySubtitle}</p>
                  <div className="visual-preview-disclaimer">
                    <Info size={16} />
                    <span>{t.visualPreviewNotice}</span>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* RIGHT COLUMN (Desktop): Authentic Paper Receipt */}
          <div className="workbench-right desktop-only">
            <PaperReceipt
              lang={lang}
              stage={stage}
              basePizza={basePizza}
              selectedIngredientIds={selectedIngredientIds}
              extraIngredientIds={extraIngredientIds}
              orderType={orderType}
              onChangeOrderType={setOrderType}
              onStartOrder={handleOpenBox}
              onStartBaking={handleStartBaking}
              onAddToCart={handleAddToCart}
              onMakeAnother={handleMakeAnother}
              onOpenMenu={() => setMenuOpen(true)}
              justAdded={justAdded}
            />
          </div>
        </div>

        {/* SEPARATE OPTIMIZED MOBILE EXPERIENCE */}
        <div className="mobile-workbench mobile-only">
          {stage === 'customizing' && (
            <>
              <div className="mobile-tab-bar">
                <button
                  type="button"
                  className={`mobile-tab-btn ${mobileTab === 'trays' ? 'active' : ''}`}
                  onClick={() => setMobileTab('trays')}
                >
                  <SlidersHorizontal size={16} />
                  <span>{t.makeItYours}</span>
                </button>
                <button
                  type="button"
                  className={`mobile-tab-btn ${mobileTab === 'receipt' ? 'active' : ''}`}
                  onClick={() => setMobileTab('receipt')}
                >
                  <ReceiptText size={16} />
                  <span>{t.receiptTabShort}</span>
                </button>
              </div>

              <div className="mobile-tab-content">
                {mobileTab === 'trays' ? (
                  <IngredientTrays
                    lang={lang}
                    selectedIngredientIds={selectedIngredientIds}
                    defaultIngredientIds={basePizza.defaultIngredientIds}
                    hasTomatoSauce={hasTomatoSauce}
                    onToggleIngredient={handleToggleIngredient}
                    onToggleTomatoSauce={() => setHasTomatoSauce((v) => !v)}
                    onReset={handleResetIngredients}
                    isMixPizza={basePizza.id === 'mix'}
                  />
                ) : (
                  <PaperReceipt
                    lang={lang}
                    stage={stage}
                    basePizza={basePizza}
                    selectedIngredientIds={selectedIngredientIds}
                    extraIngredientIds={extraIngredientIds}
                    orderType={orderType}
                    onChangeOrderType={setOrderType}
                    onStartOrder={handleOpenBox}
                    onStartBaking={handleStartBaking}
                    onAddToCart={handleAddToCart}
                    onMakeAnother={handleMakeAnother}
                    onOpenMenu={() => setMenuOpen(true)}
                    justAdded={justAdded}
                    hideActions={true}
                  />
                )}
              </div>
            </>
          )}

          {stage === 'packaged' && (
            <div className="mobile-packaged-actions">
              <button type="button" className="btn-primary-red" onClick={handleAddToCart}>
                <ShoppingBag size={17} />
                <span>{justAdded ? t.addedToCart : t.addToCart}</span>
              </button>
              <button type="button" className="btn-secondary-dark" onClick={handleMakeAnother}>
                {t.makeAnotherPizza}
              </button>
            </div>
          )}

          {/* Sticky Mobile Bottom Checkout Bar */}
          {stage === 'customizing' && (
            <div className="mobile-sticky-bar">
              <div className="mobile-sticky-total">
                <span>{t.total}</span>
                <strong>
                  {mobileTotals.grandTotalEgp} {t.currency}
                </strong>
              </div>
              <div className="mobile-sticky-btns">
                <button
                  type="button"
                  className="btn-primary-red mobile-cta-sm"
                  onClick={handleStartBaking}
                >
                  <Flame size={16} />
                  <span>{t.bakeMyPizza}</span>
                </button>
                <button
                  type="button"
                  className="btn-secondary-dark mobile-cta-sm"
                  onClick={handleAddToCart}
                >
                  <ShoppingBag size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Verified Restaurant Info Footer */}
      <footer className="info-footer">
        <div className="footer-item">
          <MapPin size={15} />
          <span>{lang === 'ar' ? RESTAURANT_INFO.addressAr : RESTAURANT_INFO.addressEn}</span>
        </div>
        <div className="footer-item">
          <Clock size={15} />
          <span>{lang === 'ar' ? RESTAURANT_INFO.hoursAr : RESTAURANT_INFO.hoursEn}</span>
        </div>
        <div className="footer-item footer-phones">
          <Phone size={15} />
          {RESTAURANT_INFO.phones.map((ph) => (
            <a key={ph} href={`tel:${ph}`}>
              {ph}
            </a>
          ))}
        </div>
        <div className="footer-item footer-mgmt">
          <span>
            {lang === 'ar' ? RESTAURANT_INFO.managementAr : RESTAURANT_INFO.managementEn}
          </span>
        </div>
      </footer>

      {/* 26-Pizza Menu Modal */}
      <MenuModal
        lang={lang}
        isOpen={menuOpen}
        selectedPizzaId={basePizza.id}
        onClose={() => setMenuOpen(false)}
        onSelectPizza={handleSelectPizza}
      />

      {/* Shopping Cart & Checkout Preview Drawer */}
      <CartCheckoutDrawer
        lang={lang}
        isOpen={cartOpen}
        items={cart}
        orderType={orderType}
        onChangeOrderType={setOrderType}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}

export default App;
