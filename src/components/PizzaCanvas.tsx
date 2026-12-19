import React, { useEffect, useRef, useState } from 'react';
import {
  LayerAnimationState,
  renderPizzaToCanvas,
} from '../utils/canvasComposer';

interface PizzaCanvasProps {
  hasTomatoSauce: boolean;
  selectedIngredientIds: string[];
  bakeProgress: number;
  bakedPhotoPath: string | null;
  canvasRef?: React.RefObject<HTMLCanvasElement>;
  className?: string;
  /** Disable drop/wipe animations (e.g. for static Menu Modal thumbnails) */
  disableAnimations?: boolean;
}

const ENTER_DURATION_MS = 460;
const SAUCE_DURATION_MS = 520;
const EXIT_DURATION_MS = 190;

export const PizzaCanvas: React.FC<PizzaCanvasProps> = ({
  hasTomatoSauce,
  selectedIngredientIds,
  bakeProgress,
  bakedPhotoPath,
  canvasRef,
  className = '',
  disableAnimations = false,
}) => {
  const internalRef = useRef<HTMLCanvasElement>(null);
  const activeRef = canvasRef ?? internalRef;
  const [isDrawing, setIsDrawing] = useState(true);

  const prevSelectedRef = useRef<string[]>(selectedIngredientIds);
  const animMapRef = useRef<Map<string, { start: number; duration: number; mode: 'enter' | 'exit' }>>(
    new Map()
  );
  const rafRef = useRef<number | null>(null);
  const latestPropsRef = useRef({
    hasTomatoSauce,
    selectedIngredientIds,
    bakeProgress,
    bakedPhotoPath,
  });

  latestPropsRef.current = {
    hasTomatoSauce,
    selectedIngredientIds,
    bakeProgress,
    bakedPhotoPath,
  };

  useEffect(() => {
    const canvas = activeRef.current;
    if (!canvas) return;

    const prev = prevSelectedRef.current;
    const prevSet = new Set(prev);
    const nextSet = new Set(selectedIngredientIds);
    const now = performance.now();

    if (!disableAnimations && bakeProgress === 0) {
      // Newly added toppings -> tactile spring-drop or sauce drizzle wipe
      for (const id of selectedIngredientIds) {
        if (!prevSet.has(id)) {
          const isSauce = id.includes('sauce') || id === 'chili-sauce';
          animMapRef.current.set(id, {
            start: now,
            duration: isSauce ? SAUCE_DURATION_MS : ENTER_DURATION_MS,
            mode: 'enter',
          });
        }
      }

      // Newly removed toppings -> brief shrink/fade exit
      for (const id of prev) {
        if (!nextSet.has(id)) {
          animMapRef.current.set(id, {
            start: now,
            duration: EXIT_DURATION_MS,
            mode: 'exit',
          });
        }
      }
    } else {
      animMapRef.current.clear();
    }

    prevSelectedRef.current = selectedIngredientIds;

    let cancelled = false;

    const stopLoop = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const drawFrame = async (frameNow: number) => {
      if (cancelled) return;
      const targetCanvas = activeRef.current;
      if (!targetCanvas) return;

      const animState: Record<string, LayerAnimationState> = {};
      const exitingIds: string[] = [];
      let hasRunning = false;

      for (const [id, entry] of Array.from(animMapRef.current.entries())) {
        const rawProgress = (frameNow - entry.start) / entry.duration;
        if (rawProgress >= 1) {
          animMapRef.current.delete(id);
        } else {
          hasRunning = true;
          animState[id] = { progress: Math.max(0, rawProgress), mode: entry.mode };
          if (entry.mode === 'exit') {
            exitingIds.push(id);
          }
        }
      }

      const props = latestPropsRef.current;
      await renderPizzaToCanvas({
        canvas: targetCanvas,
        hasTomatoSauce: props.hasTomatoSauce,
        selectedIngredientIds: props.selectedIngredientIds,
        bakeProgress: props.bakeProgress,
        bakedPhotoPath: props.bakedPhotoPath,
        layerAnims: animState,
        exitingIngredientIds: exitingIds,
      });

      if (!cancelled) {
        setIsDrawing(false);
        if (hasRunning) {
          rafRef.current = requestAnimationFrame(drawFrame);
        } else {
          rafRef.current = null;
        }
      }
    };

    stopLoop();
    setIsDrawing(true);
    void drawFrame(now);

    return () => {
      cancelled = true;
      stopLoop();
    };
  }, [hasTomatoSauce, selectedIngredientIds, bakeProgress, bakedPhotoPath, disableAnimations, activeRef]);

  return (
    <div className={`pizza-canvas-wrap ${className}`}>
      <canvas
        ref={activeRef}
        width={680}
        height={680}
        className={`pizza-canvas ${isDrawing ? 'is-drawing' : ''}`}
      />
    </div>
  );
};
