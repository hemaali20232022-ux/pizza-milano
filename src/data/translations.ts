import { Language } from '../types/pizza';

export const TRANSLATIONS: Record<
  Language,
  {
    brandTagline: string;
    startOrder: string;
    clickBoxHint: string;
    makeItYours: string;
    chooseBasePizza: string;
    standardSizeOnly: string;
    bakeMyPizza: string;
    addToCart: string;
    addedToCart: string;
    makeAnotherPizza: string;
    openingBox: string;
    bakingInOven: string;
    ovenTimerLabel: string;
    previewReadyTitle: string;
    previewReadySubtitle: string;
    visualPreviewNotice: string;
    receiptTitle: string;
    receiptTabShort: string;
    backToCart: string;
    basePizzaLabel: string;
    includedIngredients: string;
    extraToppings: string;
    pendingPrice: string;
    pendingAddonNotice: string;
    subtotal: string;
    serviceCharge12: string;
    serviceChargeDeliveryZero: string;
    deliveryFeePending: string;
    total: string;
    orderType: string;
    dineIn: string;
    delivery: string;
    currency: string;
    cart: string;
    emptyCart: string;
    checkout: string;
    checkoutTitle: string;
    customerName: string;
    phoneNumber: string;
    deliveryAddress: string;
    orderNotes: string;
    previewCheckoutBtn: string;
    backendPendingBanner: string;
    menuDrawerTitle: string;
    browseAll26: string;
    allCategories: string;
    classic: string;
    cheese: string;
    chicken: string;
    meat: string;
    seafood: string;
    veggie: string;
    sauce: string;
    herb: string;
    missingAssetTag: string;
    dynamicCanvasTag: string;
    mixOneMeatHint: string;
    tomatoSauceBase: string;
    whiteBase: string;
    stageLabels: {
      1: string;
      2: string;
      3: string;
      4: string;
      5: string;
    };
    resetIngredients: string;
    close: string;
    hoursLabel: string;
    addressLabel: string;
    phonesLabel: string;
    // Editorial Navigation
    navHero: string;
    navTable: string;
    navMenu: string;
    navSignatures: string;
    navStudio: string;
    // Rotating Platter Hero
    heroBadge: string;
    heroCtaTable: string;
    heroCtaCustomize: string;
    heroFeaturedLabel: string;
    prevDish: string;
    nextDish: string;
    // Marquee Ticker
    marqueeItems: string[];
    // Set Your Own Table Builder
    tableSectionEyebrow: string;
    tableSectionTitle: string;
    tableSectionSubtitle: string;
    yourTableTitle: string;
    tableEmptyHint: string;
    addTableToCart: string;
    tableAddedToast: string;
    clearTable: string;
    quickAddStripLabel: string;
    searchMenuPlaceholder: string;
    onTheTableCount: string;
    // Editorial Banner & Menu Grid
    bannerEyebrow: string;
    bannerHeadline: string;
    bannerSub: string;
    menuSectionTitle: string;
    addToTableBtn: string;
    customizeBtn: string;
    quickAddCartBtn: string;
    // Expanding Gallery Strips
    galleryEyebrow: string;
    galleryTitle: string;
    galleryItems: Array<{ title: string; caption: string }>;
    // Chef's Signatures Carousel
    carouselEyebrow: string;
    carouselHeadlines: [string, string, string];
    carouselSubtitle: string;
    // Studio Section Header
    studioEyebrow: string;
    studioTitle: string;
    studioSubtitle: string;
    // Misc
    noSearchResults: string;
    serviceNoticeShort: string;
  }
