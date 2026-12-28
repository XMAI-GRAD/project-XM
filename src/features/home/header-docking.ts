/**
 * Resolve untransformed layout width/height from computed CSS lengths (immune to
 * ancestor `transform: scale(...)`), falling back to layout offset dimensions.
 */
export function resolveUnscaledSize({
  cssWidth,
  cssHeight,
  fallbackWidth,
  fallbackHeight,
}: {
  cssWidth: string;
  cssHeight: string;
  fallbackWidth: number;
  fallbackHeight: number;
}): { width: number; height: number } {
  const w = parseFloat(cssWidth);
  const h = parseFloat(cssHeight);
  return {
    width: Number.isFinite(w) && w > 0 ? w : fallbackWidth,
    height: Number.isFinite(h) && h > 0 ? h : fallbackHeight,
  };
}
