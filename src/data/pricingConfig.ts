/**
 * Centralized Pricing Configuration for Pizza Milano
 * Single source of truth for service charges, delivery fee status, and add-on price references.
 *
 * CONFIRMED BUSINESS RULES:
 * - Dine-in orders: 12% service charge (`dineInServiceChargeRate: 0.12`).
 * - Delivery orders: 0% service charge (`deliveryServiceChargeRate: 0`).
 * - Delivery fee: UNKNOWN / PENDING OWNER CONFIRMATION (never invent or hardcode a fee).
 *
 * PENDING OWNER CONFIRMATION:
 * - Two conflicting add-on price lists exist:
 *   1) Original 4-category list (`اصناف البيتزا و اسعارها و مكوناتها/الاضافات.txt`)
 *   2) Newer 10-item cashier price sheet (referenced by owner, not yet supplied)
 * - Neither list is automatically selected for checkout calculations.
 */

export const PRICING_CONFIG = {
  currency: 'EGP',

  // Confirmed service charge rules
  serviceCharge: {
    dineInRate: 0.12, // 12% — Dine-in ONLY
    deliveryRate: 0,  // 0% — NEVER apply 12% service charge to delivery
  },

  // Unconfirmed delivery fee
  deliveryFee: {
    status: 'PENDING_CONFIRMATION' as const,
    confirmedAmountEgp: null as number | null,
  },

  // Conflicting add-on pricing sources — NEVER used in checkout totals until confirmed
  addons: {
    status: 'PENDING_OWNER_CONFIRMATION' as const,
    activeSourceForCheckout: null as 'legacy-4-category' | 'cashier-10-item' | null,

    /**
     * Source A: Original 4-category list from `اصناف البيتزا و اسعارها و مكوناتها/الاضافات.txt`
     * Kept for reference only — NOT applied to checkout totals.
     */
    legacyFourCategoryReferenceEgp: {
      extraCheese: 10,
      vegetables: 10,
      meats: 20,
      garlic: 5,
    },

    /**
     * Source B: Newer 10-item cashier list (awaiting verified data from restaurant owner)
     */
    cashierTenItemReferenceEgp: null as Record<string, number> | null,
  },
} as const;
