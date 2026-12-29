export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * The transform, with its origin at `from`'s top left, that puts `from` on `to`.
 * A letter with no partner on screen (an empty box) does not move.
 */
export function letterMove(from: Box, to: Box) {
  if (!from.width || !from.height || !to.width || !to.height)
    return { x: 0, y: 0, scaleX: 1, scaleY: 1 };
  return {
    x: to.x - from.x,
    y: to.y - from.y,
    scaleX: to.width / from.width,
    scaleY: to.height / from.height,
  };
}

/** The box around several; boxes of paths that are not rendered are empty and left out. */
export function unionBox(boxes: Box[]): Box {
  const shown = boxes.filter((box) => box.width && box.height);
  if (!shown.length) return { x: 0, y: 0, width: 0, height: 0 };
  const x = Math.min(...shown.map((box) => box.x));
  const y = Math.min(...shown.map((box) => box.y));
  return {
    x,
    y,
    width: Math.max(...shown.map((box) => box.x + box.width)) - x,
    height: Math.max(...shown.map((box) => box.y + box.height)) - y,
  };
}