> = {
  ar: {
    brandTagline: 'بيتزا إيطالية أصلية على طريقتك',
    startOrder: 'ابدأ طلبك الآن',
    clickBoxHint: 'اضغط على علبة بيتزا ميلانو لفتحها وتجهيز بيتزتك',
    makeItYours: 'جهّزها على ذوقك',
    chooseBasePizza: 'اختر بيتزا أساسية (٢٦ صنف)',
    standardSizeOnly: 'حجم قياسي واحد',
    bakeMyPizza: 'اخبز البيتزا الآن',
    addToCart: 'أضف إلى السلة',
    addedToCart: 'تمت الإضافة للسلة',
    makeAnotherPizza: 'جهّز بيتزا أخرى',
    openingBox: 'جاري فتح علبة بيتزا ميلانو...',
    bakingInOven: 'في الفرن الإيطالي...',
    ovenTimerLabel: 'مؤقت الفرن',
    previewReadyTitle: 'ذوق رائع. اختيار مميز.',
    previewReadySubtitle: 'بيتزا ميلانو جاهزة في العلبة (معاينة مرئية)',
    visualPreviewNotice:
      'ملاحظة: هذه معاينة مرئية لتجربة التحضير والخبز والتغليف فقط. لم يتم إرسال طلب حقيقي بعد حتى ربط نظام الطلبات الخلفي في المرحلة القادمة.',
    receiptTitle: 'إيصال بيتزا ميلانو',
    receiptTabShort: 'الإيصال',
    backToCart: 'العودة للسلة',
    basePizzaLabel: 'البيتزا الأساسية',
    includedIngredients: 'المكونات الأساسية',
    extraToppings: 'إضافات مختارة',
    pendingPrice: 'السعر قيد التأكيد',
    pendingAddonNotice:
      'سيتم تأكيد أسعار الإضافات الإضافية مع المطعم قبل إتمام الطلب.',
    subtotal: 'المجموع الفرعي',
    serviceCharge12: 'الخدمة (١٢٪ صالة فقط)',
    serviceChargeDeliveryZero: 'الخدمة (٠٪ — لا تُطبق على التوصيل)',
    deliveryFeePending: 'رسوم التوصيل: تُحدد عند تأكيد الطلب',
    total: 'الإجمالي المؤكد',
    orderType: 'نوع الطلب',
    dineIn: 'صالة (Dine-in)',
    delivery: 'توصيل (Delivery)',
    currency: 'ج.م',
    cart: 'سلة الطلبات',
    emptyCart: 'سلة الطلبات فارغة حالياً',
    checkout: 'مراجعة الطلب',
    checkoutTitle: 'بيانات مراجعة الطلب (المرحلة الأولى)',
    customerName: 'الاسم الكامل',
    phoneNumber: 'رقم الهاتف',
    deliveryAddress: 'عنوان التوصيل',
    orderNotes: 'ملاحظات إضافية للمطبخ',
    previewCheckoutBtn: 'معاينة ملخص الطلب',
    backendPendingBanner:
      'واجهة المراجعة فقط: لم يتم إرسال طلب حقيقي للمطعم بعد. سيتم تفعيل الطلب الفعلي ولوحة الإدارة في المرحلة الثانية.',
    menuDrawerTitle: 'قائمة بيتزا ميلانو (٢٦ صنف)',
    browseAll26: 'تصفح المنيو (٢٦)',
    allCategories: 'الكل',
    classic: 'كلاسيك',
    cheese: 'أجبان',
    chicken: 'فراخ',
    meat: 'لحوم',
    seafood: 'سي فود',
    veggie: 'خضار',
    sauce: 'صوصات',
    herb: 'أعشاب',
    missingAssetTag: 'صورة المكون غير متوفرة',
    dynamicCanvasTag: 'تركيب حي بالطبقات',
    mixOneMeatHint: 'بيتزا ميكس: خضروات + نوع لحم واحد فقط — اختر نوع اللحم من الصواني.',
    tomatoSauceBase: 'قاعدة صوص طماطم',
    whiteBase: 'قاعدة بيضاء (بيانكا)',
    stageLabels: {
      1: 'العلبة',
      2: 'الفتح',
      3: 'المكونات',
      4: 'الخبز',
      5: 'التغليف',
    },
    resetIngredients: 'استعادة المكونات الأصلية',
    close: 'إغلاق',
    hoursLabel: 'مواعيد العمل',
    addressLabel: 'العنوان',
    phonesLabel: 'التواصل والحجز',
    navHero: 'الرئيسية',
    navTable: 'سفرتك',
    navMenu: 'المنيو',
    navSignatures: 'المميزة',
    navStudio: 'صمّم بيتزتك',
    heroBadge: 'مرسى مطروح • ٣ عصراً – ٢ صباحاً',
    heroCtaTable: 'جهّز سفرتك الآن',
    heroCtaCustomize: 'خصّص داخل العلبة',
    heroFeaturedLabel: 'بيتزا مميزة من الفرن',
    prevDish: 'الصنف السابق',
    nextDish: 'الصنف التالي',
    marqueeItems: [
      'بيتزا ميلانو — مرسى مطروح',
      '٢٦ صنف بيتزا إيطالية أصلية',
      'عجينة طازجة ومكونات حقيقية',
      'مواعيد العمل: ٣ عصراً – ٢ صباحاً',
      'الخدمة ١٢٪ صالة فقط • ٠٪ توصيل',
      'طريق الكورنيش — منطقة التليفزيون',
    ],
    tableSectionEyebrow: 'تفاعلي • على طريقتك',
    tableSectionTitle: 'جهّز سفرتك بنفسك',
    tableSectionSubtitle:
      'اضغط (+) على أي بيتزا لتظهر فوراً كصورة علوية واقعية فوق الطاولة الدائرية مع حساب السعر اللحظي.',
    yourTableTitle: 'سفرتك المختارة',
    tableEmptyHint: 'اختر أصناف البيتزا من القائمة أو الشريط بالأسفل لتظهر على الطاولة هنا.',
    addTableToCart: 'أضف السفرة للسلة',
    tableAddedToast: 'تمت إضافة السفرة للسلة!',
    clearTable: 'تصفير',
    quickAddStripLabel: 'إضافة سريعة للطاولة',
    searchMenuPlaceholder: 'ابحث عن بيتزا أو مكون...',
    onTheTableCount: 'أصناف على الطاولة',
    bannerEyebrow: 'نكهة إيطالية أصيلة',
    bannerHeadline: 'مكونات طازجة، فرن ساخن، وطعم لا يُنسى',
    bannerSub: '٢٦ صنفاً محضّراً يومياً بأسعار واضحة وحجم قياسي واحد للجميع.',
    menuSectionTitle: 'قائمة بيتزا ميلانو الكاملة',
    addToTableBtn: '+ للسفرة',
    customizeBtn: 'خصّص',
    quickAddCartBtn: '+ للسلة',
    galleryEyebrow: 'أجواء ميلانو',
    galleryTitle: 'تجربة بيتزا ميلانو',
    galleryItems: [
      {
        title: 'مطبخ بيتزا ميلانو',
        caption: 'تحضير يومي طازج في قلب مرسى مطروح على طريق الكورنيش.',
      },
      {
        title: 'هوية إيطالية أصيلة',
        caption: 'شغف بالتفاصيل من أول طبقة صوص حتى آخر رشة زعتر.',
      },
      {
        title: 'بيتزا ميلانو المميزة',
        caption: 'تشكيلة لحوم على الطريقة الإيطالية مع موتزاريلا ذائبة.',
      },
      {
        title: 'تغليف يحفظ السخونة',
        caption: 'علبة بيتزا ميلانو المطبوعة لتصلك طازجة وساخنة.',
      },
      {
        title: 'سي فود فاخر',
        caption: 'جمبري وسبيط بالطريقة الإيطالية من مطبخنا مباشرة.',
      },
    ],
    carouselEyebrow: 'اختيارات الشيف في ميلانو',
    carouselHeadlines: [
      'لذيذة بشكل لا يُقاوم.',
      'طعم إيطالي يفوق الخيال.',
      'مخبوزة على أصولها.',
    ],
    carouselSubtitle: 'تصفّح أشهر ٦ بيتزات طلباً وأضفها مباشرة للسلة أو خصّصها داخل العلبة.',
    studioEyebrow: 'استوديو التحضير التفاعلي',
    studioTitle: 'افتح العلبة وجهّز بيتزتك',
    studioSubtitle:
      'تحكّم في المكونات بالطبقات الحقيقية على الـ Canvas، وتابع الإيصال الورقي والخبز والتغليف خطوة بخطوة.',
    noSearchResults: 'لا توجد أصناف مطابقة للبحث.',
    serviceNoticeShort: 'الخدمة: ١٢٪ صالة فقط / ٠٪ توصيل',
  },
  en: {
    brandTagline: 'Authentic Italian Pizza, Made Your Way',
    startOrder: 'Start Your Order',
    clickBoxHint: 'Click the Pizza Milano box to open it and craft your pizza',
    makeItYours: 'Make it yours.',
    chooseBasePizza: 'Choose Base Pizza (26 items)',
    standardSizeOnly: 'One standard size',
    bakeMyPizza: 'Bake My Pizza',
    addToCart: 'Add to Cart',
    addedToCart: 'Added to Cart',
    makeAnotherPizza: 'Make Another Pizza',
    openingBox: 'Opening your Pizza Milano box...',
    bakingInOven: 'Baking in the stone oven...',
    ovenTimerLabel: 'Oven Timer',
    previewReadyTitle: 'Good taste. Great choice.',
    previewReadySubtitle: 'Your Pizza Milano box is packed (Visual Preview)',
    visualPreviewNotice:
      'Note: The baking and box-closing sequence is a visual preview only. No real order has been submitted until the Milestone 2 backend is connected.',
    receiptTitle: 'PIZZA MILANO RECEIPT',
    receiptTabShort: 'Receipt',
    backToCart: 'Back to Cart',
    basePizzaLabel: 'Base Pizza',
    includedIngredients: 'Included Toppings',
    extraToppings: 'Extra Add-ons',
    pendingPrice: 'Pending confirmation',
    pendingAddonNotice:
      'Extra add-on prices will be confirmed with the restaurant before final checkout.',
    subtotal: 'Subtotal',
    serviceCharge12: 'Service Charge (12% Dine-in)',
    serviceChargeDeliveryZero: 'Service Charge (0% — Delivery)',
    deliveryFeePending: 'Delivery fee: Pending confirmation',
    total: 'Confirmed Total',
    orderType: 'Order Type',
    dineIn: 'Dine-in',
    delivery: 'Delivery',
    currency: 'EGP',
    cart: 'Your Cart',
    emptyCart: 'Your cart is currently empty',
    checkout: 'Review Order',
    checkoutTitle: 'Order Review Interface (Milestone 1)',
    customerName: 'Full Name',
    phoneNumber: 'Phone Number',
    deliveryAddress: 'Delivery Address',
    orderNotes: 'Kitchen Notes',
    previewCheckoutBtn: 'Preview Order Summary',
    backendPendingBanner:
      'Frontend Preview Only: No real order is submitted yet. Live order submission & admin dashboard arrive in Milestone 2.',
    menuDrawerTitle: 'Pizza Milano Menu (26 Pizzas)',
    browseAll26: 'Menu (26)',
    allCategories: 'All',
    classic: 'Classic',
    cheese: 'Cheese',
    chicken: 'Chicken',
    meat: 'Meat',
    seafood: 'Seafood',
    veggie: 'Veggie',
    sauce: 'Sauces',
    herb: 'Herbs',
    missingAssetTag: 'Missing asset',
    dynamicCanvasTag: 'Dynamic Canvas',
    mixOneMeatHint: 'Mix Pizza: Vegetables + ONE type of meat only — pick your single meat from the trays.',
    tomatoSauceBase: 'Tomato Sauce Base',
    whiteBase: 'White Base (Bianca)',
    stageLabels: {
      1: 'Box',
      2: 'Open',
      3: 'Build',
      4: 'Bake',
      5: 'Packed',
    },
    resetIngredients: 'Reset to Default',
    close: 'Close',
    hoursLabel: 'Working Hours',
    addressLabel: 'Address',
    phonesLabel: 'Contact & Reservations',
    navHero: 'Home',
    navTable: 'Table',
    navMenu: 'Menu',
    navSignatures: 'Signatures',
    navStudio: 'Pizza Studio',
    heroBadge: 'Marsa Matrouh • 3:00 PM – 2:00 AM',
    heroCtaTable: 'Set Your Table',
    heroCtaCustomize: 'Customize in Box',
    heroFeaturedLabel: 'Featured From The Oven',
    prevDish: 'Previous Dish',
    nextDish: 'Next Dish',
    marqueeItems: [
      'PIZZA MILANO — MARSA MATROUH',
      '26 AUTHENTIC ITALIAN PIZZAS',
      'REAL INGREDIENTS & STONE-BAKED DOUGH',
      'OPEN DAILY: 3:00 PM – 2:00 AM',
      '12% SERVICE DINE-IN ONLY • 0% DELIVERY',
      'CORNICHE ROAD — TELEVISION AREA',
    ],
    tableSectionEyebrow: 'Interactive • Live Builder',
    tableSectionTitle: 'SET YOUR OWN TABLE',
    tableSectionSubtitle:
      'Tap (+) on any pizza to drop realistic top-down cutouts onto the circular platter with live price calculation.',
    yourTableTitle: 'YOUR TABLE',
    tableEmptyHint: 'Pick pizzas from the menu list or quick strip below to place them on your table.',
    addTableToCart: 'Add Table to Cart',
    tableAddedToast: 'Table added to cart!',
    clearTable: 'Clear',
    quickAddStripLabel: 'Quick-Add Cutouts',
    searchMenuPlaceholder: 'Search pizza or ingredient...',
    onTheTableCount: 'items on table',
    bannerEyebrow: 'Authentic Italian Craft',
    bannerHeadline: 'FRESH INGREDIENTS, FIERCE OVEN, HONEST FLAVOUR',
    bannerSub: '26 handcrafted pizzas with verified prices and one standard size.',
    menuSectionTitle: 'SIGNATURE MENU (26 PIZZAS)',
    addToTableBtn: '+ Table',
    customizeBtn: 'Customize',
    quickAddCartBtn: '+ Cart',
    galleryEyebrow: 'Atmosphere & Craft',
    galleryTitle: 'DINING AT PIZZA MILANO',
    galleryItems: [
      {
        title: 'The Kitchen',
        caption: 'Crafted daily on Corniche Road, Television Area, Marsa Matrouh.',
      },
      {
        title: 'Italian Heritage',
        caption: 'Bold identity built from sauce to thyme and golden melted cheese.',
      },
      {
        title: 'Milano Signature',
        caption: 'Italian-style assorted meats layered with rich mozzarella.',
      },
      {
        title: 'Branded Packaging',
        caption: 'Custom Pizza Milano box engineered to lock in oven heat.',
      },
      {
        title: 'Fresh Seafood',
        caption: 'Italian-style shrimp and calamari prepared fresh to order.',
      },
    ],
    carouselEyebrow: "Chef's Signatures of Milano",
    carouselHeadlines: [
      'DANGEROUSLY DELICIOUS.',
      'MUCH TOO DELICIOUS.',
      'WILDLY DELICIOUS.',
    ],
    carouselSubtitle: 'Swipe our top 6 most-ordered creations — add straight to cart or customize in the box.',
    studioEyebrow: 'Interactive Box & Canvas Studio',
    studioTitle: 'OPEN THE BOX & CRAFT IT',
    studioSubtitle:
      'Toggle real PNG topping layers on live HTML5 Canvas, review the paper receipt, bake, and pack.',
    noSearchResults: 'No pizzas match your search.',
    serviceNoticeShort: 'Service: 12% Dine-in only / 0% Delivery',
  },
};
