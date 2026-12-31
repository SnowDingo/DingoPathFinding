import { canvas } from "./render";

export const  WIDTH = 20;
export const HEIGHT = 20;

let grid: number[][] = Array.from({ length: canvas.width / WIDTH }, () =>
  Array(canvas.height / HEIGHT).fill(0),
);

export const GOALX = grid.length - 2;
export const GOALY = grid[0].length - 2;