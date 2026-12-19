export type Language = 'ar' | 'en';

export type OrderType = 'dine-in' | 'delivery';

export type ConfiguratorStage =
  | 'closed-box'      // Stage 1: Closed branded Pizza Milano box
  | 'opening-box'     // Stage 2: Animated box opening -> raw dough + sauce + mozzarella
  | 'customizing'     // Stage 3: Ingredient trays + live Canvas compositing + paper receipt
  | 'baking'          // Stage 4: Round kitchen timer + raw -> baked transition
  | 'packaged';       // Stage 5: Box closes + visual preview confirmation

export type IngredientCategory = 'cheese' | 'meat' | 'seafood' | 'vegetable' | 'sauce' | 'herb';

export interface IngredientItem {
  id: string;
  nameAr: string;
  nameEn: string;
  category: IngredientCategory;
  imagePath: string | null; // null when asset is missing (e.g., sausage, hot-dog)
  isMissingAsset?: boolean;
  zIndex: number; // Deterministic Canvas draw order
  renderMode: 'overlay' | 'scatter';
  scatterCount?: number;
  addonCategory?: 'extra-cheese' | 'vegetables' | 'meats' | 'garlic' | 'unconfirmed';
  pendingPriceConfirmation: boolean;
  referencePriceEgp?: number; // From الاضافات.txt where applicable, flagged as pending confirmation
}

export type PizzaCategory = 'classic' | 'cheese' | 'chicken' | 'meat' | 'seafood' | 'veggie';

export interface PizzaItem {
  id: string;
  number: number;
  nameAr: string;
  nameEn: string;
  priceEgp: number;
  category: PizzaCategory;
  ingredientsAr: string;
  ingredientsEn: string;
  imagePath: string | null; // null for #17 Mix & #22 Vegetables (dynamic Canvas)
  defaultIngredientIds: string[];
  hasTomatoSauce: boolean;
  notesAr?: string;
  notesEn?: string;
}

export interface CartItem {
  cartId: string;
  basePizzaId: string;
  nameAr: string;
  nameEn: string;
  basePriceEgp: number;
  selectedIngredientIds: string[];
  extraIngredientIds: string[];
  hasTomatoSauce: boolean;
  quantity: number;
  previewDataUrl: string | null; // Canvas snapshot or pizza PNG
  notes?: string;
}
