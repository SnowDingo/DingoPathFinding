import { fillCell } from "./render";

let abort:boolean  = false
export function depthFirstSearch(cellx: number, celly: number,grid:number[][],gridcp:number[][],GOALX:number,GOALY:number,HEIGHT:number, WIDTH:number) {
  if (
    cellx >= 0 &&
    celly >= 0 &&
    cellx < grid.length &&
    celly < grid[0].length
  ) {
    if (gridcp[cellx][celly] == 2 || gridcp[cellx][celly] == 1 || abort) {
      return;
    } else {
      gridcp[cellx][celly] = 2;
    }
    if (cellx == GOALX && celly == GOALY) {
      abort = true;
      return;
    } else if (grid[cellx][celly] == 1) {
      return;
    } else {
      if (cellx == 1 && celly == 1) {
        fillCell(cellx * WIDTH, celly * HEIGHT, WIDTH, HEIGHT, "blue");
      } else {
        fillCell(cellx * WIDTH, celly * HEIGHT, WIDTH, HEIGHT, "yellow");
      }

      // Right left top and down
      depthFirstSearch(cellx + 1, celly,grid,gridcp,GOALX,GOALY,HEIGHT,WIDTH);
      depthFirstSearch(cellx - 1,  celly,grid,gridcp,GOALX,GOALY,HEIGHT,WIDTH);
      depthFirstSearch(cellx, celly + 1, grid,gridcp,GOALX,GOALY,HEIGHT,WIDTH);
      depthFirstSearch(cellx, celly - 1,grid,gridcp,GOALX,GOALY,HEIGHT,WIDTH);
    }
  } else {
    return;
  }
}