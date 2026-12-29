export interface SwitcherState {
  motion: boolean;
  entered: boolean;
  /** The visitor picked a tab; stops auto-advance for good. */
  chosen: boolean;
  paused: boolean;
  held: boolean;
  onScreen: boolean;
  tabVisible: boolean;
}

export function switcherRuns(s: SwitcherState): boolean {
  return (
    s.motion &&
    s.entered &&
    s.onScreen &&
    s.tabVisible &&
    !s.chosen &&
    !s.paused &&
    !s.held
  );
}

export function tabForKey(
  key: string,
  active: number,
  count: number,
): number | undefined {
  switch (key) {
    case "ArrowRight":
    case "ArrowDown":
      return (active + 1) % count;
    case "ArrowLeft":
    case "ArrowUp":
      return (active - 1 + count) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return undefined;
  }
}
