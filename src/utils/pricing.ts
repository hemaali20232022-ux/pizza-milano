import { CartItem, OrderType } from '../types/pizza';
import { PRICING_CONFIG } from '../data/pricingConfig';

export interface PriceBreakdown {
  subtotalEgp: number;
  serviceChargeEgp: number;
  grandTotalEgp: number;
  hasPendingAddonPrices: boolean;
  deliveryFeePending: boolean;
}

/**
 * Computes exact totals strictly following confirmed Pizza Milano rules:
 * - 12% service charge applies ONLY to Dine-in orders.
 * - 0% service charge on Delivery orders (NEVER apply 12%).
 * - Delivery fee is UNKNOWN / PENDING CONFIRMATION (never invented).
 * - Conflicting add-on prices are centralized in pricingConfig.ts and flagged
 *   PENDING OWNER CONFIRMATION (never added to checkout totals).
 */
export function calculateOrderTotals(
  items: CartItem[],
  orderType: OrderType
): PriceBreakdown {
  const subtotalEgp = items.reduce(
    (sum, item) => sum + item.basePriceEgp * item.quantity,
    0
  );

  const rate =
    orderType === 'dine-in'
      ? PRICING_CONFIG.serviceCharge.dineInRate
      : PRICING_CONFIG.serviceCharge.deliveryRate;

  const serviceChargeEgp = Math.round(subtotalEgp * rate);
  const grandTotalEgp = subtotalEgp + serviceChargeEgp;
  const hasPendingAddonPrices = items.some((i) => i.extraIngredientIds.length > 0);

  return {
    subtotalEgp,
    serviceChargeEgp,
    grandTotalEgp,
    hasPendingAddonPrices,
    deliveryFeePending:
      orderType === 'delivery' && PRICING_CONFIG.deliveryFee.status === 'PENDING_CONFIRMATION',
  };
}

export function calculateSinglePizzaTotals(
  basePriceEgp: number,
  extraCount: number,
  orderType: OrderType
): PriceBreakdown {
  const subtotalEgp = basePriceEgp;
  const rate =
    orderType === 'dine-in'
      ? PRICING_CONFIG.serviceCharge.dineInRate
      : PRICING_CONFIG.serviceCharge.deliveryRate;

  const serviceChargeEgp = Math.round(subtotalEgp * rate);

  return {
    subtotalEgp,
    serviceChargeEgp,
    grandTotalEgp: subtotalEgp + serviceChargeEgp,
    hasPendingAddonPrices: extraCount > 0,
    deliveryFeePending:
      orderType === 'delivery' && PRICING_CONFIG.deliveryFee.status === 'PENDING_CONFIRMATION',
  };
}
