import { PRICING_CONFIG } from './pricingConfig';

export const RESTAURANT_INFO = {
  nameAr: 'بيتزا ميلانو',
  nameEn: 'Pizza Milano',
  managementAr: 'إدارة الحاج عزت سعيدة',
  managementEn: 'Managed by El-Haj Ezzat Saeeda',
  cityAr: 'مرسى مطروح',
  cityEn: 'Marsa Matrouh',
  addressAr: 'طريق الكورنيش، منطقة التليفزيون، عمارة العلا، مرسى مطروح',
  addressEn: 'Corniche Road, Television Area, El-Ola Building, Marsa Matrouh',
  hoursAr: 'من ٣ عصراً إلى ٢ صباحاً',
  hoursEn: '3:00 PM – 2:00 AM',
  phones: ['0464937973', '01032063694', '01223546168'],
  dineInServiceChargeRate: PRICING_CONFIG.serviceCharge.dineInRate, // 12% Dine-in ONLY, 0% Delivery (from pricingConfig.ts)
  assets: {
    logo: '/assets/branding/logo.png',
    background: '/assets/branding/restaurant-background.jpg',
    brandDesign: '/assets/branding/brand-design.jpg',
    boxClosed: '/assets/packaging/pizza-box-branded.png',
    boxOpen: '/assets/packaging/pizza-box-1.png',
    baseRawEmpty: '/assets/base-stages/base-raw-empty.png',
    baseRawWithSauce: '/assets/base-stages/base-raw-with-sauce.png',
    baseWithSauceAndMozzarella: '/assets/base-stages/base-with-sauce-and-mozzarella.png',
    baseBakedEmpty: '/assets/base-stages/base-baked-empty.png',
    sauceLayer: '/assets/base-stages/sauce-layer.png',
  },
} as const;
