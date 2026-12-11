/** Where each node rests, in % of the graph, and the pairs a thin line joins. */
export const NODES = [
  [12, 24],
  [38, 12],
  [66, 22],
  [88, 40],
  [74, 70],
  [46, 80],
  [20, 66],
  [50, 46],
] as const;
export const LINKS = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 0],
  [1, 7],
  [7, 4],
  [7, 6],
  [2, 7],
] as const;
