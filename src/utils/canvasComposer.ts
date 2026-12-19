import { INGREDIENT_MAP } from '../data/ingredients';
import { RESTAURANT_INFO } from '../data/restaurant';
import { IngredientItem } from '../types/pizza';

const imageCache = new Map<string, Promise<HTMLImageElement | null>>();

export function loadImage(src: string): Promise<HTMLImageElement | null> {
  if (!src) return Promise.resolve(null);
  const existing = imageCache.get(src);
  if (existing) return existing;

  const promise = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

  imageCache.set(src, promise);
  return promise;
}

export interface LayerAnimationState {
  progress: number; // 0 = start, 1 = settled
  mode: 'enter' | 'exit';
}

export interface PizzaComposeOptions {
  canvas: HTMLCanvasElement;
  hasTomatoSauce: boolean;
  selectedIngredientIds: string[];
  /**
   * 0 = completely raw, 1 = fully baked.
   * Used during Stage 4 baking animation to smoothly cross-fade into baked photography.
   */
  bakeProgress: number;
  /**
   * Approved baked pizza photo path (from public/assets/pizzas/) if the selection matches
   * a standard menu pizza; null for Mix/Vegetables or heavily customized pizzas.
   */
  bakedPhotoPath: string | null;
  /**
   * Optional per-ingredient animation state for tactile spring-drop / drizzle-wipe / exit effects.
   */
  layerAnims?: Record<string, LayerAnimationState>;
  /**
   * Optional list of exiting ingredient IDs currently shrinking out before removal.
   */
  exitingIngredientIds?: string[];
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Smooth ease-out with subtle tactile bounce for toppings dropping onto dough.
 */
function easeOutBackSoft(t: number): number {
  const c1 = 1.35;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Draws a centered, aspect-fit image inside a square bounding box on the Canvas,
 * optionally applying spring-drop motion or sauce drizzle-wipe animation.
 */
function drawCentered(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  size: number,
  scale = 1,
  shadow = false,
  alpha = 1,
  offsetY = 0,
  rotationRad = 0,
  shadowStrength = 1,
  sauceClipProgress: number | null = null
) {
  const target = size * scale;
  const ratio = Math.min(target / img.naturalWidth, target / img.naturalHeight);
  const drawW = img.naturalWidth * ratio;
  const drawH = img.naturalHeight * ratio;
  const halfW = drawW / 2;
  const halfH = drawH / 2;

  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

  // Optional diagonal/horizontal wipe for sauce drizzles (BBQ, Ranch, Chili)
  if (sauceClipProgress !== null && sauceClipProgress < 1) {
    const p = easeOutCubic(Math.max(0, Math.min(1, sauceClipProgress)));
    const left = (size - drawW) / 2;
    const top = (size - drawH) / 2;
    ctx.beginPath();
    ctx.rect(left, top, drawW * p, drawH);
    ctx.clip();
  }

  ctx.translate(size / 2, size / 2 + offsetY);
  if (rotationRad !== 0) {
    ctx.rotate(rotationRad);
  }

  if (shadow) {
    const blurBase = Math.max(4, size * 0.012);
    const offBase = Math.max(2, size * 0.005);
    ctx.shadowColor = `rgba(20, 12, 6, ${0.26 * Math.min(1.4, shadowStrength)})`;
    ctx.shadowBlur = blurBase * shadowStrength;
    ctx.shadowOffsetY = offBase * shadowStrength * 1.4;
  }

  ctx.drawImage(img, -halfW, -halfH, drawW, drawH);
  ctx.restore();
}

function getBaseScale(item: IngredientItem): number {
  if (item.category === 'sauce') return 0.72;
  if (item.category === 'cheese') return 0.75;
  if (item.id === 'olives' || item.id === 'olive-rings') return 0.67;
  if (item.id === 'thyme') return 0.68;
  if (item.category === 'herb') return 0.70;
  return 0.73;
}

function getBaseAlpha(item: IngredientItem): number {
  if (item.id === 'thyme') return 0.72;
  if (item.id === 'olives' || item.id === 'olive-rings') return 0.88;
  return 1;
}

/**
 * Renders the realistic multi-layer transparent PNG pizza composition onto an HTML5 Canvas
 * with tactile reference-video-inspired drop/drizzle animations.
 */
export async function renderPizzaToCanvas({
  canvas,
  hasTomatoSauce,
  selectedIngredientIds,
  bakeProgress,
  bakedPhotoPath,
  layerAnims,
  exitingIngredientIds = [],
}: PizzaComposeOptions): Promise<void> {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const size = canvas.width;
  const hasMozzarella = selectedIngredientIds.includes('mozzarella');

  // Choose base dough stage
  let baseSrc: string = RESTAURANT_INFO.assets.baseRawEmpty;
  if (hasTomatoSauce && hasMozzarella) {
    baseSrc = RESTAURANT_INFO.assets.baseWithSauceAndMozzarella;
  } else if (hasTomatoSauce) {
    baseSrc = RESTAURANT_INFO.assets.baseRawWithSauce;
  }

  // Merge active + exiting ingredients (deduplicated) sorted deterministically by zIndex
  const allIds = Array.from(new Set([...selectedIngredientIds, ...exitingIngredientIds]));
  const activeIngredients = allIds
    .map((id) => INGREDIENT_MAP[id])
    .filter((item): item is NonNullable<typeof item> => Boolean(item && item.imagePath))
    // Avoid double-drawing mozzarella if it is already baked into baseWithSauceAndMozzarella
    .filter((item) => !(item.id === 'mozzarella' && hasTomatoSauce))
    .sort((a, b) => a.zIndex - b.zIndex);

  // Only blend base-baked-empty.png when tomato sauce is present (it contains tomato sauce & cheese)
  const shouldBlendBakedBase = bakeProgress > 0 && hasTomatoSauce && !bakedPhotoPath;

  // Load all required layers in parallel (cached after first load)
  const [baseImg, bakedEmptyImg, bakedPizzaImg, ...layerImgs] = await Promise.all([
    loadImage(baseSrc),
    shouldBlendBakedBase
      ? loadImage(RESTAURANT_INFO.assets.baseBakedEmpty)
      : Promise.resolve(null),
    bakeProgress > 0 && bakedPhotoPath ? loadImage(bakedPhotoPath) : Promise.resolve(null),
    ...activeIngredients.map((item) => loadImage(item.imagePath!)),
  ]);

  ctx.clearRect(0, 0, size, size);

  // 1. Draw raw base + transparent PNG toppings
  ctx.save();
  if (bakeProgress > 0 && !bakedPizzaImg) {
    // Subtle warm golden oven shift for dynamically composited / Bianca pizzas
    const sat = 1 + bakeProgress * (hasTomatoSauce ? 0.22 : 0.14);
    const contrast = 1 + bakeProgress * 0.14;
    const sepia = bakeProgress * (hasTomatoSauce ? 0.16 : 0.22);
    const bright = 1 - bakeProgress * 0.03;
    ctx.filter = `saturate(${sat}) contrast(${contrast}) sepia(${sepia}) brightness(${bright})`;
  }

  if (baseImg) {
    drawCentered(ctx, baseImg, size, 0.94, true);
  }

  // Blend in baked tomato-cheese base during baking ONLY for red-sauce pizzas without a dedicated photo
  if (shouldBlendBakedBase && bakedEmptyImg) {
    ctx.save();
    ctx.globalAlpha = bakeProgress * 0.55;
    drawCentered(ctx, bakedEmptyImg, size, 0.94, false);
    ctx.restore();
  }

  // Layer each transparent PNG topping in deterministic Z-order with motion
  activeIngredients.forEach((item, idx) => {
    const img = layerImgs[idx];
    if (!img) return;

    const baseScale = getBaseScale(item);
    const baseAlpha = getBaseAlpha(item);
    const anim = layerAnims?.[item.id];

    let scale = baseScale;
    let alpha = baseAlpha;
    let offsetY = 0;
    let rotationRad = 0;
    let shadowStrength = item.category !== 'sauce' ? 1 : 0.45;
    let sauceClipProgress: number | null = null;

    if (anim && anim.progress < 1) {
      const p = Math.max(0, Math.min(1, anim.progress));
      const seed = hashSeed(item.id);
      const rotDir = seed % 2 === 0 ? 1 : -1;

      if (anim.mode === 'enter') {
        if (item.category === 'sauce') {
          // Drizzle wipe left-to-right with gentle settle
          sauceClipProgress = p;
          const eased = easeOutCubic(p);
          alpha = baseAlpha * Math.min(1, p * 2.2);
          scale = baseScale * (1.06 - 0.06 * eased);
          offsetY = -size * 0.015 * (1 - eased);
        } else {
          // Reference-video-inspired tactile spring drop onto the pizza
          const easedDrop = easeOutBackSoft(p);
          const easedFade = Math.min(1, p * 2.6);
          const inv = 1 - easedDrop;
          scale = baseScale * (1 + 0.36 * inv);
          offsetY = -size * 0.055 * (1 - easeOutCubic(p));
          rotationRad = rotDir * (0.24 * (1 - easeOutCubic(p)));
          alpha = baseAlpha * easedFade;
          shadowStrength = 1 + 1.8 * Math.max(0, 1 - p);
        }
      } else {
        // Quick tactile shrink & fade on removal
        const eased = easeOutCubic(p);
        scale = baseScale * (1 - 0.22 * eased);
        offsetY = -size * 0.018 * eased;
        alpha = baseAlpha * (1 - eased);
        shadowStrength = 1 - 0.5 * eased;
      }
    }

    drawCentered(
      ctx,
      img,
      size,
      scale,
      item.category !== 'sauce',
      alpha,
      offsetY,
      rotationRad,
      shadowStrength,
      sauceClipProgress
    );
  });
  ctx.restore();

  // 2. If an approved baked pizza photo exists and we're in Stage 4/5, cross-fade smoothly
  if (bakeProgress > 0 && bakedPizzaImg) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, bakeProgress);
    drawCentered(ctx, bakedPizzaImg, size, 0.94, true);
    ctx.restore();
  }
}
